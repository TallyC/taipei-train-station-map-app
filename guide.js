'use strict';
const $=x=>document.getElementById(x), fl=['1F','B1','B2','B3','B4','商場','Y區','Z區','R區'];
const N={
 lobby:['1F','車站中央大廳',170,147,'1F'],north1:['1F','北一門',265,69,'北一門'],north3:['1F','北三門',87,69,'北三門'],south1:['1F','南一門',265,230,'南一門'],q1:['1F','京站 1F 承德路入口',87,28,'京站 1F'], 
 b1west:['B1','臺鐵高鐵西側出口',120,147,'西側出口'],b1east:['B1','臺鐵高鐵東側出口',242,147,'東側出口'],b1n:['B1','北側通道・市民大道方向',190,74,'北側通道'],b1s:['B1','南側通道・忠孝西路方向',190,202,'南側通道'],
 m1:['B1','M1 北一門旁指標',267,61,'M1'],m2:['B1','M2 市民大道指標',322,91,'M2'],m3:['B1','M3 天成飯店指標',293,216,'M3'],m4:['B1','M4 南一門指標',182,247,'M4'],m5:['B1','M5 站前廣場指標',89,255,'M5'],m6:['B1','M6 凱撒飯店指標',141,282,'M6'],m7:['B1','M7 中山北路指標',325,263,'M7'],m8:['B1','M8 公園路指標',247,282,'M8'],
 r:['B1','R區・中山地下街入口',294,22,'R區'],r1:['B1','R1・台北轉運站連通',335,18,'R1'],y:['B1','Y區・台北地下街',104,44,'Y區'],y4:['Y區','Y4・臺鐵側連通指標',0,0,'Y4'],y5:['Y區','Y5・京站 B1 連通指標',0,0,'Y5'],k:['B1','K區・東森廣場地下街',111,192,'K區'],z:['B1','Z區・站前地下街',28,256,'Z區'],a1:['B1','A1 機場捷運連通入口',27,76,'A1'],q1b:['商場','京站 B1 Q小路入口',120,89,'京站 B1'],q2:['商場','京站 B2 Y3 入口',120,230,'京站 B2'],y3:['Y區','Y3・京站 B2 連通指標',0,0,'Y3'],qy5:['商場','京站 B1 Y5 連通入口',275,89,'Y5入口'],
 tra:['B2','臺鐵 B2 月台・第3、4月台',129,100,'臺鐵 B2'],hsr:['B2','高鐵 B2 月台・第1、2月台',129,188,'高鐵 B2'],bl2:['B2','板南線 B2 捷運大廳',240,264,'藍線大廳'],
 tr3:['B3','臺鐵 B3 捷運轉乘出口',167,96,'臺鐵出口'],hs3:['B3','高鐵 B3 捷運轉乘出口',167,165,'高鐵出口'],r3:['B3','淡水信義線 B3 捷運大廳',270,115,'紅線大廳'],bl3:['B3','藍線・板南線 B3 月台 BL12',183,263,'藍線 BL12'],
 r4:['B4','紅線・淡水信義線 B4 月台 R10',230,135,'紅線 R10'],
 asia:['?','亞太會館（地址待確認）',0,0,'待確認']
};
// 出口代號代表地下公共通廊的路標，不保證地面出入口開放。
for(const [area,max] of [['Y區',28],['Z區',10]])for(let i=1;i<=max;i++){
 const id=area[0].toLowerCase()+i,band=area==='Y區'&&i>14?1:0,group=Math.ceil(i/2)-(band?7:0),count=area==='Y區'?7:5;
 const x=325-(group-1)*(290/(count-1)),y=(band?197:73)+(i%2?0:56);
 const closed=area==='Y區'&&[18,22].includes(i);
 const name=area[0]+i+'・'+(closed?'管制出口附近（僅地下定位）':i%2?'北側指標（地下）':'南側指標（地下）');
 N[id]=N[id]||[area,name,x,y,area[0]+i];N[id][0]=area;N[id][2]=x;N[id][3]=y;
}
for(const [id,label,x,y] of [['r2','R2 華陰街',66,122],['r3e','R3 緊急出口旁（不使用出口）',93,180],['r4e','R4 長安西路',120,122],['r5','R5 長安西路',148,180],['r6','R6 出入口',178,122],['zhong','中山捷運站連通',197,220],['r7','R7 赤峰街',217,122],['r8','R8 緊急出口旁（不使用出口）',243,180],['r9','R9 中山運動中心',273,122],['r10','R10 捷運行政大樓',300,180],['r11','R11 緊急出口旁（不使用出口）',324,122],['shuang','雙連捷運站連通',337,220]])N[id]=['R區',label,x,y,id==='zhong'?'中山站':id==='shuang'?'雙連站':id==='r3e'?'R3':id==='r4e'?'R4':id.toUpperCase()];
N.r1[0]='R區';N.r1[2]=31;N.r1[3]=122;
N.beimen=['Y區','捷運北門站連通',25,110,'北門'];
for(let i=1;i<=28;i++){const n=N['y'+i];n[2]=840-(Math.ceil(i/2)-1)*60;n[3]=i%2?65:155}
N.y[1]='Y區・市民大道連通通道（往Y4）';N.y4[1]='Y4・市民大道臺鐵側連通指標';
N.b1west[1]='B1 西側出閘後公共通道';N.b1east[1]='B1 東側出閘後公共通道';
N.b1nw=['B1','西北角・機捷／台北地下街岔路',120,74,'西北角'];
Object.assign(N,{traWestGate:['B1','臺鐵西側驗票閘門',120,120,'臺鐵西閘'],traEastGate:['B1','臺鐵東側驗票閘門',242,120,'臺鐵東閘'],hsrWestGate:['B1','高鐵西側驗票閘門',120,174,'高鐵西閘'],hsrEastGate:['B1','高鐵東側驗票閘門',242,174,'高鐵東閘']});
N.y12[1]='Y12／Y12U・A1 連通指標';N.y26[1]='Y26・北門方向（地下）';
N.z2[1]='Z2・新光三越方向（地下）';N.z4[1]='Z4・館前路方向（地下）';N.z6[1]='Z6・館前路方向（地下）';N.z8[1]='Z8・懷寧街方向（地下）';N.z10[1]='Z10・重慶南路方向（地下）';
for(const [id,label,x,y] of [['north2','北二門',176,69],['south2','南二門',176,230],['south3','南三門',87,230],['east1','東一門',316,99],['east3','東三門',316,204],['west1','西一門',42,99],['west3','西三門',42,204]])N[id]=['1F',label,x,y,label];
const E=[];
function link(a,b,ab,ba,w=1){E.push({a,b,ab,ba,w})}
link('tra','traWestGate','沿月台找往西出口／桃園機場捷運的上樓指標。2022年現場照片記錄3、4車交界處有西出口梯口；以現場標示核對。','由臺鐵西側閘門驗票入站，循指標下B2並確認第3或4月台。',2);
link('tra','traEastGate','沿月台找往東出口的上樓指標。2022年現場照片記錄8、9車交界處有東出口梯口；以現場標示核對。','由臺鐵東側閘門驗票入站，循指標下B2並確認第3或4月台。',2);
link('traWestGate','b1west','刷票出臺鐵閘門，核對「西側出口」後進入公共通道。','由公共西側通道循臺鐵西側驗票閘門。',1);
link('traEastGate','b1east','刷票出臺鐵閘門，核對「東側出口」後進入公共通道。','由公共東側通道循臺鐵東側驗票閘門。',1);
link('tra','tr3','B2 月台循「往捷運」下樓至 B3 臺鐵閘門，出閘。臺鐵官方標示10車附近電梯通B3。','在B3臺鐵閘門進站，依車票確認第3／4月台，上B2。',1);
link('tra','lobby','循往1F大廳指標，出站後上地面大廳。電梯約8車附近。','循臺鐵驗票入口，搭電梯或扶梯至B2，確認車次。',3);
link('hsr','hsrWestGate','循月台西側出口指標上B1高鐵西側驗票閘門，不以車廂號推定最近扶梯。','由高鐵西側閘門驗票入站，循指標下B2第1或2月台。',2);
link('hsr','hsrEastGate','循月台東側出口指標上B1高鐵東側驗票閘門；第7車附近有通B1的電梯。','由高鐵東側閘門驗票入站，循指標下B2第1或2月台。',2);
link('hsrWestGate','b1west','刷票出高鐵閘門，辨認西側公共通道。','由公共西側通道循高鐵西側驗票閘門。',1);
link('hsrEastGate','b1east','刷票出高鐵閘門，辨認東側公共通道。','由公共東側通道循高鐵東側驗票閘門。',1);
link('hsr','hs3','循「捷運轉乘」下至B3高鐵閘門，出閘。8–9車及B3有增設電梯工程，依現場指標。','循B3高鐵閘門入站，上B2月台；留意工程。',1);
link('hsr','lobby','循1F大廳出口；高鐵月台第7車附近電梯可到大廳。','於1F近東三門高鐵服務台，循高鐵入站動線到B2。',3);
for(const b of ['b1west','b1east']){
 link(b,'b1n','出閘後先找「市民大道／台北地下街（Y）」指標，往市民大道北側公共通道；不要沿「忠孝西路／板南線」走到南側。','沿北側公共通道回臺鐵／高鐵出口。');
 link(b,'b1s','出閘後先找「忠孝西路／板南線」指標，循南側公共通道；不要誤往市民大道、京站方向。','沿南側公共通道回臺鐵／高鐵出口。');
}
link('lobby','north1','從大廳循市民大道方向找到北一門。','由北一門入車站大廳。');
link('lobby','north3','沿大廳北側尋北三門（市民大道）。','由北三門入車站。');
link('lobby','south1','往忠孝西路側南一門。','由南一門入大廳。');
link('north3','q1','循京站官方指引，經北三門方向天橋下方到承德路入口；現場通道如有管制改循地下。','循天橋下方北車北三門指標返回。');
link('north1','m1','由北一門附近循捷運M1 下B1。','循M1上至北一門旁。');
link('south1','m4','由南一門旁M4下B1（M4有電梯）。','由M4上地面南一門旁。');
link('b1n','b1s','循東側公共廊（東區停車場旁）往南側板南線與忠孝西路方向。','循東側公共廊往北側市民大道／京站方向。',1);
link('b1n','m1','北側通道向M1、M2及捷運連通端走。','回到台鐵高鐵北側公共通道。');
link('m1','m2','找市民大道方向M2指標。','循市民大道北一門側M1指標。');
link('m1','r','循「中山地下街 R／台北轉運站」標誌。','沿中山地下街返台北車站、M1／M2端。');
link('m2','r','循「中山地下街 R區、市民大道」標誌。','循M2／市民大道指標。');
link('r','r1','循R1、台北轉運站及京站標誌。','從R1循中山地下街回台北車站。');
link('r1','q1b','循中山地下街連通京站B1「Q小路」。商場開放依現場公告。','由京站B1 Q小路循R區標誌返回R1。');
link('b1n','y','辨認黃色「台北地下街 Y」和市民大道指標，沿公共連通道前進直到看到 Y4。','從台北地下街連通道循臺鐵、高鐵及市民大道指標回北車B1。');
link('y','y4','看見 Y4 指標後即可確認已接到台北地下街東段。進入公共長廊，先核對出口編號。','由Y4附近循臺鐵、高鐵及市民大道指標返回北車B1。');


link('y3','q2','循Y3連通指標到京站B2入口（不是北車B2鐵路月台）。','從京站B2循Y3返回台北地下街。');
link('y5','qy5','由Y5循京站B1連通入口（與Q小路入口不同）。','由京站B1循Y5至台北地下街。');
link('qy5','q1b','在京站B1商場內循Q小路／中山地下街指標，須在商場開放時。','在京站B1商場內循Y5連通指標。',2);
link('q1b','q2','在京站內循B2樓層指標，商場需開放。','商場內循B1樓層指標。',1);
link('q1b','q1','京站內循1F／承德路入口指標。','京站內循B1指標。',2);
// TRC 2026 B1 northwest-corner plan: TRA west gate -> northwest fork -> A1.
link('b1west','b1nw','出西閘後往市民大道／機場捷運方向（面向出閘方向右轉），到西北角岔路，辨認機捷及Y區指標。','循臺鐵／高鐵西出口指標回西側公共通道。',1);
link('b1n','b1nw','沿B1北側公共通道向西至西北角機捷岔路。','由西北角往市民大道、臺鐵高鐵北側通道。',1);
link('b1nw','a1','西北角看到機場捷運指標朝西轉，沿連通通道前往A1；不要沿Y區一路走到北門。','由A1循臺北車站西側通道回西北角岔路。',2);
link('y12','a1','循Y12／Y12U的機場捷運A1連通指標；工程期間依現場導引。','循A1出口1／Y12連通指標。',1);
link('y28','beimen','循Y28端北門站連通指標。','由北門站循台北地下街Y28方向。');
link('b1s','k','循K區地下街（東森廣場）入口標誌。','循台北車站南側通道。');
link('b1s','m4','沿B1南側連通通道至南一門／M4指標。','循台鐵高鐵南側通道指標。');
link('b1s','m3','沿B1南端連通轉往天成飯店M3方向。','循台鐵高鐵南側連通通道。');
link('m4','m5','沿南側捷運公共廊往站前廣場 M5。','循M4／南一門指標。');
link('m4','m6','沿南側地下廊循M6凱撒飯店。','循M4／南一門標誌。');
link('m5','z','在M5旁辨認粉色「站前地下街 Z區」，沿指標進入。','循Z區返回捷運站前廣場M5端。');
link('m4','m8','沿忠孝西路下方南側捷運公共廊至公園路M8。','循M4／南一門方向。');
link('m8','m3','沿南側廊尋M3天成飯店方向。','尋M8公園路方向。');
link('m8','m7','沿地下廊循M7中山北路標誌。','循M8公園路指標。');
link('m4','bl2','循藍色板南線標誌進捷運付費區，下B2大廳。M4/M5間4號電梯通B2。','出捷運閘門，循M4／M5登B1。',1);
link('m3','bl2','循板南線入口指標下B2大廳；東側7號電梯通B1/B2。','循板南線大廳東側出口，出閘接M3端指標。',1);
link('m7','bl2','循板南線入口標示下B2大廳。','出捷運閘門，循M7指標。',1);
link('bl2','bl3','確認已通過捷運閘門，循「板南線」到B3月台；3月台南港展覽館、4月台頂埔／板橋方向。','由板南線B3月台循出口上B2大廳。');
link('m2','r3','循淡水信義線標誌，下到B3捷運大廳（3號電梯連地面與B3，B1有轉乘通道）。','沿B3紅線大廳北端循市民大道方向，上B1連通通道。',2);
link('tr3','r3','出臺鐵B3閘門後即為捷運淡水信義線轉乘大廳，認紅色標誌。','循臺鐵B3閘門。');
link('hs3','r3','出高鐵B3閘門後循紅色淡水信義線標誌至捷運大廳。','循高鐵B3閘門；留意施工。');
link('r3','r4','通過捷運閘門，下B4紅線月台。1月台淡水／北投方向；2月台往信義區方向，核對車頭終點。','從紅線B4月台上B3大廳。');
link('bl2','r4','捷運站內轉乘：B2板南線大廳中央偏北，1號電梯通B4紅線2月台南側；也可循現場紅線轉乘指標。','站內轉乘從B4紅線2月台南側1號電梯到B2藍線大廳；依現場指標。',2);
// 同側標號沿主走廊，跨側回公共廊。緊急出口只作室內位置標示。
// Y區是一條連續的長廊；出入口是沿途標誌，不是必須串走的路段。
for(let i=1;i<=28;i++)for(let j=i+1;j<=28;j++){
 const group=x=>Math.ceil(x/2),side=x=>x%2?'北側單號':'南側雙號';
 const msg=(a,b)=>{const d=group(b)-group(a);return (d?'沿Y區同一條地下主通道往'+(d>0?'西（編號增加、北門方向）':'東（編號減少、台北車站方向）')+'走，途中不用出地面。':'留在同一條地下主通道，辨認附近對側指標。')+'到'+side(b)+'Y'+b+'附近。'+([18,22].includes(b)?'該出口地面通行受管制，只用於地下定位。':'')};
 link('y'+i,'y'+j,msg(i,j),msg(j,i),Math.abs(group(j)-group(i))+1);
}
for(const [area,max] of [['Z',10]]){
 const l=area.toLowerCase();
 for(let i=1;i<=max;i++)for(const j of [i+2,i%2?i+1:0]){
  if(j>max||!j)continue;const same=i%2===j%2;
  const toward=(a,b)=>same?'沿'+area+'區公共走廊往號碼'+(b>a?'增加（西）':'減少（東）')+'方向，認'+area+b+'指標。':'回公共主走廊，辨認對側'+area+b+'路標；實際轉角以現場為準。';
  link(l+i,l+j,toward(i,j),toward(j,i),1);
 }
}
link('z','z2','從站前地下街東端循Z2／新光三越方向。','由Z2指標回捷運台北車站方向。');
link('z','z1','從站前地下街東端循Z1台北車站指標。','沿Z1指標回捷運連通端。');
link('z1','k','循Z區往K區連通指標接東森廣場。','從K區循通往Z區的連通標誌。');
const rs=['r1','r2','r3e','r4e','r5','r6','zhong','r7','r8','r9','r10','r11','shuang'];
for(let i=0;i<rs.length-1;i++){const a=rs[i],b=rs[i+1];link(a,b,'沿R區公共通道往中山／雙連方向，辨認'+N[b][4]+'路標；不要使用緊急出口。','沿R區公共通道往臺北車站方向，辨認'+N[a][4]+'路標；不要使用緊急出口。')}
for(const id of ['north2','south2','south3','east1','east3','west1','west3'])link('lobby',id,'在1F大廳循'+N[id][1]+'指標。','從'+N[id][1]+'循中央大廳指標。');
const B1GATES={tra:['traWestGate','traEastGate'],hsr:['hsrWestGate','hsrEastGate']};
const gateOwner=id=>Object.keys(B1GATES).find(k=>B1GATES[k].includes(id));
const yNode=id=>id==='y'||N[id]?.[0]==='Y區';const yBound=id=>yNode(id)||['q2','qy5'].includes(id);
let carNo=0,platformNo='';
function shortest(start,end,mode='auto'){
 if(!N[start]||!N[end]||start==='asia'||end==='asia')return null;
 const dist={[start]:0}, prev={}, visited=new Set();
 while(true){const u=Object.keys(dist).filter(x=>!visited.has(x)).sort((a,b)=>dist[a]-dist[b])[0];if(!u)return null;if(u===end){const p=[];let c=end;while(c!==start){const z=prev[c];p.unshift(z);c=z.from}return {nodes:[start,...p.map(x=>x.to)],legs:p,cost:dist[end]}}
 visited.add(u);for(const e of E){let v,txt;if(e.a===u){v=e.b;txt=e.ab}else if(e.b===u){v=e.a;txt=e.ba}else continue;
 // Do not route through a rail platform, or into a metro paid area unless either endpoint is within that area.
 const rail=['tra','hsr'];if(rail.includes(v)&&v!==end)continue;
 const owner=gateOwner(v);if(owner&&v!==end&&v!==start&&start!==owner&&end!==owner)continue;
 const railStart=rail.includes(start),railEnd=rail.includes(end);
 const toY=(railStart&&yBound(end))||(railEnd&&yBound(start));
 // Verified Y entry via B1 north-side signs; don't use B3 rail exits or surface loops as shortcuts.
 if(toY&&v!==end&&v!==start&&(['tr3','hs3','r3','lobby'].includes(v)||N[v][0]==='1F'))continue;
 if(toY&&railStart&&u===start&&!B1GATES[start].includes(v))continue;
 if((yNode(start)||yNode(end)||toY)&&v!==end&&v!==start&&['a1','q1','q1b','q2','qy5','beimen'].includes(v))continue;
 if(railStart&&u===start&&(mode==='eastgate'||mode==='westgate')){
   const pref=mode==='eastgate'?1:0;
   if(v!==B1GATES[start][pref])continue;
 }
 const paid=['bl2','bl3','r4'];if(paid.includes(v)&&!paid.includes(start)&&!paid.includes(end))continue;
 if(v==='r4'&&start!=='r4'&&end!=='r4')continue;
 if((v==='bl2'||v==='bl3')&&!['bl2','bl3'].includes(start)&&!['bl2','bl3'].includes(end))continue;
 if(mode==='underground'&&N[v][0]==='1F'&&v!==end)continue;
 let add=e.w;add+=(mode==='lobby'&&N[u][0]!=='1F'&&N[v][0]!=='1F'?2:0);if(mode==='auto'&&N[start][0]!=='1F'&&N[end][0]!=='1F'&&N[v][0]==='1F')add+=4;if(mode==='b3'&&N[v][0]==='B1')add+=4;
 if(dist[v]===undefined||dist[u]+add<dist[v]){dist[v]=dist[u]+add;prev[v]={from:u,to:v,text:txt}}}
 }
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function populate(){for(const slot of ['from','to']){$(slot).innerHTML='<option value="">'+(slot==='from'?'請選目前位置':'請選目的地')+'</option>'+fl.concat('?').map(f=>'<optgroup label="'+(f==='商場'?'京站連通層':f==='?'?'待確認':f)+'">'+Object.entries(N).filter(([id,n])=>n[0]===f).map(([id,n])=>'<option value="'+id+'">'+esc(n[1])+'</option>').join('')+'</optgroup>').join('')};$('from').value='';$('to').value=''}
let activeFloor='B1',route=null,variants=[],selected=0,step=0;
const COACH={tra:{n:15,title:'台鐵 B2 · 車廂號',info:'依實際列車編組選你所在車廂（最多顯示15車）。',note:'月台路標參考：2022現場記錄3／4車交界往西出口（機捷）、8／9車交界往東出口；臺鐵官方8車電梯到1F、10車電梯到B3。'},hsr:{n:12,title:'高鐵 B2 · 車廂號',info:'12節編組 · 選車票所示車廂。',note:'官方7車附近電梯到1F及B1，8–9車有增設電梯工程。車廂與最近東西梯口對應待核。'},bl3:{n:6,title:'板南線 B3 · 車廂位置',info:'6節車廂 · 以行車方向由車頭至車尾數。',dirs:['往南港展覽館','往頂埔／板橋方向'],note:'6號電梯位於藍線B3月台中央，通B2大廳。各車廂最近樓梯尚未核對。'},r4:{n:6,title:'淡水信義線 B4 · 車廂位置',info:'6節車廂 · 以行車方向由車頭至車尾數。',dirs:['往淡水／北投','往信義區方向'],note:'2號電梯在紅線B4月台中央通B3；1號電梯由2月台南側通B2藍線大廳。各車廂最近樓梯尚未核對。'}};
let currentCoachType='',coachDirection='';
function updateCoach(start){
 const c=COACH[start];$('carRow').hidden=!c;
 for(const b of document.querySelectorAll('[data-origin]'))b.setAttribute('aria-pressed',String(b.dataset.origin===start));
 if(!c){carNo=0;platformNo='';currentCoachType='';coachDirection='';return}
 const changed=currentCoachType!==start;let old=changed?0:+$('car').value||0;
 if(changed||$('car').options.length!==c.n+1){$('car').innerHTML='<option value="0">不知道／不指定</option>'+Array.from({length:c.n},(_,i)=>'<option value="'+(i+1)+'">第 '+(i+1)+' 車</option>').join('');$('car').value=old<=c.n?old:0;$('direction').innerHTML='<option value="">請選方向</option>'+((c.dirs||[]).map((x,i)=>'<option value="'+(i+1)+'">'+esc(x)+'</option>').join(''));currentCoachType=start;if($('platform')){$('platform').innerHTML='<option value="">未確認月台</option>'+((start==='tra'?[3,4]:start==='hsr'?[1,2]:[]).map(i=>'<option value="'+i+'">第 '+i+' 月台</option>').join(''));$('platformLabel').hidden=!B1GATES[start]}}
 carNo=+$('car').value;coachDirection=$('direction').value;platformNo=B1GATES[start]&&$('platform')?$('platform').value:'';
 $('dirLabel').hidden=!c.dirs;$('coachTitle').textContent=c.title;
 $('formation').textContent=c.info;
 $('coachButtons').innerHTML=Array.from({length:c.n},(_,i)=>'<button type="button" data-car="'+(i+1)+'" aria-pressed="'+(carNo===i+1)+'" class="'+(carNo===i+1?'active ':'')+(i===0?'nose':i===c.n-1?'tail':'')+'">'+(i+1)+'</button>').join('');
 $('coachHint').textContent=(carNo?'已選第 '+carNo+' 車。':'')+(c.dirs&&coachDirection?c.dirs[+coachDirection-1]+'。':'')+c.note
}
function findRoutes(){let start=$('from').value,end=$('to').value; updateCoach(start);const seen=new Set();variants=[];if(!N[start]||!N[end]){selected=0;step=0;route=null;if(N[start]&&N[start][0]!=='?')activeFloor=N[start][0];draw();return}const gates=[['westgate','B1 西側閘門'],['eastgate','B1 東側閘門']];
const yGates=start==='tra'&&carNo>=8&&carNo<=9?[gates[1],gates[0]]:gates;
const options=B1GATES[start]&&end==='a1'?gates:B1GATES[start]&&yBound(end)?yGates:[['auto','主要動線'],['underground','地下連通'],['b3','B3 轉乘'],...(B1GATES[start]?gates:[]),['lobby','經1F大廳']];for(const [mode,label] of options){let r=shortest(start,end,mode);if(!r)continue;if(mode==='lobby'&&!r.nodes.some(n=>N[n][0]==='1F'))continue;if(mode==='b3'&&!r.nodes.some(n=>['hs3','tr3','r3'].includes(n)))continue;let key=r.nodes.join('|');if(seen.has(key))continue;seen.add(key);variants.push({...r,label})}
 selected=0;step=0;route=variants[0]||null;activeFloor=N[start][0]==='?'?'B1':N[start][0];draw()}
function backplate(f){let s='';const rect=(x,y,w,h,fill,stroke='#d5dfd8')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+fill+'" stroke="'+stroke+'"/>';const txt=(x,y,t,size=12,fill='#64766c')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+fill+'" font-size="'+size+'">'+esc(t)+'</text>';
 s+='<defs><pattern id="grid" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0V14" fill="none" stroke="#e0e3e7" stroke-width=".5" opacity=".75"/></pattern><pattern id="ties" width="9" height="12" patternUnits="userSpaceOnUse"><path d="M4 1V11" stroke="#7e97a3" stroke-width="1.5"/></pattern></defs><rect width="360" height="302" rx="8" fill="#f2f3f5"/><rect width="360" height="302" fill="url(#grid)"/>';s+=txt(20,16,'北 ↑',11,'#435d54');
 if(f==='1F'){s+=rect(35,59,290,190,'#b1bdc6','#98aab7');s+=rect(35,55,290,190,'#d8dde4','#9cabb6');s+=rect(52,74,256,153,'#e5e8ed','#a4b4bd');s+=rect(100,99,130,96,'#fff','#95a8b1');s+=txt(166,125,'中央大廳',15);s+=txt(174,48,'市民大道',12);s+=txt(174,258,'忠孝西路',12);s+=txt(25,151,'西',12);s+=txt(336,151,'東',12)}
 if(f==='B1'){s+=rect(55,60,253,168,'#e4ebef','#a9bac2');s+=rect(78,89,208,105,'#c5d2da','#a4b2bd');s+=rect(92,105,84,73,'#eef2f4','#9aabb5');s+=rect(197,105,75,73,'#eef2f4','#9aabb5');s+=txt(172,99,'臺鐵／高鐵',12);s+=txt(185,11,'市民大道（北側）',10);s+=txt(180,300,'忠孝西路（南側）',10);s+=txt(49,139,'西側',11);s+=txt(317,139,'東側',11)}
 if(f==='B2'){for(const [i,y] of [63,108,151,196].entries()){s+=rect(36,y,286,25,i<2?'#d9e5e9':'#f2e5c8','#a9bac2');s+='<rect x="40" y="'+(y+4)+'" width="278" height="14" rx="2" fill="url(#ties)"/><path d="M40 '+(y+7)+'H318 M40 '+(y+15)+'H318" stroke="#6a7e88" stroke-width="1.5"/>';s+=txt(21,y+16,String(4-i),12,'#315266')}s+=txt(175,46,'臺鐵 · 3 / 4 月台',13,'#284d62');s+=txt(175,145,'高鐵 · 1 / 2 月台',13,'#806129');s+=rect(38,248,284,31,'#dae9f9','#9db8db');s+=txt(78,267,'捷運大廳',11,'#225b93');}
 if(f==='B3'){s+=rect(35,41,210,189,'#d8e4e9','#96aab7');s+=rect(239,26,63,194,'#f3ccd2','#c68f98');s+=rect(50,235,277,51,'#bdcbd8','#95b5da');s+='<path d="M55 243H321 M55 279H321" stroke="#356ca7" stroke-width="3" stroke-dasharray="7 3"/>';s+=txt(134,60,'台鐵高鐵轉乘層',14);s+=txt(180,240,'板南線月台（東西向）',11);s+=txt(268,41,'紅線大廳',10);s+=txt(180,300,'4 頂埔　　　3 南港展覽館',11)}
 if(f==='B4'){s+=rect(174,36,112,228,'#f4d7da','#c999a1');s+=rect(200,40,60,218,'#fff3f3','#c999a1');s+='<path d="M185 46V252 M276 46V252" stroke="#b34b59" stroke-width="3" stroke-dasharray="7 4"/>';s+=txt(125,100,'2月台',14);s+=txt(125,122,'信義區方向',12);s+=txt(297,100,'1月台',14);s+=txt(297,122,'淡水／北投',12);s+=txt(175,279,'月台方向依列車終點指示',11)}
 if(f==='Y區'){s+=rect(24,92,853,36,'#fce7ad');s+=txt(450,25,'Y 台北地下街｜同一條地下主通道（全長約825公尺，示意非比例）',14);s+=txt(770,48,'東端・台北車站',12);s+=txt(110,48,'西端・北門',12);s+=txt(450,199,'北側單號（上）｜南側雙號（下）｜往西編號增加',12);}
 if(f==='Z區'){s+=rect(23,87,314,30,'#f3d5df');s+=txt(175,43,'站前地下街（右東、左西）',12);s+=txt(175,171,'東為捷運／西為重慶南路',12);}
 if(f==='R區'){s+=rect(16,141,332,22,'#f3d5df');s+=txt(178,48,'中山地下街 · 南在左、北在右',12);s+=txt(178,259,'北車 → 中山站 → 雙連站',13);}
 if(f==='商場'){s+=rect(35,59,290,75,'#f1ecd9');s+=rect(35,192,290,75,'#f1ecd9');s+=txt(175,45,'京站・B1',13);s+=txt(175,180,'京站・B2',13);s+=txt(175,293,'與北車 B2 鐵路月台不同',11)}
 return s}
function corridor(aId,bId,color,width,opacity=1){
 const a=N[aId],b=N[bId];let points=[[a[2],a[3]],[b[2],b[3]]];
 if(a[0]==='Y區'&&b[0]==='Y區'){points=[[a[2],a[3]],[a[2],110],[b[2],110],[b[2],b[3]]]}else if(a[0]==='Z區'&&b[0]==='Z區'){const my=y=>y<150?101:225; if(my(a[3])===my(b[3]))points=[[a[2],a[3]],[a[2],my(a[3])],[b[2],my(b[3])],[b[2],b[3]]];else {const pp=[a,b];return pp.map(n=>'<circle cx="'+n[2]+'" cy="'+n[3]+'" r="11" fill="none" stroke="'+color+'" stroke-width="2" stroke-dasharray="3 2" opacity="'+opacity+'"/>').join('');} }
 if(a[0]==='B1'&&b[0]==='B1'){
   const key=[aId,bId].sort().join('|');
   const special={
   'b1n|b1s':[[190,74],[280,74],[280,202],[190,202]],
   'b1n|b1west':[[190,74],[120,74],[120,147]],
   'b1east|b1n':[[242,147],[242,74],[190,74]],
   'b1s|b1west':[[190,202],[120,202],[120,147]],
   'b1east|b1s':[[242,147],[242,202],[190,202]],
   'b1n|y':[[190,74],[104,74],[104,44]],
   'a1|b1nw':[[27,76],[120,74]],
   'b1nw|b1west':[[120,74],[120,147]],
   'b1s|m3':[[190,202],[293,202],[293,216]],
   'b1s|m4':[[190,202],[182,202],[182,247]],
   'm4|m5':[[182,247],[89,247],[89,255]],
   'm4|m8':[[182,247],[247,247],[247,282]]};
   if(special[key])points=special[key];else points=[[a[2],a[3]],[b[2],a[3]],[b[2],b[3]]]
 }
 return '<polyline points="'+points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+opacity+'"/>';
}
function focusY2D(){if(activeFloor!=='Y區'||$('mapBox2').hidden)return;requestAnimationFrame(()=>{const box=$('mapBox2'),svg=$('map'),id=(route?.legs[step]&&N[route.legs[step].to][0]==='Y區'?route.legs[step].to:route?.nodes.find(n=>N[n][0]==='Y區'))||'y4';const x=N[id][2];box.scrollLeft=Math.max(0,svg.getBoundingClientRect().width*x/900-box.clientWidth/2);});}
function mapDraw(){$('map').setAttribute('viewBox',activeFloor==='Y區'?'0 0 900 220':'0 0 360 302');$('map').dataset.area=activeFloor;$('mapBox2').classList.toggle('y-long',activeFloor==='Y區');let s=backplate(activeFloor);
 for(const e of E){let a=N[e.a],b=N[e.b];if(a[0]===activeFloor&&b[0]===activeFloor&&activeFloor!=='Y區')s+=corridor(e.a,e.b,'#a7b9c2',2,.28)}
 if(route)for(let i=0;i<route.legs.length;i++){let e=route.legs[i],a=N[e.from],b=N[e.to];if(a[0]===activeFloor&&b[0]===activeFloor)s+=corridor(e.from,e.to,'#007b70',6);else if(a[0]===activeFloor||b[0]===activeFloor){const p=a[0]===activeFloor?a:b;s+='<circle cx="'+p[2]+'" cy="'+p[3]+'" r="12" fill="none" stroke="#236d69" stroke-width="2" stroke-dasharray="3 2"/>'}}
 for(const [id,n] of Object.entries(N)){if(n[0]!==activeFloor)continue;const current=id===$('from').value,dest=id===$('to').value,on=route?.nodes.includes(id);let color=id.startsWith('bl')?'#29466b':id==='r3'||id==='r4'?'#bb3347':current?'#172f33':dest?'#99503e':on?'#236d69':'#8b9c92';let yy=n[3]<35?n[3]+18:n[3]>265?n[3]-12:n[3]-12;const lbl=esc(n[4]);const w=Math.min(88,Math.max(23,String(n[4]).length*10+10));const x=Math.max(3,Math.min((activeFloor==='Y區'?897:357)-w,n[2]-w/2));let fill=current?'#142035':dest?'#99503e':on?'#007b70':id.startsWith('bl')?'#29466b':id==='r3'||id==='r4'?'#b32b3d':'#f8fbfc';let fg=current||dest||on||id.startsWith('bl')||id==='r3'||id==='r4'?'#fff':'#48586f';s+='<g class="node" data-place="'+id+'" role="button" tabindex="0" aria-label="'+esc(n[1])+'"><rect x="'+x+'" y="'+(yy-10)+'" width="'+w+'" height="18" rx="4" fill="'+fill+'" stroke="'+(on?'#fff':'#b8c7d0')+'"/><text x="'+(x+w/2)+'" y="'+(yy+2)+'" fill="'+fg+'" text-anchor="middle">'+lbl+'</text>'+(current||dest?'<circle cx="'+n[2]+'" cy="'+n[3]+'" r="4.5" fill="'+fill+'"/>':'')+'</g>'}

 $('map').innerHTML=s;focusY2D();$('floorTag').textContent=activeFloor==='商場'?'京站連通層':['Y區','Z區','R區'].includes(activeFloor)?'B1 '+activeFloor:activeFloor;
 $('nearby').innerHTML=Object.entries(N).filter(([id,n])=>n[0]===activeFloor).map(([id,n])=>'<button data-place="'+id+'" class="'+(id===$('from').value?'active':'')+'">'+esc(n[1])+'</button>').join('');
 $('layers').innerHTML=[['1F','大廳'],['B1','地下街'],['B2','台／高鐵'],['B3','藍線'],['B4','紅線']].map(([f,label])=>'<button data-floor="'+f+'" class="'+(activeFloor===f?'on ':'')+(route?.nodes.some(n=>N[n][0]===f)?'used':'')+'"><strong>'+f+'</strong>'+label+'</button>').join('');const doc={B1:'https://web.metro.taipei/img/ALL/INFOPDF/051.pdf#page=1',B2:'https://www.trc.com.tw/tra-tip-web/tip/img/0a00114c-3667-4e2f-a897-78b2864d8eba/1140x900',B3:'https://web.metro.taipei/img/ALL/INFOPDF/051.pdf#page=3',B4:'https://web.metro.taipei/img/ALL/INFOPDF/051.pdf#page=4','Y區':'https://www.gov.taipei/News_Content.aspx?n=EEC70A4186D4C828&s=5B692574C86ACDF3','Z區':'https://www-ws.gov.taipei/001/Upload/407/relfile/20232/9043781/822c8ec1-ad05-4acb-a5ed-b30ca11cc2f4.pdf#page=4','R區':'https://web.metro.taipei/c/img/ZhongshanMetroMall.pdf','商場':'https://www.qsquare.com.tw/traffic-public.php'};$('officialPlan').href=doc[activeFloor]||'https://www.trc.com.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/1000';
 $('floors').innerHTML=['商場','Y區','Z區','R區'].map(f=>'<button data-floor="'+f+'" class="'+(f===activeFloor?'on ':'')+(route?.nodes.some(n=>N[n][0]===f)?'used':'')+'" aria-pressed="'+(f===activeFloor)+'">'+(f==='商場'?'京站':f)+'</button>').join('');
}
function draw(){mapDraw();let a=$('from').value,b=$('to').value;
 $('routeHead').textContent=N[b]?N[b][4]+' · 走法':'路線指引';$('routeTag').textContent=route?'已收錄地標':!N[a]||!N[b]?'尚未選擇':'待核對';$('variants').innerHTML=variants.length>1?variants.map((r,i)=>'<button data-variant="'+i+'" class="'+(i===selected?'on':'')+'">'+esc(r.label)+'</button>').join(''):'';
 let alertText=b==='asia'||a==='asia'?'亞太會館目前缺少確認地址。先保留目的地，不猜出口；提供店名或地址後可補。':null;
 if(!route){$('summary').textContent=!N[a]||!N[b]?'請先選擇目前位置及目的地，再顯示路線。':'尚無已核對的連接。';$('steps').innerHTML='';}
 else if(a===b){$('summary').textContent='你已到達所選地標。';$('steps').innerHTML='';}
 else{$('summary').textContent=N[a][1]+' 至 '+N[b][1]+' · '+route.legs.length+' 個指標段落';$('steps').innerHTML=route.legs.map((e,i)=>'<li><span class="floor">'+esc(N[e.to][0])+'</span><button data-step="'+i+'" '+(i===step?'aria-current="true"':'')+'><strong>'+esc(N[e.to][1])+'</strong><span class="steptext">'+esc((i===0&&(carNo||platformNo)&&['tra','hsr'].includes(a)?(platformNo?'第'+platformNo+'月台 · ':'')+(carNo?'第'+carNo+'車：':'')+'依現場標示。':'')+e.text)+'</span></button></li>').join('');if(route.nodes.some(n=>n==='hs3'))alertText='高鐵 B3 轉乘電梯增設工程至 2027/8/20（8–9車附近與B3候車區）。請以現場指標為準；需電梯時也可經1F大廳。';}
 if(route?.nodes.some(n=>['y18','y22','a1'].includes(n)))alertText=[alertText,'雙星工區：Y18、Y22及A1出口2、4、7管制；地面進出改走Y12、Y26或A1 1、3、5、6。'].filter(Boolean).join(' ');if(carNo&&COACH[a]?.dirs)alertText=[alertText,'捷運第'+carNo+'車'+(coachDirection?'（'+COACH[a].dirs[+coachDirection-1]+'）':'')+'已選；目前依官方月台／電梯連通路線，尚未確認各車廂對應最近扶梯。'].filter(Boolean).join(' ');if(carNo&&['tra','hsr'].includes(a))alertText=[alertText,'車廂號為月台位置參考，不再強制指定唯一東西閘門；依目的地選出口並核對現場路標。'].filter(Boolean).join(' ');$('alert').hidden=!alertText;$('alert').textContent=alertText||''
}
populate();findRoutes();
$('from').addEventListener('change',()=>{$('car').value=0;findRoutes()});$('car').addEventListener('change',findRoutes);$('direction').addEventListener('change',findRoutes);$('platform').addEventListener('change',findRoutes);$('coachButtons').onclick=e=>{const b=e.target.closest('[data-car]');if(!b)return;$('car').value=b.dataset.car;findRoutes()};document.querySelector('.originButtons').onclick=e=>{const b=e.target.closest('[data-origin]');if(!b)return;$('from').value=b.dataset.origin;$('car').value=0;findRoutes()};$('zoomMap').onclick=()=>{const m=document.querySelector('.mapbox'),on=m.classList.toggle('zoom');$('zoomMap').textContent=on?'恢復大小':'放大空間圖'};$('to').addEventListener('change',findRoutes);
$('findCode').onclick=()=>{let c=$('code').value.trim().toLowerCase().replace(/\s/g,'').replace(/u$/,'');if(c==='r3')c='r3e';if(c==='r4')c='r4e';if(N[c]){$('from').value=c;$('car').value=0;findRoutes();$('position').textContent='已設目前位置：'+N[c][1]}else $('position').textContent='找不到此代號，請選樓層或地標。'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-target],[data-floor],[data-place],[data-variant],[data-step]');if(!b)return;const d=b.dataset;if(d.target){$('to').value=d.target;findRoutes()}if(d.floor){activeFloor=d.floor;mapDraw()}if(d.place){$('from').value=d.place;$('car').value=0;findRoutes();$('position').textContent='已設目前位置：'+N[d.place][1]}if(d.variant!==undefined){selected=+d.variant;route=variants[selected];step=0;activeFloor=N[route.nodes[0]][0];draw()}if(d.step!==undefined){step=+d.step;activeFloor=N[route.legs[step].to][0];draw()}});
$('map').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.place){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
$('swap').onclick=()=>{let a=$('from').value;$('from').value=$('to').value;$('to').value=a;$('car').value=0;findRoutes()};
$('unknown').onclick=()=>{$('position').textContent='看最近的出口編號（M、R、Y、Z、K）或站內樓層、售票口、月台。點分層圖或展開「這一層我看到的地標」，選最接近且確認的地標。仍不確定請到現場詢問處。';$('position').scrollIntoView({block:'nearest'})};

$('showRoute').onclick=()=>{if(!N[$('from').value]){document.getElementById('foldFrom').open=true;document.getElementById('foldFrom').scrollIntoView({block:'nearest',behavior:'smooth'});return}if(!N[$('to').value]){document.getElementById('foldTo').open=true;document.getElementById('foldTo').scrollIntoView({block:'nearest',behavior:'smooth'});return}document.getElementById('nextGuide').scrollIntoView({block:'start',behavior:'smooth'});};
