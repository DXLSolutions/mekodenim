/* DXL Solutions presentation layer: intro, watermark, badge, motion. Runs after the site has hydrated. */
(function(){
var LOGO="<svg viewBox=\"0 0 2264 1264\" role=\"img\" aria-label=\"DXL Solutions\"><path d=\"M282 0H2264V981.8L1982 1264H0V282.2Z\" fill=\"#FF3800\"/><g fill=\"#0E0E0E\"><path d=\"M383.1 1121.7L380.6 1122.8L338.3 1122.8L294.8 1117.2C214.5 1101.9 149.8 1053.2 134.7 969.8C133 960.2 133 950.2 130.2 941L130.2 930.4L247.4 930.4C247.7 971.5 270.7 1000.7 309.2 1012.9C378.2 1034.8 474.7 1012.4 468.2 923.6C461.7 835.1 362.7 832 297.3 811.3C214.8 785.3 155.8 728.3 146.1 639.2C133.9 526.7 197.6 443.6 308.5 425.7C433.8 405.4 569.2 458.7 574.9 601.3C574.9 603 575.4 610.3 573.3 610.3L459.2 610.3C458.5 610.3 457.8 608.6 457.6 607.7C456.7 602.4 457.2 595.2 456.1 589.1C439.3 500.1 270.8 500.4 262.3 593C252.3 702.1 353.2 703.4 430.1 727.1C504.1 749.9 562.5 797 579.6 875.6C609.6 1013.1 519.3 1116.2 383 1121.7Z\"/><path d=\"M953.2 431.8H1074.7V675.9L1287.1 546.3L1347.9 652.6L1138.1 777.8L1348.4 907.9L1285.6 1015L1074.6 877.7V1122H953.2V878.8L742.4 1015L680.7 909L888.7 777.8L681.1 653.7L742 546L953.2 674.8Z\" class=\"spin\"/><path d=\"M1473.9 431.8H1590.2V1005.5H1879.6V1113.3H1473.9Z\"/></g></svg>";
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE=matchMedia('(hover: hover) and (pointer: fine)').matches;
var WA='https://wa.me/923339970011?text='+encodeURIComponent('Hello DXL Solutions, I have seen the Meko Denim Mills concept and would like to talk.');
function el(tag,attrs,html){var e=document.createElement(tag);for(var k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
function mekoLogo(){var s=document.querySelector('header svg[viewBox="0 0 40 40"]');return s?s.outerHTML:''}
var STITCH='<path d="M2 22 C 60 4, 120 40, 180 22 S 300 4, 398 22"/>';

/* ---------- Intro: brand identity preview ---------- */
function intro(){
 var sw=[['Ink','#022636','#fff'],['Indigo','#1e4e6e','#fff'],['Selvedge','#c0262d','#fff'],['Chambray','#a9bccb','#022636'],['Cotton','#f6f5ed','#022636']];
 var d=el('div',{id:'dxl-intro',role:'dialog','aria-modal':'true','aria-labelledby':'dx-h'},
 '<div class="dx-top rise" style="--d:.05s">'+LOGO+'<div class="dx-conf dx-mono"><b>Confidential</b><span> · Prepared for Meko Denim Mills · December 2026</span></div></div>'+
 '<div class="dx-body">'+
  '<div>'+
   '<p class="dx-kick dx-mono rise" style="--d:.15s">Concept preview · by DXL Solutions</p>'+
   '<h1 class="dx-h rise" id="dx-h" style="--d:.25s">A brand and website for <em>Meko Denim Mills.</em></h1>'+
   '<p class="dx-p rise" style="--d:.35s">A working preview of the new site, built on the mill’s own identity: indigo, selvedge red and cotton, set in a calm, technical type. Every page is live to click through, from the catalog to the three-step quote request.</p>'+
   '<div class="rise" style="--d:.45s"><button class="dx-enter" id="dx-enter" type="button">Enter the website <i>→</i></button></div>'+
   '<p class="dx-small dx-mono rise" style="--d:.55s">Confidential. Prepared by DXL Solutions for Meko Denim Mills only. Please do not share.</p>'+
  '</div>'+
  '<div class="dx-board rise" style="--d:.3s" aria-label="Meko Denim brand identity preview">'+
   '<div class="dx-board-h dx-mono"><span>Brand identity preview</span><span>01 / Identity</span></div>'+
   '<div class="dx-logo">'+mekoLogo()+'<div><b>Meko Denim</b><span>Mills · Karachi, since 2021</span></div></div>'+
   '<svg class="dx-stitch" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true"><path class="base" d="M2 22 C 60 4, 120 40, 180 22 S 300 4, 398 22"/><path class="run" d="M2 22 C 60 4, 120 40, 180 22 S 300 4, 398 22"/></svg>'+
   '<div class="dx-sw">'+sw.map(function(s,i){return '<div style="background:'+s[1]+';color:'+s[2]+';--d:'+(0.5+i*0.08)+'s'+(s[1]=='#f6f5ed'?';box-shadow:inset 0 0 0 1px #d5dde3':'')+'"><b>'+s[0]+'</b><span class="dx-mono">'+s[1].toUpperCase()+'</span></div>'}).join('')+'</div>'+
   '<div class="dx-type"><span class="aa">Aa</span><span class="serif">Denim and knitwear, made in Karachi.</span><span class="code dx-mono">MDM-DF-101 · 12.5 oz · 100% cotton</span></div>'+
  '</div>'+
 '</div>');
 document.body.appendChild(d);
 var hold=document.getElementById('dxl-hold');if(hold)hold.remove();
 var b=d.querySelector('#dx-enter');setTimeout(function(){try{b.focus({preventScroll:true})}catch(e){}},400);
 function go(){if(window.__dxlMark)window.__dxlMark();d.classList.add('out');document.removeEventListener('keydown',k);setTimeout(function(){d.remove()},RM?0:950)}
 function k(e){if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();go()}}
 b.onclick=go;document.addEventListener('keydown',k);
}

/* ---------- Watermark ---------- */
function watermark(){
 var t='DXL SOLUTIONS · CONFIDENTIAL';
 var svg='<svg xmlns="http://www.w3.org/2000/svg" width="460" height="300"><g transform="rotate(-24 230 150)" fill="#022636" font-family="Archivo,Arial,sans-serif" font-weight="700" font-size="22" letter-spacing="4"><text x="20" y="110">'+t+'</text><text x="250" y="260">'+t+'</text></g></svg>';
 var w=el('div',{id:'dxl-wm','aria-hidden':'true'});
 w.style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
 document.body.appendChild(w);
}

/* ---------- Badge + what else DXL can do ---------- */
function badge(){
 var items=[
  ['Brand system','Logo refinement, swatch cards, lookbooks and trade-show print, all in one kit.'],
  ['Buyer portal','Signed-in buyers follow samples, orders and documents in one place.'],
  ['Found abroad','Search, LinkedIn and outreach aimed at sourcing teams in your target markets.'],
  ['Mill content','Fabric and garment photography, and short films from the mill floor.'],
  ['Inquiry flow','WhatsApp and email replies with a simple CRM, so no quote request is missed.']];
 var b=el('div',{id:'dxl-badge'},
  '<div class="dx-panel" id="dx-panel" hidden role="dialog" aria-labelledby="dx-ph">'+
   '<button class="dx-x" type="button" aria-label="Close">×</button>'+
   '<h3 id="dx-ph">What else DXL can do</h3><p>Next steps we could take with Meko Denim Mills.</p>'+
   '<ul>'+items.map(function(x,i){return '<li><span class="dx-mono">0'+(i+1)+'</span><div><b>'+x[0]+'</b><small>'+x[1]+'</small></div></li>'}).join('')+'</ul>'+
   '<div class="dx-cta"><a href="'+WA+'" target="_blank" rel="noopener">WhatsApp DXL ↗</a><a href="mailto:info@dxl.global?subject=Meko%20Denim%20Mills%20concept">info@dxl.global</a><a href="https://solutions.dxl.global" target="_blank" rel="noopener">solutions.dxl.global ↗</a></div>'+
  '</div>'+
  '<div class="dx-pill">'+LOGO+'<span class="t">Concept by DXL Solutions <i>· Confidential</i></span><button class="dx-more" id="dx-more" type="button" aria-expanded="false" aria-controls="dx-panel">What else? <span aria-hidden="true">+</span></button></div>');
 document.body.appendChild(b);
 var p=b.querySelector('#dx-panel'),m=b.querySelector('#dx-more');
 function set(o){p.hidden=!o;m.setAttribute('aria-expanded',o);m.lastChild.textContent=o?'−':'+'}
 m.onclick=function(){set(p.hidden)};
 b.querySelector('.dx-x').onclick=function(){set(false);m.focus()};
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden)set(false)});
 document.addEventListener('click',function(e){if(!p.hidden&&!b.contains(e.target))set(false)});
}

/* ---------- Motion ---------- */
function progress(){
 var bar=el('div',{id:'dxl-progress','aria-hidden':'true'});document.body.appendChild(bar);
 var raf=0;function up(){raf=0;var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
 addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(up)},{passive:true});up();
}
function curtain(){
 var c=el('div',{id:'dxl-curtain','aria-hidden':'true'},'<svg viewBox="0 0 400 44" preserveAspectRatio="none">'+STITCH+'</svg>');
 document.body.appendChild(c);
 if(window.__dxlArrive){c.classList.add('cover');var h=document.getElementById('dxl-hold');if(h)h.remove();
  requestAnimationFrame(function(){requestAnimationFrame(function(){c.classList.remove('cover');c.classList.add('away')})})}
 window.__dxlLeave=function(url){if(window.__dxlNav)window.__dxlNav();c.className='';c.style.transform='translateY(100%)';void c.offsetWidth;c.style.transform='';c.classList.add('in');setTimeout(function(){location.href=url},430)};
}
function cursor(){
 var c=el('div',{id:'dxl-cursor','aria-hidden':'true'},'<span>View</span>');document.body.appendChild(c);
 var x=-100,y=-100,cx=x,cy=y;
 addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;c.classList.add('on');
  var t=e.target.closest?e.target:null;
  var card=t&&t.closest('a[href*="products-"] img, a[href*="catalog-"] img')||(t&&t.closest('a')&&t.closest('a').querySelector(':scope > img'));
  c.classList.toggle('view',!!card);
  c.classList.toggle('link',!card&&!!(t&&t.closest('a,button,[role=button],input,select,textarea,label')));
 },{passive:true});
 document.addEventListener('pointerleave',function(){c.classList.remove('on')});
 (function loop(){cx+=(x-cx)*.22;cy+=(y-cy)*.22;c.style.transform='translate3d('+cx+'px,'+cy+'px,0)';requestAnimationFrame(loop)})();
}
function tilt(){
 var cur=null;
 document.addEventListener('pointermove',function(e){
  var a=e.target.closest&&e.target.closest('a');
  var ok=a&&a.querySelector(':scope > img')&&a.offsetWidth>160?a:null;
  if(cur&&cur!==ok){cur.style.transform='';cur=null}
  if(!ok)return;
  cur=ok;ok.classList.add('dx-tilt');
  var r=ok.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
  ok.style.transform='perspective(900px) rotateX('+(-py*7).toFixed(2)+'deg) rotateY('+(px*9).toFixed(2)+'deg)';
 },{passive:true});
}
function magnet(){
 document.addEventListener('pointermove',function(e){
  var b=e.target.closest&&e.target.closest('.btn');
  document.querySelectorAll('.dx-mag').forEach(function(m){if(m!==b){m.style.transform='';m.classList.remove('dx-mag')}});
  if(!b)return;b.classList.add('dx-mag','dx-tilt');
  var r=b.getBoundingClientRect();
  b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px)';
 },{passive:true});
}

function start(){
 try{watermark();badge();progress();if(!RM){curtain();if(FINE){cursor();tilt();magnet()}}}catch(e){console.warn('dxl',e)}
 if(window.__dxlIntro){try{intro()}catch(e){var h=document.getElementById('dxl-hold');if(h)h.remove()}}
 else{var h=document.getElementById('dxl-hold');if(h&&!window.__dxlArrive)h.remove()}
 setTimeout(function(){if(!window.__dxlIntro){var h=document.getElementById('dxl-hold');if(h)h.remove()}},3000);
}
/* wait for React to finish hydrating the page before adding anything to <body> */
function when(){if(document.readyState==='complete')setTimeout(start,250);else addEventListener('load',function(){setTimeout(start,250)})}
when();
})();
