// auto timers: the closed gate opens itself after 3 s; every page auto-advances (same as a tap) after 12 s,
// shown by the top-right ring filling one quadrant every 3 s. Any page change restarts the countdown.
const ring=$("#ring");let gtm,atm;
function armGate(){clearTimeout(gtm);if(!g.classList.contains("open"))gtm=setTimeout(()=>g.click(),3e3)}
function arm(){clearTimeout(atm);ring.classList.remove("run");if(!g.classList.contains("gone"))return;ring.offsetWidth;ring.classList.add("run");atm=setTimeout(()=>document.body.click(),12e3)}
const aio=new IntersectionObserver(a=>a.some(e=>e.isIntersecting)&&arm(),{rootMargin:"-50% 0px -50% 0px"});
pages.forEach(p=>aio.observe(p));
new MutationObserver(arm).observe(g,{attributes:true,attributeFilter:["class"]});
addEventListener("hashchange",armGate);armGate();arm();
