const S=["Design","Measurement","Material preparation","Cutting","Sanding","Assembly","Finishing","Quality inspection"];
const $=id=>document.getElementById(id);
$("st").innerHTML=S.map((s,i)=>`<li><i>${i+1}</i>${s}</li>`).join("");
let tt;function toast(t){const e=$("toast");e.textContent=t;e.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("show"),3200)}
const nav=$("nav"),bg=document.querySelector(".burger");
bg.onclick=()=>{const o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
nav.addEventListener("click",e=>{if(e.target.tagName=="A")nav.classList.remove("open")});
