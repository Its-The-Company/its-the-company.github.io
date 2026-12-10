// The app task graph (T-6494, T-6643; tools/site/task_graph.py): Home's star on each feature and task, the edges, links that open their cell, Being built only, and (T-6936) the live file's sessions and hand-overs.
document.addEventListener('DOMContentLoaded',function(){var S=window.CompanySite,R=document.querySelector('.tg-root');if(!R)return;
var G=R.querySelector('.tg-g'),B=document.getElementById('tg-built'),D=document.getElementById('tg-done'),NS='http://www.w3.org/2000/svg',ours=[],q=0;
function stars(){if(!S||!S.lk||!S.lk.star)return;var a=document.activeElement,f=a&&a.closest&&a.closest('.tg-star'),k=f?f.getAttribute('data-star'):'';
[].forEach.call(R.querySelectorAll('.tg-star[data-star]'),function(p){p.textContent='';S.lk.star(p,p.getAttribute('data-star'));
if(k&&p.getAttribute('data-star')===k&&p.firstChild&&p.firstChild.focus)p.firstChild.focus()})}
if(S&&S.lk&&S.lk.on)S.lk.on(stars);stars();
function vis(e){if(!e||!e.getClientRects().length)return false;var d=e.closest('details:not([open])');return !d||(e.tagName==='SUMMARY'&&e.parentElement===d)}
function head(c){return c&&c.querySelector(':scope>details>summary')}
function svg(k){var s=G.querySelector(':scope>svg.tg-'+k);if(!s){s=document.createElementNS(NS,'svg');s.setAttribute('class','tg-edges tg-'+k);s.setAttribute('aria-hidden','true');
s.innerHTML='<defs><marker id="tg-arr-'+k+'" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs><g></g>';if(k==='back')G.insertBefore(s,G.firstChild);else G.appendChild(s)}
s.setAttribute('width',G.scrollWidth);s.setAttribute('height',G.scrollHeight);s.style.color=getComputedStyle(R).getPropertyValue('--tg-ink2');return s}
function draw(){q=0;var s=svg('front'),sb=svg('back'),r0=G.getBoundingClientRect(),spans={},out=[],back=[];
function bx(e){var r=e.getBoundingClientRect();return{l:r.left-r0.left,r:r.right-r0.left,y:(r.top+r.bottom)/2-r0.top}}
function lane(k,lo,hi){var a=spans[k]||(spans[k]=[]),n=0;while(a.some(function(x){return x[0]===n&&!(hi<x[1]-5||lo>x[2]+5)}))n++;a.push([n,lo,hi]);return n}
function edge(a,b,kind,dash){var w=kind==='c'?[14,6]:[7,2],o='';
if(Math.abs(a.l-b.l)<6){var n=Math.min(lane(kind+Math.round(a.l),Math.min(a.y,b.y),Math.max(a.y,b.y)),w[1]),x=a.l-w[0]-n*4.5,d=b.y>a.y?5:-5;
o='M'+a.l+','+a.y+' H'+(x+5)+' Q'+x+','+a.y+' '+x+','+(a.y+d)+' V'+(b.y-d)+' Q'+x+','+b.y+' '+(x+5)+','+b.y+' H'+(b.l-1);dash=dash||false}
else{var x1=b.l>a.l?a.r:a.l,x2=b.l>a.l?b.l-1:b.r+1,k=b.l>a.l?40:-40;o='M'+x1+','+a.y+' C'+(x1+k)+','+a.y+' '+(x2-k)+','+b.y+' '+x2+','+b.y;dash=true}
var same=Math.abs(a.l-b.l)<6;(same?out:back).push('<path d="'+o+'" fill="none" stroke="currentColor" stroke-width="1.3"'+(dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#tg-arr-'+(same?'front':'back')+')"/><circle cx="'+(same?a.l:x1)+'" cy="'+a.y+'" r="2.5" fill="currentColor"/>')}
[].forEach.call(G.querySelectorAll('.tg-cell[data-need]'),function(c){var b=head(c);if(!vis(b))return;
c.getAttribute('data-need').split(' ').forEach(function(id){var u=document.getElementById('tg-'+id),h=head(u);if(vis(h))edge(bx(h),bx(b),'c',u.getAttribute('data-acc')!==c.getAttribute('data-acc'))})});
[].forEach.call(G.querySelectorAll('.tg-t[data-need]'),function(t){if(!vis(t))return;var c=t.closest('.tg-cell');
t.getAttribute('data-need').split(' ').forEach(function(id){var u=document.getElementById('tg-'+id);if(vis(u)&&u.closest('.tg-cell')===c)edge(bx(u),bx(t),'t')})});
s.querySelector('g').innerHTML=out.join('');sb.querySelector('g').innerHTML=back.join('')}
function later(){if(!q)q=requestAnimationFrame(draw)}
function reveal(el){if(!el)return;var c=el.closest('.tg-cell');if(B.checked&&c&&!c.classList.contains('is-built')){B.checked=false;built()}
if(el.classList.contains('st-done')&&!D.checked)D.checked=true;for(var d=el.closest('details');d;d=d.parentElement&&d.parentElement.closest('details'))d.open=true;later()}
function built(){if(B.checked){[].forEach.call(G.querySelectorAll('.tg-cell.is-built>details:not([open])'),function(d){d.open=true;ours.push(d)})}else{ours.forEach(function(d){d.open=false});ours=[]}later()}
R.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#tg-"]');if(a)reveal(document.getElementById(a.getAttribute('href').slice(1)))});
function hash(){if(/^#tg-/.test(location.hash)){var el=document.getElementById(location.hash.slice(1));if(el){reveal(el);setTimeout(function(){el.scrollIntoView({block:'center'})},0)}}}
window.addEventListener('hashchange',hash);B.addEventListener('change',built);D.addEventListener('change',later);
G.addEventListener('toggle',later,true);window.addEventListener('resize',later);hash();later();
// T-6936: the sessions, hand-overs and counts, read again from the live file every minute (as Home reads status.json)
var LV=R.getAttribute('data-live'),seen=R.getAttribute('data-at')||'';
function own(h){var d=document.createElement('div');d.innerHTML=h;[].forEach.call(d.querySelectorAll('a[href^="#tg-"]'),function(a){
if(!document.getElementById(a.getAttribute('href').slice(1))){var s=document.createElement('span');s.className=a.className;s.innerHTML=a.innerHTML;a.replaceWith(s)}});return d.innerHTML}
function apply(j){if(!j||!j.at||!(Date.parse(j.at)>(Date.parse(seen)||0)))return;seen=j.at;
Object.keys(j.heads||{}).forEach(function(k){var h=R.querySelector('.tg-acc[data-acc="'+k+'"]>.tg-ah');if(h)h.innerHTML=own(j.heads[k])});
var e=document.getElementById('tg-hand');if(e&&typeof j.hand==='string')e.innerHTML=own(j.hand);e=document.getElementById('tg-tiles');if(e&&j.tiles)e.innerHTML=j.tiles;
[].forEach.call(R.querySelectorAll('.tg-cat[data-cat]'),function(c){var k=c.getAttribute('data-cat'),to=(j.cats||{})[k],a=c.closest('.tg-acc'),n=c.querySelector(':scope>.tg-mvl'),
mv=!!(to&&a&&a.getAttribute('data-acc')!==to);if(mv&&!n){n=document.createElement('p');n.className='tg-mv tg-mvl';c.insertBefore(n,c.children[1]||null)}
if(n){if(mv)n.textContent='Moved to '+((j.names||{})[to]||to)+' since this drawing: drawn there within 15 minutes';else n.remove()}});
var t=document.getElementById('tg-live');if(t)t.textContent='; sessions read '+j.clock;stars();later()}
function poll(){if(!LV||document.hidden)return;fetch(LV,{cache:'no-store'}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(apply).catch(function(){})}
if(LV){poll();setInterval(poll,60000);document.addEventListener('visibilitychange',poll)}});
