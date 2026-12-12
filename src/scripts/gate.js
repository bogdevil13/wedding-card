// index.html = closed gate (page locked); opening it goes to #home
let gt=[];const hero=()=>document.querySelectorAll("#home .rv");
function openGate(skip){if(g.classList.contains("open"))return;document.documentElement.classList.remove("lock");g.classList.add("open");
if(skip){g.classList.add("gone");hero().forEach(e=>e.classList.add("on"));return}
gt=[setTimeout(()=>g.classList.add("gone"),2300),...[...hero()].map((e,i)=>setTimeout(()=>e.classList.add("on"),1000+i*260))]}
function closeGate(){gt.forEach(clearTimeout);g.classList.remove("open","gone");hero().forEach(e=>e.classList.remove("on"));document.documentElement.classList.add("lock");scrollTo({top:0,behavior:"instant"})}
g.onclick=()=>{openGate();location.hash="home"};
