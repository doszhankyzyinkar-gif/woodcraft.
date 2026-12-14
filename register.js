/* Тіркелу беті (жергілікті демо) */
(()=>{
const {R,LS,route}=window.WC,$=i=>document.getElementById(i);
const hash=async(p,s)=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s+p)))].map(x=>x.toString(16).padStart(2,"0")).join("");
const inp=(id,label,type,ac)=>`<label for="${id}">${label}</label><input id="${id}" type="${type}" autocomplete="${ac}">`;
R.register=()=>{$("v-register").innerHTML=`<div class="ct">
<aside class="ct-side"><h2>Тіркелгіңізді ашыңыз</h2><p>Тіркелгеннен кейін:</p><ul><li>3D шеберханадағы нәтижелеріңізді жеке кабинеттен көресіз</li><li>өз жобаңызды галереяға жариялайсыз</li><li>шеберлерге жазыла аласыз</li></ul></aside>
<form class="ct-form" id="rf" novalidate>${inp("rn","Аты-жөніңіз","text","name")}${inp("re","Электрондық пошта","email","email")}
<label for="rk">Курс</label><select id="rk"><option>1-курс</option><option>2-курс</option><option>3-курс</option><option>4-курс</option></select>
<div class="ct-two"><div>${inp("rp","Құпиясөз","password","new-password")}</div><div>${inp("rc","Құпиясөзді қайталаңыз","password","new-password")}</div></div>
<label class="ct-show"><input type="checkbox" id="rs"> Құпиясөзді көрсету</label><p id="rr" role="alert" class="bad"></p>
<button class="btn main" type="submit">Тіркелу</button><p class="small">Тіркелгіңіз бар ма? <a href="#login">Кіру</a>. Демо нұсқа: деректер тек осы браузерде сақталады.</p></form></div>`;
$("rs").onchange=e=>["rp","rc"].forEach(k=>$(k).type=e.target.checked?"text":"password");
$("rf").onsubmit=async e=>{e.preventDefault();const say=t=>{$("rr").textContent=t},name=$("rn").value.trim(),email=$("re").value.trim().toLowerCase(),pw=$("rp").value;
if(name.length<2)return say("Аты-жөніңізді толық жазыңыз.");
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return say("Пошта мекенжайын дұрыс жазыңыз.");
if(pw.length<6)return say("Құпиясөз кемінде 6 таңбадан тұруы керек.");
if(pw!==$("rc").value)return say("Құпиясөздер сәйкес келмейді.");
if(!(window.crypto&&crypto.subtle))return say("Сайтты localhost арқылы ашыңыз.");
const U=LS.g("users",[]);if(U.some(u=>u.email===email))return say("Бұл пошта бұрын тіркелген.");
const salt=Math.random().toString(36).slice(2),sp=$("rk").value+" студенті";
U.push({email,name,salt,hash:await hash(pw,salt),sp,bio:""});LS.s("users",U);LS.s("acct",{name,email,sp,bio:""});location.hash="account"}};
route();
})();
