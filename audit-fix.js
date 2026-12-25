/* Master audit fix: Escape closes menus, remove injected email pills. */
(function(){
 function clean(){document.querySelectorAll('a,button,div,span').forEach(function(e){var t=(e.textContent||'').trim();if((t==='Send email'||t.indexOf('stillj046@gmail.com')>-1)&&e.children.length===0){var p=e.closest('a,button')||e;p.remove();}});}
 clean();
 document.addEventListener('keydown',function(ev){
  if(ev.key!=='Escape')return;
  document.querySelectorAll('#menu.open,#siteMenu,.menu.open,.cl-panel.open,.bold-overlay.open,.mobile-menu.open,.menu-panel:not([hidden])').forEach(function(p){
    if(p.id==='siteMenu'&&!document.body.classList.contains('menuOpen')&&!p.classList.contains('open'))return;
    p.classList.remove('open'); if(p.classList.contains('menu-panel'))p.hidden=true;
  });
  document.body.classList.remove('menu-open','menuOpen','cl-open','nav-open');
  document.querySelectorAll('[aria-expanded="true"]').forEach(function(b){if(/menu/i.test(b.getAttribute('aria-label')||'')||/menu/i.test(b.id))b.setAttribute('aria-expanded','false');});
  document.querySelectorAll('.menu-btn.open,.menuBtn.open,#menuBtn.open').forEach(function(b){b.classList.remove('open');});
 });

 /* Explicit menu navigation: close panel first, then jump, so smooth
    scroll is not cancelled by the scroll lock. */
 document.addEventListener('click',function(ev){
  var a=ev.target.closest&&ev.target.closest('#menu a[href^="#"]');
  if(!a)return;
  var id=a.getAttribute('href').slice(1);
  var target=document.getElementById(id);
  if(!target)return;
  ev.preventDefault();
  var panel=document.getElementById('menu');
  var burger=document.getElementById('menuBtn');
  if(panel)panel.classList.remove('open');
  if(burger){burger.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');}
  document.body.classList.remove('menu-open','menuOpen','cl-open','nav-open');
  history.pushState(null,'','#'+id);
  function jump(){var y=target.getBoundingClientRect().top+window.scrollY-84;
  window.scrollTo({top:Math.max(0,y),behavior:'instant'});}
  jump(); requestAnimationFrame(jump); setTimeout(jump,250); setTimeout(jump,700);
 },true);
})();
