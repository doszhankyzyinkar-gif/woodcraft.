/* Байланыс беті */
(()=>{
const {R,LS,route}=window.WC,$=i=>document.getElementById(i);
/* Нақты мәліметті осында жазыңыз: бос тұрса, сайтта көрсетілмейді */
const INFO={email:"",phone:"",address:""};
const T=["Кеңес Ердана Ғабитұлы","Дуанбеков Саят Нурболұлы","Матиев Арман Сайаралыұлы"];
R.contact=()=>{const i=[["Email",INFO.email],["Телефон",INFO.phone],["Мекенжай",INFO.address]].filter(x=>x[1]);
$("v-contact").innerHTML=`<div class="ct">
<aside class="ct-side"><h2>Бізбен байланысыңыз</h2><p>Оқу, жобалар немесе 3D шеберхана бойынша сұрағыңыз болса, жазыңыз.</p>
<dl><dt>Бөлім</dt><dd>Жиһаз өндірісі мамандығы</dd>${i.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join("")}</dl>
<h3>Шебер-оқытушылар</h3><ul>${T.map(n=>`<li>${n}</li>`).join("")}</ul></aside>
<form class="ct-form" id="cf" novalidate><div class="ct-two"><div><label for="cn">Аты-жөніңіз</label><input id="cn" autocomplete="name"></div><div><label for="ce">Электрондық пошта</label><input id="ce" type="email" autocomplete="email"></div></div>
<label for="ct">Тақырып</label><select id="ct"><option>Оқу бойынша сұрақ</option><option>3D шеберхана</option><option>Жоба жариялау</option><option>Қате туралы хабарлау</option></select>
<label for="cm">Хабарлама</label><textarea id="cm" rows="6"></textarea><p id="cr" role="status"></p>
<button class="btn main" type="submit">Жіберу</button><p class="small">Демо нұсқа: хабарлама тек осы браузерде сақталады, ешкімге жіберілмейді.</p></form></div>`;
$("cf").onsubmit=e=>{e.preventDefault();const v=k=>$(k).value.trim(),say=(t,c)=>{$("cr").textContent=t;$("cr").className=c};
if(!v("cn"))return say("Аты-жөніңізді жазыңыз.","bad");
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("ce")))return say("Пошта мекенжайын дұрыс жазыңыз.","bad");
if(v("cm").length<10)return say("Хабарлама кемінде 10 таңбадан тұруы керек.","bad");
const l=LS.g("msgs",[]);l.push({n:v("cn"),e:v("ce"),t:v("ct"),m:v("cm"),at:Date.now()});LS.s("msgs",l);e.target.reset();say("Хабарлама сақталды.","")}};
route();
})();
