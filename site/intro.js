const audio=document.querySelector('#music'),start=document.querySelector('#start'),sound=document.querySelector('#sound');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas=document.querySelector('#fire'),ctx=canvas.getContext('2d');let particles=[],w,h,active=true;
function resize(){w=innerWidth;h=innerHeight;const d=1;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)}resize();addEventListener('resize',resize);
let rings=[],lastFrame=0,started=false;
// Pre-render the glow once rather than blurring every particle every frame.
const glow=document.createElement('canvas');glow.width=glow.height=48;
const g=glow.getContext('2d'),gradient=g.createRadialGradient(24,24,0,24,24,24);
gradient.addColorStop(0,'#d9ffff');gradient.addColorStop(.15,'#49caff');gradient.addColorStop(.4,'#147aff99');gradient.addColorStop(1,'#006aff00');
g.fillStyle=gradient;g.fillRect(0,0,48,48);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&started&&active&&!reduce){lastFrame=0;requestAnimationFrame(draw)}});

function burst(el){
 if(reduce)return;
 const r=el.getBoundingClientRect(),cx=r.left+r.width*.5,cy=r.top+r.height*.65;
 rings.push({x:cx,y:cy,r:20,life:1});
 for(let i=0;i<(w<600?32:60);i++){
  const angle=Math.random()*Math.PI*2,speed=3+Math.random()*17;
  particles.push({x:r.left+Math.random()*r.width,y:cy,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-5,life:1,size:Math.random()*5+1.5});
 }
 const beam=document.createElement('div');beam.className='impact-beam';beam.style.top=cy+'px';document.body.append(beam);setTimeout(()=>beam.remove(),850);
 document.querySelector('.aura').animate([{opacity:1},{opacity:.55},{opacity:1}],{duration:650});
}
function draw(time=0){
 if(!active||reduce||document.hidden||!started)return;
 if(time-lastFrame<32){requestAnimationFrame(draw);return}
 const dt=Math.min((time-lastFrame)/16.667||1,2);lastFrame=time;
 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
 if(started&&particles.length<65&&Math.random()<.4){particles.push({x:Math.random()*w,y:h+10,vx:(Math.random()-.5)*1.2,vy:-2-Math.random()*3,life:1,size:1+Math.random()*2,ambient:true})}
 for(const p of particles){
  const ox=p.x,oy=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.pow(.98,dt);p.vy*=Math.pow(.995,dt);p.life-=(p.ambient?.003:.013)*dt;if(p.life<=0)continue;
  ctx.globalAlpha=p.life*(p.ambient?.5:1);
  const size=(p.ambient?8:18)*p.life+p.size;
  ctx.drawImage(glow,p.x-size/2,p.y-size,size,size*2);

 }
 for(const r of rings){r.r+=18*dt;r.life-=.025*dt;if(r.life<=0)continue;ctx.globalAlpha=r.life*.65;ctx.strokeStyle='#5edaff';ctx.lineWidth=2*r.life;ctx.shadowBlur=0;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.28,0,0,Math.PI*2);ctx.stroke()}
 rings=rings.filter(r=>r.life>0);particles=particles.filter(p=>p.life>0);ctx.globalAlpha=1;ctx.shadowBlur=0;requestAnimationFrame(draw);
}
start.addEventListener('click',async()=>{start.disabled=true;started=true;requestAnimationFrame(draw);document.body.classList.add('playing');audio.currentTime=30;audio.volume=.65;try{await audio.play();sound.textContent='SOUND ON'}catch{sound.textContent='PLAY SOUND'}sound.hidden=false;document.querySelector('.gate').classList.add('gone');document.querySelectorAll('.line').forEach((el,i)=>{setTimeout(()=>{el.classList.add('land');setTimeout(()=>{el.classList.add('impact');burst(el);setTimeout(()=>el.classList.remove('impact'),650)},reduce?0:600)},i*850+150)});setTimeout(()=>{document.querySelector('.entry').classList.add('show');document.querySelector('.enter').focus({preventScroll:true})},2900)});
sound.addEventListener('click',async()=>{if(audio.paused){try{await audio.play();sound.textContent='SOUND ON'}catch{sound.textContent='PLAY SOUND'}}else{audio.muted=!audio.muted;sound.textContent=audio.muted?'SOUND OFF':'SOUND ON'}});
document.querySelectorAll('a[href]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();try{sessionStorage.setItem('jh-intro-seen','1')}catch{}document.body.classList.add('leaving');const fade=setInterval(()=>{audio.volume=Math.max(0,audio.volume-.07)},40);setTimeout(()=>{clearInterval(fade);audio.pause();active=false;location.href=a.href},500)}));
