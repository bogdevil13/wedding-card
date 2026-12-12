// #hash routing: every .pg is a page; no hash = closed gate; the URL hash follows the page in view
history.scrollRestoration="manual";
const page=()=>{const p=document.getElementById(decodeURIComponent(location.hash.slice(1)));return p&&p.classList.contains("pg")?p:null};
function route(behavior){const p=page();if(!p)return closeGate();openGate(true);p.scrollIntoView({behavior})}
route("instant");addEventListener("hashchange",()=>route("smooth"));
const pio=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting&&g.classList.contains("open")&&location.hash!="#"+e.target.id&&history.replaceState(null,"","#"+e.target.id)),{rootMargin:"-50% 0px -50% 0px"});
document.querySelectorAll(".pg").forEach(p=>pio.observe(p));
$("#logo").onclick=()=>$("#home").scrollIntoView({behavior:"smooth"});
