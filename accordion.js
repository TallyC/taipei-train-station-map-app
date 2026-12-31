/* Collapsible route selection; preserve route logic and 3D controls. */
(function(){
const by=id=>document.getElementById(id), folds=['foldVehicle','foldFrom','foldTo'];
const close=id=>{const d=by(id);if(d)d.open=false};
function update(){
let a=by('from').value,b=by('to').value,n=N[a],m=N[b];if(!n||!m)return;
const car=Number(by('car').value)||0, vehicle=COACH[a],dir=by('direction')?.value;
const short=n[4],t=m[4];
by('routeFromCompact').textContent=short+(vehicle&&car?' · '+car+'車':'')+(platformNo?' · '+platformNo+'月台':'');by('routeToCompact').textContent=t;const line=id=>['bl2','bl3'].includes(id)?'blue':['r3','r4'].includes(id)?'red':'other';by('routeFromCompact').dataset.line=line(a);by('routeToCompact').dataset.line=line(b);
by('foldVehicleValue').textContent=vehicle?(short+(car?' · '+car+'車':' · 未指定車廂')):'其他地標';
by('foldFromValue').textContent=short;by('foldToValue').textContent=t;by('foldFloorValue').textContent=by('floorTag').textContent;
}
const prior=draw;draw=function(){prior();update()};const pm=mapDraw;mapDraw=function(){pm();update()};
for(const id of folds)by(id).addEventListener('toggle',()=>{if(by(id).open)for(const o of folds)if(o!==id)close(o)});
by('from').addEventListener('change',()=>{close('foldFrom');update()});
by('to').addEventListener('change',()=>{close('foldTo');update()});
by('car').addEventListener('change',()=>{let a=by('from').value;if(!COACH[a]?.dirs||by('direction').value)close('foldVehicle');update()});
by('direction').addEventListener('change',()=>{if(by('car').value!=='0')close('foldVehicle');update()});
document.addEventListener('click',e=>{let b=e.target.closest('[data-target],[data-car],[data-close-fold],#findCode');if(!b)return;
if(b.hasAttribute('data-target'))close('foldTo');
if(b.hasAttribute('data-close-fold'))close(b.dataset.closeFold);
if(b.id==='findCode'&&by('position').textContent.startsWith('已設目前位置'))close('foldFrom');
if(b.hasAttribute('data-car')){let a=by('from').value;if(!COACH[a]?.dirs||by('direction').value)close('foldVehicle')}
update();});
update();
})();
