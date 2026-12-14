(()=>{
const mem={};
const LS={g(k,d){try{const v=localStorage.getItem("wc_"+k);if(v!==null)return JSON.parse(v)}catch(e){}return k in mem?mem[k]:d},s(k,v){mem[k]=v;try{localStorage.setItem("wc_"+k,JSON.stringify(v))}catch(e){}}};
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const q=(s,r=document)=>r.querySelector(s);
const RS={v:"home"};
const CFG={email:"",phone:"",address:"Furniture specialty department"};
const PG={qa:["Жиһаз туралы сұрақ-жауап","10 тақырып. Тақырыпты таңдаңыз."],gallery:["Project Gallery","Furniture built and published by WOODCRAFT members."],community:["Community","Find makers, read their profiles and follow the ones you learn from."],account:["Жеке кабинет","Your profile, progress and published projects."],about:["About WOODCRAFT","An educational platform for woodworking and furniture making."],help:["Help center","Answers to common questions."],login:["Кіру","Тіркелгенде жазған пошта мен құпиясөзді енгізіңіз."],register:["Тіркелу","Осы құрылғыда профиль ашыңыз."],contact:["Contact","Send a question to the furniture department. This form is a local demo: messages stay in your browser and are not sent anywhere."],privacy:["Privacy policy","How WOODCRAFT handles your data."],terms:["Terms of use","The rules for using this learning platform."]};
const main=q("main");
for(const k in PG){const s=document.createElement("section");s.className="pg";s.dataset.view=k;s.hidden=true;s.innerHTML=`<div class="wrap"><h1>${PG[k][0]}</h1><p class="lead">${PG[k][1]}</p><div id="v-${k}"></div></div>`;main.appendChild(s)}
const gs=document.createElement("section");gs.className="pg";gs.dataset.view="game";gs.hidden=true;
gs.innerHTML=`<div class="wrap"><h1>3D Workshop</h1><p class="lead">Шеберхананы аралап, тақтай алып, кесіп, тегістеп, құрастыру үстеліне қойыңыз. Бекітіп, бояп, тексеруге тапсырыңыз.</p>
<div class="gbox" id="gbox"><div class="hud tl" id="gtasks"></div><div class="hud tr" id="ginfo"></div><div class="hud bc"><div class="hot" id="ghot"></div><div id="gprompt">Choose a level to begin</div><div class="pbar"><i id="gpb"></i></div></div><div class="gbtns"><button class="btn" id="gmenu">Levels</button><button class="btn" id="greset">Restart</button></div><div class="gov" id="gov"></div></div>
<p class="small"><b>Басқару:</b> W A S D жүру (Shift: жүгіру) · тышқан: қарау · <b>E</b>/<b>F</b>: алу және қою · <b>E</b> басып тұру: жұмыс істеу · <b>1-5</b>: ұяшық · <b>G</b>: қою · <b>Esc</b>: кідірту.</p></div>`;
main.appendChild(gs);
const R={};
function route(){const h=location.hash.slice(1),v=PG[h]||h==="game"?h:"home";if(RS.v!==v){RS.cu=RS.po=RS.lo=RS.qo=null}RS.v=v;
document.querySelectorAll("[data-view]").forEach(e=>e.hidden=e.dataset.view!==v);
const nv=v==="home"&&false?"mat":v;
document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.v===nv));
if(v==="home"){const el=h&&document.getElementById(h);el?el.scrollIntoView():scrollTo(0,0);homeProj()}else scrollTo(0,0);
if(v!=="game")gStop();
R[v]&&R[v]()}
addEventListener("hashchange",route);
const acct=()=>LS.g("acct",null);
const me=()=>(acct()||{}).name||"Guest";
/* gallery data */
const P0=[{id:"p1",t:"Oak reading stool",by:"Aigerim K.",cat:"Stool",mat:"Oak",l:24,d:"Four tapered legs and an oil finish."},{id:"p2",t:"Pine wall shelf",by:"Daniyar M.",cat:"Shelf",mat:"Pine",l:17,d:"Three shelves joined with dado joints."},{id:"p3",t:"Walnut coffee table",by:"Madina S.",cat:"Table",mat:"Walnut",l:41,d:"Solid top with a hand-cut apron."},{id:"p4",t:"Birch kids chair",by:"Timur B.",cat:"Chair",mat:"Birch",l:12,d:"Rounded edges and a water-based varnish."},{id:"p5",t:"Plywood storage cabinet",by:"Aruzhan T.",cat:"Cabinet",mat:"Plywood",l:9,d:"Box carcass with two doors."},{id:"p6",t:"Oak bookshelf",by:"Nurlan E.",cat:"Shelf",mat:"Oak",l:30,d:"Five fixed shelves and a plywood back."}];
const MC={Oak:"#B08A57",Walnut:"#4a3626",Pine:"#D9B97E",Birch:"#E4CDA0",Plywood:"#C9A56B","Natural wood":"#A77A4E",MDF:"#9c7e5c",Veneer:"#8a5a35",Particleboard:"#C7A47A"};
const CATS=["Stool","Shelf","Table","Chair","Cabinet"];
const allP=()=>LS.g("proj",[]).concat(P0);
function art(c,m){const f=MC[m]||"#A77A4E",r=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;let s;
if(c=="Stool")s=r(40,40,80,10)+r(48,50,8,45)+r(104,50,8,45);else if(c=="Shelf")s=r(40,15,6,80)+r(114,15,6,80)+r(40,15,80,6)+r(40,50,80,5)+r(40,89,80,6);else if(c=="Table")s=r(25,35,110,10)+r(35,45,8,50)+r(117,45,8,50);else if(c=="Chair")s=r(45,12,8,43)+r(45,12,50,6)+r(45,55,60,8)+r(45,63,8,32)+r(97,63,8,32);else s=r(40,20,80,75)+'<rect x="43" y="23" width="35" height="69" fill="none" stroke="#20201E" stroke-width="1.5"/><rect x="82" y="23" width="35" height="69" fill="none" stroke="#20201E" stroke-width="1.5"/>';
return `<svg viewBox="0 0 160 110" role="img" aria-label="${E(c)} illustration"><rect width="160" height="110" fill="#E9DFD0"/><rect y="95" width="160" height="15" fill="#d8ccb9"/>${s}</svg>`}
function homeProj(){if(window.WC&&window.WC.homeGallery)return window.WC.homeGallery();const el=$("hp");if(!el)return;el.innerHTML='<div class="grid3" style="margin-top:0">'+allP().slice(0,3).map(p=>`<a class="card pc" href="#gallery" style="text-decoration:none">${art(p.cat,p.mat)}<h3>${E(p.t)}</h3><p>by ${E(p.by)} · ${E(p.mat)}</p></a>`).join("")+"</div>"}
/* gallery */
R.gallery=()=>{const el=$("v-gallery"),L=LS.g("liked",[]);
if(RS.po){const p=allP().find(x=>x.id===RS.po);if(p){const lk=L.includes(p.id);el.innerHTML=`<button class="btn sm" id="gb">← All projects</button><div class="card pc" style="margin-top:16px;max-width:560px">${art(p.cat,p.mat)}<h2>${E(p.t)}</h2><p>by ${E(p.by)} · ${E(p.cat)} · ${E(p.mat)}</p><p style="color:var(--fg)">${E(p.d)}</p><button class="pbtn" id="gl" aria-pressed="${lk}">♥ ${p.l+(lk?1:0)}</button></div>`;
$("gb").onclick=()=>{RS.po=null;R.gallery()};$("gl").onclick=()=>{tl(p.id);R.gallery()};return}}
el.innerHTML=`<div class="row"><div><label for="gc">Санаты</label><select id="gc"><option value="">All</option>${CATS.map(c=>`<option ${c==RS.gc?"selected":""}>${c}</option>`).join("")}</select></div><div><label for="gm">Материалы</label><select id="gm"><option value="">All</option>${Object.keys(MC).map(c=>`<option ${c==RS.gm?"selected":""}>${c}</option>`).join("")}</select></div><div><label for="gso">Sort</label><select id="gso"><option value="n">Newest first</option><option value="l" ${RS.gs=="l"?"selected":""}>Most liked</option></select></div><a class="btn" href="#account">Publish yours</a></div><div class="grid3" id="gg"></div>`;
const draw=()=>{const Lk=LS.g("liked",[]);let r=allP().filter(p=>(!RS.gc||p.cat===RS.gc)&&(!RS.gm||p.mat===RS.gm));const n=p=>p.l+(Lk.includes(p.id)?1:0);if(RS.gs=="l")r=r.slice().sort((a,b)=>n(b)-n(a));
$("gg").innerHTML=r.length?r.map(p=>`<div class="card pc">${art(p.cat,p.mat)}<h3>${E(p.t)}</h3><p>by ${E(p.by)} · ${E(p.cat)} · ${E(p.mat)}</p><button class="btn sm go" data-id="${p.id}">Open</button> <button class="pbtn gl" data-id="${p.id}" aria-pressed="${Lk.includes(p.id)}">♥ ${n(p)}</button></div>`).join(""):'<p class="lead">No projects match these filters.</p>'};draw();
$("gc").onchange=e=>{RS.gc=e.target.value;draw()};$("gm").onchange=e=>{RS.gm=e.target.value;draw()};$("gso").onchange=e=>{RS.gs=e.target.value;draw()};
$("gg").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.classList.contains("go")){RS.po=b.dataset.id;R.gallery()}else{tl(b.dataset.id);draw()}}};
function tl(id){const L=LS.g("liked",[]),i=L.indexOf(id);i<0?L.push(id):L.splice(i,1);LS.s("liked",L)}
/* community */
const PE0=[{id:"u1",n:"Aigerim K.",sp:"Stools and chairs",bio:"Second-year student. I like hand tools and oak.",f:58},{id:"u2",n:"Daniyar M.",sp:"Joinery",bio:"Learning dovetails and wedged tenons.",f:44},{id:"u3",n:"Madina S.",sp:"Tables",bio:"Walnut tables and oil finishes.",f:91},{id:"u4",n:"Timur B.",sp:"Kids furniture",bio:"Rounded edges and safe finishes.",f:23},{id:"u5",n:"Aruzhan T.",sp:"Cabinets",bio:"Plywood boxes and hidden hardware.",f:36},{id:"u6",n:"Nurlan E.",sp:"Shelving",bio:"Bookshelves that carry real weight.",f:67}];
const people=()=>{const a=acct();return PE0.concat(a?[{id:"me",n:a.name,sp:a.sp||"Maker",bio:a.bio||"New member.",f:0,me:1}]:[])};
const ini=n=>n.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
R.community=()=>{const el=$("v-community"),F=LS.g("follow",[]),P=people();
const fol=(p,G=F)=>p.me?"":`<button class="pbtn fb" data-id="${p.id}" aria-pressed="${G.includes(p.id)}">${G.includes(p.id)?"Following":"Follow"}</button>`;
const cnt=p=>p.f+(F.includes(p.id)?1:0),np=p=>allP().filter(x=>x.by===p.n).length;
if(RS.cu){const p=P.find(x=>x.id===RS.cu);if(p){const pr=allP().filter(x=>x.by===p.n);
el.innerHTML=`<button class="btn sm" id="cb">← All makers</button><div class="card" style="margin-top:16px"><div class="mk"><div class="av">${E(ini(p.n))}</div><div><h2 style="margin:0">${E(p.n)}</h2><small>${E(p.sp)} · <span id="fc2">${cnt(p)}</span> followers · ${pr.length} projects</small></div></div><p>${E(p.bio)}</p>${fol(p)}</div><h3 style="margin-top:28px">Projects</h3>${pr.length?'<div class="grid3">'+pr.map(x=>`<a class="card pc" href="#gallery" data-p="${x.id}" style="text-decoration:none">${art(x.cat,x.mat)}<h3>${E(x.t)}</h3><p>${E(x.cat)} · ${E(x.mat)}</p></a>`).join("")+"</div>":'<p class="lead">No published projects yet.</p>'}`;
$("cb").onclick=()=>{RS.cu=null;R.community()};
el.onclick=e=>{const b=e.target.closest(".fb");if(b){tf(b.dataset.id);R.community()}}
return}}
el.innerHTML=`<div class="row"><div><label for="cs">Search makers</label><input id="cs" type="search" value="${E(RS.cs||"")}" placeholder="Name or specialty"></div></div><div class="tabs"><button class="pbtn" id="t1" aria-pressed="${!RS.cf}">All makers</button><button class="pbtn" id="t2" aria-pressed="${!!RS.cf}">Following (${F.length})</button></div><div class="grid3" id="cl"></div>`;
const draw=()=>{const F2=LS.g("follow",[]),s=(RS.cs||"").toLowerCase();const r=people().filter(p=>(!RS.cf||F2.includes(p.id))&&(p.n+" "+p.sp+" "+p.bio).toLowerCase().includes(s));
$("cl").innerHTML=r.length?r.map(p=>`<div class="card"><div class="mk"><div class="av">${E(ini(p.n))}</div><div><h3>${E(p.n)}${p.me?" (you)":""}</h3><small>${E(p.sp)}</small></div></div><p style="font-size:.92rem;color:var(--muted)">${E(p.bio)}</p><p style="font-size:.88rem"><b>${p.f+(F2.includes(p.id)?1:0)}</b> followers · <b>${np(p)}</b> projects</p><button class="btn sm cv" data-id="${p.id}">View profile</button> ${fol(p,F2)}</div>`).join(""):`<p class="lead">${RS.cf?"You are not following anyone who matches.":"No makers match your search."}</p>`};draw();
$("cs").oninput=e=>{RS.cs=e.target.value;draw()};
$("t1").onclick=()=>{RS.cf=0;R.community()};$("t2").onclick=()=>{RS.cf=1;R.community()};
$("cl").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.classList.contains("cv")){RS.cu=b.dataset.id;R.community()}else{tf(b.dataset.id);R.community()}}};
function tf(id){const F=LS.g("follow",[]),i=F.indexOf(id);i<0?F.push(id):F.splice(i,1);LS.s("follow",F);toast(i<0?"You follow this maker":"You unfollowed this maker")}
/* account */
R.account=()=>{const el=$("v-account"),a=acct();
if(!a){el.innerHTML='<div class="card" style="max-width:520px"><h2>Sign in to continue</h2><p>Log in or register to publish projects and keep your progress under your name.</p><p><a class="btn main" href="#login">Log in</a> <a class="btn" href="#register">Register</a></p></div>';return}
const wd=LS.g("wsdone",[]).filter(Boolean).length,mine=LS.g("proj",[]);
el.innerHTML=`<div class="grid3" style="margin-top:0"><div class="card"><b>${wd} / 5</b><br>шеберхана деңгейі өтілді</div><div class="card"><b>${mine.length}</b><br>жоба жарияланды</div><div class="card"><b>${LS.g("follow",[]).length}</b><br>шеберге жазылдыңыз</div></div>
<div class="row" style="align-items:start"><form id="ef" class="card"><h3>Профиль</h3><label for="en">Аты-жөні</label><input id="en" required value="${E(a.name)}"><label for="es">Мамандығы немесе курсы</label><input id="es" value="${E(a.sp)}"><label for="eb">Өзіңіз туралы</label><textarea id="eb" rows="3">${E(a.bio)}</textarea><p style="margin-top:12px"><button class="btn main" type="submit">Сақтау</button> <button class="btn" type="button" id="so">Шығу</button></p><p class="small">${E(a.email)}</p></form>
<form id="pf" class="card"><h3>Жоба жариялау</h3><label for="pt">Жоба атауы</label><input id="pt" required maxlength="60"><div class="row"><div><label for="pc">Санаты</label><select id="pc">${CATS.map(c=>`<option value="${c}">${({Stool:"Табурет",Shelf:"Сөре",Table:"Үстел",Chair:"Орындық",Cabinet:"Шкаф"})[c]}</option>`).join("")}</select></div><div><label for="pm">Материалы</label><select id="pm">${Object.keys(MC).map(c=>`<option>${c}</option>`).join("")}</select></div></div><label for="pd">Сипаттамасы</label><textarea id="pd" rows="3" maxlength="200"></textarea><p style="margin-top:12px"><button class="btn main" type="submit">Жариялау</button></p></form></div>
<h3 style="margin-top:28px">Менің жобаларым</h3><div class="grid3" id="mp">${mine.length?mine.map(p=>`<div class="card pc">${art(p.cat,p.mat)}<h3>${E(p.t)}</h3><p>${E(p.cat)} · ${E(p.mat)}</p><button class="btn sm dp" data-id="${p.id}">Өшіру</button></div>`).join(""):'<p class="lead">Әзірге жарияланған жоба жоқ.</p>'}</div>`;
$("ef").onsubmit=e=>{e.preventDefault();const old=a.name;a.name=$("en").value.trim();a.sp=$("es").value.trim();a.bio=$("eb").value.trim();LS.s("acct",a);LS.s("users",LS.g("users",[]).map(u=>u.email===a.email?Object.assign(u,{name:a.name,sp:a.sp,bio:a.bio}):u));LS.s("proj",LS.g("proj",[]).map(p=>p.by===old?Object.assign(p,{by:a.name}):p));toast("Профиль сақталды");R.account()};
$("so").onclick=()=>{LS.s("acct",null);R.account()};
$("pf").onsubmit=e=>{e.preventDefault();const L=LS.g("proj",[]);L.unshift({id:"m"+Date.now(),t:$("pt").value.trim(),by:a.name,cat:$("pc").value,mat:$("pm").value,l:0,d:$("pd").value.trim()||"Сипаттама жоқ."});LS.s("proj",L);toast("Жоба галереяға жарияланды");R.account()};
$("mp").onclick=e=>{const b=e.target.closest(".dp");if(b){LS.s("proj",LS.g("proj",[]).filter(p=>p.id!==b.dataset.id));R.account()}}};

R.about=()=>{$("v-about").innerHTML=`<div class="grid3" style="margin-top:0"><div class="card"><h3>What it is</h3><p>WOODCRAFT is an interactive learning platform for woodworking: a quiz, a project gallery, a community and a first-person 3D workshop game. It is not a shop.</p></div><div class="card"><h3>Mission</h3><p>Make practical furniture-making knowledge easy to reach, and let learners practice every step safely before they pick up a real tool.</p></div><div class="card"><h3>How it works</h3><p>Practice furniture making in the 3D workshop, then publish what you made and follow other makers.</p></div><div class="card"><h3>3D game</h3><p>Five levels from a stool to a kitchen unit. You cut, sand, place, fasten and finish every part yourself.</p></div></div><p class="small">All data is stored in this browser only. There is no server and no cross-device sync.</p>`};
const FAQ=[["Registration","Open Register, enter your name, email and a password of 6 or more characters. The account is a local demo stored in this browser."],["Login","Use the same email and password. If you cleared browser data you must register again."],["Materials and tools","The Materials and Tools sections on the home page describe each material and the tools you meet in the workshop."],["Publishing projects","Log in, open Personal Account and use Publish a project. It appears in the gallery."],["Community features","Search makers, open a profile and press Follow. Follows persist after a refresh."],["Profile settings","Edit your name, specialty and bio in Personal Account."],["3D Workshop","Open 3D Workshop, choose a level and follow the task list on the left."],["Game controls","W A S D move, mouse looks, E or F picks up and places, hold E to cut, sand, fasten and finish, 1 to 5 or the mouse wheel selects an inventory slot, G puts down, Esc pauses."],["Saving progress","Level progress saves automatically in this browser. Levels unlock in order."]];
R.help=()=>{$("v-help").innerHTML=FAQ.map(f=>`<details class="card" style="margin-bottom:10px"><summary><b>${f[0]}</b></summary><p style="margin-top:10px">${f[1]}</p></details>`).join("")};
async function hp(p,s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
const em=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
R.register=()=>{$("v-register").innerHTML=`<form id="rf" class="card" style="max-width:480px" novalidate><label for="rn">Full name</label><input id="rn" autocomplete="name"><label for="re">Email</label><input id="re" type="email" autocomplete="email"><label for="rp">Password</label><input id="rp" type="password" autocomplete="new-password"><label for="rc">Confirm password</label><input id="rc" type="password" autocomplete="new-password"><p id="rr" role="alert" class="bad"></p><button class="btn main" type="submit">Create account</button><p class="small">Already registered? <a href="#login">Log in</a>. Local demo: passwords are salted and hashed in this browser, but this is not secure server authentication.</p></form>`;
$("rf").onsubmit=async e=>{e.preventDefault();const v=i=>$(i).value.trim(),er=t=>($("rr").textContent=t,0);if(!(window.crypto&&crypto.subtle))return er("Сайтты localhost арқылы ашыңыз.");if(v("rn").length<2)return er("Enter your full name.");if(!em.test(v("re")))return er("Пошта мекенжайын дұрыс жазыңыз.");if($("rp").value.length<6)return er("Password needs at least 6 characters.");if($("rp").value!==$("rc").value)return er("Passwords do not match.");
const U=LS.g("users",[]);if(U.some(u=>u.email===v("re").toLowerCase()))return er("This email is already registered.");const salt=Math.random().toString(36).slice(2),hash=await hp($("rp").value,salt),u={email:v("re").toLowerCase(),name:v("rn"),salt,hash,sp:"",bio:""};U.push(u);LS.s("users",U);LS.s("acct",{name:u.name,email:u.email,sp:"",bio:""});toast("Account created");location.hash="account"}};
R.login=()=>{$("v-login").innerHTML=`<form id="lf" class="card" style="max-width:480px" novalidate><label for="le">Электрондық пошта</label><input id="le" type="email" autocomplete="email"><label for="lp">Құпиясөз</label><input id="lp" type="password" autocomplete="current-password"><p id="lr2" role="alert" class="bad"></p><button class="btn main" type="submit">Кіру</button><p class="small">Тіркелгіңіз жоқ па? <a href="#register">Тіркелу</a>.</p></form>`;
$("lf").onsubmit=async e=>{e.preventDefault();const er=t=>($("lr2").textContent=t,0),m=$("le").value.trim().toLowerCase();if(!(window.crypto&&crypto.subtle))return er("Сайтты localhost арқылы ашыңыз.");if(!em.test(m))return er("Пошта мекенжайын дұрыс жазыңыз.");if(!$("lp").value)return er("Құпиясөзді енгізіңіз.");const u=LS.g("users",[]).find(x=>x.email===m);if(!u||u.hash!==await hp($("lp").value,u.salt))return er("Пошта немесе құпиясөз қате.");LS.s("acct",{name:u.name,email:u.email,sp:u.sp||"",bio:u.bio||""});toast("Қош келдіңіз, "+u.name);location.hash="account"}};
/* contact */
R.contact=()=>{const el=$("v-contact"),n=LS.g("msgs",[]).length;
el.innerHTML=`<div class="row" style="align-items:start"><form id="cf" class="card" style="flex:2" novalidate><label for="cn">Name</label><input id="cn" required><label for="ce">Email</label><input id="ce" type="email" required><label for="ct">Topic</label><select id="ct"><option>Course question</option><option>Workshop simulator</option><option>Report a problem</option><option>Other</option></select><label for="cm">Message</label><textarea id="cm" rows="5" required></textarea><p id="cr" role="alert" class="bad"></p><button class="btn main" type="submit">Send message</button></form><div class="card"><h3>Department</h3><p>${E(CFG.address)}</p>${CFG.email?`<p>Email: <a href="mailto:${E(CFG.email)}">${E(CFG.email)}</a></p>`:""}${CFG.phone?`<p>Phone: ${E(CFG.phone)}</p>`:""}<p class="small" id="mc">${n} message${n==1?"":"s"} saved in this browser.</p></div></div>`;
$("cf").onsubmit=e=>{e.preventDefault();const v=id=>$(id).value.trim(),err=$("cr");err.textContent="";
if(!v("cn"))return err.textContent="Please enter your name.";if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("ce")))return err.textContent="Please enter a valid email address.";if(v("cm").length<10)return err.textContent="The message needs at least 10 characters.";
const L=LS.g("msgs",[]);L.push({n:v("cn"),e:v("ce"),t:v("ct"),m:v("cm"),at:Date.now()});LS.s("msgs",L);
if(CFG.email)location.href=`mailto:${CFG.email}?subject=${encodeURIComponent(v("ct"))}&body=${encodeURIComponent(v("cm"))}`;
$("cf").reset();err.className="ok";err.textContent="Thank you. Your message was saved.";$("mc").textContent=L.length+" message"+(L.length==1?"":"s")+" saved in this browser."}};
/* legal */
R.privacy=()=>{$("v-privacy").innerHTML=`<div class="card" style="max-width:760px"><h3>What is stored</h3><p>Your profile, workshop progress, plans, questions, projects, follows and contact messages are stored in your own browser (local storage). They are not sent to a server.</p><h3>Who can see it</h3><p>Only people using the same browser profile. Clearing site data removes everything.</p><h3>Cookies and tracking</h3><p>The site sets no tracking cookies. Fonts are loaded from Google Fonts.</p><h3>Your choices</h3><p>You can edit your profile, delete your published projects or sign out from Personal Account at any time.</p></div>`};
R.terms=()=>{$("v-terms").innerHTML=`<div class="card" style="max-width:760px"><h3>Educational use</h3><p>WOODCRAFT is a learning platform. Nothing on it is for sale. Real machines are dangerous: the 3D workshop is practice, not a replacement for supervised training.</p><h3>Your content</h3><p>Only publish projects and questions that you made or wrote yourself, and keep them respectful.</p><h3>Community conduct</h3><p>No harassment, spam or unsafe advice. The department may remove content that breaks these rules.</p></div>`};
const fc=$("fc");if(fc&&CFG.email)fc.innerHTML=`<a href="mailto:${E(CFG.email)}">${E(CFG.email)}</a>`;
window.WC={route,LS,RS,R};
/* ===== 3D workshop game ===== */
const LV=[
{n:"Орындық",h:"Отырғыш пен төрт аяқ.",p:[["Отырғыш",.5,.06,.5,0,.5,0],["1-аяқ",.07,.47,.07,-.2,.235,-.2],["2-аяқ",.07,.47,.07,.2,.235,-.2],["3-аяқ",.07,.47,.07,-.2,.235,.2],["4-аяқ",.07,.47,.07,.2,.235,.2]]},
{n:"Үстел",h:"Үстел беті мен төрт аяқ.",p:[["Үстел беті",.9,.05,.55,0,.45,0],["1-аяқ",.06,.42,.06,-.38,.21,-.2],["2-аяқ",.06,.42,.06,.38,.21,-.2],["3-аяқ",.06,.42,.06,-.38,.21,.2],["4-аяқ",.06,.42,.06,.38,.21,.2]]},
{n:"Кітап сөресі",h:"Екі бүйір мен үш сөре.",p:[["Сол бүйір",.04,1.1,.3,-.38,.55,0],["Оң бүйір",.04,1.1,.3,.38,.55,0],["Төменгі сөре",.72,.04,.3,0,.1,0],["Ортаңғы сөре",.72,.04,.3,0,.55,0],["Жоғарғы сөре",.72,.04,.3,0,1.08,0]]},
{n:"Шкаф",h:"Қаңқа, сөре, екі есік пен тұтқалар.",p:[["Сол бүйір",.04,.9,.35,-.37,.45,0],["Оң бүйір",.04,.9,.35,.37,.45,0],["Үстіңгі панель",.7,.04,.35,0,.88,0],["Астыңғы панель",.7,.04,.35,0,.04,0],["Сөре",.7,.04,.35,0,.45,0],["Сол есік",.34,.8,.02,-.175,.45,.19],["Оң есік",.34,.8,.02,.175,.45,.19],["1-тұтқа",.02,.14,.03,-.03,.45,.215],["2-тұтқа",.02,.14,.03,.03,.45,.215]]},
{n:"Ас үй тумбасы",h:"Үстел беті, сөресі, есігі бар тумба.",p:[["Сол бүйір",.04,.85,.55,-.4,.425,0],["Оң бүйір",.04,.85,.55,.4,.425,0],["Түбі",.76,.04,.55,0,.1,0],["Сөре",.76,.04,.55,0,.45,0],["Столешница",.9,.04,.6,0,.87,.02],["Сол есік",.37,.7,.02,-.19,.45,.285],["Оң есік",.37,.7,.02,.19,.45,.285],["1-тұтқа",.02,.14,.03,-.03,.5,.31],["2-тұтқа",.02,.14,.03,.03,.5,.31]]}
].map(l=>({n:l.n,h:l.h,p:l.p.map(x=>({n:x[0],d:[x[1],x[2],x[3]],s:[x[4],x[5],x[6]]}))}));
const STN=["өңделмеген","кесілген","тегістелген","орнатылған"],COL=[0xc8b48b,0xd9ad6c,0xbf8a50,0xbf8a50];
const BOX=[[-7.4,-5.6,-2.2,2.2],[-2.2,.2,-5.6,-4.2],[1.3,3.7,-5.6,-4.2],[3.7,5.3,1,2],[-2.2,.2,3.9,5.4]];
const GL={keys:{},yaw:0,pitch:0,px:0,pz:3,prog:0,t:0,menu:true,parts:[],tools:[],inv:[null,null,null,null,null],sel:0,sens:1,q:"Medium"};Object.defineProperty(GL,"held",{get(){return GL.inv[GL.sel]},set(v){GL.inv[GL.sel]=v;hot()}});
const fmt=t=>Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0");
function gInit(){
if(GL.r)return true;
let r;try{r=new THREE.WebGLRenderer({antialias:true})}catch(e){return false}
GL.r=r;r.shadowMap.enabled=true;r.setClearColor(0x2a2018);
const box=$("gbox");box.insertBefore(r.domElement,box.firstChild);
const sc=GL.sc=new THREE.Scene();sc.fog=new THREE.Fog(0x2a2018,12,28);
const cam=GL.cam=new THREE.PerspectiveCamera(70,1,.05,60);cam.rotation.order="YXZ";sc.add(cam);
sc.add(new THREE.HemisphereLight(0xfff1dc,0x3a2a1c,.8));
const sun=new THREE.DirectionalLight(0xffe2b8,.75);sun.position.set(4,9,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
const sh=sun.shadow.camera;sh.left=-10;sh.right=10;sh.top=10;sh.bottom=-10;sc.add(sun);
const mat=(c,rg)=>new THREE.MeshStandardMaterial({color:c,roughness:rg==null?.8:rg});
const B=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;sc.add(m);return m};
GL.mat=mat;GL.B=B;
const cv=document.createElement("canvas");cv.width=cv.height=256;const g=cv.getContext("2d");
for(let i=0;i<8;i++){g.fillStyle=i%2?"#8a6a47":"#957350";g.fillRect(0,i*32,256,32);g.fillStyle="rgba(0,0,0,.25)";g.fillRect(0,i*32,256,2)}
const tx=new THREE.CanvasTexture(cv);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(8,6);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(16,12),new THREE.MeshStandardMaterial({map:tx,roughness:.9}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
[[16,4,.2,0,2,-6],[16,4,.2,0,2,6],[.2,4,12,-8,2,0],[.2,4,12,8,2,0]].forEach(w=>{const m=B(w[0],w[1],w[2],0xE9DFD0,w[3],w[4],w[5]);m.castShadow=false});
B(16,.2,12,0x38291F,0,4,0).castShadow=false;[-3.5,3.5].forEach(x=>{B(1.95,1.45,.04,0x38291F,x,2.2,-5.9).castShadow=false;const w=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.3),new THREE.MeshBasicMaterial({color:0xcfe8ff}));w.position.set(x,2.2,-5.87);sc.add(w)});
for(let x=-6;x<=6;x+=4)B(.25,.3,12,0x2b1f16,x,3.8,0).castShadow=false;
const lab=(t,x,y,z)=>{const c=document.createElement("canvas");c.width=256;c.height=64;const k=c.getContext("2d");k.fillStyle="rgba(32,32,30,.78)";k.fillRect(0,0,256,64);k.fillStyle="#F7F4EE";k.font="bold 26px sans-serif";k.textAlign="center";k.fillText(t,128,42);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(1.5,.375,1);s.position.set(x,y,z);sc.add(s)};
/* lumber rack */
B(1.6,.1,4,0x38291F,-6.6,.85,0);[-1.8,1.8].forEach(z=>[-7.3,-5.9].forEach(x=>B(.1,.85,.1,0x2b1f16,x,.42,z)));lab("Тақтай сөресі",-6.6,2,0);
/* saw */
B(2.2,.9,1.2,0x38291F,-1,.45,-4.9);B(.5,.35,.5,0x60646a,-1,1.07,-4.9);
const bl=GL.blade=new THREE.Mesh((()=>{const q=new THREE.CylinderGeometry(.24,.24,.025,24);q.rotateX(Math.PI/2);return q})(),mat(0xb9bec4,.3));bl.position.set(-1,1.12,-4.62);bl.castShadow=true;
const tooth=new THREE.Mesh(new THREE.BoxGeometry(.46,.03,.03),mat(0x333333));bl.add(tooth);sc.add(bl);lab("Дискілі ара",-1,2.1,-4.9);
/* sander */
B(2.4,.9,1.2,0x38291F,2.5,.45,-4.9);const bt=GL.belt=B(.9,.1,.28,0x222222,2.5,.97,-4.75);B(.1,.14,.3,0x777777,2.05,.97,-4.75);B(.1,.14,.3,0x777777,2.95,.97,-4.75);lab("Таспалы тегістегіш",2.5,2.1,-4.9);
/* assembly table */
B(1.6,.1,1,0xA77A4E,4.5,.8,1.5);[[-.7,-.4],[.7,-.4],[-.7,.4],[.7,.4]].forEach(o=>B(.1,.75,.1,0x38291F,4.5+o[0],.375,1.5+o[1]));lab("Құрастыру үстелі",4.5,2.2,1.5);
/* finishing bench */
B(2.4,.9,1.2,0x38291F,-1,.45,4.7);[-1.6,-.6,.4].forEach(x=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.2,14),mat(0xB78A5A,.4));c.position.set(x,1,4.9);c.castShadow=true;sc.add(c)});lab("Бояу үстелі",-1,2.1,4.7);
/* inspection board */
B(.1,1.2,1.6,0x20201E,7.85,1.6,1.5);GL.lamp=B(.06,.2,.2,0xb0452f,7.77,1.95,1.5);lab("Сапа бақылауы",7.2,2.6,1.5);
/* tools */
const tool=(id,nm,col,home,make)=>{const m=make();m.position.copy(home);sc.add(m);GL.tools.push({id,n:nm,mesh:m,home:home.clone()})};
const part=(g,geo,c,x,y)=>{const m=new THREE.Mesh(geo,mat(c,.4));m.position.set(x,y,0);g.add(m);return m},bx=(g,w,h,d,c,x,y)=>part(g,new THREE.BoxGeometry(w,h,d),c,x,y),rod=(g,r,l,c,x,y)=>{const m=part(g,new THREE.CylinderGeometry(r,r,l,14),c,x,y);m.rotation.z=Math.PI/2;return m};
tool("driver","бұрауыш",0,new THREE.Vector3(5.15,.95,1.85),()=>{const g=new THREE.Group();rod(g,.03,.13,0xb8402f,-.02,0);rod(g,.033,.04,0x1c1c1c,.01,0);rod(g,.018,.02,0xc3c8cd,.055,0);rod(g,.008,.14,0xc3c8cd,.135,0);bx(g,.02,.022,.005,0x777777,.21,0);return g});
tool("қылқалам","қылқалам",0,new THREE.Vector3(-.4,.95,4.9),()=>{const g=new THREE.Group();rod(g,.018,.16,0xc89a62,-.04,0);bx(g,.04,.045,.07,0xc3c8cd,.06,0);bx(g,.075,.035,.066,0x2b1f16,.115,0);return g});
GL.fur=new THREE.Group();GL.fur.position.set(4.5,.85,1.5);sc.add(GL.fur);
const rs=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
GL.rs=rs;GL.info=[];GL.dust=buildShop(sc,GL.info,BOX);if(window.ResizeObserver)new ResizeObserver(rs).observe(box);addEventListener("resize",rs);
r.domElement.addEventListener("click",()=>{if(!GL.menu&&!document.pointerLockElement){try{const p=r.domElement.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}}});
r.domElement.addEventListener("mousedown",e=>{if(e.button===0){if(document.pointerLockElement){GL.e=true;tap()}GL.drag=true}});
addEventListener("mouseup",()=>{GL.drag=false;if(document.pointerLockElement)GL.e=false});
addEventListener("mousemove",e=>{if(GL.menu||RS.v!=="game")return;if(document.pointerLockElement||GL.drag){GL.yaw-=e.movementX*.0026*GL.sens;GL.pitch=Math.max(-1,Math.min(1,GL.pitch-e.movementY*.0026*GL.sens))}});
addEventListener("keydown",e=>{if(RS.v!=="game"||GL.menu||!GL.r)return;if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;const c=e.code;
if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(c))e.preventDefault();GL.keys[c]=1;
if((c==="KeyE"||c==="KeyF")&&!e.repeat){GL.e=true;tap()}if(c==="KeyG")drop();if(/^Digit[1-5]$/.test(c))selSlot(+c[5]-1);if(c==="Escape")gMenu(false)});
addEventListener("keyup",e=>{GL.keys[e.code]=0;if(e.code==="KeyE"||e.code==="KeyF")GL.e=false});
box.addEventListener("wheel",e=>{if(GL.menu||RS.v!=="game")return;e.preventDefault();selSlot((GL.sel+(e.deltaY>0?1:4))%5)},{passive:false});document.addEventListener("pointerlockchange",()=>{if(!document.pointerLockElement&&GL.run&&!GL.menu&&RS.v==="game")gMenu(false)});GL.q=LS.g("wsq","Medium");GL.sens=LS.g("wss",1);GL.sun=sun;applyQ();hot();$("gmenu").onclick=()=>gMenu(false);$("greset").onclick=()=>gStart(GL.lv);touchUI(box,r);
return true}

/* Телефон / планшет: экрандағы басқару (сол жақ джойстик, оң жақты сүйреп қарау, E / G батырмалары, жылдам слоттар) */
function touchUI(box,r){
const T=matchMedia("(pointer:coarse)").matches||(navigator.maxTouchPoints>0&&!matchMedia("(pointer:fine)").matches)||/[?&]touch=1/.test(location.search);
if(!T)return;GL.touch=true;GL.jx=GL.jy=0;box.classList.add("touch");
const ui=document.createElement("div");ui.className="tui";
ui.innerHTML='<div class="tj"><i class="tjb"></i><i class="tjk"></i><span>жүру</span></div><div class="tbtn"><button type="button" class="tg">G<small>қою</small></button><button type="button" class="te">E<small>әрекет</small></button></div>';
box.appendChild(ui);
const tj=ui.querySelector(".tj"),bs=ui.querySelector(".tjb"),kn=ui.querySelector(".tjk"),R=46,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
let jid=null,ox=0,oy=0;
const jend=e=>{if(e.pointerId!==jid)return;jid=null;GL.jx=GL.jy=0;tj.classList.remove("on")};
tj.addEventListener("pointerdown",e=>{if(jid!=null)return;e.preventDefault();jid=e.pointerId;try{tj.setPointerCapture(jid)}catch(x){}const b=tj.getBoundingClientRect();ox=e.clientX;oy=e.clientY;bs.style.left=kn.style.left=(ox-b.left)+"px";bs.style.top=kn.style.top=(oy-b.top)+"px";kn.style.transform="translate(-50%,-50%)";tj.classList.add("on")});
tj.addEventListener("pointermove",e=>{if(e.pointerId!==jid)return;let dx=e.clientX-ox,dy=e.clientY-oy;const d=Math.hypot(dx,dy);if(d>R){dx*=R/d;dy*=R/d}kn.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`;const a=v=>Math.abs(v)<.14?0:v;GL.jx=a(dx/R);GL.jy=a(dy/R)});
tj.addEventListener("pointerup",jend);tj.addEventListener("pointercancel",jend);
const cv=r.domElement;cv.style.touchAction="none";let lid=null,lx=0,ly=0;
cv.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"||lid!=null||GL.menu)return;lid=e.pointerId;lx=e.clientX;ly=e.clientY;try{cv.setPointerCapture(lid)}catch(x){}});
cv.addEventListener("pointermove",e=>{if(e.pointerId!==lid||GL.menu)return;GL.yaw-=(e.clientX-lx)*.006*GL.sens;GL.pitch=cl(GL.pitch-(e.clientY-ly)*.006*GL.sens,-1,1);lx=e.clientX;ly=e.clientY});
const lend=e=>{if(e.pointerId===lid)lid=null};cv.addEventListener("pointerup",lend);cv.addEventListener("pointercancel",lend);
const te=ui.querySelector(".te"),tg=ui.querySelector(".tg");
te.addEventListener("pointerdown",e=>{e.preventDefault();try{te.setPointerCapture(e.pointerId)}catch(x){}if(GL.menu||!GL.run)return;GL.e=true;te.classList.add("on");tap()});
const eend=()=>{GL.e=false;te.classList.remove("on")};te.addEventListener("pointerup",eend);te.addEventListener("pointercancel",eend);
tg.addEventListener("pointerdown",e=>{e.preventDefault();drop()});
const gh=$("ghot");gh.addEventListener("click",e=>{const s=e.target.closest(".sl");if(!s||GL.menu)return;const i=[...gh.children].indexOf(s);if(i>=0)selSlot(i)});
}
function orient(p,held){const m=p.mesh,d=p.d,mx=d.indexOf(Math.max(...d));m.scale.set(1,1,1);m.scale.setComponent(mx,p.st===0?1.35:1);m.rotation.set(0,0,0);if(mx===1)m.rotation.z=Math.PI/2;else if(mx===2)m.rotation.y=Math.PI/2;p.ext=mx===1?d[0]:d[1];
if(held){m.position.set(.3,-.28,-.8);m.scale.multiplyScalar(.7)}}
function setCol(p){p.mesh.material.color.setHex(p.fin?0x7b4a27:COL[p.st]);p.mesh.material.roughness=p.fin?.35:.85}
function gStart(i){
if(!GL.r)return;if(GL.touch)goFull();GL.lv=i;const L=LV[i];
GL.parts.forEach(p=>{p.mesh.parent&&p.mesh.parent.remove(p.mesh)});GL.tools.forEach(o=>{o.mesh.parent&&o.mesh.parent.remove(o.mesh);o.mesh.position.copy(o.home);o.mesh.rotation.set(0,0,0);GL.sc.add(o.mesh)});
GL.fur.children.slice().forEach(c=>GL.fur.remove(c));
GL.parts=L.p.map((d,k)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(d.d[0],d.d[1],d.d[2]),GL.mat(COL[0]));m.castShadow=m.receiveShadow=true;
const p={d:d.d,def:d,mesh:m,st:0,fin:false,held:false,gh:null};orient(p);m.position.set(-6.6,.9+p.ext/2,-1.7+k*(3.4/Math.max(1,L.p.length-1)));GL.sc.add(m);setCol(p);
const gh=new THREE.Mesh(new THREE.BoxGeometry(d.d[0],d.d[1],d.d[2]),new THREE.MeshBasicMaterial({color:0xB78A5A,transparent:true,opacity:.2,depthWrite:false}));gh.position.set(...d.s);GL.fur.add(gh);p.gh=gh;return p});
GL.inv.fill(null);GL.sel=0;hot();GL.fast=false;GL.fin=false;GL.done=false;GL.t=0;GL.msg="";GL.prog=0;GL.e=false;GL.menu=false;GL.run=true;
GL.px=0;GL.pz=3;GL.yaw=0;GL.pitch=0;GL.lamp.material.color.setHex(0xb0452f);
$("gov").hidden=true;msg((i+1)+"-деңгей: "+L.n+(GL.touch?". Сол жақ джойстикпен жүріңіз, оң жақты сүйреп айналаға қараңыз.":". Айналаға қарау үшін экранды басыңыз."));hud()}
function msg(t){GL.msg=t;GL.mt=3.2}
function pose(h){if(h.k==="part")orient(h.p,true);else{h.o.mesh.position.set(.3,-.25,-.7);h.o.mesh.rotation.set(.3,.4,0)}}
const hm=h=>h.k==="part"?h.p.mesh:h.o.mesh;
function selSlot(i){GL.inv.forEach(h=>{if(h&&hm(h).parent===GL.cam)GL.cam.remove(hm(h))});GL.sel=i;const h=GL.inv[i];if(h){GL.cam.add(hm(h));pose(h)}hot()}
function hot(){const el=$("ghot");if(el)el.innerHTML=GL.inv.map((h,i)=>`<span class="sl${i===GL.sel?" on":""}">${h?(h.k==="part"?h.p.def.n:h.o.n):""}</span>`).join("")}
function applyQ(){GL.r.setPixelRatio(GL.q==="High"?Math.min(devicePixelRatio,2):1);GL.sun.castShadow=GL.q!=="Low"}
function take(o){const i=GL.inv.indexOf(null);if(i<0)return msg("Қол толы");const m=o.p?o.p.mesh:o.o.mesh;m.parent&&m.parent.remove(m);if(o.p)o.p.held=true;GL.inv[i]=o.p?{k:"part",p:o.p}:{k:"tool",o:o.o};selSlot(i);hud()}
function drop(){const h=GL.held;if(!h||GL.menu)return;GL.held=null;GL.cam.remove(h.k==="part"?h.p.mesh:h.o.mesh);
if(h.k==="tool"){h.o.mesh.position.copy(h.o.home);h.o.mesh.rotation.set(0,0,0);GL.sc.add(h.o.mesh);msg("Құрал орнына қайтарылды")}
else{const p=h.p;p.held=false;orient(p);const f=Math.max(-7.3,Math.min(7.3,GL.px-Math.sin(GL.yaw)*.9)),z=Math.max(-5.3,Math.min(5.3,GL.pz-Math.cos(GL.yaw)*.9));p.mesh.position.set(f,p.ext/2,z);GL.sc.add(p.mesh);msg(p.def.n+" қойылды")}
hud()}
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function plan(t){if(t.t==="info")return{m:t.n+": "+t.h};const H=GL.held,P=H&&H.k==="part"?H.p:null,all=GL.parts.every(p=>p.st===3);
if(t.t==="part"||t.t==="tool")return GL.inv.indexOf(null)<0?{m:"Қол толы. Бірдеңені қою үшін G басыңыз"}:{m:t.t==="part"?`E: ${t.p.def.n} алу (${STN[t.p.st]})`:`E: ${t.o.n} алу`,tap:()=>take(t)};
if(t.t==="saw"){if(!P)return{m:"Дискілі ара: өңделмеген тақтай әкеліңіз"};if(P.st>0)return{m:"Кесілген. Тегістегішке апарыңыз"};return{m:`E басып тұрыңыз: ${P.def.n} кесу`,hold:1.4,done:()=>{P.st=1;orient(P,true);setCol(P);msg(P.def.n+" кесілді");hud()}}}
if(t.t==="sander"){if(!P)return{m:"Тегістегіш: кесілген бөлшек әкеліңіз"};if(P.st===0)return{m:"Алдымен арамен кесіңіз"};if(P.st>1)return{m:"Тегістелген. Құрастыру үстеліне қойыңыз"};return{m:`E басып тұрыңыз: ${P.def.n} тегістеу`,hold:1.8,done:()=>{P.st=2;setCol(P);msg(P.def.n+" тегістелді");hud()}}}
if(t.t==="table"){
if(P){if(P.st<2)return{m:P.st===0?"Алдымен кесіп, тегістеңіз":"Алдымен тегістеңіз"};return{m:`E: ${P.def.n} өз орнына қою`,tap:()=>{P.st=3;P.held=false;GL.held=null;GL.cam.remove(P.mesh);const m=P.mesh;m.scale.set(1,1,1);m.rotation.set(0,0,0);m.position.set(...P.def.s);GL.fur.add(m);P.gh.visible=false;setCol(P);msg(P.def.n+" орнатылды");hud()}}}
if(H&&H.o.id==="driver"){if(!all)return{m:"Алдымен барлық бөлшекті үстелге қойыңыз"};if(GL.fast)return{m:"Бекітілген. Қылқаламды алыңыз"};return{m:"E басып тұрыңыз: шуруппен бекіту",hold:2,done:()=>{GL.fast=true;GL.parts.forEach(p=>{const s=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.006,8),GL.mat(0xB78A5A,.3));s.rotation.x=Math.PI/2;s.position.set(p.def.s[0],p.def.s[1],p.def.s[2]+p.d[2]/2+.003);GL.fur.add(s)});msg("Бекітілді. Енді қылқаламмен бояңыз");hud()}}}
if(H&&H.o.id==="қылқалам"){if(!GL.fast)return{m:"Алдымен жиһазды бекітіңіз"};if(GL.fin)return{m:"Боялған. Сапа бақылауына барыңыз"};return{m:"E басып тұрыңыз: бояу жағу",hold:2.5,done:()=>{GL.fin=true;GL.parts.forEach(p=>{p.fin=true;setCol(p)});msg("Бояу жағылды. Жұмысты тексеріңіз");hud()}}}
return{m:all?"Құрастыру үстелі: бекіту үшін бұрауыш алыңыз":"Құрастыру үстелі: тегістелген бөлшектерді қойыңыз"}}
if(t.t==="board"){if(!GL.fin)return{m:"Сапа бақылауы: алдымен жиһазды бояп бітіріңіз"};return{m:"E: тексеруге тапсыру",tap:gDone}}
return null}
function target(){const c=GL.cam,H=GL.held,d=V3(0,0,-1).applyEuler(c.rotation),pos=c.position;let best=null,bs=-9;
const cand=[];GL.parts.forEach(p=>{if(!p.held&&p.st<3)cand.push({t:"part",p,v:p.mesh.position})});GL.tools.forEach(o=>{if(!(H&&H.o===o))cand.push({t:"tool",o,v:o.mesh.position})});
cand.push({t:"saw",v:V3(-1,1,-4.9)},{t:"sander",v:V3(2.5,1,-4.9)},{t:"table",v:V3(4.5,1,1.5),w:1},{t:"board",v:V3(7.85,1.6,1.5),w:1});
cand.push(...(GL.info||[]));
for(const k of cand){const v=k.v.clone().sub(pos),L=v.length();if(L>(k.t==="part"||k.t==="tool"?2.6:3.3))continue;const dot=d.dot(v.divideScalar(L||1));if(dot<(L<1?.4:k.w?.78:.86))continue;const sc=dot-L*.05+(k.t==="part"||k.t==="tool"?.04:0)-(k.t==="info"?.08:0);if(sc>bs){bs=sc;best=k}}
return best}
function tap(){if(GL.menu||!GL.run)return;const t=GL.tg,p=t&&plan(t);if(p&&p.tap){GL.e=false;p.tap()}else if(p)msg(p.m)}
function hud(){$("gtasks").hidden=!GL.parts.length;const g=GL.parts,n=g.length,c=g.filter(p=>p.st>=1).length,s=g.filter(p=>p.st>=2).length,pl=g.filter(p=>p.st===3).length;
const T=[[`Барлық бөлшекті кесіңіз (${c}/${n})`,c===n],[`Барлығын тегістеңіз (${s}/${n})`,s===n],[`Бөлшектерді орнына қойыңыз (${pl}/${n})`,pl===n],["Бұрауышпен бекітіңіз",GL.fast],["Қылқаламмен бояңыз",GL.fin],["Сапа бақылауына тапсырыңыз",GL.done]];
$("gtasks").innerHTML=`<b>Тапсырмалар ${Math.round(T.filter(x=>x[1]).length/T.length*100)}%</b><ul>${T.map(x=>`<li class="${x[1]?"d":""}">${x[0]}</li>`).join("")}</ul>`}
function gDone(){GL.done=true;GL.run=false;GL.lamp.material.color.setHex(0x3f9d57);hud();const dn=LS.g("wsdone",[]),bt=LS.g("wsbest",{});dn[GL.lv]=true;for(let i=0;i<LV.length;i++)dn[i]=!!dn[i];LS.s("wsdone",dn);const nw=!bt[GL.lv]||GL.t<bt[GL.lv];if(nw){bt[GL.lv]=GL.t;LS.s("wsbest",bt)}gMenu(true,nw)}
function gMenu(done,nw){if(!GL.r)return;const dn=LS.g("wsdone",[]),bt=LS.g("wsbest",{}),ov=$("gov");GL.menu=true;GL.e=false;if(document.pointerLockElement)document.exitPointerLock();ov.hidden=false;
ov.innerHTML=`<div class="gcard"><h2>${done?"Деңгей аяқталды: "+LV[GL.lv].n:"Деңгей таңдаңыз"}</h2><p>${done?`Уақыт ${fmt(GL.t)}${nw?" (жаңа рекорд)":""}. ${GL.lv<LV.length-1?(GL.lv+2)+"-деңгей ашылды.":"Барлық деңгейден өттіңіз."}`:"Келесісін ашу үшін деңгейді аяқтаңыз."}</p><div class="lvl">${LV.map((l,i)=>{const o=i===0||dn[i-1];return `<button class="btn ${o?"main":""}" data-l="${i}" ${o?"":"disabled"}>${o?"":"Жабық: "}${i+1}-деңгей: ${l.n}${dn[i]?" ✓":""}<small>${l.h}${bt[i]?" Үздік "+fmt(bt[i]):""}</small></button>`}).join("")}</div>${!done&&GL.run?'<p style="margin-top:14px"><button class="btn" data-r="1">Жалғастыру</button></p>':""}<details style="margin-top:14px"><summary><b>Баптаулар</b></summary><label for="gq">Графика сапасы</label><select id="gq">${["Low","Medium","High"].map(q=>`<option ${q==GL.q?"selected":""}>${q}</option>`).join("")}</select><label for="gsn">Тышқан сезімталдығы</label><input id="gsn" type="range" min="0.4" max="2.5" step="0.1" value="${GL.sens}"><p class="small">W A S D жүру · тышқан: қарау · E/F әрекет · жұмыс үшін E басып тұру · 1-5 немесе дөңгелек: ұяшық · G қою · Esc кідірту</p></details></div>`;
ov.onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;goFull();if(b.dataset.r){ov.hidden=true;GL.menu=false}else gStart(+b.dataset.l)};ov.oninput=ov.onchange=e=>{if(e.target.id==="gsn"){GL.sens=+e.target.value;LS.s("wss",GL.sens)}if(e.target.id==="gq"){GL.q=e.target.value;LS.s("wsq",GL.q);applyQ()}}}
function hit(x,z){if(x<-7.65||x>7.65||z<-5.65||z>5.65)return true;return BOX.some(b=>x>b[0]-.3&&x<b[1]+.3&&z>b[2]-.3&&z<b[3]+.3)}
function gStep(dt){const k=GL.keys;
if(!GL.menu){if(k.ArrowLeft)GL.yaw+=1.8*dt;if(k.ArrowRight)GL.yaw-=1.8*dt;
const sp=(k.ShiftLeft||k.ShiftRight?5:3.2)*dt;let mx=(k.KeyD?1:0)-(k.KeyA?1:0),mz=(k.KeyS||k.ArrowDown?1:0)-(k.KeyW||k.ArrowUp?1:0);mx=Math.max(-1,Math.min(1,mx+(GL.jx||0)));mz=Math.max(-1,Math.min(1,mz+(GL.jy||0)));const s=Math.sin(GL.yaw),c=Math.cos(GL.yaw),dx=(mx*c+mz*s)*sp,dz=(-mx*s+mz*c)*sp;
if(!hit(GL.px+dx,GL.pz))GL.px+=dx;if(!hit(GL.px,GL.pz+dz))GL.pz+=dz;
if(GL.run)GL.t+=dt}
GL.cam.position.set(GL.px,1.6,GL.pz);GL.cam.rotation.set(GL.pitch,GL.yaw,0);GL.cam.updateMatrixWorld(true);
let pl=null;GL.tg=null;
if(!GL.menu&&GL.run){GL.tg=target();pl=GL.tg&&plan(GL.tg)}
const act=GL.e&&pl&&pl.hold;if(act){GL.prog+=dt/pl.hold;if(GL.prog>=1){GL.prog=0;GL.e=false;pl.done()}}else GL.prog=0;
GL.blade.rotation.z+=(act&&GL.tg&&GL.tg.t==="saw"?40:2)*dt;GL.belt.position.x=2.5+(act&&GL.tg&&GL.tg.t==="sander"?Math.sin(GL.t*90)*.01:0);
if(GL.mt>0)GL.mt-=dt;
GL.dust&&GL.dust(dt,act&&GL.tg&&(GL.tg.t==="saw"?[-1,1.15,-4.6]:GL.tg.t==="sander"?[2.5,1.05,-4.65]:null));
if(GL.held&&GL.held.k==="part"){GL.parts.forEach(p=>{if(p.st<3)p.gh.material.opacity=p===GL.held.p?.55:.2})}else GL.parts.forEach(p=>{if(p.st<3)p.gh.material.opacity=.2});
const pr=$("gprompt");if(pr){pr.textContent=GL.menu?"Бастау үшін деңгей таңдаңыз":GL.mt>1.7?GL.msg:pl?pl.m:GL.mt>0?GL.msg:((document.pointerLockElement||GL.touch)?"Тақтайға, құралға не станокқа қараңыз":"Тышқанмен қарау үшін экранды басыңыз")}
$("gpb").style.width=Math.round(GL.prog*100)+"%";
if(GL.lv!=null)$("ginfo").innerHTML=`<b>${GL.lv+1}-деңгей: ${LV[GL.lv].n}</b><br>${fmt(GL.t)}${GL.held?"<br>Қолыңызда: "+(GL.held.k==="part"?GL.held.p.def.n:GL.held.o.n):""}`;else $("ginfo").textContent=""}
function gLoop(ts){GL.raf=requestAnimationFrame(gLoop);const dt=Math.min(.05,(ts-(GL.last||ts))/1000);GL.last=ts;gStep(dt);GL.r.render(GL.sc,GL.cam)}
function goFull(){const x=$("gbox");if(document.fullscreenElement||x.classList.contains("full"))return;const css=()=>{x.classList.add("full");GL.rs()};if(x.requestFullscreen)x.requestFullscreen().catch(css);else css()}
function gStop(){const x=$("gbox");x&&x.classList.remove("full");if(document.fullscreenElement)document.exitFullscreen();if(GL.raf){cancelAnimationFrame(GL.raf);GL.raf=0}GL.last=0;GL.e=false;GL.keys={};if(document.pointerLockElement)document.exitPointerLock()}
R.game=()=>{if(!gInit()){$("gov").hidden=false;$("gov").innerHTML='<div class="gcard"><h2>3D is not available</h2><p>This browser could not start WebGL. Try a recent desktop version of Chrome, Edge, Firefox or Safari with hardware acceleration enabled.</p></div>';return}
GL.rs();if(!GL.raf)GL.raf=requestAnimationFrame(gLoop);if(GL.lv==null){GL.cam.position.set(0,1.6,3);hud();gMenu(false)}else if(GL.run&&!GL.menu){}else if(!GL.done&&GL.run)gMenu(false)};
window.WC.GL=GL;window.WC.gStart=gStart;window.WC.gStep=gStep;window.WC.LV=LV;
route();
})();
