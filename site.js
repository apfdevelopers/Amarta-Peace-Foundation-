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
(()=>{const css=document.createElement('style');css.textContent=`
.apf-support{position:fixed;right:18px;bottom:18px;z-index:9999;font:600 14px 'DM Sans',sans-serif;color:#12344b;max-width:calc(100vw - 36px)}
.apf-support summary{list-style:none;cursor:pointer;margin-left:auto;width:max-content;display:flex;align-items:center;gap:9px;background:#0867a7;color:white;border:2px solid #f49b35;border-radius:40px;padding:13px 18px;box-shadow:0 5px 22px #0867a744}
.apf-support summary::-webkit-details-marker{display:none}.apf-support svg{width:25px;height:25px;flex-shrink:0}
.apf-support-panel{position:absolute;bottom:65px;right:0;width:310px;max-width:calc(100vw - 36px);background:white;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px #12344b44;border:1px solid #b9ddeb;animation:apf-support-in .2s ease-out}
.apf-support-head{background:linear-gradient(120deg,#0867a7,#258cc1);color:white;padding:18px;display:flex;align-items:center;gap:10px;border-bottom:4px solid #f49b35}.apf-support-head strong{font-size:17px}.apf-support-body{padding:20px}.apf-support-body p{margin:0 0 16px;color:#12344b}.apf-support-body a{display:block;background:#0867a7;color:white;text-align:center;padding:12px;border-radius:9px;text-decoration:none}.apf-support-body small{display:block;margin-top:10px;color:#526675}.apf-support-close{margin-left:auto;background:transparent;color:white;border:0;font-size:25px;cursor:pointer}@keyframes apf-support-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){.apf-support-panel{animation:none}}
`;document.head.append(css);const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H3zm18 0h-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2zm0 6c0 2-3 3-7 3"/></svg>';const d=document.createElement('details');d.className='apf-support';d.innerHTML='<summary>'+icon+' Live Chat</summary><div class="apf-support-panel"><div class="apf-support-head">'+icon+'<strong>Amarta Live Support</strong><button type="button" class="apf-support-close" aria-label="Close chat">×</button></div><div class="apf-support-body"><p>Hello! How can we assist you today?</p><a href="https://wa.me/923466373076" target="_blank" rel="noopener noreferrer">Start Chat on WhatsApp</a><small>Connect with our team via WhatsApp.</small></div></div>';if(!document.querySelector('.apf-support'))document.body.append(d);d.querySelector('button').addEventListener('click',()=>{d.open=false;d.querySelector('summary').focus()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&d.open){d.open=false;d.querySelector('summary').focus()}});document.querySelectorAll('a[href*="amartapeacefoundation@gmail.com"]').forEach(a=>{a.href=a.href.replaceAll('amartapeacefoundation@gmail.com','amartapeacefoundation@outlook.com');if(a.textContent.includes('amartapeacefoundation@gmail.com'))a.textContent=a.textContent.replaceAll('amartapeacefoundation@gmail.com','amartapeacefoundation@outlook.com')});})();
