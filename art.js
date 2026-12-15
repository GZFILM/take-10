/* ============ TAKE 10: כל הציורים. הכול מצויר בקוד (SVG), בלי תמונות מבחוץ. ============
   person() מצייר דמות אחת: כפות הרגליים ב-y=0, הסנטר ב-134-, קצה השיער בערך ב-177-.
   גודל שוט הוא רק חיתוך (SIZES) של אותה דמות באותו מקום, ולכן הגדלים מדויקים ועקביים. */
var Art=(function(){
var INK='#170D16',CREAM='#FFF6EC',GOLD='#F6B545',RED='#E5392B',n=0,W=null;
function uid(p){return p+(++n)}
/* W = עיוות פרספקטיבה לזוויות נמוכות וגבוהות. חל על כל נקודה בדמות. */
function mp(x,y){return W?W.f(x,y):[x,y]}
function ws(y){return W?W.s(y):1}
function r2(v){return Math.round(v*100)/100}
function P(d,fill,sw,ex){var y0=0,first=1;d=d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g,function(m,a,b){if(first){y0=+b;first=0}var p=mp(+a,+b);return r2(p[0])+' '+r2(p[1])});
  return '<path d="'+d+'" fill="'+(fill||'none')+'"'+(sw?' stroke="'+INK+'" stroke-width="'+r2(sw*ws(y0))+'" stroke-linejoin="round" stroke-linecap="round"':'')+(ex?' '+ex:'')+'/>'}
function E(cx,cy,rx,ry,fill,sw,ex){var k=.5523,a=rx*k,b=ry*k;
  return P('M'+(cx-rx)+' '+cy+'C'+(cx-rx)+' '+(cy-b)+' '+(cx-a)+' '+(cy-ry)+' '+cx+' '+(cy-ry)+'C'+(cx+a)+' '+(cy-ry)+' '+(cx+rx)+' '+(cy-b)+' '+(cx+rx)+' '+cy+'C'+(cx+rx)+' '+(cy+b)+' '+(cx+a)+' '+(cy+ry)+' '+cx+' '+(cy+ry)+'C'+(cx-a)+' '+(cy+ry)+' '+(cx-rx)+' '+(cy+b)+' '+(cx-rx)+' '+cy+'Z',fill,sw,ex)}
function R(x,y,w,h,fill,sw,ex){return P('M'+x+' '+y+'L'+(x+w)+' '+y+'L'+(x+w)+' '+(y+h)+'L'+x+' '+(y+h)+'Z',fill,sw,ex)}
function RR(x,y,w,h,r,fill,sw,ex){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"'+(sw?' stroke="'+INK+'" stroke-width="'+sw+'"':'')+(ex?' '+ex:'')+'/>'}
function line(pts,w,col){var d=pts.map(function(p,i){return(i?'L':'M')+p[0]+' '+p[1]}).join('');return P(d,'none',0,'stroke="'+col+'" stroke-width="'+r2(w*ws(pts[0][1]))+'" stroke-linecap="round" stroke-linejoin="round"')}
function limb(pts,w,col){return line(pts,w+4,INK)+line(pts,w,col)}

/* ---------- הדמות ---------- */
function person(o){
  var sk=o.skin||'#E2A36F',sh=o.skin2||'rgba(90,30,10,.18)',top=o.top||RED,pa=o.pants||'#2B3A67',boot=o.boots||'#3A2230',hr=o.hair||'#2A1712',s='',S=2;
  if(o.cape)s+=P('M-20 -128C-40 -96 -50 -56 -46 -20C-26 -12 26 -12 46 -20C50 -56 40 -96 20 -128Z',o.cape,S);
  if(o.propBack)s+=o.propBack;
  if(o.style==='long')s+=P('M-18 -158C-26 -140 -27 -120 -23 -108C-12 -102 12 -102 23 -108C27 -120 26 -140 18 -158Z',hr,S);
  if(o.style==='curly')[[-17,-160,9],[-20,-148,8],[-18,-137,7],[17,-160,9],[20,-148,8],[18,-137,7]].forEach(function(c){s+=E(c[0],c[1],c[2],c[2],hr,S)});
  if(o.style==='pony')s+=P('M12 -168C30 -174 36 -150 28 -128C24 -134 22 -146 14 -152Z',hr,S);
  if(o.style==='braids')s+=limb([[-17,-150],[-23,-122]],7,hr)+limb([[17,-150],[23,-122]],7,hr);
  /* רגליים ונעליים */
  if(o.skirt)s+=limb([[-9,-60],[-9,-12]],10,o.legs||sk)+limb([[9,-60],[9,-12]],10,o.legs||sk);
  else s+=P('M-18 -82L18 -82L20 -9L4 -9L0 -62L-4 -9L-20 -9Z',pa,S)+P('M-17 -42Q-12 -38 -7 -42M7 -42Q12 -38 17 -42','none',1.2);
  s+=P('M-21 -22L-3 -22L-2 -5C-2 -1 -4 0 -8 0L-24 0C-28 0 -28 -6 -23 -8Z',boot,S)+P('M21 -22L3 -22L2 -5C2 -1 4 0 8 0L24 0C28 0 28 -6 23 -8Z',boot,S);
  if(o.skirt)s+=P('M-17 -90L17 -90L27 -50C12 -44 -12 -44 -27 -50Z',o.skirt,S);
  /* צוואר וגוף */
  s+=P('M-7 -142L7 -142L8 -124L-8 -124Z',sk,S)+P('M-6.5 -137C-3 -131 3 -131 6.5 -137L7 -131C3 -127 -3 -127 -7 -131Z',sh);
  s+=P('M-9 -130C-22 -129 -27 -124 -26 -114L-19 -90L-19 -78L19 -78L19 -90L26 -114C27 -124 22 -129 9 -130C5 -124 -5 -124 -9 -130Z',top,S);
  if(o.stripe)s+=P('M-23.5 -108L23.5 -108L21.8 -102L-21.8 -102Z',o.stripe);
  if(o.vest)s+=P('M-9 -130C-22 -129 -27 -124 -26 -114L-19 -90L-19 -78L-6 -78L-5 -118Z',o.vest,1.6)+P('M9 -130C22 -129 27 -124 26 -114L19 -90L19 -78L6 -78L5 -118Z',o.vest,1.6);
  if(o.emblem)s+=o.emblem==='bolt'?P('M3 -121L-8 -106L-1 -106L-4 -95L8 -111L1 -111Z',GOLD,1.2):star(0,-108,8,GOLD,1.2);
  if(o.collar)s+=P('M-13 -132C-13 -124 13 -124 13 -132L11 -126C6 -119 -6 -119 -11 -126Z',o.collar,1.6);
  if(o.belt!==0&&!o.skirt)s+=P('M-19.5 -90L19.5 -90L19.5 -83L-19.5 -83Z',o.belt||'#3A2230',1.4)+P('M-5 -91.5L5 -91.5L5 -81.5L-5 -81.5Z',GOLD,1.2);
  if(o.scarf)s+=P('M-13 -136C-8 -128 8 -128 13 -136L16 -127C9 -117 -9 -117 -16 -127Z',o.scarf,1.6)+P('M5 -123L15 -104L7 -100L0 -121Z',o.scarf,1.6);
  if(o.propMid)s+=o.propMid;
  /* ידיים: מרפק וכף יד */
  function arm(sd,j){var sx=sd*21,e=j?j[0]:[sd*31,-100],h=j?j[1]:[sd*29,-78];
    var a=limb([[sx,-119],e,h],9,o.sleeve||top);if(o.short)a+=limb([[ (sx+e[0]*2)/3,(-119+e[1]*2)/3],e,h],7,sk);return a+E(h[0],h[1],5,5.4,o.glove||sk,S)}
  s+=o.frontHand?'':arm(-1,o.L)+arm(1,o.R);
  /* ראש */
  s+=E(-16,-151,3.4,4.8,sk,1.5)+E(16,-151,3.4,4.8,sk,1.5);
  s+=P('M-16 -155C-17 -177 17 -177 16 -155C16 -142 9 -134 0 -134C-9 -134 -16 -142 -16 -155Z',sk,1.6);
  s+=face(o,sk,hr);
  s+=hair(o,hr,S)+hat(o,S);
  if(o.glasses)s+=P('M-12.6 -152C-12.6 -158 -1.6 -158 -1.6 -152C-1.6 -146 -12.6 -146 -12.6 -152Z',o.glasses==='dark'?INK:'rgba(255,255,255,.25)',1.3)+P('M12.6 -152C12.6 -158 1.6 -158 1.6 -152C1.6 -146 12.6 -146 12.6 -152Z',o.glasses==='dark'?INK:'rgba(255,255,255,.25)',1.3)+P('M-1.6 -152L1.6 -152','none',1.3);
  if(o.headset)s+=P('M-18 -152C-20 -182 20 -182 18 -152','none',2.4)+E(-18,-151,4.2,6,RED,1.4)+E(18,-151,4.2,6,RED,1.4)+P('M-18 -146C-17 -139 -12 -137 -7 -138.5','none',1.4);
  if(o.propFront)s+=o.propFront;
  if(o.frontHand)s+=arm(-1,o.L)+arm(1,o.R);
  return s}
function star(x,y,r,c,sw){var d='';for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+r2(x+Math.cos(a)*q)+' '+r2(y+Math.sin(a)*q)}return P(d+'Z',c,sw)}
function face(o,sk,hr){var s='',m=o.mood||'smile',iris=o.iris||'#7A4318',wow=m==='wow',lx=o.look||0;
  [-7,7].forEach(function(x){var ry=wow?5.2:4.5;
    s+=E(x,-152,4.3,ry,'#fff',.7);
    s+=E(x+lx,-151.8,wow?2.9:3.1,wow?3:3.4,iris,.45)+E(x+lx,-151.8,2.3,2.5,'rgba(0,0,0,.22)')+E(x+lx,-151.8,1.5,1.65,'#120A10')+E(x+lx-1,-153.1,.85,.95,'#fff')+E(x+lx+1,-150.7,.4,.45,'rgba(255,255,255,.8)');
    s+=P('M'+(x-4.6)+' -152.6C'+(x-3.6)+' '+(-152-ry*1.28)+' '+(x+3.6)+' '+(-152-ry*1.28)+' '+(x+4.6)+' -152.6','none',1.15);
    if(o.lash)s+=P('M'+(x+(x<0?-4.4:4.4))+' -153.4L'+(x+(x<0?-6.3:6.3))+' -155.2','none',.9);
    var by=wow?-162.5:-160,t=m==='serious'?(x<0?1.4:-1.4):0;
    s+=P('M'+(x-4.6)+' '+(by+1-t)+'Q'+x+' '+(by-1.6)+' '+(x+4.6)+' '+(by+1+t),'none',0,'stroke="'+(o.brow||hr)+'" stroke-width="'+r2(1.8*ws(-160))+'" stroke-linecap="round"')});
  s+=P('M-1.6 -145.6Q0 -143.8 1.8 -145.4','none',1);
  s+=E(-11.4,-145.2,2.6,1.7,'rgba(230,70,60,.28)')+E(11.4,-145.2,2.6,1.7,'rgba(230,70,60,.28)');
  if(o.beard)s+=P('M-15.4 -149C-14 -142 -8 -144 0 -143.4C8 -144 14 -142 15.4 -149C16 -140 9 -131 0 -131C-9 -131 -16 -140 -15.4 -149Z',hr,1.2);
  if(wow)s+=E(0,-139.4,2.3,2.9,'#6E1E22',.9);
  else if(m==='serious')s+=P('M-4 -139.6Q0 -140.6 4 -139.6','none',1.1);
  else if(m==='grin')s+=P('M-6 -142Q0 -140.8 6 -142Q4.5 -136.6 0 -136.6Q-4.5 -136.6 -6 -142Z','#fff',.9);
  else s+=P('M-4.8 -140.8Q0 -137 4.8 -140.8','none',1.1);
  return s}
function hair(o,hr,S){switch(o.style){
  case'bald':return '';
  case'spiky':return P('M-17 -152C-19 -158 -20 -164 -17 -169L-11 -168L-10 -177L-2 -172L4 -180L8 -172L16 -174L15 -167C20 -163 19 -157 17 -152C15 -158 12 -163 7 -164L2 -162L-3 -165L-8 -162C-12 -162 -15 -158 -17 -152Z',hr,S);
  case'curly':return [[-14,-166,7],[-6,-172,8],[5,-173,8],[14,-166,7]].map(function(c){return E(c[0],c[1],c[2],c[2],hr,S)}).join('')+P('M-15 -166C-8 -170 8 -170 15 -166C10 -162 -10 -162 -15 -166Z',hr);
  case'bun':return E(0,-180,7,6.5,hr,S)+P('M-17 -153C-20 -180 20 -180 17 -153C15 -162 8 -166 0 -166C-8 -166 -15 -162 -17 -153Z',hr,S);
  case'long':case'braids':return P('M-18 -148C-22 -181 22 -181 18 -148C16 -158 13 -164 3 -167C-4 -163 -13 -160 -18 -148Z',hr,S);
  default:return P('M-17 -152C-21 -180 20 -182 17 -152C16 -159 12 -164 6 -165C-2 -163 -10 -164 -13 -161C-15 -159 -16 -156 -17 -152Z',hr,S)}}
function hat(o,S){var c=o.hatc||RED;switch(o.hat){
  case'captain':return P('M-31 -165C-24 -172 -18 -186 0 -187C18 -186 24 -172 31 -165C18 -162 8 -165 0 -165C-8 -165 -18 -162 -31 -165Z',c,S)+star(0,-174,5.5,GOLD,1);
  case'cap':return P('M-17 -163C-17 -182 17 -182 17 -163Z',c,S)+P('M-18 -164C-8 -168 18 -168 29 -162C20 -159 -8 -160 -18 -164Z',c,S);
  case'helmet':return P('M-19 -157C-21 -184 21 -184 19 -157L15 -162L-15 -162Z',c,S)+P('M-5 -178L5 -178L5 -163L-5 -163Z',CREAM,1.2);
  case'beret':return P('M-21 -164C-24 -178 16 -186 21 -168C22 -162 8 -165 -4 -165C-12 -165 -19 -160 -21 -164Z',c,S)+P('M1 -178L3 -183','none',2);
  case'beanie':return P('M-17 -162C-18 -184 18 -184 17 -162Z',c,S)+P('M-18.5 -167L18.5 -167L18.5 -160L-18.5 -160Z',CREAM,1.4);
  case'crown':return P('M-15 -165L-18 -182L-8 -175L0 -186L8 -175L18 -182L15 -165Z',GOLD,S)+E(0,-171,2,2,RED,.8);
  }return ''}

/* ---------- שלושה גיבורים מקוריים ---------- */
var HERO={
 space:{skin:'#B9744A',hair:'#2A1712',style:'curly',top:'#F0762A',pants:'#F0762A',stripe:CREAM,collar:CREAM,emblem:'star',boots:CREAM,glove:CREAM,belt:'#5B3A8C',lash:1,iris:'#7A4318'},
 captain:{skin:'#F2C39B',hair:'#B4451F',style:'long',hat:'captain',hatc:'#2B2350',top:'#C22E34',vest:'#C22E34',pants:'#2B2350',boots:'#5A3320',iris:'#2F7D63',lash:1},
 bolt:{skin:'#D99A66',hair:'#17131F',style:'spiky',top:'#1F8F9C',pants:'#123B63',cape:'#E5392B',emblem:'bolt',boots:'#E5392B',belt:'#123B63',iris:'#33609B',mood:'smile'}};
var HOME={space:'planet',captain:'island',bolt:'city'};
function hero(k,x){var o={},a;for(a in HERO[k])o[a]=HERO[k][a];for(a in x||{})o[a]=x[a];return person(o)}

/* ---------- עולמות ---------- */
function grad(id,c){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1">'+c.map(function(s,i){return '<stop offset="'+(i/(c.length-1))+'" stop-color="'+s+'"/>'}).join('')+'</linearGradient>'}
function seed(a){return function(){a=(a*16807)%2147483647;return a/2147483647}}
function stars(q,c){var r=seed(q),s='';for(var i=0;i<c;i++)s+='<circle cx="'+r2(r()*3400-1500)+'" cy="'+r2(-1100+r()*800)+'" r="'+r2(1.5+r()*3.5)+'" fill="#fff" opacity="'+r2(.4+r()*.6)+'"/>';return s}
function rocket(x,y,k){return '<g transform="translate('+x+' '+y+') scale('+k+')">'+P('M-34 0L-70 30L-62 -70L-34 -110Z',RED,5)+P('M34 0L70 30L62 -70L34 -110Z',RED,5)+P('M-42 0C-58 -150 -44 -280 0 -350C44 -280 58 -150 42 0Z',CREAM,5)+P('M-31 -270C-22 -305 -12 -332 0 -350C12 -332 22 -305 31 -270Z',RED,5)+E(0,-205,20,20,'#4FB3D9',5)+P('M-46 -60L46 -60L45 -42L-45 -42Z',GOLD)+P('M-20 0L20 0L26 22L-26 22Z','#5B4A66',5)+'</g>'}
function planet(){var g=uid('g');return '<defs>'+grad(g,['#1E0F3D','#5A2470','#C2456A','#F59A4C'])+'</defs><rect x="-1700" y="-1250" width="3700" height="1250" fill="url(#'+g+')"/>'+stars(7,70)
 +'<g transform="translate(-560 -690) rotate(-16)">'+E(0,0,150,150,'#F2B65A',0)+P('M-146 -34C-60 -10 70 -10 146 -34L150 4C60 28 -60 28 -150 4Z','#DE8A3C')+'<ellipse cx="0" cy="0" rx="250" ry="40" fill="none" stroke="#FFE3B0" stroke-width="16" opacity=".85"/>'+P('M-150 0A150 150 0 0 1 150 0Z','none')+'</g>'
 +E(980,-760,74,74,'#F7E3D2',0)+E(960,-780,14,14,'#E0BFAE',0)+E(1004,-744,20,20,'#E0BFAE',0)
 +P('M-1700 -60L-1280 -330L-980 -120L-640 -400L-300 -130L120 -260L420 -110L800 -420L1180 -140L1500 -300L2000 -80L2000 100L-1700 100Z','#7A2B5E')
 +P('M-1700 -40C-1200 -160 -800 -20 -300 -90C100 -140 500 -30 900 -110C1300 -180 1700 -60 2000 -100L2000 400L-1700 400Z','#A83E4E')
 +rocket(620,-30,1.15)
 +P('M-1700 10C-900 -70 -500 -28 0 -34C500 -44 1200 30 2000 -20L2000 700L-1700 700Z','#D9653B')
 +P('M-1700 120C-900 30 -200 60 300 40C900 20 1400 110 2000 70L2000 700L-1700 700Z','#C0502F')
 +E(330,70,90,16,'#A83E2B',0)+E(-620,60,120,20,'#B4492E',0)
 +P('M-128 4L-118 -26L-98 -36L-80 -22L-72 4Z','#8E3350',2.4)+P('M-98 -36L-94 -12L-80 -22','none',1.6)
 +line([[104,2],[104,-96]],5,INK)+line([[104,2],[104,-96]],2.4,CREAM)+P('M105 -95L146 -84L105 -70Z','#4FB3D9',2)}
function palm(x,y,k){var s='<g transform="translate('+x+' '+y+') scale('+k+')">'+P('M-12 0C-8 -110 -2 -200 26 -290L42 -286C20 -200 16 -110 20 0Z','#9A5B32',4);
 [[-120,-300],[-96,-240],[120,-350],[170,-280],[130,-220],[10,-380]].forEach(function(p){s+=P('M34 -290C'+((34+p[0])/2)+' '+(p[1]-60)+' '+p[0]+' '+(p[1]-20)+' '+p[0]+' '+p[1]+'C'+((34+p[0])/2)+' '+(p[1]+6)+' 60 -280 34 -290Z','#2E9A5B',4)});return s+E(26,-280,12,12,'#6B3A22',3)+E(46,-278,12,12,'#6B3A22',3)+'</g>'}
function ship(x,y,k){return '<g transform="translate('+x+' '+y+') scale('+k+')">'+line([[-70,-50],[-70,-330]],12,'#5A3320')+line([[60,-50],[60,-380]],12,'#5A3320')
 +P('M-130 -300C-70 -320 -40 -310 -14 -300C-2 -230 -4 -180 -18 -120C-60 -134 -100 -130 -130 -116C-112 -180 -112 -240 -130 -300Z',CREAM,5)+P('M0 -350C50 -372 90 -362 124 -346C138 -270 136 -190 120 -116C80 -134 40 -130 0 -112C18 -190 18 -270 0 -350Z',CREAM,5)+star(62,-236,34,RED,4)
 +P('M60 -380L112 -366L60 -350Z',RED,4)+P('M-190 -84C-130 -62 100 -60 190 -110C180 -40 150 10 110 30L-120 30C-160 10 -184 -40 -190 -84Z','#7A4426',5)+P('M-176 -42C-100 -24 90 -24 168 -56','none',4)+E(-80,-6,12,12,INK)+E(-10,-4,12,12,INK)+E(60,-8,12,12,INK)+'</g>'}
function chest(x,y,k){return '<g transform="translate('+x+' '+y+') scale('+k+')">'+P('M-30 0L-30 -26L30 -26L30 0Z','#8A4B28',2.4)+P('M-32 -26C-32 -48 32 -48 32 -26Z','#A65E33',2.4)+P('M-6 -32L6 -32L6 -18L-6 -18Z',GOLD,1.8)+'</g>'}
function island(){var g=uid('g'),h=uid('g');return '<defs>'+grad(g,['#1A8FC4','#5CC3DE','#FCE3B2'])+grad(h,['#1B86A8','#0F5F86'])+'</defs><rect x="-1700" y="-1250" width="3700" height="1160" fill="url(#'+g+')"/>'
 +E(1120,-800,105,105,'#FFF2C2',0)+[[-900,-760,1],[-160,-880,.8],[500,-960,1.1]].map(function(c){return '<g fill="#fff" opacity=".9" transform="translate('+c[0]+' '+c[1]+') scale('+c[2]+')"><ellipse rx="150" ry="36"/><ellipse cx="-40" cy="-30" rx="66" ry="50"/><ellipse cx="46" cy="-20" rx="74" ry="44"/></g>'}).join('')
 +'<rect x="-1700" y="-96" width="3700" height="420" fill="url(#'+h+')"/>'+ship(760,-78,1.35)
 +[[-900,-60],[300,-50],[1250,-50],[-300,-64]].map(function(c){return '<path d="M'+c[0]+' '+c[1]+'q30 -14 60 0t60 0t60 0" fill="none" stroke="#BFEAF2" stroke-width="7" stroke-linecap="round" opacity=".8"/>'}).join('')
 +P('M-1700 -70C-1300 -110 -700 -56 -200 -40C200 -26 500 4 900 120L2000 260L2000 800L-1700 800Z','#F1CE8B')+P('M-1700 90C-900 40 -200 60 400 130L1300 300L1300 800L-1700 800Z','#E3B86E')
 +palm(-520,-30,1.35)+palm(-900,10,1.05)
 +chest(112,2,.95)+P('M-120 6C-112 -14 -92 -14 -84 6Z','#C98F4C',2)+E(-60,8,9,4,'#E5862F',1.4)}
function bldg(x,w,h,c,q){var r=seed(q),s='<rect x="'+x+'" y="'+(-h)+'" width="'+w+'" height="'+(h+60)+'" fill="'+c+'"/>';for(var yy=-h+28;yy<-60;yy+=46)for(var xx=x+18;xx<x+w-26;xx+=40)if(r()>.45)s+='<rect x="'+xx+'" y="'+yy+'" width="16" height="24" fill="'+(r()>.3?'#F8C868':'#7FB7D8')+'" opacity=".9"/>';return s}
function city(){var g=uid('g'),s='<defs>'+grad(g,['#0A1236','#1D2C6B','#5B4796','#C6648C'])+'</defs><rect x="-1700" y="-1250" width="3700" height="1300" fill="url(#'+g+')"/>'+stars(21,60)+E(-760,-780,120,120,'#FBEFC9',0)+E(-800,-810,22,22,'#EAD9A4',0)+E(-730,-740,30,30,'#EAD9A4',0);
 [[-1700,200,420],[-1450,170,610],[-1240,210,470],[-980,180,700],[-760,220,440],[-500,170,560],[-300,210,330],[-60,190,460],[160,180,620],[370,220,400],[620,200,760],[850,170,520],[1050,230,640],[1310,180,450],[1520,240,690],[1780,220,480]].forEach(function(b,i){s+=bldg(b[0],b[1],b[2],i%2?'#1A1F52':'#131742',31+i*7)});
 s+='<path d="M720 -760V-900" stroke="#131742" stroke-width="12"/><circle cx="720" cy="-900" r="10" fill="#E5392B"/>';
 return s+'<rect x="-1700" y="-70" width="3700" height="40" fill="#4A3E72"/><rect x="-1700" y="-76" width="3700" height="13" fill="#7C6BAA"/><rect x="-1700" y="-32" width="3700" height="900" fill="#372E5C"/><path d="M-1700 60H2000M-1700 190H2000M-1000 -32L-1500 400M-400 -32L-600 400M200 -32L300 400M800 -32L1200 400M1400 -32L2000 350" stroke="#2A2348" stroke-width="5"/>'
 +P('M84 2L84 -44L136 -44L136 2Z','#8A7FB5',2.4)+P('M80 -44L140 -44L140 -52L80 -52Z','#A79CD0',2.4)+P('M94 -36L126 -36M94 -27L126 -27M94 -18L126 -18M94 -9L126 -9','none',2)
 +line([[-116,0],[-116,-120]],5,INK)+line([[-116,0],[-116,-120]],2.4,'#A79CD0')+P('M-134 -108L-98 -118M-130 -92L-102 -100','none',2.4)}
var SCENE={planet:planet,island:island,city:city};
function shadow(x){return '<ellipse cx="'+(x||0)+'" cy="2" rx="38" ry="6" fill="#170D16" opacity=".3"/>'}

/* ---------- גדלי השוט: [קצה עליון, קצה תחתון] בגובה הדמות. מותניים 90-, חזה 112-, ברכיים 42- ---------- */
var SIZES={els:[-1020,270],ls:[-196,17],mls:[-192,-42],ms:[-191,-85],mcu:[-188,-112],cu:[-177,-130],ecu:[-157.8,-146.3]};
function svg(x,y,w,h,inner,cls){return '<svg class="'+(cls||'')+'" viewBox="'+[x,y,w,h].map(r2).join(' ')+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">'+inner+'</svg>'}
function size(k,hk,x){var z=SIZES[k],h=z[1]-z[0],w=h*16/9,cx=k==='ecu'?7:k==='els'?330:0;hk=hk||'space';
  return svg(cx-w/2,z[0],w,h,SCENE[HOME[hk]]()+shadow()+hero(hk,x))}
function crop(hk,h,bottom,cx,x,extra,bgx){var w=h*16/9;return svg(cx-w/2,bottom-h,w,h,(bgx?'<g '+bgx+'>':'')+SCENE[HOME[hk]]()+(bgx?'</g>':'')+shadow()+hero(hk,x)+(extra||''))}

/* ---------- זוויות ---------- */
function warped(low,hk,x){var a=low?.5:1.6,b=low?1.1:-1.1; /* s(h)=1/(a+b*h): h=0 רגליים, h=1 ראש */
  W={s:function(y){return 1/(a+b*(-y/175))},f:function(px,y){var h=-y/175,s=1/(a+b*h);return [px*s,-175*Math.log((a+b*h)/a)/b]}};
  try{return hero(hk,x)}finally{W=null}}
function low(hk){hk=hk||'bolt';var g=uid('g'),s='<defs>'+grad(g,['#0A1236','#2B3C86','#8E5AA0'])+'</defs><rect x="-300" y="-300" width="600" height="500" fill="url(#'+g+')"/>';
  var r=seed(5);for(var i=0;i<26;i++)s+='<circle cx="'+r2(r()*400-200)+'" cy="'+r2(-230+r()*150)+'" r="'+r2(.5+r()*.9)+'" fill="#fff"/>';
  /* בניינים שנסגרים לנקודה גבוהה מעל הראש */
  [[-250,-150,'#131742'],[-140,-84,'#1A1F52'],[92,150,'#1A1F52'],[160,260,'#131742']].forEach(function(b){var t=.36,v=-420,Y=-178;function px(x,y){return x*(v-y)/(v-20)}
    s+='<path d="M'+b[0]+' 20L'+r2(px(b[0],Y))+' '+Y+'L'+r2(px(b[1],Y))+' '+Y+'L'+b[1]+' 20Z" fill="'+b[2]+'"/>';
    for(var y=-164;y<10;y+=20)for(var q=.14;q<.9;q+=.27){var x0=b[0]+(b[1]-b[0])*q,x1=x0+(b[1]-b[0])*.13;if((Math.round(q*100)+y)%3)s+='<path d="M'+r2(px(x0,y))+' '+y+'L'+r2(px(x1,y))+' '+y+'L'+r2(px(x1,y+10))+' '+(y+10)+'L'+r2(px(x0,y+10))+' '+(y+10)+'Z" fill="#F8C868" opacity=".85"/>'}});
  s+='<path d="M-300 6L300 6L300 100L-300 100Z" fill="#372E5C"/><path d="M-300 6H300" stroke="#7C6BAA" stroke-width="3"/><ellipse cx="0" cy="7" rx="72" ry="6" fill="#170D16" opacity=".45"/>';
  return svg(-196,-203,392,220.5,s+warped(1,hk,{L:[[-40,-104],[-18,-88]],R:[[40,-104],[18,-88]],mood:'serious'}))}
function high(hk){hk=hk||'captain';var s='<rect x="-300" y="-320" width="600" height="600" fill="#D8B27C"/>',i,j;
  /* אריחים: הרצפה מתרחקת כלפי מעלה (נקודת מגוז גבוהה), והגוף מתכווץ כלפי מטה */
  function X(x,y){return r2(x*(y+620)/620)}var ys=[-260,-226,-189,-148,-103,-53,2,62];
  for(j=0;j<ys.length-1;j++)for(i=-9;i<9;i++)if((i+j)%2)s+='<path d="M'+X(i*46,ys[j])+' '+ys[j]+'L'+X(i*46+46,ys[j])+' '+ys[j]+'L'+X(i*46+46,ys[j+1])+' '+ys[j+1]+'L'+X(i*46,ys[j+1])+' '+ys[j+1]+'Z" fill="#B5804C"/>';
  s+='<path d="M-6 -2L70 -40C92 -50 112 -40 96 -26L14 6Z" fill="#170D16" opacity=".32"/>';
  return svg(-185,-186,370,208,s+'<g transform="scale(1 .86)">'+warped(0,hk,{mood:'wow'})+'</g>')}
function bird(){var s='<rect x="-200" y="-120" width="400" height="240" fill="#4A4F63"/>',i;for(i=-5;i<6;i++)s+='<rect x="'+(i*40-11)+'" y="-120" width="22" height="240" fill="#F3EEE4"/>';
  s+='<rect x="-200" y="-120" width="400" height="34" fill="#A9A1B6"/><rect x="-200" y="86" width="400" height="34" fill="#A9A1B6"/><path d="M-200 -86H200M-200 86H200" stroke="#170D16" stroke-width="3"/><path d="M-200 -103H200M-160 -120V-86M-110 -120V-86M-60 -120V-86M-10 -120V-86M40 -120V-86M90 -120V-86M140 -120V-86M-200 103H200M-160 86V120M-110 86V120M-60 86V120M-10 86V120M40 86V120M90 86V120M140 86V120" stroke="#8A8199" stroke-width="2"/>';
  s+='<path d="M0 0L96 58L74 76L-18 20Z" fill="#170D16" opacity=".35"/><ellipse cx="88" cy="66" rx="20" ry="15" fill="#170D16" opacity=".35"/>';
  s+=P('M-14 8L-14 33C-14 38 -4 38 -4 33L-4 8Z','#3A2230',2)+P('M14 4L14 20C14 25 4 25 4 20L4 4Z','#3A2230',2);
  s+=limb([[-30,2],[-40,20]],10,'#F0762A')+E(-41,23,6,6,'#B9744A',2)+limb([[30,2],[42,-12]],10,'#F0762A')+E(44,-15,6,6,'#B9744A',2);
  s+=P('M-36 0C-36 -15 -18 -17 0 -17C18 -17 36 -15 36 0C36 15 18 17 0 17C-18 17 -36 15 -36 0Z','#F0762A',2.4);
  s+=P('M-5 15C-5 23 5 23 5 15Z','#B9744A',1.6);
  [[-13,-8],[0,-13],[13,-8],[16,3],[10,12],[-10,12],[-16,3]].forEach(function(c){s+=E(c[0],c[1],8,8,'#2A1712',2)});s+=E(0,0,16,14,'#2A1712',0)+P('M-8 -6Q-2 -10 4 -7M-6 2Q1 -2 9 2','none',0,'stroke="#5A3626" stroke-width="2" stroke-linecap="round"');
  return svg(-150,-84.4,300,168.8,s)}
function dutch(hk){hk=hk||'bolt';return svg(-120,-196,240,135,'<g transform="rotate(17 0 -120)">'+SCENE[HOME[hk]]()+shadow()+hero(hk,{mood:'wow'})+'</g>')}
function ots(){var f=uid('f');return svg(-92,-196,184,103.5,'<defs><filter id="'+f+'"><feGaussianBlur stdDeviation=".7"/></filter></defs>'+planet()+'<g transform="translate(-14 0)">'+hero('space',{look:.8})+'</g><g filter="url(#'+f+')">'
  +P('M14 -60C14 -112 30 -122 58 -124C90 -124 120 -110 130 -60Z','#1F8F9C',2.4)+P('M50 -140L78 -140L80 -118L48 -118Z','#C98A58',2.4)
  +P('M36 -160C34 -200 94 -202 92 -160C92 -142 84 -132 64 -131C44 -132 36 -142 36 -160Z','#17131F',2.4)+E(36,-156,4,7,'#C98A58',2)+P('M48 -186Q60 -192 74 -188M50 -174Q64 -180 80 -174','none',0,'stroke="#3C3350" stroke-width="2" stroke-linecap="round"')+'</g>')}
function two(){return svg(-92,-194,184,103.5,island()+'<g transform="translate(-30 0)">'+hero('captain',{look:1,mood:'grin'})+'</g><g transform="translate(31 1)">'+hero('bolt',{cape:0,look:-1})+'</g>')}
function pov(){var m=uid('m');return svg(300,-690,1060,596,'<defs><mask id="'+m+'"><rect x="200" y="-800" width="1300" height="900" fill="#fff"/><circle cx="650" cy="-392" r="262" fill="#000"/><circle cx="1010" cy="-392" r="262" fill="#000"/></mask></defs>'+island()+'<rect x="200" y="-800" width="1300" height="900" fill="#0B0709" mask="url(#'+m+')"/><path d="M810 -392H850M830 -412V-372" stroke="#FFF6EC" stroke-width="5" opacity=".85"/>')}

/* ---------- תנועות מצלמה (בלולאה) ---------- */
var EASE='calcMode="spline" keyTimes="0;.12;.5;.62;1" keySplines="0 0 1 1;.45 0 .55 1;0 0 1 1;.45 0 .55 1"';
function anim(attr,type,v,dur){return '<animateTransform attributeName="transform" type="'+type+'" values="'+v.join(';')+'" dur="'+(dur||7)+'s" repeatCount="indefinite" '+EASE+'/>'}
function camTop(x,y,k,a){return '<g transform="translate('+x+' '+y+') scale('+k+')"><circle r="34" fill="#170D16" opacity=".85"/><g>'+a+'<rect x="-11" y="-6" width="22" height="24" rx="4" fill="#FFF6EC"/><path d="M-7 -6L-12 -20H12L7 -6Z" fill="#F6B545"/></g></g>'}
function camSide(x,y,k,a,still){return '<g transform="translate('+x+' '+y+') scale('+k+')"><circle r="34" fill="#170D16" opacity=".85"/><path d="M0 4L-12 25M0 4L12 25M0 4V25" stroke="#FFF6EC" stroke-width="3.5" stroke-linecap="round"/><g>'+(a||'')+'<rect x="-16" y="-13" width="26" height="19" rx="4" fill="#FFF6EC"/>'+(still||'<path d="M10 -7L22 -13V6L10 0Z" fill="#F6B545"/>')+'</g></g>'}
function pan(){return svg(0,0,1600,900,'<g transform="translate(800 800) scale(1.15)"><g>'+anim('','translate',['620 0','620 0','-700 0','-700 0','620 0'],9)+city()+'</g></g>'+camTop(1450,750,2.6,anim('','rotate',['-38','-38','38','38','-38'],9)))}
function tilt(){return svg(0,0,1600,900,'<g transform="translate(800 820) scale(1.75)"><g>'+anim('','translate',['-620 0','-620 0','-620 420','-620 420','-620 0'],8)+planet()+'</g></g>'+camSide(1450,750,2.6,anim('','rotate',['0','0','-34','-34','0'],8)))}
function zoom(){return svg(0,0,1600,900,'<g transform="translate(800 400)"><g>'+anim('','scale',['3.4','3.4','12','12','3.4'],7)+'<g transform="translate(0 148)">'+island()+shadow()+hero('captain')+'</g></g></g>'+camSide(1450,750,2.6,'','<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;7 0;7 0;0 0" dur="7s" repeatCount="indefinite" '+EASE+'/><rect x="8" y="-10" width="12" height="13" rx="2" fill="#F6B545"/></g><rect x="4" y="-8" width="8" height="9" fill="#FFF6EC"/>'))}
function robot(){return '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur=".6s" repeatCount="indefinite"/>'+P('M-10 -230L22 -230L22 -196L-10 -196Z','#8A7FB5',5)+P('M-14 -90L6 -90L6 -44L-14 -44Z','#8A7FB5',5)+P('M-52 -190C-52 -214 44 -214 44 -190L44 -92C44 -76 -52 -76 -52 -92Z','#F6B545',6)+P('M-34 -300C-34 -322 60 -322 60 -300L60 -232C60 -212 -34 -212 -34 -232Z',CREAM,6)+E(40,-268,15,17,'#4FB3D9',5)+E(45,-268,6,7,INK)+P('M24 -238Q40 -230 56 -238','none',5)+P('M10 -318L4 -352','none',6)+E(3,-358,9,9,RED,5)+limb([[-6,-178],[-40,-140],[4,-120]],14,'#D98A2B')+'</g>'+'<g><animateTransform attributeName="transform" type="rotate" values="0 -4 -44;360 -4 -44" dur="1.1s" repeatCount="indefinite"/>'+E(-4,-44,44,44,'#3A2E4A',7)+E(-4,-44,14,14,CREAM,5)+P('M-4 -82L-4 -62M-4 -26L-4 -6M-42 -44L-22 -44M14 -44L34 -44','none',6)+'</g>'}
function track(){var bg='',i,g=uid('g');function loop(inner,w,d){return '<g><animateTransform attributeName="transform" type="translate" values="0 0;'+(-w)+' 0" dur="'+d+'s" repeatCount="indefinite"/>'+inner+'<g transform="translate('+w+' 0)">'+inner+'</g><g transform="translate('+2*w+' 0)">'+inner+'</g></g>'}
  var far=bldg(0,190,360,'#1A1F52',3)+bldg(210,170,500,'#131742',9)+bldg(400,220,300,'#1A1F52',12)+bldg(640,140,440,'#131742',40);
  var near='<path d="M120 0V-250" stroke="#170D16" stroke-width="12"/><path d="M120 -250q0 -30 50 -26" fill="none" stroke="#170D16" stroke-width="12"/><circle cx="178" cy="-268" r="20" fill="#FFE39A"/>'+'<g transform="translate(470 0)">'+P('M-70 0L-70 -44L70 -44L70 0Z','#2E9A5B',5)+E(-40,-64,40,34,'#37B36C',5)+E(30,-68,46,38,'#37B36C',5)+'</g>';
  return svg(0,0,1600,900,'<defs>'+grad(g,['#1D2C6B','#8E5AA0','#F08A6B'])+'</defs><rect width="1600" height="900" fill="url(#'+g+')"/><g transform="translate(0 690)">'+loop(far,820,9)+'</g><rect y="660" width="1600" height="240" fill="#4A3E72"/><rect y="690" width="1600" height="210" fill="#372E5C"/><g transform="translate(0 712)">'+loop(near,820,3.4)+'</g><g transform="translate(0 800)">'+loop('<rect x="80" y="20" width="200" height="14" rx="7" fill="#7C6BAA"/><rect x="490" y="20" width="200" height="14" rx="7" fill="#7C6BAA"/>',820,2.6)+'</g><g transform="translate(800 846) scale(1.9)">'+'<ellipse cx="0" cy="2" rx="80" ry="10" fill="#170D16" opacity=".4"/>'+robot()+'</g>')}
function hand(){var z=SIZES.ms,h=z[1]-z[0],w=h*16/9;return svg(-w/2+4,z[0]+4,w-8,h-6,'<g><animateTransform attributeName="transform" type="translate" values="0 0;1.6 -1.2;-1 1.4;2 .8;-1.8 -1;.6 1.6;-1.4 .2;1 -1.6;0 0" dur="1.9s" repeatCount="indefinite"/><g><animateTransform attributeName="transform" type="rotate" values="0 0 -130;1 0 -130;-.8 0 -130;.6 0 -130;-1 0 -130;0 0 -130" dur="2.7s" repeatCount="indefinite"/>'+planet()+hero('space',{mood:'wow'})+'</g></g>')}
function fade(){return svg(-170,-190,340,191,island()+shadow()+hero('captain')+'<rect x="-400" y="-400" width="900" height="700" fill="#000" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.2;.7;.92;1" dur="6s" repeatCount="indefinite"/></rect>')}

/* ---------- קומפוזיציה ואור ---------- */
function grid(x,y,w,h){return '<path d="M'+(x+w/3)+' '+y+'V'+(y+h)+'M'+(x+2*w/3)+' '+y+'V'+(y+h)+'M'+x+' '+(y+h/3)+'H'+(x+w)+'M'+x+' '+(y+2*h/3)+'H'+(x+w)+'" stroke="#fff" stroke-width="'+r2(h/110)+'" opacity=".75"/>'}
function comp(k){var h=150,w=h*16/9,x,y=-152-h/3;if(k==='thirds')x=-w/3;if(k==='center')x=-w/2;if(k==='edge')x=-3;if(k==='corner'){x=-w+34;y=-152-h*.8}
  return svg(x,y,w,h,planet()+shadow()+hero('space',k==='thirds'?{look:.9}:0)+grid(x,y,w,h))}
function dof(){var f=uid('f'),z=SIZES.ms,h=z[1]-z[0],w=h*16/9;return svg(-w/2-22,z[0],w,h,'<defs><filter id="'+f+'" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="4.2"/></filter></defs><g filter="url(#'+f+')">'+city()+E(-60,-150,13,13,'#F8C868')+E(-92,-128,9,9,'#E5392B')+E(58,-166,11,11,'#7FB7D8')+E(70,-124,15,15,'#F8C868')+E(-30,-176,7,7,'#fff')+'</g>'+hero('bolt'))}
function back(){var g=uid('g'),s='<defs><radialGradient id="'+g+'"><stop offset="0" stop-color="#FFF8DC"/><stop offset=".3" stop-color="#FFDF8A"/><stop offset="1" stop-color="#F0762A" stop-opacity="0"/></radialGradient></defs><rect x="-300" y="-320" width="600" height="400" fill="#B8402C"/><circle cx="0" cy="-128" r="210" fill="url(#'+g+')"/><circle cx="0" cy="-128" r="58" fill="#FFF8DC"/><path d="M-300 -2C-150 -12 100 2 300 -8V100H-300Z" fill="#170D16"/>';
  var p=hero('bolt',{cape:0,L:[[-42,-104],[-20,-86]],R:[[42,-104],[20,-86]]}).replace(/fill="(?!none)[^"]*"/g,'fill="#170D16"').replace(/stroke="(?!none)[^"]*"/g,'stroke="#170D16"');
  return svg(-178,-192,356,200,s+p)}
function headroom(){var h=150;return crop('captain',h,-112,0)}

/* ---------- ציוד וסט ---------- */
function floor(c1,c2){return '<rect width="320" height="180" fill="'+c1+'"/><rect y="132" width="320" height="48" fill="'+c2+'"/>'}
function camBody(x,y,k){return '<g transform="translate('+x+' '+y+') scale('+k+')">'+RR(-30,-38,60,36,7,'#2B2336',2.6)+RR(-16,-50,34,13,5,'#3C3250',2.4)+P('M30 -30L48 -38L48 -2L30 -10Z','#4A3E60',2.4)+RR(-46,-33,17,24,4,'#3C3250',2.4)+'<circle cx="-12" cy="-20" r="9" fill="#4FB3D9" stroke="#170D16" stroke-width="2"/><circle cx="16" cy="-29" r="4" fill="#E5392B"/></g>'}
function tripodLegs(x,y,h){return limb([[x,y],[x-h*.42,y+h]],5,'#8A7FB5')+limb([[x,y],[x+h*.42,y+h]],5,'#8A7FB5')+limb([[x,y],[x+h*.06,y+h*1.06]],5,'#A79CD0')+RR(x-13,y-8,26,11,4,'#4A3E60',2.4)}
function tripod(){return svg(0,0,320,180,floor('#F6B545','#E29A2E')+'<ellipse cx="160" cy="164" rx="66" ry="8" fill="#170D16" opacity=".2"/>'+tripodLegs(160,72,86)+camBody(160,66,1.05))}
function slate(x,y,k,open,nums){nums=nums||[3,1,2];var s='<g transform="translate('+x+' '+y+') scale('+k+')">'+RR(-60,-34,120,78,6,'#231A2C',3);
  function sticks(){var q='<g><path d="M-60 -52H60V-36H-60Z" fill="#FFF6EC" stroke="#170D16" stroke-width="3" stroke-linejoin="round"/>';for(var i=0;i<4;i++)q+='<path d="M'+(-52+i*30)+' -52h14l-9 16h-14z" fill="#170D16"/>';return q+'</g>'}
  s+=sticks()+'<g transform="rotate('+(open?-20:0)+' -58 -52)"><g transform="translate(0 -17)">'+sticks()+'</g></g>';
  return s+'<path d="M-60 -10H60M-60 16H60M-14 -10V44M24 -10V44" stroke="#FFF6EC" stroke-width="2" opacity=".85"/><g font-family="Rubik,sans-serif" font-weight="700" fill="#FFF6EC" text-anchor="middle" direction="ltr"><text x="0" y="-17" font-size="12" letter-spacing="2">TAKE 10</text><text x="-37" y="1" font-size="8">SCENE</text><text x="5" y="1" font-size="8">SHOT</text><text x="42" y="1" font-size="8">TAKE</text><text x="-37" y="36" font-size="18" fill="#F6B545">'+nums[0]+'</text><text x="5" y="36" font-size="18" fill="#F6B545">'+nums[1]+'</text><text x="42" y="36" font-size="18" fill="#F6B545">'+nums[2]+'</text></g></g>'}
function clap(){return svg(0,0,320,180,floor('#1F8F9C','#17747F')+'<ellipse cx="160" cy="166" rx="90" ry="7" fill="#170D16" opacity=".25"/>'+slate(160,117,1.06,1))}
function screenCam(rec){var z=uid('c');return svg(0,0,320,180,'<rect width="320" height="180" fill="#3A1F3C"/>'+RR(28,22,264,146,16,'#231A2C',3.4)+'<clipPath id="'+z+'"><rect x="42" y="36" width="176" height="118" rx="6"/></clipPath><g clip-path="url(#'+z+')"><svg x="42" y="36" width="176" height="118" viewBox="-85 -196 176 118" preserveAspectRatio="xMidYMid slice">'+island()+hero('captain',{mood:'serious'})+'</svg></g><rect x="42" y="36" width="176" height="118" rx="6" fill="none" stroke="#170D16" stroke-width="3"/>'
  +(rec?'<g><rect x="50" y="44" width="52" height="18" rx="5" fill="#170D16" opacity=".8"/><circle cx="60" cy="53" r="5" fill="#FF3B30"><animate attributeName="opacity" values="1;1;.15;.15" dur="1.4s" repeatCount="indefinite"/></circle><text x="83" y="57.5" font-family="Rubik,sans-serif" font-weight="700" font-size="12" fill="#fff" text-anchor="middle">REC</text></g>':'<rect x="50" y="44" width="52" height="18" rx="5" fill="#170D16" opacity=".8"/><text x="76" y="57.5" font-family="Rubik,sans-serif" font-weight="700" font-size="12" fill="#A6F0B0" text-anchor="middle">STBY</text>')
  +'<circle cx="255" cy="74" r="25" fill="#FFF6EC" stroke="#170D16" stroke-width="3"/><circle cx="255" cy="74" r="17" fill="#E5392B" stroke="#170D16" stroke-width="2.4"/>'+RR(237,120,36,11,5,'#4A3E60',2)+RR(237,138,36,11,5,'#4A3E60',2)
  +(rec?'':'<path d="M240 59L270 89M270 59L240 89" stroke="#170D16" stroke-width="5" stroke-linecap="round" opacity=".85"/>'))}
function boom(){return svg(-160,-212,320,180,planet()+'<g transform="translate(-34 24)">'+hero('space',{mood:'serious'})+'</g>'+line([[190,-232],[14,-186]],7,INK)+line([[190,-232],[14,-186]],3.6,'#C9C2DA')+'<g transform="rotate(-14 -4 -181)">'+RR(-34,-192,60,22,11,'#6C6480',2.6)+'<path d="M-24 -192v-5M-14 -192v-6M-4 -192v-5M6 -192v-6M16 -192v-5M-24 -170v5M-14 -170v6M-4 -170v5M6 -170v6M16 -170v5" stroke="#170D16" stroke-width="2.2" stroke-linecap="round"/></g>')}
function mini(x,y,w,h,k,hk){var z=SIZES[k],H=z[1]-z[0],V=H*w/h,cx=k==='ecu'?7:k==='els'?330:0;return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="'+[cx-V/2,z[0],V,H].map(r2).join(' ')+'" preserveAspectRatio="xMidYMid slice">'+SCENE[HOME[hk]]()+shadow()+hero(hk,k==='cu'?{mood:'wow'}:0)+'</svg>'}
function sboard(){var f=uid('f'),s='<rect width="320" height="180" fill="#B98A5A"/><rect x="40" y="8" width="240" height="172" rx="4" fill="#FFFDF8" stroke="#170D16" stroke-width="3" transform="rotate(-2 160 90)"/><defs><filter id="'+f+'"><feColorMatrix type="saturate" values="0"/></filter></defs><g transform="rotate(-2 160 90)">';
  ['els','ls','ms','cu','ecu','mls'].forEach(function(k,i){var x=54+(i%3)*72,y=18+(i>2?80:0);s+='<g filter="url(#'+f+')">'+mini(x,y,66,40,k,'captain')+'</g><rect x="'+x+'" y="'+y+'" width="66" height="40" fill="none" stroke="#170D16" stroke-width="2"/><path d="M'+x+' '+(y+50)+'h60M'+x+' '+(y+58)+'h42" stroke="#9C93A6" stroke-width="2.4" stroke-linecap="round"/><text x="'+(x+7)+'" y="'+(y+11)+'" font-family="Rubik" font-weight="700" font-size="9" fill="#fff" stroke="#170D16" stroke-width="2" paint-order="stroke" text-anchor="middle">'+(i+1)+'</text>'});return svg(0,0,320,180,s+'</g>'+'<g transform="translate(276 150) rotate(-50)">'+P('M-40 -5L24 -5L38 0L24 5L-40 5Z','#F6B545',2)+P('M24 -5L38 0L24 5Z','#F2D2A8',1.6)+'</g>')}
function decor(){return svg(0,0,320,180,'<rect width="320" height="180" fill="#2A1B38"/><rect y="146" width="320" height="34" fill="#4A3558"/>'
  +P('M52 20L232 20L232 150L52 150Z','#8FC7B5',3)+'<path d="M67 22V149M89 22V149M111 22V149M133 22V149M155 22V149M177 22V149M199 22V149M221 22V149" stroke="#A9D8C8" stroke-width="8"/>'+P('M52 136L232 136L232 150L52 150Z','#FFF6EC',2)
  +P('M76 44L130 44L130 92L76 92Z',CREAM,3)+P('M82 50L124 50L124 86L82 86Z','#7FC4DE',2)+P('M82 76C94 66 106 80 124 70L124 86L82 86Z','#5DB075',1)+P('M103 50L103 86M82 68L124 68','none',2.4)
  +P('M166 62L212 62L212 150L166 150Z','#C9583A',3)+E(204,108,3.4,3.4,GOLD,1.6)+P('M173 70L205 70L205 98L173 98Z','#E07A52',2)
  +limb([[232,30],[286,152]],7,'#C99A63')+limb([[232,110],[266,110]],7,'#C99A63')+limb([[232,150],[292,152]],7,'#C99A63')+RR(256,138,30,14,4,'#8A7FB5',2.4)
  +'<g transform="translate(30 150)">'+RR(-16,-26,32,26,3,'#8A7FB5',2.4)+P('M-16 -26C-12 -34 12 -34 16 -26Z',RED,2.2)+P('M2 -34L16 -62','none',0,'stroke="#C99A63" stroke-width="5" stroke-linecap="round"')+P('M10 -60L24 -54L20 -44L8 -50Z',CREAM,2)+'</g>')}
function green(){return svg(-160,-200,320,180,'<rect x="-200" y="-240" width="400" height="300" fill="#2A1B38"/><rect x="-118" y="-240" width="236" height="300" fill="#2FC45A"/><path d="M-118 -240V60M118 -240V60" stroke="#170D16" stroke-width="3"/><path d="M-70 -240V60M-18 -240V60M36 -240V60M84 -240V60" stroke="#28AC4E" stroke-width="5"/>'+lampProp(-140,0,1.1,1)+lampProp(140,0,1.1,-1)+'<g transform="translate(0 12)">'+hero('bolt',{L:[[-42,-124],[-60,-142]],R:[[42,-124],[60,-142]],mood:'grin'})+'</g>')}
function lampProp(x,y,k,d,nb){return '<g transform="translate('+x+' '+y+') scale('+(k*d)+' '+k+')">'+limb([[0,-4],[0,-120]],3.4,'#8A7FB5')+limb([[0,-30],[-16,0]],3,'#8A7FB5')+limb([[0,-30],[16,0]],3,'#8A7FB5')+'<g transform="translate(0 -128) rotate(14)">'+(nb?'':P('M34 -24L120 -60L120 70L34 22Z','#FFE39A',0,'opacity=".22"'))+P('M-16 -15L14 -18L14 16L-16 13Z','#3C3250',2.4)+P('M14 -18L30 -27L30 25L14 16Z',GOLD,2.4)+'</g></g>'}
function props(){return svg(0,0,320,180,'<rect width="320" height="180" fill="#7A2B3E"/><rect y="118" width="320" height="62" fill="#A65E33"/><path d="M0 118H320" stroke="#170D16" stroke-width="3"/>'
  +'<g transform="translate(84 96) rotate(-38)">'+P('M-8 -74L0 -88L8 -74L7 26L-7 26Z','#E6E8F0',2.6)+P('M0 -80L0 22','none',1.4)+P('M-26 26L26 26L26 35L-26 35Z',GOLD,2.6)+P('M-6 35L6 35L6 60L-6 60Z','#5A3320',2.6)+E(0,65,8,8,GOLD,2.4)+'</g>'
  +'<g transform="translate(172 116) rotate(5)">'+P('M-42 -36L-14 -44L14 -36L42 -44L42 30L14 38L-14 30L-42 38Z','#F5DDA8',2.6)+P('M-14 -44L-14 30M14 -36L14 38','none',1.6)+'<path d="M-32 20Q-20 -4 -4 8T26 -18" fill="none" stroke="#170D16" stroke-width="2.6" stroke-dasharray="5 5"/><path d="M22 -28l12 12m0 -12l-12 12" stroke="#E5392B" stroke-width="4" stroke-linecap="round"/></g>'
  +'<g transform="translate(258 96)"><circle cx="0" cy="4" r="52" fill="#FFE39A" opacity=".25"/>'+P('M-20 -28C-16 -58 16 -58 20 -28','none',3.4)+P('M-17 -28L17 -28L22 38L-22 38Z','#FFE39A',2.8)+P('M0 24C-12 18 -6 4 0 -8C6 4 12 18 0 24Z','#F0762A',2)+P('M-22 -28L22 -28L16 -38L-16 -38Z','#4A3558',2.6)+P('M-26 38L26 38L26 48L-26 48Z','#4A3558',2.6)+'</g>')}
function frameArt(){var w=300,h=168.75,y=-198;return svg(-150,y,w,h,planet()+shadow()+'<g transform="translate(0 16)">'+hero('space')+'</g>'+lampProp(-122,-8,.9,1,1)+'<path d="M-150 '+y+'h300v169h-300zM-84 -176v94.5h168v-94.5z" fill="#170D16" fill-rule="evenodd" opacity=".62"/><rect x="-84" y="-176" width="168" height="94.5" fill="none" stroke="#F6B545" stroke-width="4"/>')}
function pair(a,b,mid){return '<div class="pair"><div>'+a+'</div><i>'+mid+'</i><div>'+b+'</div></div>'}
function cont(){var z=SIZES.mcu,h=z[1]-z[0]+2,w=h*16/9;function f(c){return svg(-w/2,z[0],w,h,planet()+hero('space',{scarf:c,emblem:0,collar:0}))}return pair(f('#E5392B'),f('#2F7FD6'),'קאט')}
function match(){var a='<rect width="320" height="180" fill="#10183F"/>';var r=seed(9);for(var i=0;i<30;i++)a+='<circle cx="'+r2(r()*320)+'" cy="'+r2(r()*180)+'" r="'+r2(.6+r()*1.2)+'" fill="#fff"/>';a+='<circle cx="160" cy="84" r="54" fill="#FBEFC9"/><circle cx="140" cy="66" r="10" fill="#E8D6A0"/><circle cx="178" cy="96" r="14" fill="#E8D6A0"/><circle cx="150" cy="112" r="7" fill="#E8D6A0"/><path d="M0 162L60 140L130 160L220 138L320 158V180H0Z" fill="#070B22"/>';
  var b='<rect width="320" height="180" fill="#8ED0E8"/><rect y="146" width="320" height="34" fill="#C9583A"/><path d="M250 146V30" stroke="#170D16" stroke-width="6"/><rect x="226" y="14" width="70" height="46" fill="#FFF6EC" stroke="#170D16" stroke-width="3"/><circle cx="160" cy="84" r="54" fill="#F0762A" stroke="#170D16" stroke-width="3"/><path d="M106 84H214M160 30V138M122 45Q152 84 122 123M198 45Q168 84 198 123" fill="none" stroke="#170D16" stroke-width="3"/>';
  return pair(svg(0,0,320,180,a),svg(0,0,320,180,b),'קאט')}
function r180(){function head(x,c,h,d){return '<g transform="translate('+x+' 92)">'+P('M-11 -24C-18 -24 -18 24 -11 24C-2 26 6 18 6 0C6 -18 -2 -26 -11 -24Z',c,2.4,d<0?'transform="scale(-1 1)"':'')+E(0,0,13,13,h,2.4)+P(d>0?'M12 -4L19 0L12 4Z':'M-12 -4L-19 0L-12 4Z','#E2A36F',1.6)+'</g>'}
  function cam(x,y,a,t,c){return '<g transform="translate('+x+' '+y+')"><g transform="rotate('+a+')"><path d="M0 -14L-20 -44H20Z" fill="'+c+'" opacity=".28"/>'+RR(-11,-8,22,20,4,c,2.4)+P('M-6 -8L-10 -17L10 -17L6 -8Z','#FFF6EC',2)+'</g><circle cx="0" cy="2" r="0" /></g>'}
  function lab(x,y,t,c){return '<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+c+'" stroke="#170D16" stroke-width="2.4"/><text x="'+x+'" y="'+(y+6)+'" font-family="Rubik,sans-serif" font-weight="700" font-size="17" text-anchor="middle" fill="#170D16">'+t+'</text>'}
  var s='<rect width="320" height="180" fill="#233A66"/><path d="M0 30H320M0 60H320M0 120H320M0 150H320M40 0V180M80 0V180M120 0V180M160 0V180M200 0V180M240 0V180M280 0V180" stroke="#2E4A7E" stroke-width="1.5"/><path d="M8 92H312" stroke="#F6B545" stroke-width="3.4" stroke-dasharray="9 7"/>';
  s+=head(108,'#F0762A','#2A1712',1)+head(212,'#1F8F9C','#B4451F',-1);
  s+=cam(78,156,28,'','#E5392B')+lab(46,160,'1','#FF8A7A')+cam(242,156,-28,'','#FFF6EC')+lab(274,160,'א','#FFF6EC')+cam(66,30,150,'','#FFF6EC')+lab(34,26,'ב','#FFF6EC')+cam(160,26,180,'','#FFF6EC')+lab(192,22,'ג','#FFF6EC')+cam(254,30,-150,'','#FFF6EC')+lab(286,26,'ד','#FFF6EC');
  return svg(0,0,320,180,s)}
function rails(){return svg(0,0,320,180,floor('#D9D2C4','#A79A86')+'<g>'+[0,1,2,3,4,5,6,7].map(function(i){return RR(14+i*40,150,12,24,2,'#8A5A34',2)}).join('')+'<path d="M0 154H320M0 170H320" stroke="#170D16" stroke-width="7"/><path d="M0 154H320M0 170H320" stroke="#C9C2DA" stroke-width="3.4"/></g><g><animateTransform attributeName="transform" type="translate" values="-50 0;50 0;-50 0" dur="6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>'+RR(104,132,112,12,4,'#4A3E60',2.6)+E(122,150,8,8,'#F6B545',2.4)+E(198,150,8,8,'#F6B545',2.4)+tripodLegs(160,76,56)+camBody(160,70,.95)+limb([[104,138],[84,96]],4,'#8A7FB5')+'</g>')}

/* ---------- הצוות ---------- */
function megaphone(){return P('M30 -126L58 -142L58 -104L30 -116Z',CREAM,2)+P('M22 -125L31 -127L31 -115L22 -116Z',RED,2)}
var CREW={
 director:{he:'הבמאית',en:'Director',d:'מובילה את כל הצוות ואומרת ״אקשן!״',p:{skin:'#D99A66',hair:'#3A1F18',style:'long',hat:'beret',hatc:'#E5392B',top:'#2B2350',scarf:'#F6B545',belt:0,boots:'#8C2F2F',pants:'#4A3E60',R:[[34,-104],[26,-119]],propMid:megaphone(),lash:1}},
 camera:{he:'הצלם',en:'Cinematographer',d:'אחראי על המצלמה ועל התמונה',p:{skin:'#8A5436',hair:'#17131F',style:'short',hat:'cap',hatc:'#1F8F9C',top:'#3F7F5A',vest:'#2F5F45',pants:'#4A4030',beard:1,frontHand:1,L:[[-32,-106],[-12,-112]],R:[[36,-104],[36,-116]],propFront:'<g transform="translate(22 -112) scale(.62)">'+camBody(0,20,1)+'</g>'}},
 actor:{he:'השחקנית',en:'Actor',d:'משחקת את הדמות הראשית',p:{skin:'#F2C39B',hair:'#E0A33B',style:'long',hat:'crown',top:'#B03A8C',cape:'#5B2E8C',skirt:'#B03A8C',emblem:'star',L:[[-36,-104],[-19,-90]],R:[[38,-128],[46,-150]],mood:'grin',lash:1,iris:'#2F7D63'}},
 light:{he:'התאורן',en:'Gaffer',d:'מסדר את הפנסים ואת האור',p:{skin:'#E2A36F',hair:'#6B3A22',style:'short',top:'#F6B545',pants:'#2B3A67',beard:1,belt:'#5A3320',R:[[36,-104],[41,-124]],propMid:'<g transform="translate(41 0)">'+limb([[0,-30],[-13,0]],3,'#8A7FB5')+limb([[0,-30],[13,0]],3,'#8A7FB5')+limb([[0,-4],[0,-140]],3.2,'#8A7FB5')+'<g transform="translate(0 -152) rotate(14)">'+P('M-14 -13L10 -15L10 15L-14 13Z','#3C3250',2)+P('M10 -15L22 -25L22 25L10 15Z',GOLD,2)+P('M10 -15L10 15','none',2)+P('M-9 -6L4 -6M-9 0L4 0M-9 6L4 6','none',0,'stroke="#8A7FB5" stroke-width="1.8"')+'</g></g>'}},
 sound:{he:'אשת הבום',en:'Boom Operator',d:'מקליטה את הקולות עם מיקרופון על מוט',p:{skin:'#B9744A',hair:'#17131F',style:'bun',headset:1,top:'#1F8F9C',belt:0,stripe:'#FFF6EC',boots:'#E8DFD0',pants:'#2A1B38',lash:1,L:[[-36,-130],[-26,-164]],R:[[38,-134],[26,-176]],frontHand:1,propFront:line([[-40,-156],[46,-186]],5.4,INK)+line([[-40,-156],[46,-186]],2.6,'#C9C2DA')+'<g transform="rotate(-19 52 -188)">'+RR(38,-196,34,15,7.5,'#6C6480',2)+'</g>'}},
 set:{he:'מעצבת התפאורה',en:'Set Designer',d:'בונה ומציירת את סט הצילומים',p:{skin:'#F2C39B',hair:'#2E6FA8',style:'braids',hat:'beanie',hatc:'#F0762A',top:'#E8DFD0',vest:'#C9583A',pants:'#C9583A',L:[[-32,-100],[-31,-74]],R:[[36,-108],[40,-128]],propMid:P('M38 -126L44 -152','none',0,'stroke="'+INK+'" stroke-width="5" stroke-linecap="round"')+P('M39 -150L50 -147L47 -162L41 -163Z','#4FB3D9',1.8)+P('M-42 -72L-20 -72L-23 -50L-39 -50Z','#8A7FB5',2)+E(-31,-72,11,3.4,'#4FB3D9',1.8)}},
 makeup:{he:'המאפרת',en:'Makeup Artist',d:'מכינה את הפנים של השחקנים',p:{skin:'#8A5436',hair:'#8C2F5E',style:'curly',top:'#F08AA8',skirt:'#5B3A8C',legs:'#2A1B38',boots:'#E5392B',pants:'#2A1B38',lash:1,mood:'grin',L:[[-34,-104],[-20,-98]],R:[[36,-112],[38,-132]],frontHand:1,propFront:E(-22,-104,14,9,'#FFF6EC',1.8)+E(-29,-105,2.8,2.4,RED)+E(-22,-108,2.8,2.4,'#4FB3D9')+E(-15,-105,2.8,2.4,GOLD)+P('M38 -134L43 -154','none',0,'stroke="'+INK+'" stroke-width="3.4" stroke-linecap="round"')+P('M40 -153L46 -152L47 -156L40 -157Z',GOLD,1.2)+P('M40 -157L47 -156C51 -162 49 -169 45 -171C40 -169 38 -162 40 -157Z','#E5392B',1.6)}},
 costume:{he:'מעצב התלבושות',en:'Costume Designer',d:'מחליט מה הדמויות לובשות',p:{skin:'#E2A36F',hair:'#C9C2DA',style:'spiky',glasses:1,top:'#5B3A8C',belt:0,boots:'#B98A5A',pants:'#2E6FA8',L:[[-34,-112],[-38,-130]],propMid:P('M-38 -134C-38 -142 -30 -142 -32 -136','none',2)+P('M-38 -132L-56 -122L-20 -122Z','none',2)+P('M-52 -122L-24 -122L-19 -84L-57 -84Z','#E5392B',2)+P('M-38 -122L-38 -84','none',1.4),propFront:line([[-9,-128],[-11,-96]],4.4,INK)+line([[-9,-128],[-11,-96]],2.6,GOLD)+line([[9,-128],[11,-100]],4.4,INK)+line([[9,-128],[11,-100]],2.6,GOLD)}},
 clapper:{he:'עוזר הצלם',en:'Camera Assistant',d:'סוגר את הקלאפר ומחליף עדשות',p:{skin:'#D99A66',hair:'#17131F',style:'short',top:'#E5392B',stripe:CREAM,boots:'#E8DFD0',pants:'#2B3A67',mood:'grin',frontHand:1,L:[[-32,-98],[-24,-96]],R:[[32,-98],[24,-96]],propFront:slate(0,-97,.44,1)}},
 producer:{he:'המפיקה',en:'Producer',d:'דואגת שהסרט באמת יקרה',p:{skin:'#F2C39B',hair:'#2A1712',style:'bun',glasses:1,top:'#3C3250',collar:CREAM,pants:'#3C3250',boots:'#E5392B',lash:1,L:[[-34,-102],[-20,-96]],R:[[34,-120],[20,-146]],frontHand:1,propFront:P('M-32 -112L-12 -108L-16 -82L-36 -86Z',CREAM,1.8)+P('M-29 -105L-17 -103M-30 -99L-18 -97M-31 -93L-22 -91','none',1.3)+P('M15 -158L22 -158L22 -140L15 -140Z','#170D16',1.4)}},
 stunt:{he:'הפעלולן',en:'Stunt Performer',d:'מבצע את הקטעים המסוכנים, עם הגנות',p:{skin:'#B9744A',hair:'#2A1712',style:'bald',hat:'helmet',hatc:'#F0762A',top:'#231A2C',stripe:GOLD,pants:'#4A3E60',mood:'grin',L:[[-40,-104],[-20,-88]],R:[[40,-130],[36,-156]],propFront:P('M-19 -50L-4 -50L-5 -32L-19 -32Z',GOLD,1.8)+P('M19 -50L4 -50L5 -32L19 -32Z',GOLD,1.8)}},
 ad:{he:'עוזרת הבמאי',en:'Assistant Director',d:'שומרת על הזמנים וקוראת ״שקט בסט״',p:{skin:'#8A5436',hair:'#2A1712',style:'pony',headset:1,top:'#3F7F5A',pants:'#2B3A67',mood:'serious',lash:1,L:[[-34,-102],[-22,-92]],R:[[34,-116],[4,-137]],frontHand:1,propFront:P('M-34 -108L-14 -106L-15 -78L-35 -80Z','#B98A5A',1.8)+P('M-31 -103L-17 -101.5L-18 -82L-32 -83Z',CREAM)+P('M-29 -97L-20 -96M-29.5 -91L-20.5 -90','none',1.3)}},
 scriptsup:{he:'אחראית הרצף',en:'Script Supervisor',d:'שומרת שהכול יתאים בין שוט לשוט',p:{skin:'#E2A36F',hair:'#5A3320',style:'braids',glasses:1,top:'#4FB3D9',belt:0,boots:'#C9583A',pants:'#4A3558',lash:1,L:[[-32,-100],[-16,-98]],R:[[34,-104],[14,-104]],frontHand:1,propFront:P('M-22 -114L12 -114L12 -86L-22 -86Z',CREAM,1.8)+P('M-17 -107L6 -107M-17 -101L6 -101M-17 -95L-2 -95','none',1.3)+line([[20,-112],[10,-98]],4,INK)+line([[20,-112],[10,-98]],2,RED)}},
 focus:{he:'פוקוס פולר',en:'Focus Puller',d:'שומר שהדמות תישאר חדה',p:{skin:'#F2C39B',hair:'#B4451F',style:'spiky',top:'#8C2F5E',pants:'#231A2C',L:[[-34,-106],[-22,-108]],R:[[34,-106],[22,-108]],frontHand:1,propFront:E(0,-108,17,17,'#3C3250',2)+E(0,-108,11.5,11.5,'#4FB3D9',1.8)+E(-3,-112,3.4,3,'rgba(255,255,255,.75)')+P('M0 -125L0 -120M-17 -108L-12 -108M17 -108L12 -108M0 -91L0 -96','none',0,'stroke="#F6B545" stroke-width="2.4"')}},
 grip:{he:'הגריפ',en:'Grip',d:'בונה מסילות ומזיז את המצלמה בבטחה',p:{skin:'#8A5436',hair:'#17131F',style:'bald',beard:1,hat:'cap',hatc:'#231A2C',top:'#F0762A',short:1,pants:'#4A4030',glove:'#F6B545',L:[[-32,-98],[-30,-74]],R:[[38,-118],[30,-140]],propBack:'<g transform="rotate(-8 34 -110)">'+P('M28 -196L34 -196L34 -30L28 -30Z','#C9C2DA',2)+P('M42 -196L48 -196L48 -30L42 -30Z','#C9C2DA',2)+[-180,-150,-120,-90,-60].map(function(y){return P('M26 '+y+'L50 '+y+'L50 '+(y+6)+'L26 '+(y+6)+'Z','#8A5A34',1.6)}).join('')+'</g>'}}
};
/* הצוות של כל כיתה: בכיתות הגבוהות יש תפקידים מקצועיים יותר */
var TEAM={3:['director','camera','actor','light','sound','set','makeup','costume','clapper','producer'],
 4:['director','camera','actor','light','sound','set','costume','clapper','stunt','producer'],
 5:['director','camera','actor','light','sound','set','clapper','ad','stunt','producer'],
 6:['director','camera','actor','light','focus','sound','grip','set','scriptsup','producer']};
function crew(k){var c=CREW[k].p,o={},a;for(a in c)o[a]=c[a];return person(o)}
function crewBadge(k){return svg(-29,-190,58,58,crew(k))}
function crewFull(k){return svg(-66,-206,132,212,shadow()+crew(k)).replace('slice','meet')}
/* איש צוות עם הציוד שלו, לשאלות זיהוי */
function who(k){var g=uid('g');return svg(-132,-210,264,148.5,'<defs>'+grad(g,['#8E5AA0','#E58A6A'])+'</defs><rect x="-300" y="-320" width="600" height="400" fill="url(#'+g+')"/><circle cx="0" cy="-128" r="84" fill="#FFE39A" opacity=".4"/>'+crew(k))}
/* התמונה המסכמת: כל הצוות על הסט. has = מי כבר הצטרף */
function stage(team,has,opt){opt=opt||{};var g=uid('g'),c=uid('c'),s='<defs>'+grad(g,['#2A1030','#5A1E3C','#8A2C3C'])+'</defs><rect x="-600" y="-420" width="1200" height="640" fill="url(#'+g+')"/><rect x="-600" y="-18" width="1200" height="300" fill="#4A2A35"/><path d="M-600 -18H600" stroke="#170D16" stroke-width="3"/>';
  var hasSet=has.indexOf('set')>=0;
  if(hasSet)s+='<clipPath id="'+c+'"><rect x="-172" y="-316" width="344" height="284"/></clipPath><g clip-path="url(#'+c+')"><svg x="-172" y="-316" width="344" height="284" viewBox="300 -560 660 545" preserveAspectRatio="xMidYMid slice">'+planet()+'</svg></g><rect x="-172" y="-316" width="344" height="298" fill="none" stroke="#170D16" stroke-width="5"/><rect x="-172" y="-34" width="344" height="18" fill="#C99A63" stroke="#170D16" stroke-width="3"/>'+limb([[172,-250],[206,-18]],6,'#C99A63')+limb([[-172,-250],[-206,-18]],6,'#C99A63');
  else s+='<rect x="-172" y="-316" width="344" height="298" fill="#170D16" opacity=".25" stroke="#FFF6EC" stroke-width="3" stroke-dasharray="10 10" stroke-opacity=".5"/>';
  s+='<rect x="-600" y="-356" width="1200" height="12" fill="#170D16"/>';[-250,-125,125,250].forEach(function(x,i){s+='<g transform="translate('+x+' -344)">'+'<path d="M-12 20L-70 330H70L12 20Z" fill="#FFE39A" opacity="'+(has.indexOf('light')>=0?.13:.03)+'"/>'+P('M-12 0L12 0L15 22L-15 22Z','#3C3250',2.4)+P('M-15 22L15 22L13 27L-13 27Z',has.indexOf('light')>=0?'#FFE39A':'#6C6480',2)+'</g>'});
  /* במה לשורה האחורית */
  s+='<path d="M-244 -30H244V24H-244Z" fill="#7A4426" stroke="#170D16" stroke-width="4"/><path d="M-244 -4H244M-150 -30V-4M-60 -4V24M40 -30V-4M130 -4V24" stroke="#5A3018" stroke-width="3"/>';
  function put(k,x,y,q,i){var on=has.indexOf(k)>=0;var f=on?crew(k):'';return '<g class="'+(on?'mem':'')+'" style="--i:'+i+'"><g transform="translate('+x+' '+y+') scale('+q+')">'+(on?shadow()+f:'<g opacity=".8">'+ghost()+'</g>')+'</g></g>'}
  /* שתי שורות. מהאמצע החוצה, לכל גודל צוות */
  function row(a,y,q,w,o){var n=a.length,g=Math.min(w,w*4/(n-1||1)),ord=[];a.forEach(function(_,i){if(i%2)ord.unshift(i);else ord.push(i)});ord.forEach(function(j,i){s+=put(a[j],(i-(n-1)/2)*g,y,q,j+o)})}
  var F=Math.ceil(team.length/2);row(team.slice(F),-20,1,98,F);row(team.slice(0,F),114,1.08,109,0);
  return svg(-300,-372,600,500,s,'stage').replace('slice','meet')}
function ghost(){return '<path d="M-24 0L-22 -80L-27 -118C-26 -128 -14 -130 -8 -131C-18 -140 -18 -175 0 -175C18 -175 18 -140 8 -131C14 -130 26 -128 27 -118L22 -80L24 0Z" fill="#170D16" stroke="#FFF6EC" stroke-opacity=".6" stroke-width="2" stroke-dasharray="6 5"/>'}
function ghostBadge(){return svg(-29,-190,58,58,ghost())}

/* דמויות לשחקנים במצב קבוצה. לכל אחת צבע משלה. f = פנייה בנקבה */
var PLAYERS={
 captain:{he:'הקפטנית',f:1,c:'#E5392B',p:HERO.captain},
 space:{he:'האסטרונאוטית',f:1,c:'#F0762A',p:HERO.space},
 bolt:{he:'גיבור העל',c:'#1F8F9C',p:HERO.bolt},
 wizard:{he:'פרנקנשטיין',c:'#7A4BC0',p:{skin:'#A9D9A0',skin2:'rgba(30,80,40,.2)',hair:'#1E1A24',style:'spiky',top:'#3C2A6B',vest:'#2B2336',pants:'#2B2336',boots:'#1E1A24',short:1,iris:'#5B2E8C',mood:'grin',propMid:R(-14,-140,6,5,'#9AA0AA',1.4)+R(8,-140,6,5,'#9AA0AA',1.4),propFront:P('M-12 -167L9 -169','none',1.3)+[-9,-4,1,6].map(function(x){return P('M'+x+' -171L'+(x+1)+' -165','none',1.1)}).join('')+P('M9 -146L12 -140','none',1)+P('M8 -143L13 -143.5','none',1)}},
 detective:{he:'ההרפתקנית',f:1,c:'#C79A2B',p:{skin:'#C98A5E',hair:'#3A2016',style:'pony',top:'#E3CF98',short:1,pants:'#6B5A3A',boots:'#4A2E1C',belt:'#4A2E1C',lash:1,iris:'#2F7D63',mood:'grin',R:[[34,-118],[34,-142]],propMid:P('M-19 -128L-23 -124L20 -88L23 -93Z','#8A5A34',1.4)+RR(14,-98,22,19,4,'#A8743F',2)+P('M14 -98L36 -98L36 -90C30 -88 20 -88 14 -90Z','#8A5A34',1.6)+E(-21,-87,9,5,'none',2.4)+E(-21,-84,9,5,'none',2.4),propFront:P('M-18 -161C-19 -181 19 -181 18 -161Z','#C9A86A',2)+P('M-18 -165L18 -165L18 -160L-18 -160Z','#7A4426',1.2)+P('M-31 -161C-18 -168 18 -168 31 -161C20 -153 -20 -153 -31 -161Z','#C9A86A',2)+line([[34,-136],[34,-166]],5,'#7A4426')+P('M34 -166C24 -176 30 -186 34 -196C38 -186 44 -176 34 -166Z','#F6B545',1.6)+P('M34 -168C30 -174 32 -180 34 -184C36 -180 38 -174 34 -168Z','#E5392B')}},
 alien:{he:'החייזר',c:'#3FA05A',p:{skin:'#7BD07F',hair:'#3F7F5A',brow:'#3F7F5A',iris:'#5B2E8C',style:'bald',top:'#C9C2DA',pants:'#8A7FB5',boots:'#5B3A8C',glove:'#7BD07F',mood:'grin',propBack:line([[-7,-168],[-12,-181]],4.6,INK)+line([[7,-168],[12,-181]],4.6,INK)+line([[-7,-168],[-12,-181]],2,'#7BD07F')+line([[7,-168],[12,-181]],2,'#7BD07F')+E(-13,-184,5,5,GOLD,1.6)+E(13,-184,5,5,GOLD,1.6)}},
 rocker:{he:'הקאובוי',c:'#D1467F',p:{skin:'#E0A878',hair:'#6B3A1E',style:'short',top:'#F3E6D0',vest:'#8A5A34',pants:'#2B3A67',boots:'#7A4426',scarf:'#D1467F',mood:'grin',R:[[38,-124],[42,-146]],propFront:P('M-17 -164C-17 -186 -6 -182 0 -176C6 -182 17 -186 17 -164Z','#8A5A34',2)+P('M-17 -168L17 -168L17 -163L-17 -163Z','#D1467F',1.2)+P('M-33 -170C-28 -160 -16 -158 0 -159C16 -158 28 -160 33 -170C34 -158 22 -153 0 -153C-22 -153 -34 -158 -33 -170Z','#8A5A34',2)+E(38,-176,13,7,'none',0,'stroke="#C9A86A" stroke-width="3.4"')+P('M42 -146C44 -154 40 -160 38 -164','none',0,'stroke="#C9A86A" stroke-width="3"')}}
};
/* סמלים קולנועיים למבוגרים, במקום דמויות (בקשה של גל, 15/12/2026). כל סמל בריבוע של 120 סביב 0,0 */
var ICONS={
 clap:{he:'הקלאפר',c:'#E5392B',d:function(){return slate(0,12,.82,1)}},
 cam:{he:'המצלמה',c:'#2C7FD0',d:function(){return camBody(-2,48,1.75)}},
 pop:{he:'הפופקורן',c:'#E2A21E',d:function(){var s='';[[-22,-24],[-8,-32],[8,-30],[22,-22],[-14,-14],[14,-14],[0,-20]].forEach(function(c){s+=E(c[0],c[1],10,9,'#FFF1C9',2)});s+=P('M-32 -10L32 -10L24 46L-24 46Z',CREAM,3);[-20,-4,12].forEach(function(x){s+=P('M'+x+' -10L'+(x+9)+' -10L'+(x+8)+' 46L'+(x+1)+' 46Z',RED)});return s+P('M-32 -10L32 -10L24 46L-24 46Z','none',3)}},
 reel:{he:'סליל הסרט',c:'#8B5AD6',d:function(){var s=P('M20 34L52 46L48 56L16 44Z','#3C3250',2)+E(0,0,44,44,'#4A3E60',3)+E(0,0,36,36,'#3C3250',1.6);for(var i=0;i<5;i++){var a=i*Math.PI*2/5-Math.PI/2;s+=E(Math.cos(a)*22,Math.sin(a)*22,9,9,INK,1.4)}return s+E(0,0,7,7,'#C9C2DA',2)}},
 mega:{he:'המגפון',c:'#3FA05A',d:function(){return R(-8,14,10,24,'#3C3250',2.4)+P('M-40 -12L-40 14L-22 14L34 40L34 -38L-22 -12Z',CREAM,3)+P('M-40 -12L-22 -12L-22 14L-40 14Z',RED,3)+E(34,1,7,39,'#F6E7D0',3)}},
 chair:{he:'כיסא הבמאי',c:'#F0762A',d:function(){return P('M-30 12L-21 12L33 50L24 50Z','#C8873E',2)+P('M30 12L21 12L-33 50L-24 50Z','#C8873E',2)+R(-36,-50,7,62,'#C8873E',2)+R(29,-50,7,62,'#C8873E',2)+R(-34,-46,68,24,'#2B2336',2.4)+R(-42,-6,84,7,'#C8873E',2)+R(-30,6,60,9,'#2B2336',2.4)+'<text x="0" y="-29" font-size="15" font-weight="900" text-anchor="middle" fill="'+GOLD+'" font-family="system-ui">DIRECTOR</text>'}},
 glasses:{he:'משקפי תלת־ממד',c:'#D1467F',d:function(){return P('M-46 -8L-56 -16M46 -8L56 -16','none',3)+RR(-48,-18,96,36,9,CREAM,3)+RR(-41,-12,35,24,6,'#E5392B',2)+RR(6,-12,35,24,6,'#2C9BD8',2)+P('M-6 -6Q0 -12 6 -6','none',2.4)}},
 star:{he:'הכוכב',c:'#1F8F9C',d:function(){return star(0,2,50,GOLD,3)+star(0,2,30,'#FFD77A')}}};
function iconBadge(c){return svg(-62,-62,124,124,ICONS[c].d()).replace('slice','meet')}
function iconFull(c){return svg(-60,-212,120,218,shadow()+'<g transform="translate(0 -92) scale(.92)">'+ICONS[c].d()+'</g>').replace('slice','meet')}
function playerBadge(k){return svg(-35,-207,70,70,person(PLAYERS[k].p)).replace('slice','meet')}
function playerFull(k){return svg(-60,-212,120,218,shadow()+person(PLAYERS[k].p)).replace('slice','meet')}
var V={low:low,high:high,bird:bird,dutch:dutch,ots:ots,two:two,pov:pov,pan:pan,tilt:tilt,zoom:zoom,track:track,hand:hand,fade:fade,dof:dof,back:back,headroom:headroom,tripod:tripod,clap:clap,
 rec:function(){return screenCam(1)},norec:function(){return screenCam(0)},boom:boom,sboard:sboard,decor:decor,green:green,props:props,frame:frameArt,cont:cont,match:match,r180:r180,rails:rails,
 thirds:function(){return comp('thirds')},center:function(){return comp('center')},edge:function(){return comp('edge')},corner:function(){return comp('corner')},eye:function(){return size('ms','captain')}};
/* key: 'size:cu' או שם ציור. hk = איזה גיבור */
function draw(key,hk){if(key.indexOf('who:')===0)return who(key.slice(4));if(key.indexOf('size:')===0)return size(key.slice(5),hk);if(SIZES[key])return size(key,hk);return V[key]?V[key]():''}
return {PLAYERS:PLAYERS,ICONS:ICONS,iconBadge:iconBadge,iconFull:iconFull,playerBadge:playerBadge,playerFull:playerFull,draw:draw,size:size,SIZES:SIZES,V:V,HEROES:['space','captain','bolt'],CREW:CREW,TEAM:TEAM,crewBadge:crewBadge,crewFull:crewFull,ghostBadge:ghostBadge,stage:stage,svg:svg,crew:crew,person:person,hero:hero,slate:slate,camBody:camBody,lamp:lampProp,star:star,P:P,E:E,INK:INK}
})();
