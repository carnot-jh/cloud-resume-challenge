(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const stack = document.querySelector('.mag-photo-stack');
 const stackPhotos=[...document.querySelectorAll('.mag-photo-stack .mag-photo')];
 let centeredPhoto=null;
 function centerPhoto(photo){
  if(!stack || !photo)return;
  centeredPhoto=photo;
  photo.style.setProperty('--center-x',`${stack.clientWidth/2-photo.offsetLeft-photo.offsetWidth/2}px`);
  photo.style.setProperty('--center-y',`${stack.clientHeight/2-photo.offsetTop-photo.offsetHeight/2}px`);
  photo.style.setProperty('--center-scale',stack.clientWidth*.82/photo.offsetWidth);
  stackPhotos.forEach(item=>item.classList.toggle('is-centered',item===photo));
  stack.classList.add('has-centered-photo');
 }
 function resetPhotos(){centeredPhoto=null;stack.classList.remove('has-centered-photo');stackPhotos.forEach(photo=>photo.classList.remove('is-centered'));stack.style.setProperty('--mx',0);stack.style.setProperty('--my',0)}
 stackPhotos.forEach(photo=>{
  photo.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')centerPhoto(photo)});
  photo.addEventListener('focus',()=>centerPhoto(photo));
 });
 stack?.addEventListener('pointermove', e => { if(reduced.matches || centeredPhoto || e.pointerType !== 'mouse') return; const r=stack.getBoundingClientRect(); stack.style.setProperty('--mx', (e.clientX-r.left)/r.width-.5); stack.style.setProperty('--my',(e.clientY-r.top)/r.height-.5); });
 stack?.addEventListener('pointerleave',()=>{if(!stack.contains(document.activeElement))resetPhotos()});
 stack?.addEventListener('focusout',e=>{if(!stack.contains(e.relatedTarget))resetPhotos()});
 addEventListener('resize',()=>{if(centeredPhoto)centerPhoto(centeredPhoto)});
 const lightbox=document.querySelector('.mag-lightbox');
 document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{const img=lightbox.querySelector('img');img.src=button.dataset.photo;img.alt=button.querySelector('img').alt;lightbox.showModal()}));
 lightbox?.querySelector('button').addEventListener('click',()=>lightbox.close());
 lightbox?.addEventListener('click',e=>{if(e.target===lightbox) lightbox.close()});
 const bridge=document.querySelector('.about-bridge');
 if(bridge){
  const flow=bridge.querySelector('.bridge-flow');
  const steps=[...bridge.querySelectorAll('.bridge-step')];
  let bridgeFrame=false;
  const updateBridge=()=>{bridgeFrame=false;const r=flow.getBoundingClientRect();flow.style.setProperty('--bridge-progress',Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height)));steps.forEach(step=>{const visible=reduced.matches || step.getBoundingClientRect().top<innerHeight*.8;step.classList.toggle('is-visible',visible)})};
  const scheduleBridge=()=>{if(!bridgeFrame){bridgeFrame=true;requestAnimationFrame(updateBridge)}};
  addEventListener('scroll',scheduleBridge,{passive:true});addEventListener('resize',scheduleBridge);reduced.addEventListener('change',scheduleBridge);updateBridge();
 }
 const life=document.querySelector('.about-life');
 if(life && !reduced.matches && 'IntersectionObserver' in window){
  life.classList.add('life-reveal-ready');
  life.querySelectorAll('.about-life-card').forEach((card,index)=>card.style.setProperty('--reveal-delay',`${index%3*130}ms`));
  const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){life.classList.add('is-revealed');observer.disconnect()}},{threshold:.08});
  observer.observe(life);
  reduced.addEventListener('change',()=>{if(reduced.matches){life.classList.add('is-revealed');observer.disconnect()}});
 }
})();
