/* North Station update manager — only its own scope and local update handoff. */
(function(){
const BUILD=109,VERSION='V-1.109',K='taipei-train-station-map-app:update-handoff',ATTEMPT='taipei-train-station-map-app:update-attempt';const by=id=>document.getElementById(id);
let pending=null,checking=false,lastCheck=0;const here=new URL('./',document.baseURI);
function getStored(key){for(const storage of ['sessionStorage','localStorage']){try{const v=window[storage].getItem(key);if(v)return JSON.parse(v)}catch(_){}}return null}
function save(key,v){let ok=false;for(const name of ['sessionStorage','localStorage']){try{window[name].setItem(key,JSON.stringify(v));ok=true;}catch(_){}}return ok}
function drop(key){for(const name of ['sessionStorage','localStorage'])try{window[name].removeItem(key)}catch(_){}}
function setStatus(msg){by('updateStatus').textContent=msg}
function restore(){const x=getStored(K);if(!x||Date.now()-x.at>20*60*1000){drop(K);return}if(x.build!==BUILD)return;drop(K);
 try{if(N[x.from]){by('from').value=x.from;findRoutes();if(COACH[x.from]){if(Array.from(by('car').options).some(o=>o.value===x.car))by('car').value=x.car;if(Array.from(by('platform').options).some(o=>o.value===x.platform))by('platform').value=x.platform;if(Array.from(by('direction').options).some(o=>o.value===x.direction))by('direction').value=x.direction}}if(N[x.to])by('to').value=x.to;findRoutes();setStatus('已更新至 '+VERSION+'，原先選擇已保留。')}catch(_){setStatus('已更新至 '+VERSION)}
}
function active(){const a=by('from').value,b=by('to').value;return !!(a&&b&&a!==b)||!!window.stationWalkDiagnostics?.inspect()?.open}
async function get(url,as){const opt={cache:'no-store',credentials:'same-origin'};const c=typeof AbortController==='function'?new AbortController():null;if(c)opt.signal=c.signal;const timer=setTimeout(()=>c?.abort(),6500);try{const res=await fetch(url,opt);if(!res.ok)throw new Error('HTTP '+res.status);return await (as==='json'?res.json():res.text())}finally{clearTimeout(timer)}}
function show(v){pending=v;by('updateBanner').hidden=false;by('updateBannerText').textContent=v.version+' 已可更新'+(active()?' · 走路中先不打斷':'');setStatus('發現 '+v.version+'；'+(active()?'目前路線保留，待方便再更新。':'準備更新。'))}
async function apply(){if(!pending||checking)return;checking=true;const v=pending;try{
const stamp=getStored(ATTEMPT);if(stamp?.build===v.build&&Date.now()-stamp.at<90*1000){setStatus('新版正在同步，稍後自動再試。');return}
const url=new URL(here);url.searchParams.set('v',String(v.release||v.build));const html=await get(url,'text');
if(!html.includes('name="app-version" content="'+v.version+'"')){setStatus('新版正在同步，稍後自動再試。');return}
const routeState={build:v.build,at:Date.now(),from:by('from').value,to:by('to').value,car:by('car').value,platform:by('platform').value,direction:by('direction').value};
if(active()&&!save(K,routeState)){setStatus('瀏覽器無法暫存路線，為保留進度暫不自動更新。');return}
if(!active())save(K,routeState);
save(ATTEMPT,{build:v.build,at:Date.now()});
url.hash=location.hash;location.replace(url.href);
}catch(_){setStatus('更新尚未取得，保留現在版本。')}finally{checking=false}}
async function check(force=false){if(checking||(!force&&Date.now()-lastCheck<30000))return;lastCheck=Date.now();checking=true;try{
const url=new URL('version.json',here);url.searchParams.set('t',Date.now().toString());const v=await get(url,'json');
if(!Number.isInteger(v.build)||typeof v.version!=='string'||!/^V-\d+\.\d+$/.test(v.version))throw new Error('版本資料不可讀');
if(v.build>BUILD){show(v)}else{pending=null;by('updateBanner').hidden=true;setStatus('目前為最新版本 '+VERSION+' · 已檢查 '+new Date().toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit'}))}
}catch(_){setStatus('暫時無法連線檢查；仍可使用目前版本 '+VERSION)}finally{checking=false}
if(pending&&!active())apply()}
by('applyUpdate').onclick=apply;by('checkUpdate').onclick=()=>check(true);
restore();check(true);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});window.addEventListener('focus',()=>check());window.addEventListener('online',()=>check(true));setInterval(()=>{if(document.visibilityState==='visible')check()},180000);
// On reaching the chosen destination, safe to auto-update; otherwise leave a clear nonblocking banner.
by('navConfirm').addEventListener('click',()=>{if(pending&&!active())apply()});
if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register(new URL('sw.js',here),{scope:here.pathname}).catch(()=>{})}
})();
