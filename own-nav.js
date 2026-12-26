(function(){
function init(){
  var panel=document.getElementById('menu');
  var burger=document.getElementById('menuBtn');
  if(!panel||!burger||panel.classList.contains('own-panel'))return;
  var groups=[
    ['Learn',[['Try the coach card','#try'],['Lessons and mastery','#lessons'],['12 knot curriculum','#curriculum']]],
    ['Glasses',[['Why glasses','#why'],['Lens Studio build','#build']]],
    ['Proof',[['Proof and roadmap','#proof'],['Rope maths and review','#depth']]]
  ];
  var mark='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 22c6-10 14-14 20-12-1 6-6 12-14 13"/><circle cx="16" cy="16" r="4.5"/><path d="M6 22l-1 5M26 10l1-5"/></svg>';
  var chev='<svg class="own-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>';
  var html='<div class="own-head"><a class="own-brand" href="#top">'+mark+'<span>Knotwise</span></a>'
    +'<div class="own-actions">'
    +'<button type="button" class="own-icon-btn own-search-btn" aria-label="Search menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></button>'
    +'<button type="button" class="own-icon-btn own-close" aria-label="Close menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>'
    +'</div></div>'
    +'<div class="own-search"><input type="search" placeholder="Search menu" aria-label="Search menu"></div>'
    +'<div class="own-rows">';
  groups.forEach(function(g,i){
    html+='<div class="own-group"><button type="button" class="own-row" aria-expanded="false" aria-controls="own-sub-'+i+'"><span class="own-label">'+g[0]+'</span>'+chev+'</button>'
      +'<div class="own-sub" id="own-sub-'+i+'">';
    g[1].forEach(function(l){html+='<a href="'+l[1]+'"><span class="nav-label">'+l[0]+'</span><span class="nav-arrow" aria-hidden="true">&rarr;</span></a>';});
    html+='</div></div>';
  });
  html+='<p class="own-none" role="status">Nothing in the menu matches that search.</p></div>'
    +'<div class="own-foot"><a class="own-cta own-cta-solid" href="#try">Try the coach</a>'
    +'<a class="own-cta own-cta-outline" href="#build">See the Lens build</a></div>';
  panel.innerHTML=html;
  panel.classList.add('own-panel');
  function close(){ if(panel.classList.contains('open')) burger.click(); }
  panel.querySelector('.own-close').addEventListener('click',close);
  panel.querySelectorAll('.own-group').forEach(function(group){
    var btn=group.querySelector('.own-row');
    btn.addEventListener('click',function(){
      var willOpen=!group.classList.contains('open');
      panel.querySelectorAll('.own-group.open').forEach(function(o){
        o.classList.remove('open');o.querySelector('.own-row').setAttribute('aria-expanded','false');
      });
      group.classList.toggle('open',willOpen);
      btn.setAttribute('aria-expanded',String(willOpen));
    });
  });
  var searchBtn=panel.querySelector('.own-search-btn');
  var searchBox=panel.querySelector('.own-search');
  var input=searchBox.querySelector('input');
  function filter(q){
    q=q.trim().toLowerCase();var any=false;
    panel.querySelectorAll('.own-group').forEach(function(group){
      var groupName=group.querySelector('.own-label').textContent.toLowerCase();
      var hits=0;
      group.querySelectorAll('.own-sub a').forEach(function(a){
        var hit=!q||groupName.indexOf(q)>-1||a.textContent.toLowerCase().indexOf(q)>-1;
        a.style.display=hit?'':'none'; if(hit)hits++;
      });
      group.style.display=hits?'':'none'; if(hits)any=true;
      if(q&&hits){group.classList.add('open');group.querySelector('.own-row').setAttribute('aria-expanded','true');}
    });
    panel.querySelector('.own-none').classList.toggle('show',!any);
  }
  searchBtn.addEventListener('click',function(){
    var open=searchBox.classList.toggle('open');
    searchBtn.setAttribute('aria-expanded',String(open));
    if(open)input.focus(); else {input.value='';filter('');}
  });
  input.addEventListener('input',function(){filter(input.value);});
  new MutationObserver(function(){
    var open=panel.classList.contains('open');
    document.body.classList.toggle('own-open',open);
    if(!open){
      panel.querySelectorAll('.own-group.open').forEach(function(g){g.classList.remove('open');g.querySelector('.own-row').setAttribute('aria-expanded','false');});
      searchBox.classList.remove('open');searchBtn.setAttribute('aria-expanded','false');
      if(input.value){input.value='';filter('');}
      var rows=panel.querySelector('.own-rows'); if(rows)rows.scrollTop=0;
    }
  }).observe(panel,{attributes:true,attributeFilter:['class']});
}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
  else init();
})();
