(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const stack = document.querySelector('.mag-photo-stack');
 stack?.addEventListener('pointermove', e => { if(reduced.matches || e.pointerType !== 'mouse') return; const r=stack.getBoundingClientRect(); stack.style.setProperty('--mx', (e.clientX-r.left)/r.width-.5); stack.style.setProperty('--my',(e.clientY-r.top)/r.height-.5); });
 stack?.addEventListener('pointerleave',()=>{stack.style.setProperty('--mx',0);stack.style.setProperty('--my',0)});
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
