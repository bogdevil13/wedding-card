// index.html = closed gate (page locked); a tap, scroll or swipe forward opens it and goes to #home
let gt=[];const hero=()=>document.querySelectorAll("#home .rv"),unlock=()=>document.documentElement.classList.remove("lock");
function openGate(skip){if(g.classList.contains("open"))return;g.classList.add("open");
if(skip){unlock();g.classList.add("gone");hero().forEach(e=>e.classList.add("on"));return}
gt=[setTimeout(()=>{unlock();g.classList.add("gone")},2300),...[...hero()].map((e,i)=>setTimeout(()=>e.classList.add("on"),1000+i*260))]}
function closeGate(){gt.forEach(clearTimeout);g.classList.remove("open","gone");hero().forEach(e=>e.classList.remove("on"));document.documentElement.classList.add("lock");scrollTo({top:0,behavior:"instant"})}
const fwd=()=>{if(!g.classList.contains("open")){openGate();location.hash="home"}};
g.onclick=fwd;g.addEventListener("wheel",e=>e.deltaY>0&&fwd(),{passive:true});
let ty;g.addEventListener("touchstart",e=>ty=e.touches[0].clientY,{passive:true});g.addEventListener("touchend",e=>ty-e.changedTouches[0].clientY>30&&fwd());
addEventListener("keydown",e=>["ArrowDown","PageDown"," ","Enter"].includes(e.key)&&fwd());
