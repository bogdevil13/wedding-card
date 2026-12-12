const rail=$("#rail"),dots=$("#dots");let cur=0;
$("#cal").innerHTML=DAYS.map((d,k)=>`<button class="tile${k?"":" a"}" data-k="${k}"><span class="lb">Jan</span><b>${WD[k][0]}</b><span class="lb" style="letter-spacing:.15em">${WD[k][1]}</span><div class="it" style="font-size:.85rem;line-height:1.2;margin-top:6px">${d.m}</div></button>`).join("");
function show(k){cur=k;let n=0;DAYS.slice(0,k).forEach(d=>n+=d.e.length);
rail.className="";rail.offsetWidth;rail.className="t";rail.scrollLeft=0;
rail.innerHTML=DAYS[k].e.map((e,j)=>`<article class="card" style="--b:var(${k?"--i4":"--i1"});--h:${e.h}"><div class="med dv">${DV[n+j]}</div><div class="lb">${e.tm}</div><h3 class="sc">${e.n}</h3><div class="it" style="color:var(--gold)">${e.s}</div><svg class="dvd"><use href="#dvd"/></svg><div class="ln">${e.l.map(x=>`<p>${x}</p>`).join("")}</div><div class="vn lb">${e.v?"❖ "+e.v:"Venue to be shared soon"}</div></article>`).join("");
dots.innerHTML=DAYS[k].e.map(()=>"<i></i>").join("");dots.children[0].className="a";
rail.querySelectorAll(".card").forEach(c=>io.observe(c))}
show(0);
document.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tile").forEach(x=>x.classList.remove("a"));b.classList.add("a");show(+b.dataset.k)});
const step=()=>rail.firstElementChild.offsetWidth+16;
$("#nx").onclick=()=>rail.scrollBy({left:step(),behavior:"smooth"});$("#pv").onclick=()=>rail.scrollBy({left:-step(),behavior:"smooth"});
rail.onscroll=()=>{const i=Math.round(rail.scrollLeft/step());[...dots.children].forEach((d,j)=>d.className=j==i?"a":"")};
