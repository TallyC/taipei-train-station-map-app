/* Independent first-person schematic walkthrough. All traversals derive from N/E.
   Geometry is illustrative only: no survey, GPS, or exact platform/exit position. */
(() => {
'use strict';
if (typeof N === 'undefined' || typeof E === 'undefined' || document.getElementById('walkmode-open')) return;
const $w=id=>document.getElementById(id);
const idx=Object.keys(N).filter(id=>N[id][0]!=='?');
const area=id=>id==='q2'?'京站 B2':N[id][0]==='商場'?'京站 B1':N[id][0];
const pos=id=>({x:N[id][2]*.09,y:N[id][3]*.09});
const label=id=>N[id][4], title=id=>N[id][1];
const near=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
const base=Object.fromEntries(idx.map(id=>[id,pos(id)]));
const byArea={}; for(const id of idx) (byArea[area(id)]??=[]).push(id);
const links={};for(const id of idx) links[id]=E.filter(e=>e.a===id||e.b===id).map(e=>({id:e.a===id?e.b:e.a,text:e.a===id?e.ab:e.ba})).filter(e=>base[e.id]);
const pointSeg=(x,y,s)=>{const dx=s.b.x-s.a.x,dy=s.b.y-s.a.y,d=dx*dx+dy*dy,t=d?Math.max(0,Math.min(1,((x-s.a.x)*dx+(y-s.a.y)*dy)/d)):0;return Math.hypot(x-s.a.x-dx*t,y-s.a.y-dy*t)};
// B2 schematic platform corridors: no invented stair/exit coordinates.
// Relative placement only communicates east/west and distinct groups.
const railIds=['tra','hsr'];
const railPortals={};
for(const id of railIds){
 const p=base[id],owner=id==='tra'?'臺鐵':'高鐵';
 // Relative order of TRA landmarks from photographed coach signs (3/4 -> 8/9 -> 10/11); only illustrative spacing.
 const offsets=id==='tra'?{traWestGate:-9,lobby:0,traEastGate:2.5,tr3:7}:{hsrWestGate:-11,hsrEastGate:11,hs3:5,lobby:-5};
 railPortals[id]=links[id].map(e=>({...e,origin:id,location:{x:p.x+(offsets[e.id]??0),y:p.y},sign:e.id.endsWith('WestGate')?'← '+owner+'西閘':e.id.endsWith('EastGate')?owner+'東閘 →':e.id==='lobby'?'1F 大廳':'B3 捷運轉乘'}));
}
const portalsFor=id=>railPortals[id]||links[id].filter(e=>area(e.id)!==area(id)).map(e=>({...e,origin:id,location:base[id]}));
const worlds={};const RES=.22;
for(const [floor,ids] of Object.entries(byArea)){
 const segments=[],add=(a,b,r=1.35)=>segments.push({a,b,r});
 for(const id of ids){
  const p=base[id];
  if(floor==='B2'&&railIds.includes(id))add({x:p.x-13,y:p.y},{x:p.x+13,y:p.y},1.85);
  else add(p,p,1.65);
 }
 if(floor==='Y區'||floor==='Z區'||floor==='R區'){
  // Existing route graph describes a public main corridor. Do not draw a shortcut
  // between every exit pair; use one spine and short sign approaches.
  const spine=floor==='Y區'?110*.09:floor==='Z區'?101*.09:151*.09;
  const min=Math.min(...ids.map(i=>base[i].x)),max=Math.max(...ids.map(i=>base[i].x));
  add({x:min,y:spine},{x:max,y:spine},1.55);
  for(const id of ids)add(base[id],{x:base[id].x,y:spine},1.16);
 }else{
  for(const e of E){if(ids.includes(e.a)&&ids.includes(e.b))add(base[e.a],base[e.b]);}
 }
 const bounds=segments.flatMap(s=>[s.a,s.b]);
 const xmin=Math.floor((Math.min(...bounds.map(p=>p.x))-3)/RES)*RES,
 ymin=Math.floor((Math.min(...bounds.map(p=>p.y))-3)/RES)*RES,
 nx=Math.ceil((Math.max(...bounds.map(p=>p.x))+3-xmin)/RES),
 ny=Math.ceil((Math.max(...bounds.map(p=>p.y))+3-ymin)/RES);
 const grid=new Uint8Array(nx*ny);
 for(let iy=0;iy<ny;iy++)for(let ix=0;ix<nx;ix++){
  const x=xmin+(ix+.5)*RES,y=ymin+(iy+.5)*RES;
  grid[iy*nx+ix]=segments.some(s=>pointSeg(x,y,s)<s.r)?1:0;
 }
 const at=(x,y)=>{const i=Math.floor((x-xmin)/RES),j=Math.floor((y-ymin)/RES);return i>=0&&i<nx&&j>=0&&j<ny&&grid[j*nx+i]===1};
 const fits=(x,y)=>at(x,y)&&at(x-.26,y)&&at(x+.26,y)&&at(x,y-.26)&&at(x,y+.26);
 const mini=document.createElement('canvas');mini.width=nx;mini.height=ny;
 const mc=mini.getContext('2d'),im=mc.createImageData(nx,ny);
 for(let i=0;i<grid.length;i++)if(grid[i]){im.data[4*i]=217;im.data[4*i+1]=228;im.data[4*i+2]=226;im.data[4*i+3]=255}
 mc.putImageData(im,0,0);
 worlds[floor]={ids,segments,grid,at,fits,xmin,ymin,nx,ny,mini};
}
const host=document.createElement('div');host.id='walkmode-ui';
host.innerHTML=`
<style>
#walkmode-open{width:100%;background:#243653;color:#f7f5ef;border:0;border-radius:13px;padding:13px;font-weight:700;font-size:15px;cursor:pointer;margin-top:10px}
#walkmode-ui{position:fixed;inset:0;z-index:99999;background:#172335;color:#f9f6ef;font-family:system-ui,-apple-system,"Noto Sans TC",sans-serif;display:none;overscroll-behavior:none}
#walkmode-ui.active{display:flex;flex-direction:column}
#walkmode-ui *{box-sizing:border-box}
#wm-head{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;padding-top:max(12px,env(safe-area-inset-top));background:#142035;gap:8px;flex-shrink:0}
#wm-head b{font-size:17px;letter-spacing:1px}#wm-head small{display:block;color:#aebdc3;font-size:11px;margin-top:2px}
#walkmode-ui button{font:inherit;color:inherit;border:1px solid #ffffff32;border-radius:8px;padding:8px 12px;cursor:pointer;min-height:42px;background:#29414e;line-height:1.2}
#wm-head button{white-space:nowrap}
#wm-scene{position:relative;flex:1;min-height:0;overflow:hidden;isolation:isolate}
#wm-canvas{display:block;width:100%;height:100%;touch-action:none}
#wm-loc{position:absolute;top:12px;left:12px;max-width:calc(100% - 24px);padding:10px 12px;background:#182c36e8;border:1px solid #ffffff25;border-radius:8px;pointer-events:none;box-shadow:0 3px 16px #1115}
#wm-scene:has(#wm-minimap:not([hidden])) #wm-loc{max-width:calc(100% - 161px)}
#wm-minimap{position:absolute;right:10px;top:10px;width:132px;border:1px solid #ffffff45;background:#1b293eea;border-radius:12px;overflow:hidden;pointer-events:none;box-shadow:0 3px 12px #0004}
#wm-minimap[hidden],#wm-turncue[hidden]{display:none}
#wm-minimap canvas{display:block;width:100%;height:auto}
#wm-minimap small{display:block;padding:0 4px 6px;font-size:10px;line-height:1.3;text-align:center;color:#e1e7e6}
#wm-turncue{position:absolute;bottom:12px;left:10px;right:10px;padding:8px;background:#17263ce8;border-radius:10px;border:1px solid #ffffff36;display:flex;align-items:center;gap:6px;justify-content:center;flex-wrap:wrap}
#wm-turncue>span{font-size:11px;color:#e9e5d8;flex-basis:100%;text-align:center}
#wm-turncue button{background:#e6e5db;color:#22354a;border:0;font-size:13px;padding:6px 10px;min-height:44px;flex:1;max-width:115px}
#wm-turncue button:active{background:#d7b58b}
#wm-loc strong{display:block;font-size:18px;color:#fff}#wm-loc span{font-size:12px;color:#d7dddc}
#wm-choose{position:absolute;inset:0;background:#152238f6;display:grid;place-content:center;padding:24px;text-align:left}
#wm-choose[hidden]{display:none}
#wm-choose p{max-width:330px;font-size:13px;line-height:1.6;color:#c1cbd0}
#wm-choose select{max-width:330px;width:100%;font:inherit;font-size:16px;background:#eae7df;color:#243946;border:0;border-radius:8px;padding:13px;margin:10px 0}
#wm-choose button{background:#526a78}
#wm-actions{background:#202c40;padding:8px 12px;display:flex;align-items:flex-start;gap:8px;min-height:50px;max-height:110px;overflow:auto;flex-shrink:0}
#wm-actions button{font-size:12px;background:#596c79;min-width:114px}#wm-actions small{font-size:12px;color:#b9c8cd;line-height:1.5}
#wm-controls{background:#142035;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 16px max(10px,env(safe-area-inset-bottom));flex-shrink:0}
#wm-pad{position:relative;width:104px;height:104px;flex:none;background:#ffffff09;border:1px solid #ffffff43;border-radius:50%;touch-action:none;user-select:none;display:grid;place-items:center}
#wm-pad:before{content:"↑";position:absolute;top:2px;left:47px;color:#92a6af}
#wm-knob{width:44px;height:44px;border-radius:50%;background:#b6c3c5;box-shadow:0 3px 10px #0006;pointer-events:none}
#wm-hint{font-size:12px;color:#bfcbd0;line-height:1.6;max-width:154px}
#wm-hint b{font-size:13px;color:#e6e9e5}
#wm-turns{display:grid;gap:5px;grid-template-columns:1fr 1fr}#wm-turns button{padding:7px;min-width:44px}
#wm-connector{display:block;font-size:12px;padding:6px;color:#f1e0ce;line-height:1.4}
@media(max-width:480px){#wm-controls{padding-left:10px;padding-right:10px}#wm-pad{width:94px;height:94px}#wm-pad:before{left:43px}#wm-hint{max-width:105px;font-size:11px}#wm-turns button{min-width:41px;padding:5px;font-size:12px}}
</style>
<header id="wm-head"><div><b>站內自由試走</b><small>示意 3D・非實測空間／非即時定位</small></div><button id="wm-close" type="button">返回導航</button></header>
<div id="wm-scene"><canvas id="wm-canvas" aria-label="第一人稱站內通廊示意"></canvas><div id="wm-loc"><strong id="wm-floor"></strong><span id="wm-near"></span></div><aside id="wm-minimap" hidden><canvas id="wm-mapcanvas" width="164" height="164" aria-label="跟隨視線的通道示意小地圖"></canvas><small>▲ 面向　◆ 連通點</small></aside><div id="wm-turncue" hidden><span>可走的方向（點一下轉頭）</span></div><section id="wm-choose"><div><h2>從哪裡開始？</h2><p>可自由走動、轉頭看指標。空間依既有站內動線資料簡化建模，尺寸、牆面及實際梯口並非實測；現場以官方指標為準。</p><select id="wm-start" aria-label="試走起點"></select><button id="wm-enter" type="button">進入試走</button></div></section></div>
<div id="wm-actions" aria-live="polite"><small>靠近有連通資料的地點，才會出現樓層或區域選擇。</small></div>
<div id="wm-controls"><div id="wm-pad" aria-label="移動搖桿" role="group"><div id="wm-knob"></div></div><div id="wm-hint"><b>左手拖動＝走</b><br>滑動畫面＝轉頭<br>放手＝停下</div><div id="wm-turns"><button id="wm-left" aria-label="向左轉">↶ 左轉</button><button id="wm-right" aria-label="向右轉">右轉 ↷</button><button id="wm-back" aria-label="轉身">↺ 回頭</button><button id="wm-reset" aria-label="重新選擇起點">換起點</button></div></div>
`;
document.body.append(host);
const opener=document.createElement('button');opener.id='walkmode-open';opener.type='button';opener.textContent='第一人稱自由試走 · 3D';
const map=document.getElementById('mapcard');if(map&&map.querySelector('.space-switch'))map.querySelector('.space-switch').after(opener);else (map||document.body).append(opener);
const cvs=$w('wm-canvas'),ctx=cvs.getContext('2d'),pick=$w('wm-start');
pick.innerHTML='<option value="">請選起點（不預設目的地）</option>';
for(const [floor,ids] of Object.entries(byArea)){const g=document.createElement('optgroup');g.label=floor;for(const id of ids){let opt=document.createElement('option');opt.value=id;opt.textContent=title(id);g.append(opt)}pick.append(g)}
let state=null,open=false,raf=0,last=0,lastActions='',lastCue='',cueAt=0,turns=[],jo={x:0,y:0},keys={},drag=null,padId=null,bodyOverflow='';
const clamp=(a,l,h)=>Math.max(l,Math.min(h,a));
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a));
const nearest=()=>worlds[state.floor].ids.reduce((best,id)=>near(state,base[id])<near(state,base[best])?id:best);
// Inspect the actual walkable collision map; no arrows into a wall.
function turnChoices(w,s){
 const samples=72,step=Math.PI*2/samples,reach=[];
 for(let i=0;i<samples;i++){
  const a=s.yaw+i*step;let d=.18;
  for(;d<=5.4;d+=.16)if(!w.fits(s.x+Math.cos(a)*d,s.y+Math.sin(a)*d))break;
  reach.push(Math.min(d,5.4));
 }
 const peaks=[];
 for(let i=0;i<samples;i++){
  const d=reach[i];if(d<2.9)continue;
  if(d<reach[(i+samples-1)%samples]||d<reach[(i+1)%samples])continue;
  peaks.push({a:norm(i*step),d});
 }
 // Wide flat maxima collapse into one direction, prefer the centre of a passage.
 peaks.sort((a,b)=>b.d-a.d||Math.abs(a.a)-Math.abs(b.a));
 const chosen=[];
 for(const p of peaks){
  if(chosen.some(q=>Math.abs(norm(p.a-q.a))<Math.PI*.29))continue;
  chosen.push(p);
 }
 const groups=new Map();
 for(const p of chosen){
  const a=p.a,abs=Math.abs(a),rel=abs<Math.PI/7?'↑ 直走':abs>Math.PI*6/7?'↓ 回頭':a<0?(abs<Math.PI*3/7?'↖ 左前':'← 左轉'):(abs<Math.PI*3/7?'↗ 右前':'→ 右轉');
  if(!groups.has(rel))groups.set(rel,{...p,rel,yaw:norm(s.yaw+a)});
 }
 return [...groups.values()].sort((a,b)=>a.a-b.a);
}
function updateTurnCues(t){
 if(t-cueAt<120)return;
 cueAt=t;const w=worlds[state.floor];
 turns=turnChoices(w,state);
 const choices=turns.filter(o=>Math.abs(o.a)<Math.PI*6/7);
 const sig=choices.map(o=>o.rel).join('|');
 const el=$w('wm-turncue');el.hidden=!choices.some(o=>Math.abs(o.a)>=Math.PI/7);
 if(sig===lastCue)return;lastCue=sig;
 el.replaceChildren();const s=document.createElement('span');s.textContent='可走的方向（點一下轉頭）';el.append(s);
 for(const o of choices){const b=document.createElement('button');b.type='button';b.textContent=o.rel;b.onclick=()=>{if(!state)return;const opt=turnChoices(worlds[state.floor],state).find(q=>q.rel===o.rel);if(opt){state.yaw=opt.yaw;state.pitch=0;cueAt=0;}};el.append(b)}
}
function drawMini(){
 const c=$w('wm-mapcanvas'),g=c.getContext('2d'),w=worlds[state.floor],S=c.width,k=9;
 g.clearRect(0,0,S,S);g.save();g.translate(S/2,S/2);g.rotate(-state.yaw-Math.PI/2);g.scale(k,k);g.translate(-state.x,-state.y);
 g.imageSmoothingEnabled=true;g.drawImage(w.mini,w.xmin,w.ymin,w.nx*RES,w.ny*RES);
 for(const id of w.ids)for(const p of portalsFor(id)){g.save();g.translate(p.location.x,p.location.y);g.rotate(Math.PI/4);g.fillStyle='#b77550';g.fillRect(-.42,-.42,.84,.84);g.strokeStyle='#fff4d8';g.lineWidth=.10;g.strokeRect(-.42,-.42,.84,.84);g.restore()}
 g.restore();g.save();g.translate(S/2,S/2);g.fillStyle='#99503e';g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-11);g.lineTo(8,9);g.lineTo(0,5);g.lineTo(-8,9);g.closePath();g.fill();g.stroke();g.restore();
}
function spawn(id,previous){
 if(!base[id]) return;
 const floor=area(id);let yaw=0;
 let next=links[id].find(n=>area(n.id)===floor&&n.id!==previous);
 if(next)yaw=Math.atan2(base[next.id].y-base[id].y,base[next.id].x-base[id].x);
 else if(floor==='Y區')yaw=Math.PI;
 let start=base[id];
 if(railPortals[id]){
  const at=railPortals[id].find(e=>e.id===previous);
  if(at){start=at.location;yaw=start.x>base[id].x?Math.PI:0;}
  else yaw=0;
 }
 state={...start,floor,yaw,pitch:0,anchor:id};lastActions='~';lastCue='~';cueAt=0;$w('wm-minimap').hidden=false;updateHUD();updateTurnCues(performance.now());
}
function updateHUD(){
 if(!state)return;
 const n=state.floor==='B2'&&railIds.includes(state.anchor)?state.anchor:nearest(),d=near(state,base[n]);$w('wm-floor').textContent=state.floor;$w('wm-near').textContent=(d<2||railIds.includes(n)?'位置：':'最近指標：')+title(n);if(state.floor==='B2'&&railIds.includes(n))$w('wm-near').textContent+='｜東西方向示意';
 const available=worlds[state.floor].ids.flatMap(portalsFor).filter(e=>near(state,e.location)<1.7);
 const sig=available.map(e=>e.origin+'>'+e.id).sort().join('|');if(sig===lastActions)return;lastActions=sig;
 const p=$w('wm-actions');p.replaceChildren();
 if(!available.length){let sm=document.createElement('small');sm.textContent=railIds.includes(state.anchor)&&state.floor==='B2'?'月台示意：沿東西方向自由走，靠近各出口群才可換樓層。實際梯口看現場。':'繼續走向指標；靠近已有連通資料的位置後才可選擇其他樓層／區域。';p.append(sm);return}
 for(const e of available){const b=document.createElement('button');b.type='button';b.textContent='前往 '+area(e.id)+' · '+label(e.id);b.title=e.text;b.onclick=()=>{if(!state||near(state,e.location)>=1.7)return;spawn(e.id,e.origin);};p.append(b)}
}
function move(dt){
 const w=worlds[state.floor];let forward=jo.y+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);
 let strafe=jo.x+(keys.KeyD?1:0)-(keys.KeyA?1:0);const l=Math.hypot(forward,strafe);if(l>1){forward/=l;strafe/=l}
 if(keys.ArrowLeft)state.yaw-=dt*2;if(keys.ArrowRight)state.yaw+=dt*2;
 const dx=(Math.cos(state.yaw)*forward-Math.sin(state.yaw)*strafe)*dt*3.4,
 dy=(Math.sin(state.yaw)*forward+Math.cos(state.yaw)*strafe)*dt*3.4;
 if(w.fits(state.x+dx,state.y))state.x+=dx;if(w.fits(state.x,state.y+dy))state.y+=dy;
}
function draw(){
 if(!state||!ctx)return;
 const W=cvs.width,H=cvs.height,world=worlds[state.floor],center=H*.47+state.pitch*H*.25,focal=W/(2*Math.tan(Math.PI*76/360));
 const ceil=ctx.createLinearGradient(0,0,0,Math.max(1,center));ceil.addColorStop(0,'#bcc6c7');ceil.addColorStop(1,'#8a979b');ctx.fillStyle=ceil;ctx.fillRect(0,0,W,center);
 const floor=ctx.createLinearGradient(0,center,0,H);floor.addColorStop(0,'#818d91');floor.addColorStop(1,'#d4d1c6');ctx.fillStyle=floor;ctx.fillRect(0,center,W,H-center);
 // Perspective-projected floor stripes; stylized surface, not real tiles.
 ctx.strokeStyle='#f1f0df44';ctx.lineWidth=1;
 for(let d=.7;d<22;d+=1.3){const row=center+1.4*focal/d;if(row>center&&row<H){ctx.beginPath();ctx.moveTo(0,row);ctx.lineTo(W,row);ctx.stroke()}}
 const rayStep=2,depths=new Float32Array(Math.ceil(W/rayStep)),accent=state.floor==='Y區'?'#b19454':state.floor==='Z區'?'#956e73':state.floor==='R區'?'#58705b':'#526875';
 for(let u=0;u<W;u+=rayStep){
  const a=state.yaw+Math.atan((u-W/2)/focal),cx=Math.cos(a),cy=Math.sin(a);
  let d=.08;for(;d<32;d+=.11)if(!world.at(state.x+cx*d,state.y+cy*d))break;
  const p=Math.max(.08,d*Math.cos(a-state.yaw));depths[u/rayStep]=p;
  const top=center-(2.65-1.38)*focal/p,bot=center+1.38*focal/p;
  const wx=state.x+cx*d,wy=state.y+cy*d;
  const v=Math.max(62,Math.min(210,203-p*5.6+((Math.floor(wx*2)+Math.floor(wy*2))%5===0?12:0)));
  ctx.fillStyle='rgb('+v+','+(v+2)+','+(v+1)+')';ctx.fillRect(u,top,rayStep+1,bot-top);
  ctx.fillStyle=accent;ctx.globalAlpha=.8;ctx.fillRect(u,center+.43*focal/p,rayStep+1,.10*focal/p);ctx.globalAlpha=1;
  ctx.fillStyle='#2a414b33';ctx.fillRect(u,top,rayStep+1,.09*focal/p);
 }
 // Direction signs are placed in illustrative groups, not physical surveyed fixtures.
 if(state.floor==='B2'&&railIds.includes(state.anchor)){
  const p=base[state.anchor],proj=(x,y,z)=>{let dx=x-state.x,dy=y-state.y,dep=dx*Math.cos(state.yaw)+dy*Math.sin(state.yaw);if(dep<.7)return null;return {x:W/2+(-dx*Math.sin(state.yaw)+dy*Math.cos(state.yaw))*focal/dep,y:center-(z-1.38)*focal/dep,d:dep}};
  for(let x=p.x+12;x>=p.x-12;x-=3){
   const a=proj(x,p.y-.48,2.55),b=proj(x,p.y+.48,2.55);if(!a||!b)continue;
   if(a.x< -20||a.x>W+20||a.d>depths[Math.max(0,Math.min(depths.length-1,Math.floor(a.x/rayStep)))]+.5)continue;
   ctx.strokeStyle='#f4ead2';ctx.lineWidth=Math.max(1,4/a.d);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
  }
 }
 // A rust-coloured ground marker locates each nearby, visible cross-floor portal.
 for(const id of world.ids)for(const e of portalsFor(id)){
  const dx=e.location.x-state.x,dy=e.location.y-state.y,z=dx*Math.cos(state.yaw)+dy*Math.sin(state.yaw);
  if(z<.7||z>18)continue;
  const px=W/2+(-dx*Math.sin(state.yaw)+dy*Math.cos(state.yaw))*focal/z;
  if(px<0||px>=W||z>depths[Math.floor(px/rayStep)]+.5)continue;
  const py=center+1.38*focal/z,rx=clamp(focal/z*.36,5,50);
  ctx.fillStyle='#99503e';ctx.strokeStyle='#fff2d3';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(px,py,rx,rx*.36,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffffff';ctx.font='bold '+clamp(rx*.7,9,24)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('◆',px,py);
 }
 const markers=world.ids.flatMap(id=>railPortals[id]?railPortals[id].map(e=>({p:e.location,text:e.sign})): [{p:base[id],text:label(id)}]);
 const signs=markers.map(({p,text})=>{const d=Math.hypot(p.x-state.x,p.y-state.y),a=norm(Math.atan2(p.y-state.y,p.x-state.x)-state.yaw);return {text,d,a,z:d*Math.cos(a)}}).filter(o=>Math.abs(o.a)<1.05&&o.z>.65&&o.d<24).sort((a,b)=>b.z-a.z);
 for(const s of signs){
  const px=W/2+Math.tan(s.a)*focal,py=center-(2.0-1.38)*focal/s.z;
  const dep=depths[Math.floor(px/rayStep)];if(dep&&s.z>dep+.42)continue;
  const fs=clamp(focal/s.z*.30,11,29),txt=s.text;ctx.font='600 '+fs+'px system-ui';const tw=ctx.measureText(txt).width+fs*1.3,th=fs*1.8;
  ctx.fillStyle='#20324a';ctx.fillRect(px-tw/2,py-th/2,tw,th);ctx.fillStyle=accent;ctx.fillRect(px-tw/2,py+th/2-3,tw,3);
  ctx.fillStyle='#fff9ea';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,px,py);
 }
 ctx.fillStyle='#ffffff50';ctx.fillRect(W/2-3,center,6,1);ctx.fillRect(W/2,center-3,1,7);
}
function tick(t){if(!open)return;const dt=Math.min((t-last)/1000||0,.045);last=t;if(state){move(dt);draw();drawMini();updateTurnCues(t);updateHUD()}raf=requestAnimationFrame(tick)}
function resize(){const r=cvs.getBoundingClientRect();cvs.width=Math.max(1,Math.min(720,Math.round(r.width)));cvs.height=Math.max(1,Math.round(cvs.width*r.height/Math.max(r.width,1)))}
function stop(){open=false;cancelAnimationFrame(raf);host.classList.remove('active');document.body.style.overflow=bodyOverflow;jo={x:0,y:0};keys={};drag=null;padId=null;$w('wm-knob').style.transform='';opener.focus()}
opener.onclick=()=>{if(open)return;open=true;bodyOverflow=document.body.style.overflow;document.body.style.overflow='hidden';host.classList.add('active');state=null;$w('wm-minimap').hidden=true;$w('wm-turncue').hidden=true;pick.value=base[document.getElementById('from')?.value]?document.getElementById('from').value:'';$w('wm-choose').hidden=false;resize();last=performance.now();raf=requestAnimationFrame(tick)};
$w('wm-enter').onclick=()=>{if(!base[pick.value]){pick.focus();return}$w('wm-choose').hidden=true;spawn(pick.value)};
$w('wm-close').onclick=stop;
$w('wm-reset').onclick=()=>{state=null;$w('wm-minimap').hidden=true;$w('wm-turncue').hidden=true;$w('wm-choose').hidden=false;$w('wm-actions').replaceChildren();lastActions='';jo={x:0,y:0}};
$w('wm-back').onclick=()=>{if(state)state.yaw+=Math.PI};
$w('wm-left').onclick=()=>{if(state)state.yaw-=Math.PI/8};
$w('wm-right').onclick=()=>{if(state)state.yaw+=Math.PI/8};
window.addEventListener('resize',()=>{if(open)resize()});window.addEventListener('blur',()=>{keys={};jo={x:0,y:0};$w('wm-knob').style.transform=''});
function joy(e){const r=$w('wm-pad').getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,n=Math.max(1,Math.hypot(dx,dy)/(r.width*.34));jo={x:dx/n/(r.width*.34),y:-dy/n/(r.width*.34)};$w('wm-knob').style.transform='translate('+dx/n+'px,'+dy/n+'px)'}
const pad=$w('wm-pad');pad.addEventListener('pointerdown',e=>{e.preventDefault();padId=e.pointerId;pad.setPointerCapture(e.pointerId);joy(e)});pad.addEventListener('pointermove',e=>{if(e.pointerId===padId)joy(e)});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(ev,e=>{if(e.pointerId===padId){padId=null;jo={x:0,y:0};$w('wm-knob').style.transform=''}});
cvs.addEventListener('pointerdown',e=>{if(!state)return;cvs.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY}});
cvs.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id||!state)return;state.yaw-=(e.clientX-drag.x)*.009;state.pitch=clamp(state.pitch+(e.clientY-drag.y)*.004,-.55,.55);drag.x=e.clientX;drag.y=e.clientY});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])cvs.addEventListener(ev,e=>{if(drag?.id===e.pointerId)drag=null});
window.addEventListener('keydown',e=>{if(!open)return;if(e.key==='Escape'){stop();return}if(state&&/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(e.code)){e.preventDefault();keys[e.code]=true}});
window.addEventListener('keyup',e=>{delete keys[e.code]});
window.addEventListener('pagehide',()=>{if(open)stop()});
// read-only diagnostic hook for repeatable automated checks
window.stationWalkDiagnostics={inspect:()=>({state:state&&{...state},areas:Object.keys(worlds),nodes:idx.length,open,turns:turns.map(t=>({...t}))}),test:()=>Object.entries(worlds).map(([floor,w])=>({floor,nodes:w.ids.length,anchorsValid:w.ids.every(id=>w.fits(base[id].x,base[id].y)),portalsValid:w.ids.flatMap(portalsFor).every(e=>w.fits(e.location.x,e.location.y))}))};
})();
