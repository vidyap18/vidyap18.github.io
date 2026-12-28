(function(){
  var s=[].slice.call(document.querySelectorAll('.slide')),i=0,nav=document.getElementById('nav'),nb=document.getElementById('notes');
  var me=document.currentScript&&document.currentScript.src,isDemo=/\/demo\//.test(location.pathname);
  var ch='BroadcastChannel' in window?new BroadcastChannel('cloudtalk-deck'):null;
  function head(x){var h=x&&x.querySelector('h1,h2');return h?h.textContent.replace(/\s+/g,' ').trim():''}
  function state(){if(!ch)return;var n2=s[i].querySelector('.notes'),nx=s[i+1];
    ch.postMessage({type:'state',page:isDemo?'demo':'deck',n:i+1,total:s.length,title:head(s[i]),notes:n2?n2.innerHTML.trim():'',
      next:nx?head(nx):(isDemo?'Back to slide 5':'End of the deck')})}
  if(ch)ch.onmessage=function(e){var m=e.data;if(!m)return;if(m.type==='hello')state();else if(m.type==='nav'&&document.visibilityState==='visible')go(i+m.dir)};
  function presenter(){if(!me)return;var w=420,sw=screen.availWidth||1440,sh=screen.availHeight||900,sl=screen.availLeft||0,st=screen.availTop||0;window.open(new URL('presenter.html',me).href,'cloudtalk-presenter','popup=yes,width='+w+',height='+sh+',left='+(sl+sw-w)+',top='+st);setTimeout(state,800)}
  function fit(){var k=Math.min(innerWidth/1280,innerHeight/720)*0.96;s.forEach(function(x){x.style.transform='scale('+k+')'})}
  function go(n){i=Math.max(0,Math.min(s.length-1,n));s.forEach(function(x,j){x.classList.toggle('on',j===i)});
    if(nav)nav.textContent=(i+1)+' / '+s.length+(nb?' · P for notes':' · arrow keys to move');
    if(nb){var n2=s[i].querySelector('.notes');nb.textContent=n2?n2.textContent:''}
    history.replaceState(null,'','#'+(i+1));if(!isDemo){try{sessionStorage.setItem('cloudtalk-slide',i+1)}catch(e){}}state()}
  addEventListener('resize',fit);
  addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k==='PageDown'||k===' '){e.preventDefault();go(i+1)}else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();go(i-1)}else if(k==='Home')go(0);else if(k==='End')go(s.length-1);else if((k==='n'||k==='N')&&nb)nb.classList.toggle('on');else if(k==='p'||k==='P')presenter()});
  document.addEventListener('click',function(e){if(e.target.closest('a,button,#notes,.pane,.flags,.doc,.md'))return;go(e.clientX>innerWidth/2?i+1:i-1)});
  addEventListener('hashchange',function(){var n=(parseInt(location.hash.slice(1))||1)-1;if(n!==i)go(n)});
  addEventListener('pageshow',function(){go((parseInt(location.hash.slice(1))||1)-1)});
  fit();go((parseInt(location.hash.slice(1))||1)-1);
})();
