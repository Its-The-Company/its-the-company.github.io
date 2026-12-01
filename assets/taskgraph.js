// The app task graph's stars (T-6494, tools/site/task_graph.py): Home's star (look.js S.lk.star), on each task and feature.
document.addEventListener('DOMContentLoaded',function(){var S=window.CompanySite;if(!S||!S.lk||!S.lk.star)return;
function draw(){var a=document.activeElement,f=a&&a.closest&&a.closest('.tg-star'),k=f&&f.closest('figure')?f.getAttribute('data-star')+'|'+f.closest('figure').className:'';
[].forEach.call(document.querySelectorAll('.tg-star[data-star]'),function(p){p.textContent='';S.lk.star(p,p.getAttribute('data-star'));
if(k&&p.getAttribute('data-star')+'|'+p.closest('figure').className===k&&p.firstChild&&p.firstChild.focus)p.firstChild.focus()})}
S.lk.on(draw);draw()});
