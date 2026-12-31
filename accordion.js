/* Collapsible route selection; preserve route logic and 3D controls. */
(function(){
const by=id=>document.getElementById(id), folds=['foldVehicle','foldFrom','foldTo'];
const close=id=>{const d=by(id);if(d)d.open=false};
function update(){
let a=by('from').value,b=by('to').value,n=N[a],m=N[b];
const car=Number(by('car').value)||0, vehicle=COACH[a],dir=by('direction')?.value;
const short=n?n[4]:'尚未選擇',t=m?m[4]:'尚未選擇';
by('routeFromCompact').textContent=short+(vehicle&&car?' · '+car+'車':'')+(platformNo?' · '+platformNo+'月台':'');by('routeToCompact').textContent=t;const line=id=>['bl2','bl3'].includes(id)?'blue':['r3','r4'].includes(id)?'red':'other';by('routeFromCompact').dataset.line=line(a);by('routeToCompact').dataset.line=line(b);
by('foldVehicleValue').textContent=vehicle?(short+(car?' · '+car+'車':' · 未指定車廂')):n?'其他地標':'選填';
by('foldFromValue').textContent=short;by('foldToValue').textContent=t;by('foldFloorValue').textContent=by('floorTag').textContent;navGuide();
}

function navGuide(){
 const a=by('from').value,b=by('to').value,n=N[a],m=N[b],e=route?.legs?.[0],box=by('nextGuide');
 by('showRoute').textContent=!n?'選擇目前位置':!m?'選擇目的地':a===b?'已到達目的地':'開始導航';
 by('swap').hidden=!n||!m;box.hidden=!n||!m;
 if(box.hidden)return;
 by('navHere').textContent=n[1];
 by('navTarget').textContent=m[4];
 by('navConfirm').hidden=!e;
 by('navMap').hidden=false;
 if(!route){by('navNext').textContent='這個連通尚待確認';by('navInstruction').textContent='先依現場服務人員及指標確認，不提供猜測路線。';by('navLevel').textContent='';return}
 if(!e){by('navNext').textContent='已到達 '+m[4];by('navInstruction').textContent='你已確認目前位置與目的地相同。';by('navLevel').textContent='完成';return}
 const floorIndex=(id)=>{const z=N[id][0];if(z==='商場')return id==='q2'?-2:-1;if(z==='1F')return 1;if(z==='B1'||['Y區','Z區','R區'].includes(z))return -1;return /^B[234]$/.test(z)?-Number(z.slice(1)):0};
 const fromLevel=floorIndex(a),toLevel=floorIndex(e.to);
 const change=fromLevel===toLevel?'同層通行':toLevel>fromLevel?'往上層':'往下層';
 const next=N[e.to];by('navLevel').textContent=change+' · '+(next[0]==='商場'?'京站':next[0]);
 by('navNext').textContent=next[1];by('navInstruction').textContent=e.text;
}
by('navConfirm').onclick=()=>{const e=route?.legs?.[0];if(!e)return;by('from').value=e.to;by('car').value=0;findRoutes();by('nextGuide').scrollIntoView({block:'nearest',behavior:'smooth'})};
by('navRelocate').onclick=()=>{by('foldFrom').open=true;by('foldFrom').scrollIntoView({block:'start',behavior:'smooth'})};
by('navMap').onclick=()=>by('mapcard').scrollIntoView({block:'start',behavior:'smooth'});

const prior=draw;draw=function(){prior();update()};const pm=mapDraw;mapDraw=function(){pm();update()};
for(const id of folds)by(id).addEventListener('toggle',()=>{if(by(id).open)for(const o of folds)if(o!==id)close(o)});
by('from').addEventListener('change',()=>{close('foldFrom');update()});
by('to').addEventListener('change',()=>{close('foldTo');update()});
by('car').addEventListener('change',()=>{let a=by('from').value;if(!COACH[a]?.dirs||by('direction').value)close('foldVehicle');update()});
by('direction').addEventListener('change',()=>{if(by('car').value!=='0')close('foldVehicle');update()});
document.addEventListener('click',e=>{let b=e.target.closest('[data-target],[data-car],[data-close-fold],#findCode,.exit-picks [data-place]');if(!b)return;
if(b.hasAttribute('data-target'))close('foldTo');if(b.hasAttribute('data-place')&&b.closest('.exit-picks'))close('foldFrom');
if(b.hasAttribute('data-close-fold'))close(b.dataset.closeFold);
if(b.id==='findCode'&&by('position').textContent.startsWith('已設目前位置'))close('foldFrom');
if(b.hasAttribute('data-car')){let a=by('from').value;if(!COACH[a]?.dirs||by('direction').value)close('foldVehicle')}
update();});
update();
})();
