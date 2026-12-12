// #hash routing: every .pg is a page; no hash = closed gate; the URL hash follows the page in view
history.scrollRestoration="manual";
const pages=[...document.querySelectorAll(".pg")];let cur=pages[0];
const page=()=>{const p=document.getElementById(decodeURIComponent(location.hash.slice(1)));return p&&p.classList.contains("pg")?p:null};
function route(behavior){const p=page();if(!p)return closeGate();openGate(true);p.scrollIntoView({behavior})}
route("instant");addEventListener("hashchange",()=>route("smooth"));
const pio=new IntersectionObserver(a=>a.forEach(e=>{if(!e.isIntersecting)return;cur=e.target;g.classList.contains("open")&&location.hash!="#"+cur.id&&history.replaceState(null,"","#"+cur.id)}),{rootMargin:"-50% 0px -50% 0px"});
pages.forEach(p=>pio.observe(p));
// a tap anywhere on a page (except buttons/links) moves forward one page, same as scrolling
document.addEventListener("click",e=>{if(!g.classList.contains("gone")||e.target.closest("button,a"))return;(pages[pages.indexOf(cur)+1]||$("footer")).scrollIntoView({behavior:"smooth"})});
$("#logo").onclick=()=>$("#home").scrollIntoView({behavior:"smooth"});
