/* Жобалар галереясы: 3D суреттер, кезеңдер, авторлар */
(()=>{
const {RS,R,LS,route}=window.WC,T=THREE,$=i=>document.getElementById(i);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
/* АВТОРЛАР: үлгі деректер — өз аттарыңызға ауыстырыңыз. photo:"images/p1.jpg" қойсаңыз, нақты фото шығады */
const A=(name,course,role,about)=>({name,course,role,about,spec:"Жиһаз өндірісі"});
/* бөлшек: [кезең, x,y,z, ені,биіктігі,тереңдігі] */
const legs=(s,x,z,h,w)=>[[-x,-z],[x,-z],[-x,z],[x,z]].map(([a,b])=>[s,a,h/2,b,w,h,w]);
const P=[
{id:"p1",t:"Емен орындық (табурет)",m:"Емен",c:0xb08a57,time:"6 сағат",photo:"",
 a:A("Әйгерім Қ.","2-курс","Жоба авторы, құрастырушы","Қол аспаптарымен жұмыс істеуді ұнатады."),
 parts:[...legs(1,.55,.35,1,.12),[2,0,.8,.35,.98,.1,.06],[2,0,.8,-.35,.98,.1,.06],[2,.55,.8,0,.06,.1,.58],[2,-.55,.8,0,.06,.1,.58],[3,0,1.06,0,1.4,.12,.95]],
 st:[["Аяқтарын дайындау","40×40 мм емен білеуден ұзындығы 450 мм төрт аяқ кесіледі.","Рулетка, бұрыштық, ара"],["Царгаларды орнату","Аяқтарды төрт царгамен шипті қосылыс арқылы желімдеп біріктіреді.","Қашау, желім, струбцина"],["Отырғышты бекіту","450×320 мм қалқан царгаларға астынан бұрандамен бекітіледі.","Бұрғы, бұрандалар"]]},
{id:"p2",t:"Қарағай қабырға сөресі",m:"Қарағай",c:0xd9b97e,time:"5 сағат",photo:"",
 a:A("Данияр М.","3-курс","Жоба авторы, столяр","Ағаш қосылыстарын зерттейді."),
 parts:[[1,-.85,.8,0,.1,1.6,.4],[1,.85,.8,0,.1,1.6,.4],[2,0,.15,0,1.6,.08,.4],[2,0,.75,0,1.6,.08,.4],[2,0,1.35,0,1.6,.08,.4],[3,0,1.5,-.18,1.6,.14,.04]],
 st:[["Бүйір тақтайларды кесу","Екі бүйір тақтай өлшеніп кесіледі, сөре орнына паз белгіленеді.","Ара, қашау"],["Үш сөрені орнату","Сөрелер пазға желіммен отырғызылып, бұрыштары тексеріледі.","Желім, струбцина, бұрыштық"],["Ілу планкасы","Артына қабырғаға ілетін планка бекітіледі.","Бұрғы, бұрандалар"]]},
{id:"p3",t:"Жаңғақ кофе үстелі",m:"Жаңғақ",c:0x6b4a32,time:"10 сағат",photo:"",
 a:A("Мадина С.","3-курс","Жоба авторы, дизайнер","Үстел дизайны мен майлы жабынға қызығады."),
 parts:[...legs(1,.9,.45,.65,.12),[2,0,.57,.45,1.68,.14,.05],[2,0,.57,-.45,1.68,.14,.05],[2,.9,.57,0,.05,.14,.78],[2,-.9,.57,0,.05,.14,.78],[3,0,.7,0,2.1,.1,1.2]],
 st:[["Аяқтарын жону","Төрт аяқ кесіліп, сүргімен тегістеледі.","Ара, сүргі"],["Белдік (царга) құрастыру","Аяқтар төрт жағынан белдікпен қосылады.","Шкант, желім, струбцина"],["Үстел бетін қою","Тақтайлардан желімделген бет каркасқа бекітіледі.","Бұрғы, бекіткіштер"]]},
{id:"p6",t:"Емен кітап сөресі",m:"Емен",c:0xa87c4a,time:"14 сағат",photo:"",
 a:A("Нұрлан Е.","2-курс","Жоба авторы","Салмақ көтеретін берік сөрелер жасайды."),
 parts:[[1,-.6,1,0,.09,2,.45],[1,.6,1,0,.09,2,.45],...[.1,.55,1,1.45,1.95].map(y=>[2,0,y,0,1.12,.07,.45]),[3,0,1,-.22,1.2,2,.03]],
 st:[["Бүйірлерін дайындау","Екі биік бүйір тақтай кесіліп, сөре орындары белгіленеді.","Рулетка, ара"],["Бес сөрені бекіту","Сөрелер бірдей аралықпен шкант пен желімге отырғызылады.","Деңгейлік, струбцина"],["Артқы панель","Фанер артқы панель шегеленіп, конструкция қатаяды.","Балға, шеге"]]}
];
/* ОҚЫТУШЫ-ШЕБЕРЛЕР жобалары. бөлшек: [кезең,x,y,z,ені,биіктігі,тереңдігі,пішін,түс,бұрылу] */
const M=name=>({name,teacher:true,role:"Жоба авторы, шебер",about:"WOODCRAFT шебері, студенттерге жиһаз жасауды үйретеді.",spec:"Жиһаз өндірісі"});
const G=0xc9a227,D=0x3b2416;
const TP=[
{id:"p7",t:"Ою-өрнекті сандық",m:"Жаңғақ",c:0x7a4a2a,time:"30 сағат",photo:"",a:M("Кеңес Ердана Ғабитұлы"),
 parts:[...[-.75,.75].flatMap(x=>[-.3,.3].map(z=>[1,x,.09,z,.16,.18,.16,"s",D])),[1,0,.55,0,1.8,.75,.8],[2,0,.93,0,1.82,.78,.82,"h"],...[-.6,0,.6].map(x=>[3,x,.55,.41,.28,.28,.03,"",G,.785]),...[-.6,0,.6].map(x=>[3,x,.55,.43,.13,.13,.03,"",D,.785]),...[.21,.9].map(y=>[3,0,y,.41,1.82,.06,.03,"",G]),...[-.86,.86].map(x=>[3,x,.55,.42,.09,.76,.03,"",G])],
 st:[["Корпусты құрастыру","Жаңғақ қалқандардан сандықтың корпусы мен аяқтары жасалады.","Ара, қашау, желім"],["Дөңес қақпақ","Жіңішке тақтайшалардан доға пішінді қақпақ жиналады.","Сүргі, струбцина"],["Ою-өрнек","Алдыңғы бетке өрнек пен жез жиектер орнатылады.","Ою пышақтары, балғашық"]]},
{id:"p8",t:"Дөңгелек дастархан үстелі",m:"Емен",c:0x9a6a3c,time:"24 сағат",photo:"",a:M("Дуанбеков Саят Нурболұлы"),
 parts:[...[0,1,2,3].flatMap(i=>{const x=i%2?.65:-.65,z=i<2?.65:-.65;return[[1,x,.25,z,.14,.5,.14,"c"],[1,x,.16,z,.24,.2,.24,"s"]]}),[2,0,.5,0,1.7,.12,1.7,"c",D],[2,0,.6,0,2.2,.1,2.2,"c"],[3,0,.655,0,1.5,.012,1.5,"c",G],[3,0,.66,0,1.38,.014,1.38,"c",D],[3,0,.668,0,.6,.014,.6,"",G,0],[3,0,.67,0,.34,.016,.34,"c",D]],
 st:[["Жонылған аяқтар","Төрт аяқ токарь станогында жонылады.","Токарь станогы, кескіштер"],["Дөңгелек бет","Емен тақтайлар желімделіп, шеңбер бойымен кесіледі.","Фрезер, струбцина"],["Инкрустация","Үстел бетіне екі түсті өрнек кірістіріледі.","Қашау, желім"]]},
{id:"p9",t:"Тербелмелі орындық",m:"Қайың",c:0xd8b47c,time:"28 сағат",photo:"",a:M("Матиев Арман Сайаралыұлы"),
 parts:[...[-.5,.5].map(x=>[1,x,1.67,0,1.6,.05,1,"r",D]),...[-.5,.5].flatMap(x=>[[2,x,.42,.38,.09,.68,.09,"c"],[2,x,.42,-.38,.09,.68,.09,"c"]]),[2,0,.75,0,1.15,.1,.95],[3,-.5,1.35,-.42,.09,1.3,.09,"c"],[3,.5,1.35,-.42,.09,1.3,.09,"c"],[3,0,1.98,-.42,1.15,.16,.09],...[-.25,0,.25].map(x=>[3,x,1.38,-.42,.11,1.1,.04]),...[-.55,.55].flatMap(x=>[[3,x,1.12,0,.14,.07,.95],[3,x,.93,.38,.07,.34,.07,"c"]])],
 st:[["Доға табандар","Екі доға табан шаблон бойынша кесіледі.","Лобзик, рашпиль"],["Аяқтар мен отырғыш","Аяқтар табандарға бекітіліп, отырғыш орнатылады.","Бұрғы, шкант, желім"],["Арқалық пен шынтақша","Арқалық тақтайшалары мен екі шынтақша қосылады.","Қашау, струбцина"]]}
];
P.unshift(...TP);
P.forEach(p=>p.st.push(["Тегістеу","Барлық бет P120, кейін P220 зімпарамен тегістеледі, өткір қырлары алынады.","Зімпара, шаңсорғыш"],["Бояу және тексеру","Май немесе лак екі қабат жағылады. Кепкен соң беріктігі мен тұрақтылығы тексеріледі.","Щетка, май/лак, шүберек"]));

/* 3D */
const rd=new T.WebGLRenderer({antialias:true,alpha:true});rd.shadowMap.enabled=true;rd.outputEncoding=T.sRGBEncoding;
const grain=(()=>{const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,256,256);for(let i=0;i<90;i++){x.strokeStyle=`rgba(90,55,25,${.05+Math.random()*.2})`;x.lineWidth=1+Math.random()*2;let y=Math.random()*256;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+8,170,y-8,256,y);x.stroke()}return new T.CanvasTexture(c)})();
function scene(p,step){const sc=new T.Scene(),g=new T.Group(),n=p.st.length;
const col=new T.Color(p.c);if(step<n-1)col.lerp(new T.Color(0xe8d3ac),.35);if(step===n)col.multiplyScalar(.82);
p.parts.filter(d=>d[0]<=step).forEach(([s,x,y,z,w,h,d,k,c,rz])=>{const geo=k==="r"?new T.TorusGeometry(w,h,8,40,d):k==="s"?new T.SphereGeometry(.5,20,14):k==="c"||k==="h"?new T.CylinderGeometry(.5,.5,1,40,1,false,0,k==="h"?Math.PI:Math.PI*2):new T.BoxGeometry(w,h,d);const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c?new T.Color(c):col.clone(),side:T.DoubleSide,map:grain,roughness:step===n?.35:.85,emissive:s===step?0x3a2008:0}));m.position.set(x,y,z);if(k==="c"||k==="s")m.scale.set(w,h,d);if(k==="h"){m.scale.set(h,w,d);m.rotation.z=Math.PI/2}if(k==="r")m.rotation.set(0,Math.PI/2,-Math.PI/2-d/2);else if(rz)m.rotation.z=rz;m.castShadow=m.receiveShadow=true;g.add(m)});
const fl=new T.Mesh(new T.CircleGeometry(1.7,48),new T.ShadowMaterial({opacity:.25}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;
const l=new T.DirectionalLight(0xfff1dc,.8);l.position.set(2,4,3);l.castShadow=true;sc.add(g,fl,l,new T.HemisphereLight(0xffffff,0x6b5540,.75));return{sc,g}}
const cam=new T.PerspectiveCamera(32,4/3,.1,30);cam.position.set(0,2.4,5);cam.lookAt(0,.85,0);
let views=[],raf=0,timer=0;
function view(cv,p,step){const v={cv,x:cv.getContext("2d"),...scene(p,step),a:.6,drag:null};
cv.onpointerdown=e=>{v.drag=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(v.drag!==null){v.a+=(e.clientX-v.drag)*.01;v.drag=e.clientX}};cv.onpointerup=cv.onpointercancel=()=>v.drag=null;views.push(v);return v}
function free(v){v.sc.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.dispose()}if(o.shadow&&o.shadow.map)o.shadow.map.dispose()})}
function clear(){views.forEach(free);views=[];clearInterval(timer);timer=0}
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
function loop(){raf=requestAnimationFrame(loop);views.forEach(v=>{const c=v.cv;if(!c.isConnected||!c.clientWidth)return;const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
const k=Math.min(devicePixelRatio||1,2),w=Math.round(c.clientWidth*k),h=Math.round(w*.75);if(c.width!==w){c.width=w;c.height=h}
if(v.drag===null&&!still)v.a+=.006;v.g.rotation.y=v.a;rd.setSize(w,h,false);rd.render(v.sc,cam);v.x.clearRect(0,0,w,h);v.x.drawImage(rd.domElement,0,0)})}
const pic=(p,cls)=>p.photo?`<img class="${cls}" src="${esc(p.photo)}" alt="${esc(p.t)}">`:`<canvas class="${cls}" data-id="${p.id}" role="img" aria-label="${esc(p.t)}, 3D модель"></canvas>`;

R.gallery=()=>{const el=$("v-gallery");clear();if(!raf)loop();const p=P.find(x=>x.id===RS.po);if(p)return detail(el,p);
const L=LS.g("liked",[]),mine=LS.g("proj",[]);
el.innerHTML=`<div class="gal">${P.map(p=>`<article class="card gc">${pic(p,"g3")}<h3>${p.t}</h3><p>${p.a.name}, ${p.a.teacher?"шебер-оқытушы":p.a.course}</p><p>${p.m} · ${p.time} · ${p.st.length} кезең</p><button class="btn sm main" data-open="${p.id}">Қалай жасалды?</button> <button class="pbtn" data-like="${p.id}" aria-pressed="${L.includes(p.id)}">♥ ${L.includes(p.id)?1:0}</button></article>`).join("")}${mine.map(m=>`<article class="card gc"><h3>${esc(m.t)}</h3><p>${esc(m.by)}, ${esc(m.mat)}</p><p>${esc(m.d)}</p></article>`).join("")}</div><p><a class="btn" href="#account">Өз жобаңды жариялау</a></p>`;
el.querySelectorAll("canvas").forEach(c=>view(c,P.find(x=>x.id===c.dataset.id),5));
el.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.open){RS.po=b.dataset.open;R.gallery();scrollTo(0,0)}else if(b.dataset.like){const l=LS.g("liked",[]),i=l.indexOf(b.dataset.like);i<0?l.push(b.dataset.like):l.splice(i,1);LS.s("liked",l);b.setAttribute("aria-pressed",i<0);b.textContent="♥ "+(i<0?1:0)}}};

function detail(el,p){const n=p.st.length,a=p.a;let cur=1,v;
el.innerHTML=`<button class="btn sm" id="gb">← Барлық жоба</button><h2 style="margin-top:20px">${p.t}</h2><p>${p.m} · жасау уақыты: ${p.time}</p>
<div class="gd"><div>${p.photo?pic(p,"g3 big"):""}<canvas class="g3 big" role="img" aria-label="Жасалу кезеңінің 3D көрінісі"></canvas><p class="small">Модельді саусақпен не тышқанмен айналдырыңыз.</p><button class="btn sm" id="gpv">Артқа</button> <button class="btn sm main" id="gpl">▶ Көрсету</button> <button class="btn sm" id="gnx">Келесі</button></div>
<div><ol class="gs">${p.st.map((s,i)=>`<li><button data-s="${i+1}"><b>${i+1}-кезең. ${s[0]}</b><span>${s[1]}</span><small>Құралдар: ${s[2]}</small></button></li>`).join("")}</ol><div class="gn"><button class="btn sm" id="lp" aria-label="Алдыңғы кезеңдер">←</button><span id="lr" aria-live="polite"></span><button class="btn sm main" id="ln" aria-label="Келесі кезеңдер">→</button></div></div></div>
<div class="card au"><div class="av">${a.name[0]}</div><div><h3>${a.name}</h3><p>${a.teacher?"<b>Лауазымы:</b> Оқытушы, шебер":"<b>Курсы:</b> "+a.course}<br><b>Мамандығы:</b> ${a.spec}<br><b>Жобадағы рөлі:</b> ${a.role}</p><p>${a.about}</p></div></div>`;
const cv=el.querySelector("canvas");
const show=s=>{cur=s;const ang=v?v.a:.6;if(v){free(v);views.splice(views.indexOf(v),1)}v=view(cv,p,s);v.a=ang;el.querySelectorAll("[data-s]").forEach(b=>b.setAttribute("aria-current",+b.dataset.s===s?"step":"false"));list(s)};
const list=show0=>{const f=Math.floor((show0-1)/3)*3+1,t=Math.min(n,f+2);el.querySelectorAll(".gs li").forEach((li,i)=>li.hidden=i+1<f||i+1>t);$("lr").textContent=`${f}–${t} / ${n} кезең`;$("lp").disabled=f===1;$("ln").disabled=t===n};
const stop=()=>{clearInterval(timer);timer=0;$("gpl").textContent="▶ Көрсету"};
el.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.id==="gb"){RS.po=null;R.gallery();return}
if(b.id==="gpl"){if(timer)return stop();show(1);b.textContent="❚❚ Тоқтату";timer=setInterval(()=>cur<n?show(cur+1):stop(),1800);return}
const f=Math.floor((cur-1)/3)*3+1,s=b.id==="ln"?f+3:b.id==="lp"?f-3:b.dataset.s?+b.dataset.s:b.id==="gnx"?Math.min(n,cur+1):b.id==="gpv"?Math.max(1,cur-1):0;if(s){stop();show(s)}};
show(1)}
R.community=()=>{clear();const el=$("v-community"),F=LS.g("follow",[]);
const card=p=>{const id="m-"+p.id,on=F.includes(id),a=p.a;return`<article class="card"><div class="au"><div class="av">${a.name[0]}</div><div><h3>${a.name}</h3><p>${a.teacher?"Оқытушы, шебер":"Студент, "+a.course}</p></div></div><p>Жобасы: ${p.t}</p><button class="btn sm main" data-p="${p.id}">Жобаны көру</button> <button class="btn sm" data-f="${id}" aria-pressed="${on}">${on?"Жазылдыңыз":"Жазылу"}</button></article>`};
el.innerHTML=`<h2>Шебер-оқытушылар</h2><div class="gal">${P.filter(p=>p.a.teacher).map(card).join("")}</div><h2>Студенттер</h2><div class="gal">${P.filter(p=>!p.a.teacher&&!["p1","p3"].includes(p.id)).map(card).join("")}</div>`;
el.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.p){RS.po=b.dataset.p;RS.v="gallery";location.hash="gallery";R.gallery();scrollTo(0,0)}else{const l=LS.g("follow",[]),i=l.indexOf(b.dataset.f);i<0?l.push(b.dataset.f):l.splice(i,1);LS.s("follow",l);R.community()}}};
/* Басты бет: галереядағы алғашқы үш жоба (3D, айналып тұрады) */
window.WC.homeGallery=()=>{const el=$("hp");if(!el)return;clear();if(!raf)loop();
el.innerHTML=`<div class="gal">${P.slice(0,3).map(p=>`<article class="card gc">${pic(p,"g3")}<h3>${p.t}</h3><p>${p.a.name}, ${p.a.teacher?"шебер-оқытушы":p.a.course}</p><p>${p.m} · ${p.time} · ${p.st.length} кезең</p><button class="btn sm main" data-open="${p.id}">Қалай жасалды?</button></article>`).join("")}</div><p style="margin-top:24px"><a class="btn" href="#gallery">Open the gallery</a> <a class="btn" href="#community">Meet the makers</a> <a class="btn" href="#account">Publish a project</a></p>`;
el.querySelectorAll("canvas").forEach(c=>view(c,P.find(x=>x.id===c.dataset.id),5));
el.onclick=e=>{const b=e.target.closest("button[data-open]");if(b){RS.po=b.dataset.open;RS.v="gallery";location.hash="gallery";R.gallery();scrollTo(0,0)}}};
route();
})();
