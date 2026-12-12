const io=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting&&e.target.classList.add("on")),{threshold:.35});
document.querySelectorAll(".rv:not(#home .rv)").forEach(e=>io.observe(e));
