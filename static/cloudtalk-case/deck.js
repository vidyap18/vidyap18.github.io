(function(){
  var s=[].slice.call(document.querySelectorAll('.slide')),i=0,nav=document.getElementById('nav'),nb=document.getElementById('notes');
  function fit(){var k=Math.min(innerWidth/1280,innerHeight/720)*0.96;s.forEach(function(x){x.style.transform='scale('+k+')'})}
  function go(n){i=Math.max(0,Math.min(s.length-1,n));s.forEach(function(x,j){x.classList.toggle('on',j===i)});
    if(nav)nav.textContent=(i+1)+' / '+s.length+(nb?' · N for notes':' · arrow keys to move');
    if(nb){var n2=s[i].querySelector('.notes');nb.textContent=n2?n2.textContent:''}
    history.replaceState(null,'','#'+(i+1))}
  addEventListener('resize',fit);
  addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k==='PageDown'||k===' '){e.preventDefault();go(i+1)}else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();go(i-1)}else if(k==='Home')go(0);else if(k==='End')go(s.length-1);else if((k==='n'||k==='N')&&nb)nb.classList.toggle('on')});
  document.addEventListener('click',function(e){if(e.target.closest('a,button,#notes,.pane,.flags,.doc,.md'))return;go(e.clientX>innerWidth/2?i+1:i-1)});
  addEventListener('hashchange',function(){var n=(parseInt(location.hash.slice(1))||1)-1;if(n!==i)go(n)});
  addEventListener('pageshow',function(){go((parseInt(location.hash.slice(1))||1)-1)});
  fit();go((parseInt(location.hash.slice(1))||1)-1);
})();
