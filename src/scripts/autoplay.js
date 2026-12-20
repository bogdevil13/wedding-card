// auto timers: the closed gate opens itself after 3 s; every page auto-advances (same as a tap) after 12 s,
// shown by the top-right ring filling one quadrant every 3 s. Any page change restarts the countdown.
// Clicking the ring pauses/resumes the page countdown (stays paused across pages until clicked again).
const ring=$("#ring");let gtm,atm,t0,left=12e3,paused=0;
function armGate(){clearTimeout(gtm);if(!g.classList.contains("open"))gtm=setTimeout(()=>g.click(),3e3)}
const go=()=>document.body.click();
function arm(){clearTimeout(atm);ring.classList.remove("run");left=12e3;if(!g.classList.contains("gone"))return;ring.offsetWidth;ring.classList.add("run");t0=Date.now();if(!paused)atm=setTimeout(go,left)}
ring.onclick=e=>{e.stopPropagation();if(!ring.classList.contains("run"))return;paused=!paused;ring.classList.toggle("paused",!!paused);ring.setAttribute("aria-pressed",!!paused);
if(paused){clearTimeout(atm);left-=Date.now()-t0}else{t0=Date.now();atm=setTimeout(go,left)}};
ring.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();e.stopPropagation();ring.click()}};
const aio=new IntersectionObserver(a=>a.some(e=>e.isIntersecting)&&arm(),{rootMargin:"-50% 0px -50% 0px"});
pages.forEach(p=>aio.observe(p));
new MutationObserver(arm).observe(g,{attributes:true,attributeFilter:["class"]});
addEventListener("hashchange",armGate);armGate();arm();
