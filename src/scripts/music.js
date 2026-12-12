// background music (src/assets/music/sample1.mp3, embedded by the build); starts only when toggled
const mu=$("#mu"),au=$("#au");
mu.onclick=()=>au.paused?au.play():au.pause();
au.onplay=au.onpause=()=>mu.textContent=au.paused?"♪ MUSIC OFF":"♪ MUSIC ON";
