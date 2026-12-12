// soft ambient music (starts only when toggled, low volume)
let ctx,mg,on=false,iv;const mu=$("#mu");
mu.onclick=()=>{on=!on;mu.textContent=on?"♪ MUSIC ON":"♪ MUSIC OFF";
if(on){ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();mg=ctx.createGain();mg.gain.value=.05;mg.connect(ctx.destination);
[130.8,196].forEach(f=>{const o=ctx.createOscillator();o.frequency.value=f;o.type="sine";o.connect(mg);o.start();mg.o=(mg.o||[]).concat(o)});
const sc=[261.6,293.7,329.6,392,440,523.3];iv=setInterval(()=>{const o=ctx.createOscillator(),e=ctx.createGain();o.frequency.value=sc[Math.random()*6|0];e.gain.setValueAtTime(.12,ctx.currentTime);e.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+3);o.connect(e);e.connect(mg);o.start();o.stop(ctx.currentTime+3)},1800)}
else{clearInterval(iv);mg.o.forEach(o=>o.stop());mg.disconnect()}};
