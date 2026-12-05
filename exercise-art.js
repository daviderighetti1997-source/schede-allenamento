/* Illustrazioni degli esercizi: figure stilizzate in due fasi (inizio e fine).
   Angoli in gradi, schermo con y verso il basso: 0 = destra, 90 = giù, -90 = su, 180 = sinistra. */
(function(){
'use strict';
var S=.76, L={t:30*S,ua:17*S,fa:16*S,th:22*S,sh:21*S};
var INK='#1B2230', FAR='#8D97A8', GR='#C3C9D4', AC='#1F4FE0', BG='#F1F3F7', FL=90;
function rad(a){return a*Math.PI/180;}
function adv(p,a,l){return [p[0]+l*Math.cos(rad(a)),p[1]+l*Math.sin(rad(a))];}
function m(b,o){var r={},k;for(k in b)r[k]=b[k];for(k in o)r[k]=o[k];return r;}

function fk(P){
  var hip=[P.h[0],P.h[1]||0], a=P.a||[90,90], a2=P.a2||a, l=P.l||[90,90], l2=P.l2||l, f=P.f==null?0:P.f, f2=P.f2==null?f:P.f2;
  var o={hip:hip};
  o.sh=adv(hip,P.t,L.t);
  o.hd=adv(o.sh,P.t,8);
  o.el=adv(o.sh,a[0],L.ua); o.ha=adv(o.el,a[1],L.fa);
  o.el2=adv(o.sh,a2[0],L.ua); o.ha2=adv(o.el2,a2[1],L.fa);
  o.kn=adv(hip,l[0],L.th); o.an=adv(o.kn,l[1],L.sh); o.ft=adv(o.an,f,6);
  o.kn2=adv(hip,l2[0],L.th); o.an2=adv(o.kn2,l2[1],L.sh); o.ft2=adv(o.an2,f2,6);
  var dy=0, k;
  if(P.g){
    var ys=[o.an[1],o.ft[1],o.an2[1],o.ft2[1]];
    if(P.g==='both') ys.push(o.ha[1],o.ha2[1],o.kn[1],o.kn2[1]);
    dy=FL-Math.max.apply(null,ys);
  }
  dy+=P.dy||0;
  for(k in o) o[k]=[o[k][0],o[k][1]+dy];
  return o;
}
function pt(p){return p[0].toFixed(1)+','+p[1].toFixed(1);}
function line(a,b,c,w){return '<path d="M'+pt(a)+'L'+pt(b)+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';}
function poly(pts,c,w){return '<path d="M'+pts.map(pt).join('L')+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';}
function circ(p,r,fill,stroke,w){return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+r+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+w+'"':'')+'/>';}

function equip(items,o){
  var s='';
  (items||[]).forEach(function(it){
    var k=it[0], j, r;
    if(k==='r') s+='<rect x="'+it[1]+'" y="'+it[2]+'" width="'+it[3]+'" height="'+it[4]+'" rx="2" fill="'+GR+'"/>';
    else if(k==='R'){ j=o[it[1]]; var y=j[1]+it[3], h=it[5]==null?FL-y:it[5];
      s+='<rect x="'+(j[0]+it[2]).toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+it[4]+'" height="'+h.toFixed(1)+'" rx="2" fill="'+GR+'"/>'; }
    else if(k==='l') s+=line([it[1],it[2]],[it[3],it[4]],GR,it[5]||3);
    else if(k==='L'){ j=o[it[1]]; s+=line([j[0]+it[2],j[1]+it[3]],[j[0]+it[4],j[1]+it[5]],GR,it[6]||3); }
    else if(k==='c') s+=circ([it[1],it[2]],it[3],'none',GR,it[4]||2);
    else if(k==='C'){ j=o[it[1]]; s+=circ([j[0]+it[2],j[1]+it[3]],it[4],'none',GR,it[5]||2); }
  });
  return s;
}
function frame(T,P){
  var o=fk(P), s='';
  if(!T.nf) s+=line([6,FL+1.5],[114,FL+1.5],GR,1.6);
  s+=equip(T.e,o)+equip(P.e,o);
  if(P.c) s+=line(o.ha,P.c,'#A9B1BF',1.2);
  /* arti lontani */
  s+=poly([o.hip,o.kn2,o.an2,o.ft2],FAR,3.2);
  s+=poly([o.sh,o.el2,o.ha2],FAR,3.2);
  /* arti vicini e busto */
  s+=poly([o.hip,o.kn,o.an,o.ft],INK,4.4);
  s+=line(o.hip,o.sh,INK,5.2);
  s+=circ(o.hd,6,BG,INK,2.6);
  s+=poly([o.sh,o.el,o.ha],INK,4);
  if(P.w==='bar') s+=circ(o.ha,6.6,AC,'#fff',1);
  else if(P.w==='db') s+=circ(o.ha,4.2,AC,'#fff',1);
  else if(P.w==='h') s+=circ(o.ha,2.2,AC);
  return s;
}
/* vista frontale (alzate laterali) */
function front(P){
  var hy=FL-(L.th+L.sh), shy=hy-L.t, s='', al=P.al*Math.PI/180, bend=P.bend||0, len=L.ua+L.fa, i, d, sx, hx, hyy, ex, ey;
  if(P.legsOpen){}
  s+=line([60,FL+1.5],[60,FL+1.5],GR,0);
  s+=line([6,FL+1.5],[114,FL+1.5],GR,1.6);
  s+=line([56,hy],[53,FL-1],INK,4.4)+line([64,hy],[67,FL-1],INK,4.4);
  s+=line([60,hy],[60,shy],INK,5.2);
  s+=line([51,shy],[69,shy],INK,4.4);
  s+=circ([60,shy-9],6,BG,INK,2.6);
  [-1,1].forEach(function(d){
    sx=60+d*9; ex=sx+d*Math.sin(al)*L.ua; ey=shy+Math.cos(al)*L.ua;
    hx=ex+d*Math.sin(al-bend)*L.fa; hyy=ey+Math.cos(al-bend)*L.fa;
    s+=poly([[sx,shy],[ex,ey],[hx,hyy]],INK,4);
    s+=circ([hx,hyy],4.2,AC,'#fff',1);
  });
  return s;
}
var T={};
function frameSvg(T0,P,i){
  var inner=P.v==='F'?front(P):frame(T0,P);
  return '<svg x="'+(i*120)+'" y="0" width="120" height="100" viewBox="0 0 120 100">'+inner+
    '<text x="7" y="11" font-family="Arial,Helvetica,sans-serif" font-size="7" font-weight="700" letter-spacing=".6" fill="#8D97A8">'+(i?'FINE':'INIZIO')+'</text></svg>';
}
function svg(key){
  var t=T[key]||T.generic, w=240, out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 100" width="240" height="100">'+
    '<rect width="240" height="100" rx="8" fill="'+BG+'"/>';
  out+=frameSvg(t,t.f[0],0)+frameSvg(t,t.f[1],1);
  out+='<path d="M120 8V92" stroke="#DCE0E8" stroke-width="1"/></svg>';
  return out;
}
var ST={h:[60,0],t:-90,a:[90,90],l:[90,90],g:'foot'};
function def(k,e,f){T[k]={e:e||[],f:f};}

/* ---------- Petto ---------- */
var LY={h:[70,0],t:180,l:[15,100],g:'foot',a:[-90,-90]};
var BENCH=[['r',14,71,68,FL-71],['l',22,74,22,FL,2],['l',74,74,74,FL,2]];
def('benchbar',BENCH,[m(LY,{w:'bar',a:[-92,-88]}),m(LY,{w:'bar',a:[40,-100]})]);
var INC={h:[66,0],t:-140,l:[10,95],g:'foot',a:[-90,-90]};
def('incline',[['l',28,52,62,72,6],['r',54,72,24,5],['l',66,77,66,FL,2]],[m(INC,{w:'db',a:[-92,-88]}),m(INC,{w:'db',a:[60,-95]})]);
var CP={h:[46,0],t:-90,l:[0,90],g:'foot'};
def('chestpress',[['l',38,36,38,74,6],['r',32,74,30,4],['r',34,78,4,FL-78]],[m(CP,{a:[160,0],w:'h'}),m(CP,{a:[5,0],w:'h'})]);
var STN={h:[60,0],t:-80,l:[88,92],g:'foot'};
def('fly',[],[m(STN,{a:[165,160],w:'h',c:[8,14]}),m(STN,{a:[35,15],w:'h',c:[8,14]})]);
var PU={h:[48,0],t:-158,l:[22,22],f:60,g:'both'};
def('pushup',[],[m(PU,{a:[90,90]}),m(PU,{a:[-20,90],t:-171,l:[10,10]})]);
def('dip',[['l',44,52,76,52,3],['l',48,52,48,FL,2],['l',72,52,72,FL,2]],[
  {h:[60,50],t:-92,l:[98,140],a:[90,90]},{h:[60,62],t:-82,l:[98,140],a:[150,35]}]);

/* ---------- Schiena ---------- */
var HG={h:[60,0],t:-90,l:[95,170],f:180};
def('pullup',[['l',28,5,92,5,3]],[
  m(HG,{h:[60,50],a:[-149,-31]}),m(HG,{h:[60,64],a:[-92,-88]})]);
var SE={h:[46,70],t:-92,l:[0,90],f:0};
def('latmachine',[['r',32,72,30,4],['r',34,76,4,FL-76],['l',60,2,72,2,3]],[
  m(SE,{a:[-85,-85],w:'h',c:[66,2]}),m(SE,{a:[100,-72],w:'h',c:[66,2]})]);
var BO={h:[56,0],t:-25,l:[80,100],g:'foot'};
def('row',[],[m(BO,{a:[90,90],w:'bar'}),m(BO,{a:[135,65],w:'bar'})]);
def('dbrow',[['r',24,66,34,4],['r',28,70,4,FL-70]],[m(BO,{a:[90,90],w:'db'}),m(BO,{a:[135,65],w:'db'})]);
var SR={h:[44,80],t:-82,l:[-8,8],f:-70};
def('seatedrow',[['r',28,82,28,4],['r',100,56,6,34]],[
  m(SR,{a:[25,15],w:'h',c:[100,70]}),m(SR,{t:-98,a:[165,5],w:'h',c:[100,70]})]);
def('deadlift',[],[
  {h:[48,0],t:-35,l:[55,105],g:'foot',a:[90,90],w:'bar',dy:0},
  {h:[58,0],t:-90,l:[90,90],g:'foot',a:[90,90],w:'bar'}]);

/* ---------- Spalle ---------- */
def('ohp',[],[m(ST,{a:[60,-95],w:'bar'}),m(ST,{a:[-90,-90],w:'bar'})]);
def('arnold',[],[m(ST,{a:[70,-110],w:'db'}),m(ST,{a:[-90,-90],w:'db'})]);
def('latraise',[],[{v:'F',al:6,bend:0},{v:'F',al:85,bend:.15}]);
def('frontraise',[],[m(ST,{a:[90,90],w:'db'}),m(ST,{a:[-5,-5],w:'db'})]);
var RD={h:[54,0],t:-25,l:[80,100],g:'foot'};
def('reardelt',[],[m(RD,{a:[90,90],w:'db'}),m(RD,{a:[150,130],w:'db'})]);
def('facepull',[['l',108,26,108,FL,3]],[
  m(ST,{a:[5,0],w:'h',c:[108,28]}),m(ST,{a:[175,-8],w:'h',c:[108,28]})]);

window.__ART={T:T,m:m,def:def,ST:ST,svg:svg,FL:FL};
})();
(function(){
'use strict';
var A=window.__ART, m=A.m, def=A.def, ST=A.ST, FL=A.FL;

/* ---------- Bicipiti e tricipiti ---------- */
def('curlbar',[],[m(ST,{a:[90,90],w:'bar'}),m(ST,{a:[90,-65],w:'bar'})]);
def('curldb',[],[m(ST,{a:[90,90],w:'db'}),m(ST,{a:[90,-65],w:'db'})]);
def('curlcable',[],[m(ST,{a:[90,90],w:'h',c:[112,FL]}),m(ST,{a:[90,-65],w:'h',c:[112,FL]})]);
def('pushdown',[['l',84,4,84,FL,3]],[
  m(ST,{a:[90,-25],w:'h',c:[84,4]}),m(ST,{a:[90,90],w:'h',c:[84,4]})]);
def('ohext',[],[m(ST,{a:[-90,150],w:'db'}),m(ST,{a:[-90,-90],w:'db'})]);
var LY={h:[70,0],t:180,l:[15,100],g:'foot'};
var BENCH=[['r',14,71,68,FL-71],['l',22,74,22,FL,2],['l',74,74,74,FL,2]];
def('skull',BENCH,[m(LY,{a:[-90,-175],w:'bar'}),m(LY,{a:[-90,-90],w:'bar'})]);

/* ---------- Gambe ---------- */
var SQ={t:-90,l:[90,90],g:'foot',a:[130,-60],w:'bar'};
def('squat',[],[m(SQ,{h:[62,0]}),m(SQ,{h:[48,0],t:-60,l:[20,100]})]);
def('legpress',[['l',36,82,10,62,6],['r',30,82,26,4]],[
  {h:[40,78],t:-145,l:[-35,-35],a:[45,20],e:[['l',70,40,66,80,4]]},
  {h:[40,78],t:-145,l:[-75,-10],a:[45,20],e:[['l',62,50,58,80,4]]}]);
var LU={t:-90,g:'foot',a:[90,90],w:'db'};
def('lunge',[],[m(LU,{h:[60,0],l:[75,95],l2:[105,85]}),m(LU,{h:[60,0],l:[2,92],l2:[100,178],dy:0})]);
def('bulgarian',[['r',8,64,24,26]],[
  m(LU,{h:[62,0],l:[75,95],l2:[115,160]}),m(LU,{h:[62,0],l:[5,92],l2:[120,160]})]);
var LE={h:[44,66],t:-92,a:[100,60],f:0};
def('legext',[['r',30,68,30,4],['r',34,72,4,FL-72],['l',36,66,34,32,5]],[
  m(LE,{l:[2,92]}),m(LE,{l:[2,-4]})]);
var LC={h:[40,0],t:180,g:'foot',a:[170,170],l:[0,0]};
def('legcurl',[['r',10,66,70,5],['r',14,71,4,FL-71],['r',70,71,4,FL-71]],[
  {h:[40,64],t:180,l:[0,0],a:[160,160]},{h:[40,64],t:180,l:[0,-100],a:[160,160]}]);
var RH={l:[80,95],g:'foot',a:[90,90],w:'bar'};
def('rdl',[],[m(RH,{h:[58,0],t:-90,l:[90,90]}),m(RH,{h:[46,0],t:-22})]);
def('calf',[['r',44,FL-5,30,5]],[
  {h:[60,0],t:-90,l:[90,90],g:'foot',a:[90,90],w:'db',dy:-5},
  {h:[60,0],t:-90,l:[90,90],g:'foot',a:[90,90],w:'db',f:55,dy:-9}]);

/* ---------- Glutei ---------- */
def('hipthrust',[['r',10,76,28,14]],[
  {h:[62,0],t:-165,l:[-35,75],g:'foot',a:[-60,10],w:'bar'},
  {h:[62,0],t:180,l:[0,90],g:'foot',a:[-60,10],w:'bar'}]);
def('bridge',[],[
  {h:[64,0],t:180,l:[-55,90],g:'foot',a:[10,10]},
  {h:[64,0],t:160,l:[-30,100],g:'foot',a:[10,10]}]);
var KB={t:-45,g:'foot'};
def('kickback',[['l',100,20,100,FL,3]],[
  {h:[56,0],t:-50,l:[85,95],l2:[100,95],g:'foot',a:[60,60],c:[100,40]},
  {h:[56,0],t:-50,l:[85,95],l2:[150,160],g:'foot',a:[60,60],c:[100,40]}]);
def('abductor',[['r',32,70,28,4],['r',34,74,4,FL-74],['l',36,70,34,34,5]],[
  {h:[46,66],t:-92,l:[20,100],a:[100,70]},{h:[46,66],t:-92,l:[-5,70],a:[100,70]}]);

/* ---------- Core ---------- */
def('plank',[],[
  {h:[64,0],t:-168,l:[12,12],f:60,g:'both',a:[90,0]},
  {h:[64,0],t:-168,l:[12,12],f:60,g:'both',a:[90,0],dy:-1}]);
def('crunch',[],[
  {h:[72,0],t:180,l:[-50,85],g:'foot',a:[-100,150]},
  {h:[72,0],t:-148,l:[-50,85],g:'foot',a:[-100,150]}]);
def('legraise',[],[
  {h:[48,86],t:180,l:[-10,-10],a:[0,0]},{h:[48,86],t:180,l:[-88,-88],a:[0,0]}]);
def('russian',[],[
  {h:[58,84],t:-120,l:[-48,-48],a:[-15,-15],w:'db'},{h:[58,84],t:-120,l:[-48,-48],a:[35,35],w:'db'}]);
def('abwheel',[],[
  {h:[52,0],t:-40,l:[90,180],g:'both',a:[90,90],w:'db'},
  {h:[34,0],t:-12,l:[90,180],g:'both',a:[40,90],w:'db'}]);

/* ---------- Cardio ---------- */
def('run',[],[
  {h:[60,0],t:-80,l:[-20,95],l2:[115,165],g:'foot',a:[60,-80],a2:[140,170]},
  {h:[60,0],t:-80,l:[115,165],l2:[-20,95],g:'foot',a:[140,170],a2:[60,-80]}]);
def('bike',[['c',32,74,14,1.6],['c',92,74,14,1.6],['l',32,74,56,52,2],['l',56,52,92,74,2],['l',56,52,66,38,2],['l',56,52,50,74,2]],[
  {h:[54,52],t:-55,l:[45,100],l2:[100,60],a:[10,40]},{h:[54,52],t:-55,l:[100,60],l2:[45,100],a:[10,40]}]);
def('elliptical',[['l',38,FL-6,66,FL-6,3],['l',70,FL-6,98,FL-6,3],['l',92,22,100,FL-2,3]],[
  {h:[60,0],t:-90,l:[75,95],l2:[105,85],g:'foot',a:[20,40]},{h:[60,0],t:-90,l:[105,85],l2:[75,95],g:'foot',a:[40,20]}]);
def('rower',[['l',10,86,112,86,2],['r',90,66,6,20]],[
  {h:[50,80],t:-60,l:[-38,70],a:[-5,-5],f:-60},{h:[34,80],t:-110,l:[-8,-4],a:[170,10],f:-60}]);
def('walk',[['L','an',-60,5,60,-9,3]],[
  {h:[60,0],t:-84,l:[60,95],l2:[110,85],g:'foot',a:[50,60],a2:[130,100]},{h:[60,0],t:-84,l:[110,85],l2:[60,95],g:'foot',a:[130,100],a2:[50,60]}]);
def('rope',[],[
  {h:[60,0],t:-90,l:[90,90],g:'foot',a:[60,40],w:'h'},{h:[60,0],t:-90,l:[95,100],g:'foot',a:[60,40],w:'h',dy:-8}]);
def('generic',[],[m(ST,{}),m(ST,{a:[-20,-20]})]);

/* ---------- Associazione esercizio → illustrazione ---------- */
var MAP={
 'Panca piana con bilanciere':'benchbar','Panca inclinata con manubri':'incline','Chest press':'chestpress','Croci ai cavi':'fly',
 'Piegamenti sulle braccia':'pushup','Dip alle parallele':'dip',
 'Trazioni alla sbarra':'pullup','Lat machine':'latmachine','Rematore con bilanciere':'row','Rematore con manubrio':'dbrow',
 'Pulley basso':'seatedrow','Stacco da terra':'deadlift',
 'Military press':'ohp','Alzate laterali':'latraise','Alzate posteriori':'reardelt','Face pull':'facepull','Arnold press':'arnold','Alzate frontali':'frontraise',
 'Curl con bilanciere':'curlbar','Curl con manubri':'curldb','Curl a martello':'curldb','Curl ai cavi':'curlcable',
 'French press':'skull','Push down ai cavi':'pushdown','Estensioni sopra la testa':'ohext','Panca presa stretta':'benchbar',
 'Squat':'squat','Leg press':'legpress','Affondi':'lunge','Leg extension':'legext','Leg curl':'legcurl','Stacco rumeno':'rdl',
 'Bulgarian split squat':'bulgarian','Calf in piedi':'calf',
 'Hip thrust':'hipthrust','Glute bridge':'bridge','Calci ai cavi':'kickback','Abductor machine':'abductor',
 'Plank':'plank','Crunch':'crunch','Sollevamento gambe':'legraise','Russian twist':'russian','Ab wheel':'abwheel',
 'Corsa':'run','Cyclette':'bike','Ellittica':'elliptical','Vogatore':'rower','Camminata inclinata':'walk','Corda per saltare':'rope'
};
var GROUP_DEFAULT={'Petto':'benchbar','Schiena':'row','Spalle':'ohp','Bicipiti':'curldb','Tricipiti':'pushdown','Gambe':'squat',
  'Glutei':'bridge','Core':'crunch','Cardio':'run'};
function norm(s){return String(s||'').trim().toLowerCase();}
var LOW={};Object.keys(MAP).forEach(function(k){LOW[norm(k)]=MAP[k];});
var KW=[
 [/bulgar/,'bulgarian'],[/affond|lunge/,'lunge'],[/leg press|pressa|calf press/,'legpress'],[/leg extension/,'legext'],[/leg curl/,'legcurl'],
 [/stacco rumeno|rdl|romanian/,'rdl'],[/stacc/,'deadlift'],[/hip thrust/,'hipthrust'],[/ponte|bridge/,'bridge'],[/calf|polpacc/,'calf'],
 [/squat|goblet/,'squat'],[/kickback glutei|calci|glute kick/,'kickback'],[/abduz|abductor|adduz/,'abductor'],
 [/inclinata/,'incline'],[/chest press|pectoral|peck/,'chestpress'],[/croci|fly(?! posteriore)/,'fly'],
 [/dips?\b/,'dip'],[/piegament|push up|push-up|burpee/,'pushup'],[/trazioni|pull up|chin/,'pullup'],
 [/lat machine|lat pull|pulldown|tirate/,'latmachine'],[/low row|pulley|rematore seduto|row cavi/,'seatedrow'],
 [/rematore.*man|row.*man|dumbbell row/,'dbrow'],[/rematore|row\b/,'row'],
 [/arnold/,'arnold'],[/military|lento|shoulder press|distensioni sopra/,'ohp'],
 [/alzate laterali/,'latraise'],[/alzate frontali/,'frontraise'],[/alzate posteriori|reverse fly/,'reardelt'],[/face pull/,'facepull'],
 [/curl.*bil|curl inverso|curl.*bar/,'curlbar'],[/curl.*cavi/,'curlcable'],[/curl/,'curldb'],
 [/nuca|sopra la testa|overhead ext/,'ohext'],[/french|tate|skull|panca.*stretta.*tric/,'skull'],[/push down|estensioni cavi|pushdown/,'pushdown'],
 [/distensioni|panca|bench/,'benchbar'],
 [/plank/,'plank'],[/crunch/,'crunch'],[/leg rise|leg raise|sollevamento gambe|alzate gambe/,'legraise'],[/russian/,'russian'],[/ab wheel|rollout/,'abwheel'],
 [/corsa|run\b|tapis|sprint/,'run'],[/bici|cyclette|bike/,'bike'],[/ellittic/,'elliptical'],[/vogat|rower/,'rower'],[/corda|rope|jump/,'rope'],[/camminata|walk/,'walk']
];
function keyFor(name,group){
  var n=norm(name);
  if(LOW[n]) return LOW[n];
  var plain=n.normalize?n.normalize('NFD').replace(/[\u0300-\u036f]/g,''):n;
  for(var i=0;i<KW.length;i++){if(KW[i][0].test(plain)) return KW[i][1];}
  return GROUP_DEFAULT[group]||'generic';
}
function dataUrl(name,group){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(A.svg(keyFor(name,group)));}
window.ExArt={svg:function(name,group){return A.svg(keyFor(name,group));},dataUrl:dataUrl,keyFor:keyFor,keys:Object.keys(A.T),has:function(n){return !!LOW[norm(n)];}};
})();
