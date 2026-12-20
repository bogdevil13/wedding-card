// #hash routing: every .pg is a page; no hash = closed gate; the URL hash follows the page in view
history.scrollRestoration="manual";
const pages=[...document.querySelectorAll(".pg")],last=pages.at(-1);let cur=pages[0],landed=0;
const page=()=>{const p=document.getElementById(decodeURIComponent(location.hash.slice(1)));return p&&p.classList.contains("pg")?p:null};
function route(behavior){const p=page();if(!p)return closeGate();openGate(true);p.scrollIntoView({behavior})}
route("instant");addEventListener("hashchange",()=>route("smooth"));
const pio=new IntersectionObserver(a=>a.forEach(e=>{if(!e.isIntersecting)return;cur=e.target;if(cur==last)landed=Date.now();g.classList.contains("open")&&location.hash!="#"+cur.id&&history.replaceState(null,"","#"+cur.id)}),{rootMargin:"-50% 0px -50% 0px"});
pages.forEach(p=>pio.observe(p));
// a tap anywhere on a page (except buttons/links) moves forward one page, same as scrolling; after the last page it loops back to / (closed gate, which opens itself again)
document.addEventListener("click",e=>{if(!g.classList.contains("gone")||e.target.closest("button,a"))return;const n=pages[pages.indexOf(cur)+1];n?n.scrollIntoView({behavior:"smooth"}):restart()});
const restart=()=>{history.pushState(null,"",location.pathname+location.search);closeGate();armGate()};
$("#up").onclick=()=>$("#home").scrollIntoView({behavior:"smooth"});
// scrolling, swiping or ↓/PageDown/Space past the end of the last page loops back to / ; only a gesture that STARTS after landing on the last page counts (scroll momentum that carried onto it is ignored)
const atEnd=()=>g.classList.contains("gone")&&cur==last&&innerHeight+scrollY>=document.documentElement.scrollHeight-4;
function loop(t){if(t<=landed||!atEnd())return;landed=Infinity;restart()}
let gs=0,lw=0;addEventListener("wheel",e=>{const n=Date.now();if(n-lw>200)gs=n;lw=n;e.deltaY>0&&loop(gs)},{passive:true});
let sy,st;addEventListener("touchstart",e=>{sy=e.touches[0].clientY;st=Date.now()},{passive:true});addEventListener("touchend",e=>sy-e.changedTouches[0].clientY>30&&loop(st),{passive:true});
addEventListener("keydown",e=>["ArrowDown","PageDown"," "].includes(e.key)&&!e.repeat&&loop(Date.now()));
