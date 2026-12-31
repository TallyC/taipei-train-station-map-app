'use strict';
// Architectural schematic, not measured geometry. One coordinate space for station, attached concourses and malls.
(function(){
const el=id=>document.getElementById(id), scene=el('threeMap'), panel=el('threeWrap');
const levels={'1F':290,'B1':145,'B2':0,'B3':-145,'B4':-290,'Y區':145,'Z區':145,'R區':145};
const coreFloors=['1F','B1','B2','B3','B4'];
const colors={'1F':'#d5c2a2','B1':'#b5c9cd','B2':'#c9d1d8','B3':'#7ab3db','B4':'#da969c','Y區':'#e5b758','Z區':'#cf9dab','R區':'#aa9ecc'};
let az=-.45, tilt=.52, zoom=1, offset=[0,0], mode='3d', focus=false, showRoute=true, cameraVersion=0;
let width=760,height=740, centerX=0,centerY=0,scale=1,objects=[],labels=[],points=[];
let allW={};
function at(id){const n=N[id];if(!n||n[0]==='?')return null;let z=levels[n[0]], x=n[2]-180,y=n[3]-151;
 if(n[0]==='Y區'){const k=Number(id.match(/^y(\d+)/)?.[1]||28);x=76-(Math.ceil(k/2)-1)*34;y=-188+(k%2?-14:14);if(id==='beimen'){x=-389;y=-188}}
 else if(n[0]==='Z區'){let k=+id.slice(1);x=-93-(Math.ceil(k/2)-1)*41;y=178+(k%2?-12:12)}
 else if(n[0]==='R區'){const sequence=['r1','r2','r3e','r4e','r5','r6','zhong','r7','r8','r9','r10','r11','shuang'];let k=sequence.indexOf(id);x=142+(k%2?11:-11);y=-153-k*27;}
 else if(n[0]==='商場'){z=id==='q2'?levels.B2:levels.B1;x=-36+(id==='qy5'?-43:id==='q2'?22:50);y=-252+(id==='q2'?9:0)}
 else if(id==='q1'){x=-30;y=-252;z=levels['1F']}
 else if(id==='y'){x=76;y=-150}
 else if(id==='z'){x=-94;y=151}
 else if(id==='r'){x=142;y=-129}
 else if(id==='a1'){x=-208;y=-127}
 return [x,y,z+4]}
for(const id of Object.keys(N))allW[id]=at(id);
function raw(p){const [x,y,z]=p,c=Math.cos(az),s=Math.sin(az),ct=Math.cos(tilt),st=Math.sin(tilt),u=c*x-s*y,v=s*x+c*y;return [u,v*st-z*ct,v*ct+z*st]}
function project(p){const r=raw(p); return [(r[0]-centerX)*scale*zoom+width/2+offset[0],(r[1]-centerY)*scale*zoom+height/2+offset[1],r[2]]}
function poly(v,fill,stroke,op=1,sw=1){objects.push({kind:'poly',v,fill,stroke,op,sw,depth:v.reduce((a,p)=>a+raw(p)[2],0)/v.length})}
function line(v,stroke,sw=1,op=1,dash=''){objects.push({kind:'line',v,stroke,sw,op,dash,depth:v.reduce((a,p)=>a+raw(p)[2],0)/v.length+.02})}
function box(x,y,z,w,h,d,top,side,stroke,op=1){const a=[x,y,z],b=[x+w,y,z],c=[x+w,y+h,z],e=[x,y+h,z],a0=[x,y,z-d],b0=[x+w,y,z-d],c0=[x+w,y+h,z-d],e0=[x,y+h,z-d];poly([a,b,b0,a0],side,stroke,op,.7);poly([b,c,c0,b0],side,stroke,op,.7);poly([c,e,e0,c0],side,stroke,op,.7);poly([e,a,a0,e0],side,stroke,op,.7);poly([a,b,c,e],top,stroke,op,.8)}
function surface(x,y,z,w,h,fill,stroke,op=1){poly([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],fill,stroke,op,.7)}
function textAt(p,txt,style='area',id='',floor=''){labels.push({p,txt,style,id,floor})}
function active(f){if(!focus)return true;return levelOf(activeFloor)===levelOf(f)}
function levelOf(f){return f==='商場'?'B1':['Y區','Z區','R區'].includes(f)?'B1':f}
function build(){
 objects=[];labels=[];points=[];
 const base=[-159,-115,318,230];
 const core=coreFloors.filter(active).reverse();
 for (const f of core){const z=levels[f], c=colors[f];
  box(base[0],base[1],z,base[2],base[3],10,'#f5f6f7','#b8bdc5','#929eac',1);
  textAt([165,98,z+5],f,'floor','',f);
  if(f==='1F'){
   // Roofless central station mass to show entrance court rather than hide interior.
   box(-121,-84,z+15,242,168,15,'#dddce1','#b1a7a7','#a99ba0');
   box(-78,-54,z+17,156,108,2,'#f7f6f5','#d6c9c9','#b6a4a2');
   // Architectural wings and north/south porticoes.
   for(const [x,y,w,h] of [[-117,-79,37,157],[80,-79,37,157],[-79,-80,157,26],[-79,54,157,26]])box(x,y,z+23,w,h,9,'#d8c9c7','#ae9fa0','#a79391');
   textAt([0,0,z+26],'中央大廳','area');
   textAt([0,-130,z+3],'市民大道・北','sub');textAt([0,138,z+3],'忠孝西路・南','sub');
   box(-79,-291,z+16,120,85,15,'#c5b9bb','#ac9c9d','#b2a3a4');textAt([-19,-248,z+19],'京站','area');
   for(const [id,n] of Object.entries(N))if(n[0]==='1F'&&id!=='lobby'&&id!=='q1')surface(allW[id][0]-6,allW[id][1]-5,z+3,12,10,'#8b755b','#fff');
  }
  if(f==='B1'){
   box(-119,-73,z+3,239,141,3,'#d6e0e3','#aebdc4','#9fb0b9');
   for(const [x,y,w,h] of [[-151,-105,302,22],[-151,68,302,27],[-150,-83,25,150],[123,-83,27,150]])box(x,y,z+5,w,h,3,'#b9d3d0','#9bb4b1','#94b1b0');
   for(const [x,y] of [[-60,-5],[63,-5]])box(x-35,y-29,z+7,70,58,4,'#e8f0f0','#aabebd','#9eb4b1');
   textAt([-60,-5,z+12],'西閘','area');textAt([63,-5,z+12],'東閘','area');box(-109,78,z+7,80,42,4,'#b6d6cd','#88afa1','#7ca79a');textAt([-73,100,z+12],'K 東森廣場','zone');
   // Y corridor north, Z corridor south-west, R corridor north-east; each actually continues out of core.
   box(-389,-206,z,475,35,9,'#f0d591','#be9450','#ba9555');textAt([-195,-187,z+8],'Y 台北地下街','zone');
   box(-267,166,z,187,25,9,'#e3bbc5','#b28594','#b68b98');textAt([-185,177,z+7],'Z 站前地下街','zone');
   box(118,-489,z,49,355,9,'#ddd4ef','#ac9bc9','#aa9bc8');textAt([143,-327,z+9],'R 中山地下街','zone');
   box(-242,-154,z,65,54,9,'#c9c2df','#9f94c3','#948bb7');textAt([-209,-128,z+8],'A1 機捷','area');
   box(-104,-273,z,152,49,9,'#e1d8d5','#b7a5a1','#b9a8a5');textAt([-29,-249,z+6],'京站 B1','area');
   // connectors reflect topology, not surveyed geometry.
   for(const [a,b] of [['b1n','y'],['y','y1'],['y12','a1'],['b1s','z'],['z','z2'],['b1west','b1nw'],['b1n','b1nw'],['b1nw','a1'],['b1n','r'],['r','r1'],['r1','q1b'],['y5','qy5']]){const u=allW[a],v=allW[b];if(u&&v)line([u,v],'#83a7a4',2,.6)}
   textAt([142,-470,z+6],'雙連方向','sub');textAt([-386,-187,z+8],'北門','sub');
  }
  if(f==='B2'){
   // four railway tracks, parallel railways; no assertion about exact stair/coach alignments.
   for(let i=0;i<4;i++){let y=-85+i*49, railCol=i<2?'#607e92':'#a88348';box(-139,y,z+4,278,35,3,i<2?'#d9e4e9':'#eadcc1','#a4b4be','#92a6b1');
    for(const yy of [y+10,y+25])line([[-134,yy,z+7],[134,yy,z+7]],railCol,1.8,.9);
    for(let x=-130;x<136;x+=13)line([[x,y+9,z+6],[x,y+26,z+6]],railCol,.7,.55);
    textAt([-146,y+17,z+7],String(4-i),'rail');
   }
   textAt([0,-69,z+10],'台鐵 3・4 月台','area');textAt([0,29,z+10],'高鐵 1・2 月台','area');
   box(-47,101,z+4,175,39,5,'#b5c7d8','#91b2cf','#7fa9c9');textAt([42,121,z+10],'板南線大廳','sub');
   box(-79,-278,z,120,45,9,'#e1d8d5','#b7a5a1','#b9a8a5');textAt([-20,-256,z+8],'京站 B2','area');
  }
  if(f==='B3'){
   box(-129,-87,z+4,196,137,4,'#d7e3e6','#a1b2b9','#9baeb7');textAt([-30,-25,z+10],'台鐵／高鐵轉乘','area');
   box(67,-116,z+4,78,173,4,'#f1ccd0','#ca9ba2','#c18993');textAt([104,-35,z+10],'紅線大廳','area');
   box(-139,89,z+4,284,37,4,'#a5b8cb','#8bb1ca','#77a3c7');
   for(const yy of [97,119])line([[-130,yy,z+7],[136,yy,z+7]],'#345775',2);
   textAt([0,107,z+9],'板南線 B3 月台','area');
  }
  if(f==='B4'){
   box(20,-118,z+4,108,236,4,'#f1c4ca','#c38c95','#b77a83');
   for(const xx of [34,114])line([[xx,-109,z+7],[xx,109,z+7]],'#b93849',2);
   surface(46,-110,z+5,54,220,'#f9e5e7','#ad858a');textAt([75,-8,z+12],'淡水信義線 B4','area');
  }
 }
 const start=el('from').value,end=el('to').value;
 // Collect visible destination markers. Route points given priority, all other anchor symbols available in 2D/selector.
 const routeNodes=new Set(route?.nodes||[]), keys=['lobby','north1','north3','south1','tra','hsr','bl2','bl3','r3','r4','b1west','b1east','b1nw','y','z','r','a1','k','q1','q1b','q2','y12','beimen','zhong','shuang'];
 for(const [id,p] of Object.entries(allW)){if(!p)continue;const f=N[id][0];if(f==='商場'? !active(id==='q2'?'B2':'B1'):!active(f))continue;if(id===start||id===end||routeNodes.has(id)||keys.includes(id)){points.push({id,p,selected:id===start||id===end,on:routeNodes.has(id)});if(id===start||id===end||routeNodes.has(id)&&!keys.includes(id))textAt(p,N[id][4],id===start?'start':id===end?'end':'route',id,f)}}
}
function format(v){return v.map(p=>project(p).slice(0,2).map(n=>n.toFixed(1)).join(',')).join(' ')}
function fit(){const coords=objects.flatMap(o=>o.v).map(raw);let xx=coords.map(x=>x[0]),yy=coords.map(x=>x[1]);const minX=Math.min(...xx),maxX=Math.max(...xx),minY=Math.min(...yy),maxY=Math.max(...yy);centerX=(minX+maxX)/2;centerY=(minY+maxY)/2;scale=Math.min((width-62)/(maxX-minX),(height-72)/(maxY-minY));}
function routePart(a,b){const u=allW[a],v=allW[b];if(!u||!v)return '';let both=active(N[a][0]==='商場'?(a==='q2'?'B2':'B1'):N[a][0])&&active(N[b][0]==='商場'?(b==='q2'?'B2':'B1'):N[b][0]);if(focus&&!both)return '';const dz=Math.abs(u[2]-v[2]);const pts=[u];if(N[a][0]==='Y區'&&N[b][0]==='Y區'){pts.push([u[0],-188,u[2]],[v[0],-188,v[2]])}else if(dz<10&&Math.abs(u[0]-v[0])>10&&Math.abs(u[1]-v[1])>10){const y=(u[1]+v[1])/2;pts.push([u[0],y,u[2]],[v[0],y,v[2]])}pts.push(v);
 const path=format(pts),dash=dz>10?'stroke-dasharray="9 6"':'';
 return '<polyline points="'+path+'" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity=".87" '+dash+'/><polyline points="'+path+'" fill="none" stroke="#007c70" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round" '+dash+' marker-end="url(#direction3)"/>'}
function labelSVG(l, occupied){const [x,y]=project(l.p);if(x<10||x>width-10||y<10||y>height-10)return '';let style=l.style,important=['floor','start','end','zone'].includes(style),size=style==='floor'?17:style==='zone'?14:style==='area'?14:style==='rail'?11:13,w=Math.max(26,Math.min(162,l.txt.length*(size-1)+17)),h=style==='floor'?26:21;let lx=Math.max(w/2+4,Math.min(width-w/2-4,x)),ly=Math.max(16,Math.min(height-17,y-10));if(style==='floor'){lx=Math.min(width-w/2-3,x+10);ly=y-2}
 const candidates=[ly,ly-20,ly+20,ly-40,ly+40];
 for(const cy of candidates){let box=[lx-w/2,cy-h/2,lx+w/2,cy+h/2];if(occupied.every(k=>box[2]<k[0]-2||box[0]>k[2]+2||box[3]<k[1]-2||box[1]>k[3]+2)){ly=cy;occupied.push(box);break}if(cy===candidates[candidates.length-1]){if(!important)return '';occupied.push(box)}}
 let fill=style==='zone'?({'Y':'#b58532','Z':'#a76079','R':'#7963a8','K':'#37836f'}[l.txt[0]]||'#527078'):style==='floor'?'#142035':style==='start'?'#142035':style==='end'?'#99503e':style==='route'?'#d9f1e9':'#fff',stroke=style==='area'?'#bccdd1':'none',fg=important?'#fff':style==='route'?'#0c655d':'#344861';
 return '<g '+(l.id?'data-place="'+l.id+'" role="button" tabindex="0" aria-label="'+esc(N[l.id][1])+'"':l.floor&&style==='floor'?'data-floor="'+l.floor+'" role="button" tabindex="0" aria-label="'+l.floor+'"':'')+' class="three-label"><rect x="'+(lx-w/2).toFixed(1)+'" y="'+(ly-h/2).toFixed(1)+'" width="'+w+'" height="'+h+'" rx="5" fill="'+fill+'" stroke="'+stroke+'" opacity=".96"/><text x="'+lx.toFixed(1)+'" y="'+(ly+size*.34).toFixed(1)+'" text-anchor="middle" font-size="'+size+'" font-weight="'+(important?750:650)+'" fill="'+fg+'">'+esc(l.txt)+'</text></g>'}
function render3D(){if(mode!=='3d')return;const mobile=scene.clientWidth<475;width=mobile?500:760;height=mobile?720:740;scene.setAttribute('viewBox','0 0 '+width+' '+height);build();fit();let s='<defs><linearGradient id="fog3" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f6f7f8"/><stop offset="1" stop-color="#e8ebef"/></linearGradient><marker id="direction3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#007c70"/></marker></defs><rect width="' + width + '" height="' + height + '" rx="13" fill="url(#fog3)"/>';
 const depthSorted=objects;for(const o of depthSorted){const p=format(o.v);s+=o.kind==='poly'?'<polygon points="'+p+'" fill="'+o.fill+'" stroke="'+o.stroke+'" stroke-width="'+o.sw+'" opacity="'+o.op+'" stroke-linejoin="round"/>':'<polyline points="'+p+'" fill="none" stroke="'+o.stroke+'" stroke-width="'+o.sw+'" opacity="'+o.op+'" stroke-linecap="round" '+(o.dash?'stroke-dasharray="'+o.dash+'"':'')+'/>'}
 if(showRoute&&route)for(const leg of route.legs)s+=routePart(leg.from,leg.to);
 for(const p of points){const [x,y]=project(p.p);if(x<0||x>width||y<0||y>height)continue;let color=p.selected?(p.id===el('from').value?'#142035':'#99503e'):p.on?'#007c70':'#72939d';s+='<g data-place="'+p.id+'" role="button" tabindex="0" aria-label="'+esc(N[p.id][1])+'" class="three-node"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(p.selected?7:p.on?4.5:3.0)+'" fill="'+color+'" stroke="white" stroke-width="1.5"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="14" fill="transparent"/></g>'}
 let occ=[];if(!focus&&mobile)labels=labels.filter(l=>l.style==='floor'||l.style==='start'||l.style==='end'||l.style==='zone'||l.style==='area'&&!['西閘','東閘','台鐵 3・4 月台','高鐵 1・2 月台','台鐵／高鐵轉乘','紅線大廳','京站 B2','京站 B1'].includes(l.txt));labels.sort((a,b)=>['start','end','floor','zone'].includes(a.style)?-1:['start','end','floor','zone'].includes(b.style)?1:0);for(const l of labels)s+=labelSVG(l,occ);
 // Compass projected against same camera; never detach orientation from map.
 const o=[width-50,height-53],vx=Math.sin(az)*27,vy=-Math.cos(az)*Math.sin(tilt)*27;
 s+='<g aria-hidden="true"><circle cx="'+o[0]+'" cy="'+o[1]+'" r="37" fill="#fff" opacity=".9" stroke="#c2d3d7"/><path d="M'+o[0]+' '+o[1]+'L'+(o[0]+vx)+' '+(o[1]+vy)+'" stroke="#253e5f" stroke-width="3"/><text x="'+(o[0]+vx*1.32)+'" y="'+(o[1]+vy*1.32)+'" font-size="14" text-anchor="middle" fill="#203b5b" font-weight="700">北</text></g>';
 scene.innerHTML=s;scene.dataset.camera=String(++cameraVersion);scene.dataset.focus=focus?'single':'all';el('focus3').textContent=focus?'顯示全站':'只看此層';el('zoomPct3').textContent=Math.round(zoom*100)+'%';
}
const previous=mapDraw;mapDraw=function(){previous();render3D()};
function toggle(v){mode=v;panel.hidden=v!=='3d';el('mapBox2').hidden=v==='3d';el('zoomMap').hidden=v==='3d';el('mode3').setAttribute('aria-pressed',String(v==='3d'));el('mode2').setAttribute('aria-pressed',String(v==='2d'));if(v==='3d')render3D();else focusY2D()}
function camera(d,t=0){az+=d;tilt=Math.max(.25,Math.min(1.17,tilt+t));render3D()}
el('mode3').onclick=()=>toggle('3d');el('mode2').onclick=()=>toggle('2d');
el('spinL3').onclick=()=>camera(.39);el('spinR3').onclick=()=>camera(-.39);el('tilt3').onclick=()=>camera(0,tilt>.85?-.45:.45);
el('focus3').onclick=()=>{focus=!focus;zoom=1;offset=[0,0];render3D()};
el('route3').onclick=()=>{showRoute=!showRoute;el('route3').setAttribute('aria-pressed',String(showRoute));el('route3').textContent=showRoute?'隱藏路線':'顯示路線';render3D()};
el('plus3').onclick=()=>{zoom=Math.min(2.8,zoom+.25);render3D()};el('minus3').onclick=()=>{zoom=Math.max(.7,zoom-.25);render3D()};
el('reset3').onclick=()=>{az=-.45;tilt=.52;zoom=1;offset=[0,0];focus=false;render3D()};
const hands=new Map();let drag=false, pinch=0, last=null, cut=false;
function pos(e){return [e.clientX,e.clientY]}function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
scene.addEventListener('pointerdown',e=>{hands.set(e.pointerId,pos(e));if(hands.size===1){last=pos(e);drag=false;cut=false}else{let ps=[...hands.values()];pinch=dist(ps[0],ps[1]);cut=true;}});
scene.addEventListener('pointermove',e=>{if(!hands.has(e.pointerId))return;hands.set(e.pointerId,pos(e));if(hands.size>1){const ps=[...hands.values()],d=dist(ps[0],ps[1]);if(pinch>0)zoom=Math.max(.7,Math.min(2.8,zoom*d/pinch));pinch=d;cut=true;render3D();return}let p=pos(e);if(!last)last=p;const dx=p[0]-last[0],dy=p[1]-last[1];if(Math.abs(dx)+Math.abs(dy)>2){drag=true;cut=true;scene.setPointerCapture(e.pointerId);if(zoom>1.25){offset[0]+=dx*width/scene.clientWidth;offset[1]+=dy*height/scene.clientHeight;render3D()}else camera(dx*.009,dy*.007)}last=p});
function release(e){hands.delete(e.pointerId);if(!hands.size){last=null;pinch=0}}scene.addEventListener('pointerup',release);scene.addEventListener('pointercancel',release);scene.addEventListener('click',e=>{if(cut){e.preventDefault();e.stopPropagation();cut=false}},true);
scene.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const g=e.target.closest('[data-place],[data-floor]');if(g){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}}});
scene.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.7,Math.min(2.8,zoom*(e.deltaY>0?.88:1.14)));render3D()},{passive:false});
document.addEventListener('click',e=>{if(mode!=='3d')return;const b=e.target.closest('#layers [data-floor],#floors [data-floor],#threeMap [data-floor]');if(!b)return;focus=true;zoom=1;offset=[0,0]},true);
let rt;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(render3D,100)});
toggle('3d');
const loadState=el('loadState');if(loadState){loadState.textContent='3D 已載入 · V-1.111';loadState.dataset.ready='true';}
})();
