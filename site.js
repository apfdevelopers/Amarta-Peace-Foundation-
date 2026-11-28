/* Accessible APF menu: native details plus smooth drawer close and keyboard support. */
(()=>{'use strict';
const drawer=document.querySelector('.apf-mobile-toggle');
if(drawer){
 const button=drawer.querySelector(':scope > summary');
 let closeTimer;
 function closeDrawer(animate=true){
  if(!drawer.open)return;
  window.clearTimeout(closeTimer);
  if(!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches){drawer.open=false;drawer.classList.remove('is-closing');return}
  drawer.classList.add('is-closing');
  closeTimer=window.setTimeout(()=>{drawer.open=false;drawer.classList.remove('is-closing')},235);
 }
 button?.addEventListener('click',e=>{if(drawer.open && !drawer.classList.contains('is-closing')){e.preventDefault();closeDrawer(true)}});
 drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>closeDrawer(false)));
 document.addEventListener('pointerdown',e=>{if(drawer.open&&!drawer.contains(e.target))closeDrawer(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.open){closeDrawer(false);button?.focus()}});
}
const topMenus=[...document.querySelectorAll('.apf-nav-drop')];
topMenus.forEach(d=>{
 d.addEventListener('toggle',()=>{if(d.open)topMenus.forEach(other=>{if(other!==d)other.open=false})});
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.apf-nav-bar'))topMenus.forEach(d=>{d.open=false})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){topMenus.forEach(d=>{d.open=false});document.activeElement?.blur?.()}});
})();