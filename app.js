/* ============ TAKE 10: המשחק ============ */
(function(){
'use strict';
var APP_VERSION='0.10',APP_DATE='19/12/2026';
var AD=7,CI=8,FM=9; /* אנשי מקצוע, סיניפייל וחובבי סרטים. כל דרגה מ־AD ומעלה מתנהגת כמו מבוגרים */
var LV=[3,4,5,6,FM,AD,CI],LN={9:'חובבי סרטים',8:'סיניפייל',7:'אנשי מקצוע',3:'כיתה ג׳',4:'כיתה ד׳',5:'כיתה ה׳',6:'כיתה ו׳'},LT={8:'הכי קשה. שאלות שרק טרנטינו יודע',9:'מי ביים, מי שיחק, ומה קרה שם. לכולן ולכולם',7:'וגם סטודנטיות וסטודנטים לקולנוע',3:'הצעד הראשון לסט',4:'מכירים את הצוות',5:'זוויות ותנועה',6:'ברמה של מקצוענים'};
var POINTS=10,NQ=10;
  /* שנות ה־80 וה־90 (בקשה של גל, 19/12/2026): שני שלבים של 5 שאלות. 4 נכונות בטייק הראשון פותחות את שלב 2 */
  var E1=10,E2=11,EL=[E1,E2];LN[E1]='שנות ה־80 וה־90';LN[E2]='שנות ה־80 וה־90: שלב 2';LT[E1]='5 שאלות. 4 נכונות פותחות את שלב 2';LT[E2]='השלב הקשה. רק למי שעבר את שלב 1';
  function NQL(l){return EL.indexOf(l)>=0?5:NQ}function ePass(f,n){return f>=Math.ceil(n*.8)}
var app=document.getElementById('app'),live=document.getElementById('live');
/* שמירה במכשיר בלבד, עם קידומת משלנו, כי כל האפליקציות יושבות על אותה כתובת */
var mem={},DB={get:function(k,d){try{var v=localStorage.getItem('take10.'+k);return v==null?(k in mem?mem[k]:d):JSON.parse(v)}catch(e){return k in mem?mem[k]:d}},
 set:function(k,v){mem[k]=v;try{if(v==null){localStorage.removeItem('take10.'+k);delete mem[k]}else localStorage.setItem('take10.'+k,JSON.stringify(v))}catch(e){}}};
var game=DB.get('game',null),screen='home',back='home',menuOpen=false,prompt_=null,busy=false,timer=0,glv=0,gsel=[],glevel=3,mode=DB.get('mode','g'),pend=null,splash=false,splT=0;
var GMIN=3,GMAX=7,PER=2; /* קבוצה: 3 עד 7 ילדים, שתי שאלות לכל ילד */
var cg=DB.get('class',null),cset=DB.get('cset',{n:3,per:5,t:10,ta:5}),ct={k:'',end:0,iv:0,last:0}; /* משחק כיתה */
Art.TEAM[AD]=Art.TEAM[CI]=Art.TEAM[FM]=Art.TEAM[E1]=Art.TEAM[E2]=Art.TEAM[6];BLV[AD]=BLV[CI]=BLV[FM]=BLV[E1]=BLV[E2]=BLV[6];
var QI={};LV.concat(EL).forEach(function(l){Q[l].forEach(function(q){QI[q.id]=q})});
if(game&&(!game.items||!game.items.every(function(it){return QI[it.id]})))game=null;
if(cg&&(!cg.items||!cg.items.every(function(it){return QI[it.id]})))cg=null;

function rnd(n){return Math.floor(Math.random()*n)}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function h(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function en(s){return '<span class="en" lang="en" dir="ltr">'+h(s)+'</span>'}
/* הכול בעברית, ורצפים באנגלית מקבלים כיוון משלהם */
function nb(s){return s.replace(/[^\s(]+־[^\s,.?!:)]+/g,function(m){return '<span class="nb">'+m+'</span>'})}
function tx(s){return h(s).replace(/([א-ת׳]+־[א-ת0-9׳]+)|([A-Za-z][A-Za-z0-9’'\/\- ]*[A-Za-z])/g,function(m,he){return he?'<span class="nb">'+m+'</span>':'<bdi dir="ltr" lang="en">'+m+'</bdi>'})}

/* ---------- סאונד: מיוצר בקוד, בלי קבצים ---------- */
var snd=DB.get('sound',true),ac=null;
function ctx(){if(!snd)return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}}
function note(f,t,d,ty,v){var c=ctx();if(!c)return;var o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=ty||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.16,s+.015);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d+.03)}
function noise(t,d,v,fr){var c=ctx();if(!c)return;var b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),a=b.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,3);var s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=fr||1800;g.gain.value=v||.4;s.buffer=b;s.connect(f);f.connect(g);g.connect(c.destination);s.start(c.currentTime+t)}
var SFX={tap:function(){note(520,0,.07,'triangle',.08)},clap:function(){noise(0,.09,.9,2200);noise(.012,.12,.5,900)},
 ok:function(){[523,659,784,1047].forEach(function(f,i){note(f,i*.085,.32,'triangle',.15)});note(1568,.34,.4,'sine',.07)},
 no:function(){note(392,0,.22,'sine',.13);note(349,.16,.34,'sine',.13)},
 fin:function(){[[392,0],[392,.16],[392,.32],[523,.48],[659,.8],[784,1.04],[1047,1.3]].forEach(function(n,i){note(n[0],n[1],i>2?.6:.17,'sawtooth',.06);note(n[0]/2,n[1],i>2?.6:.17,'triangle',.13)});[523,659,784,1047].forEach(function(f){note(f,1.62,1.5,'triangle',.1)});noise(1.62,.9,.25,6000)}};

/* ---------- בחירת 10 שאלות: 5 פריים ומצלמה, 5 סט וצוות. קודם מה שעוד לא הופיע ---------- */
function keyOf(q){return q.one||q.t||(q.pick||q.a)[0].replace('#','')}
/* זיכרון השאלות במכשיר: לכל שאלה שהופיעה נשמר מספר סידורי עולה. קודם מה שלא הופיע, ואחר כך מה שהופיע הכי מזמן */
function mark(l,seen,out){var t=1000;Object.keys(seen).forEach(function(k){t=Math.max(t,seen[k])});out.forEach(function(q){seen[q.id]=t+1});DB.set('seen.'+l,seen);return out}
function pickQs(l,grp){var seen=DB.get('seen.'+l,{}),used={},out=[];
  function take(cat,n){var pool=mix(Q[l].filter(function(q){return q.cat===cat})).sort(function(a,b){return (seen[a.id]||0)-(seen[b.id]||0)}),got=[];
    /* בכל מבחן לפחות שאלה אחת של זיהוי איש צוות לפי הציוד */
    if(n&&cat==='s'){var nw=pool.some(function(q){return !seen[q.id]}),w=pool.filter(function(q){return q.who&&!used[keyOf(q)]&&(!nw||!seen[q.id])})[0];if(w){used[keyOf(w)]=1;got.push(w)}}
    pool.forEach(function(q){if(got.length<n&&!used[keyOf(q)]&&(!q.who||got.filter(function(x){return x.who}).length<2)){used[keyOf(q)]=1;got.push(q)}});
    pool.forEach(function(q){if(got.length<n&&got.indexOf(q)<0)got.push(q)});return mix(got)}
  var i,r;
  if(grp){var n=grp.length,gf=take('f',n),gs=take('s',n);for(r=0;r<PER;r++)for(i=0;i<n;i++)out.push((r+i)%2?gs.pop():gf.pop())} /* לכל ילד שאלת פריים אחת ושאלת סט אחת */
  else{var k=NQL(l),nf=Math.ceil(k/2),f=take('f',nf),s=take('s',k-nf);for(i=0;i<nf;i++){out.push(f[i]);if(s[i])out.push(s[i])}}
  return mark(l,seen,out)}
function opts(q){return mix((q.pick||q.a).map(function(_,i){return i}))}
function start(l,grp){var qs=pickQs(l,grp),hs=mix(Art.HEROES);
  game={lv:l,take:1,score:0,pos:0,queue:qs.map(function(_,i){return i}),ans:null,phase:'q',items:qs.map(function(q,i){return {id:q.id,o:opts(q),hk:hs[i%3],first:null,done:false}})};if(grp){game.grp=grp.slice();game.names=nmOf(grp)}splash=!!grp;
  save();go('play')}
function save(){DB.set('game',game)}
function cur(){return game.items[game.queue[game.pos]]}
function N(){return game.items.length}
/* בקבוצה גודל הצוות הוא מספר השאלות. משלימים מאנשי צוות של כיתות אחרות, ומעצבת התפאורה תמיד בפנים */
function team(){var T=Art.TEAM[game.lv];if(!game.grp)return T.slice(0,N());T=T.concat(Object.keys(Art.CREW).filter(function(k){return T.indexOf(k)<0})).slice(0,N());if(T.indexOf('set')<0)T[T.length-1]='set';return T}
/* מבוגרים: סמל קולנועי ושם שכותבים, במקום דמות (בקשה של גל, 15/12/2026). מפתח 'i:clap' */
var ICO=['clap','cam','pop','reel','mega','chair','glasses','star'],CTI=['clap','cam','reel','mega','pop'],gname=DB.get('pnames',{});
function PL(k,nm){if(k&&k.indexOf('i:')===0){var c=k.slice(2),I=Art.ICONS[c]||Art.ICONS.clap;return {he:nm&&nm[k]?esc(nm[k]):I.he,c:I.c,ic:c}}return Art.PLAYERS[k]}
function pBadge(k){return k.indexOf('i:')===0?Art.iconBadge(k.slice(2)):Art.playerBadge(k)}
function pFull(k){return k.indexOf('i:')===0?Art.iconFull(k.slice(2)):Art.playerFull(k)}
function GP(k){return PL(k,game&&game.names)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function nmOf(a){var o={};a.forEach(function(k){if(gname[k])o[k]=gname[k]});return o}
function who(p){return game.grp[(p==null?game.queue[game.pos]:p)%game.grp.length]}
/* קבוצה: תמיד מתוך 100. טייק ראשון = מלוא הנקודות, תיקון = חצי */
function gscore(){var x=0;game.items.forEach(function(i){if(i.done)x+=i.first?1:.5});return Math.round(100*x/N())}
function stars(){return game.bon?game.bon.pts/POINTS:0}
function joined(){return team().filter(function(_,i){return game.items[i].done})}
function missing(){var m=[];game.items.forEach(function(it,i){if(!it.done)m.push(i)});return m}

/* מיד אחרי הלחיצה: סימן גדול באמצע המסך, והניקוד למעלה קופץ */
function mark10(ok,txt,total){var o=document.querySelector('.hit10');if(o)o.remove();var d=document.createElement('div');d.className='hit10 '+(ok?'y':'n');d.setAttribute('aria-hidden','true');d.innerHTML='<div><i>'+(ok?'✓':'✕')+'</i>'+(txt?'<b dir="ltr">'+txt+'</b>':'')+'</div>';document.body.appendChild(d);setTimeout(function(){d.remove()},1250);
  var s=document.querySelector('.sc b');if(ok&&s&&total!=null){s.textContent=total;s.parentNode.classList.add('bump10')}}
/* פרגון (בקשה של גל): רק על רצף של טייק ראשון, ולכל היותר פעמיים במשחק. בלי מין, כי השם יכול להיות כל שם */
var KUD=['{n}טייק ראשון שוב. הבמאי הולך הביתה מוקדם.','{n}וואן־טייק. אין מה לתקן.','{n}ככה נראה טייק של פסטיבל.','{n}הצוות כבר מוחא כפיים.','קאט! מושלם. {n}ממשיכים ככה.','{n}אפשר להדפיס. בלי טייק שני.'];
function kudos(g,key,nm,need){g.run=g.run||{};g.kud=g.kud||0;var r=g.run[key]=(g.run[key]||0)+1;if(g.kud>=2||need.indexOf(r)<0)return;g.kud++;var t=KUD[(DB.get('kudn',0))%KUD.length];DB.set('kudn',DB.get('kudn',0)+1);t=t.replace('{n}',nm?nm+', ':'');
  setTimeout(function(){var o=document.querySelector('.kud10');if(o)o.remove();var d=document.createElement('div');d.className='kud10';d.setAttribute('role','status');d.innerHTML='<div><i>👏</i><b>'+t+'</b></div>';document.body.appendChild(d);[659,880,1175].forEach(function(f,i){note(f,i*.09,.35,'sine',.08)});setTimeout(function(){d.remove()},3200)},1300)}
function noKud(g,key){g.run=g.run||{};g.run[key]=0}
function answer(i){if(busy||!game||game.phase!=='q'||i>=0&&document.querySelector('.hold'))return;clearInterval(at.iv);var it=cur(),ok=i===0;busy=true;it.sel=i;if(it.first===null)it.first=ok;
  if(ok){it.done=true;var was=game.score;game.score=game.grp?gscore():was+POINTS;game.gain=game.score-was}
  game.phase='fb';game.ans=i;save();
  [].forEach.call(document.querySelectorAll('[data-o]'),function(b){var k=+b.dataset.o;b.disabled=true;b.classList.add(k===0?'right':k===i?'picked':'off')});
  if(game.take===1){var kk=game.grp?who():'me';if(ok)kudos(game,kk,game.grp?GP(kk).he:'',game.grp?[2,4]:[4,7]);else noKud(game,kk)}
   SFX[ok?'ok':'no']();mark10(ok,ok?'+'+game.gain:'',game.score);
  timer=setTimeout(function(){busy=false;if(screen==='play')render(1)},1200)}
/* שאלת בונוס, אחרי שהצוות שלם: חלק 1 השם באנגלית, חלק 2 מה עושים. אין בה טייק נוסף */
function bonus(){var b=DB.get('bseen.'+game.lv,{}),k=mix(BLV[game.lv]).sort(function(x,y){return (b[x]||0)-(b[y]||0)})[0];b[k]=(b[k]||0)+1;DB.set('bseen.'+game.lv,b);
  game.bon={k:k,step:1,pts:0};bopts();game.phase='b'}
function bopts(){var k=game.bon.k;game.bon.o=mix([k].concat(mix(BLV[game.lv].filter(function(x){return x!==k})).slice(0,game.lv===3?2:3)));game.bon.ans=null}
function bAnswer(k){if(busy||game.phase!=='b')return;var b=game.bon,ok=k===b.k;busy=true;b.ans=k;if(ok){if(!game.grp)game.score+=POINTS;b.pts+=POINTS}game.phase='bf';save();
  [].forEach.call(document.querySelectorAll('[data-b]'),function(e){var x=e.dataset.b;e.disabled=true;e.classList.add(x===b.k?'right':x===k?'picked':'off')});SFX[ok?'ok':'no']();mark10(ok,ok?(game.grp?'★':'+'+POINTS):'',game.score);
  timer=setTimeout(function(){busy=false;if(screen==='play')render(1)},1200)}
function bNext(){if(busy)return;if(game.bon.step===1){game.bon.step=2;bopts();game.phase='b';SFX.tap()}else{game.phase='end';record();SFX.fin()}save();render(1)}
function next(){if(busy)return;SFX.tap();game.ans=null;
  if(game.pos+1<game.queue.length){game.pos++;game.phase='q';splash=!!game.grp}
  else if(missing().length)game.phase='break';else if(game.lv>=AD){game.phase='end';record();SFX.fin()}else bonus(); /* למבוגרים אין בונוס תרגום */
  save();render(1)}
/* טייק נוסף: רק השאלות שעוד לא נענו נכון, בסדר תשובות חדש. מטייק 3 נשארות שתי תשובות */
function retake(){game.take++;game.queue=missing();game.pos=0;game.phase='q';game.queue.forEach(function(i){var it=game.items[i],q=QI[it.id],wrong=it.sel;it.o=opts(q);if(game.take>2){var keep=1+rnd((q.pick||q.a).length-1);if(wrong>0)keep=wrong;it.o=it.o.filter(function(k){return k===0||k===keep})}});SFX.clap();splash=!!game.grp;save();render(1)}
function record(){if(game.grp)return;var f=game.items.filter(function(i){return i.first}).length,b=DB.get('best',{});if(!(b[game.lv]>=f)){b[game.lv]=f;DB.set('best',b)}}

/* ---------- חלקי מסך ---------- */
var IC={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',on:'<path d="M4 9.5v5h3.5L12 19V5L7.5 9.500zM15.5 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',off:'<path d="M4 9.500v5h3.500L12 19V5L7.5 9.500zM16 9.500l5 5m0-5l-5 5"/>',
 home:'<path d="M4 11l8-7 8 7M6.5 9.500V20h11V9.5"/>',book:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',phone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10.5 18.500h3"/>',how:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.500a2.5 2.5 0 1 1 3.5 2.300c-.7.3-1 .8-1 1.700M12 16.800v.1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.1"/>',share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.400 10.700l7.200-4.300M8.400 13.300l7.200 4.300"/>',sync:'<path d="M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5"/>'};
function ico(k){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}
function name(k,f){return f&&FEM[k]||G[k].he}
function term(k,f){return '<b>'+nb(h(name(k,f)))+'</b>'+en(G[k].en)}
function ansHTML(a,f){return a.charAt(0)==='#'?term(a.slice(1),f):'<b>'+tx(a)+'</b>'}
function bar(mid){return '<header class="bar"><button class="rb" data-a="menu" id="btnMenu" aria-expanded="'+menuOpen+'" aria-controls="menu">'+ico('menu')+'<span>תפריט</span></button><div class="mid">'+(mid||'')+'</div><button class="rb" data-a="sound" aria-label="'+(snd?'השתקת הסאונד':'הפעלת הסאונד')+'" aria-pressed="'+!snd+'">'+ico(snd?'on':'off')+'</button></header>'+(menuOpen?menu():'')}
function installed(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
function menu(){function it(a,i,t,s){return '<button class="mi" role="menuitem" data-a="'+a+'">'+ico(i)+'<span><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</span></button>'}
  return '<div class="veil" data-a="closeMenu"></div><nav class="menu" id="menu" role="menu" aria-label="תפריט">'
   +it('home','home','דף הבית',game&&game.phase!=='end'&&screen==='play'||cg&&cg.phase!=='end'&&screen==='cplay'?'המשחק נשמר, ואפשר להמשיך אותו':'')
   +it('gloss','book','מילון המושגים','כל המילים, בעברית ובאנגלית')
   +it('install','phone','הורדת האייקון לטלפון',installed()?'כבר מותקן כאן. ככה מוסיפים למכשיר נוסף':'או לטאבלט. נפתח כמו אפליקציה')
   +it('share','share','לשתף את המשחק','בוואטסאפ, במייל או בכל דרך אחרת')
   +it('refresh','sync','רענון לגרסה החדשה','הניקוד והפרסים נשמרים')
   +it('how','how','איך משחקים','')
   +it('about','info','על המשחק','')+'</nav>'}
function finder(inner,tag,cls){return '<div class="finder '+(cls||'')+'">'+inner+'<i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>'+(tag?'<span class="tag">'+tag+'</span>':'')+'</div>'}
/* השם של מי שבתור, גדול ובולט (בקשה של גל) */
function nmE(s){return '<em class="nm">'+s+'</em>'}
/* מי בתור. כולם רואים, ורק מי שבתור לוחץ */
function turn(){if(!game.grp)return '';var b=/^b/.test(game.phase),k=b?'':who(),p=GP(k);
  return '<div class="turn" style="--pc:'+(b?'#F6B545':p.c)+'">'+(b?'<p><b>בונוס לכל הקבוצה</b><small>מחליטים יחד על תשובה אחת</small></p>'
   :'<span class="av">'+pBadge(k)+'</span><p><b>'+(game.phase==='fb'?(p.ic?'התשובה של '+nmE(p.he):nmE(p.he)+(p.f?' ענתה':' ענה')):'התור של '+nmE(p.he))+'</b><small>'+(game.phase==='fb'?(game.take>1?'תיקון בטייק '+game.take:'עכשיו קוראים יחד את ההסבר'):(p.ic?'מתייעצים יחד. הלחיצה של '+p.he:'מתייעצים יחד, ו'+p.he+(p.f?' לוחצת':' לוחץ')))+'</small></p>')+'</div>'}
function splashHTML(){if(!splash||!game.grp||game.phase!=='q')return '';var k=who(),p=GP(k);return '<div class="splash" data-a="unsplash" style="--pc:'+p.c+'" aria-hidden="true"><div>'+pFull(k)+'<p>'+(game.take>1?'טייק '+game.take:'התור של')+'</p><b>'+p.he+'</b></div></div>'}
function strip(fresh){var s=strip0(fresh);return game.grp?'<div class="gtop">'+turn()+s+'</div>':s}
function strip0(fresh){var T=team();return '<ol class="strip" style="--n:'+N()+'" aria-label="הצוות: '+joined().length+' מתוך '+N()+'">'+T.map(function(k,i){var it=game.items[i],now=game.queue[game.pos]===i&&/^(q|fb)$/.test(game.phase);
  return '<li class="'+(it.done?'in':it.first===false?'wait':'')+(now?' now':'')+(fresh===i?' fresh':'')+'">'+(it.done?Art.crewBadge(k):Art.ghostBadge())+'</li>'}).join('')+'</ol>'}

/* ---------- מסכים ---------- */
/* דף הבית: קטגוריות. הכיתות מוסתרות מאחורי "ילדים וילדות" (גל, 14/12/2026) */
var kids=false;
function vHome(){var best=DB.get('best',{});function eHome(){var o=DB.get('e2open',0);return '<div class="e80"><p class="e80h">שנות ה־80 וה־90 <small>בשני שלבים</small></p>'+lvB(E1).replace('<b>'+LN[E1]+'</b>','<b>שלב 1</b>')+(o?lvB(E2).replace('<b>'+LN[E2]+'</b>','<b>שלב 2</b>'):'<button class="lv l11 lock" disabled><b>🔒 שלב 2</b><small>נפתח כשעוברים את שלב 1: 4 מתוך 5 בטייק הראשון</small></button>')+'</div>'}
  function lvB(l){return '<button class="lv l'+l+'" data-a="start" data-v="'+l+'"><b>'+LN[l]+'</b><small>'+(mode==='s'&&best[l]!=null?'השיא: '+best[l]+' מתוך '+NQL(l)+' בטייק הראשון':LT[l])+'</small></button>'}
  var con=(mode==='c'&&!du()||mode==='d'&&du())&&cg&&cg.phase!=='end',on=mode!=='c'&&mode!=='d'&&game&&game.phase!=='end';
  return bar()+'<main class="home"><section class="marq" aria-label="טייק 10"><div class="lights" aria-hidden="true"></div><div class="board"><p class="kick" lang="en" dir="ltr">LIGHTS. CAMERA. QUIZ!</p><h1 tabindex="-1"><span lang="en" dir="ltr" aria-label="Take 10">TAKE<em>10</em></span></h1><p class="sub">מבחן הקולנוע הגדול</p></div></section>'
  +'<div class="cast" aria-hidden="true">'+Art.svg(-190,-196,380,206,'<g transform="translate(-98 0) scale(.94)">'+Art.hero('captain',{mood:'grin'})+'</g><g transform="translate(98 0) scale(.94)">'+Art.hero('space')+'</g>'+Art.hero('bolt',{L:[[-42,-104],[-20,-88]],R:[[42,-104],[20,-88]]}),'trio').replace('slice','meet').replace('xMidYMid','xMidYMax')+'</div>'
  +'<section class="pick"><div class="mode" role="group" aria-label="איך משחקים"><button data-a="mode" data-v="g" aria-pressed="'+(mode==='g')+'"><b>קבוצה</b><small>'+GMIN+' עד '+GMAX+' ביחד</small></button><button data-a="mode" data-v="c" aria-pressed="'+(mode==='c')+'"><b>כיתה</b><small>עם המורה</small></button><button data-a="mode" data-v="d" aria-pressed="'+(mode==='d')+'"><b>שניים</b><small>תחרות</small></button><button data-a="mode" data-v="s" aria-pressed="'+(mode==='s')+'"><b>לבד</b><small>10 שאלות</small></button></div>'
  +(on?'<button class="btn gold wide" data-a="resume"><b>ממשיכים את המבחן</b><small>'+LN[game.lv]+(game.grp?' · קבוצה של '+game.grp.length:'')+' · '+joined().length+' מתוך '+N()+' כבר בצוות</small></button>':'')
  +(con?'<button class="btn gold wide" data-a="cresume"><b>'+(du()?'ממשיכים את התחרות':'ממשיכים את המשחק')+'</b><small>'+LN[cg.lv]+(du()?'':' · '+cg.n+' קבוצות')+' · שאלה '+(cg.pos+1)+' מתוך '+cg.n*cg.per+'</small></button>':'')
  +(kids?'<h2>באיזו כיתה אתם?</h2><div class="lvs">'+LV.slice(0,4).map(lvB).join('')+'</div><button class="btn wide catb" data-a="cat" data-v=""><b>חזרה לקטגוריות</b></button>'
   :(con||on?'<h2>או מתחילים משחק חדש</h2>':'')+(mode==='d'?'<p class="dnote">אחד מול אחד על סרטים, שחקנים ובמאים. למבוגרים.</p>':'')+'<div class="cats">'+(mode==='d'?'':'<button class="cat" data-a="cat" data-v="1"><b>ילדים וילדות</b><small>בוחרים כיתה, ג׳ עד ו׳</small></button>')+(mode==='d'?[FM,CI]:LV.slice(4)).map(lvB).join('')+(mode==='s'||mode==='g'?eHome():'')+'</div>')+'</section>'
  +'<footer class="foot"><b lang="en" dir="ltr">G.Z <i>a</i>LAB</b><small>גרסת ניסיון '+APP_VERSION+'</small></footer></main>'}

var WHO={'who:director':'director','who:camera':'dp','who:actor':'actor','who:light':'gaffer','who:sound':'boomop','who:set':'setd','who:makeup':'makeup','who:costume':'costume','who:clapper':'ac','who:producer':'producer','who:stunt':'stunt','who:ad':'ad','who:scriptsup':'scriptsup','who:focus':'focus','who:grip':'grip'};
var FP={'who:director':1,'who:actor':1,'who:sound':1,'who:set':1,'who:makeup':1,'who:producer':1,'who:ad':1,'who:scriptsup':1}; /* הדמויות שמצוירות כנשים */
function vis(q,it){return q.v?finder(Art.draw(q.v,it.hk)):''}
function pickGrid(q,it,done,bad){bad=bad||[game&&game.ans];return '<div class="pg n'+it.o.length+(done?' done':'')+'" role="group" aria-label="בחרו פריים">'+it.o.map(function(k,n){var key=q.pick[k],nm=WHO[key]?{he:name(WHO[key],FP[key]),en:G[WHO[key]].en}:G[key]?G[key]:{thirds:{he:'על קו השליש'},center:{he:'בדיוק באמצע'},edge:{he:'חתוכה בקצה'},corner:{he:'דחוקה בפינה'}}[key];
   var c='<span class="num">'+(n+1)+'</span>'+Art.draw(key,it.hk);
   return done?'<div class="pf '+(k===0?'right':bad.indexOf(k)>=0?'picked':'off')+'">'+c+'<span class="cap"><b>'+nm.he+'</b>'+(nm.en?en(nm.en):'')+'</span></div>':'<button class="pf" data-o="'+k+'" aria-label="פריים '+(n+1)+'">'+c+'</button>'}).join('')+'</div>'}
function head(){return '<div class="pmid"><span class="tk" lang="en" dir="ltr">TAKE '+game.take+'</span><span class="cnt">'+(game.take>1?'שאלה '+(game.pos+1)+' מתוך '+game.queue.length:'שאלה '+(game.pos+1)+' מתוך '+N())+'</span><span class="sc" aria-label="'+game.score+' נקודות"><b>'+game.score+'</b><span class="pt"> נק׳</span></span></div>'}
/* מבוגרים: קודם רואים רק את השאלה, ואז נפתחות התשובות והשעון מתחיל. לבד 5 שניות, בקבוצה 10 */
var at={k:'',open:0,end:0,iv:0,last:0};
function aSec(){return game.grp?10:5}
function aSync(){clearInterval(at.iv);if(screen!=='play'||!game||game.lv<AD||game.phase!=='q'){at.k='';return}
  var k=game.take+':'+game.pos+':'+cur().id;if(at.k!==k){at.k=k;at.open=Date.now()+(game.grp?1800:0)+900+QI[cur().id].q.length*45;at.end=at.open+aSec()*1000;at.last=99}aTick();at.iv=setInterval(aTick,100)}
function aTick(){var e=document.querySelector('.atm'),m=document.querySelector('.play');if(!e||busy){clearInterval(at.iv);return}var now=Date.now();if(now<at.open)return;
  if(m.classList.contains('hold')){m.classList.remove('hold');e.className='atm ctm run';e.innerHTML='<i style="animation-duration:'+aSec()+'s;animation-delay:-'+((now-at.open)/1000).toFixed(2)+'s"></i><b role="timer"></b>'}
  var n=Math.ceil((at.end-now)/1000);if(n<=0){clearInterval(at.iv);note(196,0,.6,'sawtooth',.1);answer(-1);return}
  if(n!==at.last){at.last=n;e.querySelector('b').textContent=n;e.classList.toggle('hot',n<=2);note(n<=2?880:440,0,.06,'triangle',.07)}}
function aBar(){return game.lv>=AD?'<div class="atm ctm"><b>קוראים...</b></div>':''}
function vQ(){var it=cur(),q=QI[it.id],v=q.pick?pickGrid(q,it):vis(q,it);
  return bar(head())+'<main class="play '+(q.pick?'isp':v?'hasv':'nov')+(game.lv>=AD?' hold':'')+'">'+strip()+(v&&!q.pick?'<div class="va">'+v+'</div>':'')
   +'<div class="qa">'+(q.pick||v?'':'<div class="deco" aria-hidden="true">'+Art.svg(-74,-96,148,146,Art.slate(0,0,1,1,[game.queue[game.pos]+1,1,game.take]))+'</div>')+'<h1 class="qt" tabindex="-1">'+tx(q.q)+'</h1>'+aBar()
   +(q.pick?v:'<div class="ans n'+it.o.length+'" role="group" aria-label="תשובות">'+it.o.map(function(k,n){return '<button class="an" data-o="'+k+'"><span class="num">'+(n+1)+'</span><span class="tt">'+ansHTML(q.a[k],q.f)+'</span></button>'}).join('')+'</div>')+'</div>'+splashHTML()+'</main>'}
var YES=['בול!','יש!','מדויק!','איזה טייק!','בדיוק ככה!'],NO=['כמעט!','עוד לא, אבל לומדים','לא נורא, יהיה עוד טייק'];
var THUMB={shallow:'dof',est:'size:els'},NOTHUMB={light:1};
function thumb(k,hk){if(Art.SIZES[k])return Art.size(k,hk);if(THUMB[k])return Art.draw(THUMB[k],hk);return Art.V[k]?Art.draw(k,hk):''}
/* מה נבחר בטעות, עם ההסבר של המושג הזה */
function chose(q,it,ans,lbl){var chosen='',a=q.pick?(WHO[q.pick[ans]]?'#'+WHO[q.pick[ans]]:'#'+q.pick[ans]):q.a[ans],g=a.charAt(0)==='#'?G[a.slice(1)]:null;
    if(g){var pk=q.pick&&WHO[q.pick[ans]]?q.pick[ans]:'',t=q.pick?'':thumb(a.slice(1),it.hk);chosen='<div class="cmp">'+(t?finder(t,'','sm'):'')+'<p><span>'+lbl+'</span> <b>'+nb(name(a.slice(1),pk?FP[pk]:q.f))+'</b> '+en(g.en)+'<br>'+tx(pk?Art.CREW[pk.slice(4)].d:g.d)+'</p></div>'}
    else if(!q.pick)chosen='<div class="cmp"><p><span>'+lbl+'</span> <b>'+tx(a)+'</b></p></div>';return chosen}
function rightHTML(q){return q.pick?(q.who?term(q.t,FP[q.pick[0]]):G[q.pick[0]]?term(q.pick[0]):'<b>הדמות על קו השליש</b>'):ansHTML(q.a[0],q.f);}
function vFb(){var i=game.queue[game.pos],it=game.items[i],q=QI[it.id],ok=game.ans===0,k=team()[i],c=Art.CREW[k],last=game.pos+1===game.queue.length;
  var v=q.pick?pickGrid(q,it,1):vis(q,it),chosen='';
  if(!ok&&game.ans>=0)chosen=chose(q,it,game.ans,'בחרתם');
  var right=rightHTML(q);
  return bar(head())+'<main class="play fb '+(ok?'good':'bad')+' '+(q.pick?'isp':v?'hasv':'nov')+'">'+strip(ok?i:-1)+(v?'<div class="va">'+v+'</div>':'')
   +'<div class="qa"><h1 class="vh" tabindex="-1">'+(ok?YES[(i+game.take)%YES.length]:game.ans<0?'הזמן נגמר!':NO[(i+game.take)%NO.length])+(ok?' <span class="plus"><bdi dir="ltr">+'+(game.gain||POINTS)+'</bdi> נקודות</span>':'')+'</h1>'
   +'<div class="res"><p class="lbl">'+(ok?'התשובה':'התשובה הנכונה')+'</p><p class="rt">'+right+'</p><p class="ex">'+tx(q.x)+'</p></div>'+chosen
   +'<div class="join '+(ok?'':'later')+'">'+(ok?Art.crewFull(k):Art.ghostBadge())+'<p>'+(ok?'<small>נוסף לצוות שלכם</small><b>'+c.he+'</b>'+en(c.en)+(game.lv>=AD?'':'<span>'+tx(c.d)+'</span>'):'<b>'+c.he+(' '+(/^ה?(במאית|שחקנית|מאפרת|מפיקה|מעצבת)|^אשת|^עוזרת|^אחראית/.test(c.he)?'תצטרף':'יצטרף')+' בטייק הבא</b><span>השאלה הזו תחזור, ותוכלו לענות שוב.</span>'))+'</p></div>'
   +'<button class="btn gold wide go" data-a="next"><b>'+(last?(missing().length?'לראות את הסט':game.lv>=AD?'לסט המלא!':'לשאלת הבונוס'):'לשאלה הבאה')+'</b>'+(game.grp&&!last?'<small>התור של '+GP(who(game.queue[game.pos+1])).he+'</small>':'')+'</button></div></main>'}
function bName(){return name(game.bon.k,BON[game.bon.k].f)}
function bHead(){return '<div class="pmid"><span class="tk bo">בונוס</span><span class="cnt">חלק '+game.bon.step+' מתוך 2</span><span class="sc" aria-label="'+game.score+' נקודות"><b>'+game.score+'</b><span class="pt"> נק׳</span></span></div>'}
function bAns(k){return game.bon.step===1?'<b class="en">'+h(G[k].en)+'</b>'+(game.lv<5?'<span class="say">'+BON[k].say+'</span>':''):'<b>'+BON[k].job+'</b>'}
function vB(){var b=game.bon;return bar(bHead())+'<main class="play hasv">'+strip()+'<div class="va">'+finder(Art.draw('who:'+BON[b.k].crew))+'</div><div class="qa"><h1 class="qt" tabindex="-1">'+(b.step===1?'איך אומרים '+nb(bName())+' באנגלית?':'ומה התפקיד של '+nb(bName())+' בסט?')+'</h1><div class="ans" role="group" aria-label="תשובות">'
  +b.o.map(function(k,n){return '<button class="an" data-b="'+k+'"><span class="num">'+(n+1)+'</span><span class="tt">'+bAns(k)+'</span></button>'}).join('')+'</div></div></main>'}
function vBf(){var b=game.bon,ok=b.ans===b.k,r=BON[b.k];
  return bar(bHead())+'<main class="play fb hasv '+(ok?'good':'bad')+'">'+strip()+'<div class="va">'+finder(Art.draw('who:'+r.crew))+'</div><div class="qa"><h1 class="vh" tabindex="-1">'+(ok?'בונוס!':'כמעט! עכשיו כבר יודעים')+(ok?' <span class="plus">'+(game.grp?'★ כוכב לקבוצה':'<bdi dir="ltr">+10</bdi> נקודות')+'</span>':'')+'</h1>'
   +'<div class="res"><p class="lbl">'+(ok?'התשובה':'התשובה הנכונה')+'</p><p class="rt"><b>'+nb(bName())+'</b>'+en(G[b.k].en)+'</p><p class="ex">'+(b.step===1?tx(r.hint):'התפקיד: '+r.job+'.')+'</p></div>'
   +(ok?'':'<div class="cmp"><p><span>בחרתם</span> <b>'+(b.step===1?en(G[b.ans].en):r.job&&BON[b.ans].job)+'</b><br>'+(b.step===1?'זה '+nb(G[b.ans].he)+'.':'זה התפקיד של '+nb(G[b.ans].he)+'.')+'</p></div>')
   +'<button class="btn gold wide go" data-a="bnext"><b>'+(b.step===1?'לחלק השני':'לסט המלא!')+'</b></button></div></main>'}
function vBreak(){var m=missing().length,j=N()-m;
  return bar(head())+'<main class="stg"><h1 tabindex="-1">'+(j===0?'הסט מוכן ומחכה לצוות':j===1?'איש צוות אחד כבר על הסט':j+' אנשי צוות כבר על הסט')+'</h1><div class="scene">'+Art.stage(team(),joined())+'</div><p class="lead">'+(m===1?'חסר רק אחד.':'חסרים עוד '+m+'.')+' '+(game.grp?'תיקון שווה חצי מהנקודות, אז שווה לתקן!':'בקולנוע אף אחד לא מצליח הכול בטייק הראשון.')+'</p><button class="btn gold wide go" data-a="retake"><b>טייק '+(game.take+1)+'!</b><small>'+(m===1?'שאלה אחת, והצוות שלם':(m===N()?'אותן שאלות, והפעם אתם כבר יודעים יותר':'רק '+m+' השאלות שפספסתם'))+'</small></button></main>'}
function qTerm(q){var k=keyOf(q);return G[k]?k:null}
function vEnd(){var f=game.items.filter(function(i){return i.first}).length,seen={},miss=[],rest=[];
  game.items.forEach(function(it){var k=qTerm(QI[it.id]);if(!k||seen[k])return;seen[k]=1;(it.first?rest:miss).push(k)});
  function li(k){return '<li><p>'+term(k)+'</p><span>'+tx(G[k].d)+'</span></li>'}
  if(game.grp)return vEndG(f,miss,rest,li);
  return bar('')+'<main class="stg end"><p class="kick" lang="en" dir="ltr">THAT’S A WRAP!</p><h1 tabindex="-1">'+(f===N()?'מושלם! הכול בטייק הראשון':'זה ראפ! הצוות שלכם שלם')+'</h1><div class="scene full">'+Art.stage(team(),team())+'<div class="curt a"></div><div class="curt b"></div></div>'
   +'<div class="sum"><p><b>'+game.score+'</b><span>נקודות</span></p><p><b>'+N()+'</b><span>אנשי צוות</span></p><p><b>'+f+'<small> מתוך '+N()+'</small></b><span>בטייק הראשון</span></p></div>'
   +eStage(f)+prizeBox(game,'מחכה לך מאחורי המסך')+imdbG()
   +'<div class="acts"><button class="btn gold" data-a="again"><b>עוד מבחן</b><small>'+LN[game.lv]+', שאלות אחרות</small></button><button class="btn" data-a="home"><b>לבחור דרגה</b></button></div>'
   +(miss.length?'<section class="rec"><h2>הצטרפו רק בטייק נוסף. כדאי לזכור:</h2><ul>'+miss.map(li).join('')+'</ul></section>':'')
   +(rest.length?'<section class="rec"><h2>המושגים שידעתם מיד</h2><ul>'+rest.map(li).join('')+'</ul></section>':'')+'</main>'}
/* סוף שלב בשנות ה־80 וה־90: עוברים, או מנסים שוב */
function eStage(f){if(EL.indexOf(game.lv)<0)return '';var n=N(),ok=ePass(f,n);if(game.lv===E1&&ok)DB.set('e2open',1);
  if(game.lv===E2)return '<section class="e80r '+(ok?'y':'n')+'"><h2>'+(ok?'אלופי שנות ה־80 וה־90!':'שלב 2 לא קל.')+'</h2><p>'+(ok?f+' מתוך '+n+' בטייק הראשון, בשלב הכי קשה.':'צריך '+Math.ceil(n*.8)+' מתוך '+n+' בטייק הראשון. עוד ניסיון, עם שאלות אחרות?')+'</p></section>';
  return '<section class="e80r '+(ok?'y':'n')+'"><h2>'+(ok?'עברתם את שלב 1!':'עוד לא עברתם לשלב 2')+'</h2><p>'+(ok?'שלב 2 פתוח. השאלות קשות יותר.':'צריך '+Math.ceil(n*.8)+' מתוך '+n+' בטייק הראשון. היו לכם '+f+'.')+'</p>'+(ok?'<button class="btn gold wide" data-a="stage2"><b>לשלב 2</b><small>'+(game.grp?'אותה קבוצה':'5 שאלות חדשות')+'</small></button>':'')+'</section>'}
/* למבוגרים: קישור ל־IMDb על כל שאלה שלא נענתה נכון בטייק הראשון (בקשה של גל). לילדים אין קישורים החוצה */
function imdbHTML(items,wrong){if(navigator.onLine===false||typeof IMDB==='undefined')return '';var seen={},L=[];items.forEach(function(it){if(!wrong(it))return;var m=IMDB[it.id];if(!m)return;var k=m.split('|'),u=k[0];if(seen[u])return;seen[u]=1;L.push('<li><a href="https://www.imdb.com/'+(u.indexOf('nm')===0?'name':'title')+'/'+u+'/" target="_blank" rel="noopener"><b lang="en" dir="ltr">'+h(k[1])+'</b><small>IMDb</small></a></li>')});
  return L.length?'<section class="imdb"><h2>רוצים לדעת עוד? מה שפספסתם, ב־IMDb</h2><ul>'+L.join('')+'</ul></section>':''}
function imdbG(){return game.lv>=AD?imdbHTML(game.items,function(it){return it.first===false}):''}
/* סיום של קבוצה: ציון ענק שרואים מרחוק, כי משווים בין הקבוצות בכיתה */
function vEndG(f,miss,rest,li){var s=stars();
  return bar('')+'<main class="stg end grpend"><section class="show"><p class="kick" lang="en" dir="ltr">THAT’S A WRAP!</p><h1 tabindex="-1">'+(f===N()?'מושלם! הכול בטייק הראשון':'זה ראפ! הצוות שלכם שלם')+'</h1><p class="big"><b>'+game.score+'</b><span>מתוך 100</span></p><p class="st"'+(game.lv>=AD?' hidden':'')+' aria-label="'+s+' כוכבי בונוס מתוך 2"><i class="'+(s>0?'on':'')+'">★</i><i class="'+(s>1?'on':'')+'">★</i><span>כוכבי בונוס</span></p><div class="pls">'+game.grp.map(function(k){return '<span class="av" style="--pc:'+GP(k).c+'">'+pBadge(k)+'</span>'}).join('')+'</div><p class="lead">'+f+' מתוך '+N()+' בטייק הראשון. מרימים את המסך ומראים לכיתה!</p></section>'
   +'<div class="scene full">'+Art.stage(team(),team())+'<div class="curt a"></div><div class="curt b"></div></div>'
   +eStage(f)+prizeBox(game,'לכל הקבוצה')+imdbG()
   +'<div class="acts"><button class="btn gold" data-a="again"><b>עוד סיבוב</b><small>אותה קבוצה, שאלות אחרות</small></button><button class="btn" data-a="home"><b>קבוצה חדשה</b><small>בוחרים דרגה ומי משחק</small></button></div>'
   +(miss.length?'<section class="rec"><h2>תיקנתם בטייק נוסף. כדאי לזכור:</h2><ul>'+miss.map(li).join('')+'</ul></section>':'')
   +(rest.length?'<section class="rec"><h2>המושגים שידעתם מיד</h2><ul>'+rest.map(li).join('')+'</ul></section>':'')+'</main>'}
/* בחירת קבוצה: כל ילד נוגע בדמות. סדר הבחירה הוא סדר התורות */
function vGrp(){var D=mode==='d',n=gsel.length,MIN=D?2:GMIN,A=glevel>=AD,ks=A?ICO.map(function(c){return 'i:'+c}):Object.keys(Art.PLAYERS),u=A?'סמל':'דמות',U=A?'סמלים':'דמויות';
  return bar('<div class="pmid">'+LN[glevel]+'</div>')+'<main class="stg grp"><h1 tabindex="-1">'+(D?'מי מתחרה?':'מי בקבוצה?')+'</h1><p class="lead">'+(A?(D?'כל אחד בוחר סמל וכותב את השם שלו. מי שבוחר ראשון פותח.':'כל אחד בוחר סמל וכותב את השם שלו, לפי הסדר סביב השולחן.'):'שמים את המסך באמצע. כל אחת ואחד נוגעים בדמות אחת, לפי הסדר סביב השולחן.')+'</p><div class="cs">'+ks.map(function(k){var p=PL(k),i=gsel.indexOf(k);return '<button data-a="gpick" data-v="'+k+'" aria-pressed="'+(i>=0)+'"'+(A?' class="ic"':'')+' style="--pc:'+p.c+'">'+(A?Art.iconBadge(k.slice(2)):pFull(k))+'<b>'+(A?p.he:p.he.replace(/^ה(?!על)/,'').replace('גיבור העל','גיבור על'))+'</b>'+(i>=0?'<span class="num">'+(i+1)+'</span>':'')+'</button>'}).join('')+'</div>'+(A&&n?'<div class="names">'+gsel.map(function(k,i){var p=PL(k);return '<label style="--pc:'+p.c+'"><span class="av">'+pBadge(k)+'</span><input data-nm="'+k+'" value="'+esc(gname[k]||'')+'" maxlength="14" autocomplete="off" enterkeyhint="done" placeholder="השם של '+(i+1)+' (לא חובה)" aria-label="השם של '+p.he+'"></label>'}).join('')+'</div>':'')
   +'<button class="btn gold wide go" data-a="gstart"'+(n<MIN?' disabled':'')+'><b>'+(n<MIN?(D?(n?'עוד '+u+' אחד':'בוחרים שני '+U):n?'עוד '+(MIN-n===1?'אחד':MIN-n)+' לפחות':'בוחרים '+U):D?'מתחילים את התחרות!':'מתחילים!')+'</b><small>'+(D?DPER+' שאלות לכל אחד, '+DT+' שניות לתשובה':n<GMIN?'אפשר '+GMIN+' עד '+GMAX+' ביחד':n+' ביחד, '+n*PER+' שאלות, '+PER+' לכל אחד')+'</small></button></main>'}
/* ---------- משחק כיתה: המורה מנהל, 2 עד 5 קבוצות, מסך אחד ---------- */
var CT=[{he:'האדומים',l:'לאדומים',p:'captain',c:'#E5392B'},{he:'הכחולים',l:'לכחולים',p:'bolt',c:'#2C7FD0'},{he:'הסגולים',l:'לסגולים',p:'wizard',c:'#8B5AD6'},{he:'הירוקים',l:'לירוקים',p:'alien',c:'#3FA05A'},{he:'הצהובים',l:'לצהובים',p:'detective',c:'#D9A520'}],CMAX=25,CP=[10,5];
/* תחרות בין שניים: אותו מנוע של משחק כיתה, עם שתי דמויות במקום קבוצות. למבוגרים בלבד, ורק על סרטים */
var DPER=5,DT=5;
function du(){return cg&&cg.duel}
function CG(g){if(!du())return cg&&cg.lv>=AD?ctA(g):CT[g];var k=cg.duel[g],p=PL(k,cg.names);return {he:p.he,l:'ל'+(p.ic?p.he:p.he.replace(/^ה/,'')),p:k,c:p.c}}
function ctA(g){var t=CT[g],o={};for(var a in t)o[a]=t[a];o.p='i:'+CTI[g];return o}
function dStart(l,two){cg={lv:l,n:2,per:DPER,t:DT,duel:two.slice(),names:nmOf(two),pos:0,phase:'q',win:null,items:cPick(l,2,DPER,1).map(cItem)};csave();go('cplay')}
function csave(){DB.set('class',cg)}
function cit(){return cg.items[cg.pos]}
/* בכל סבב כל הקבוצות מקבלות אותו סוג שאלה (פריים או סט), כדי שיהיה הוגן */
function cPick(l,n,per,duel){var seen=DB.get('seen.'+l,{}),used={};
  function pool(cat){var o={il:0,w:0},a=mix(Q[l].filter(function(q){return q.cat===cat&&q.one!=='rumor'})).sort(function(x,y){return (seen[x.id]||0)-(seen[y.id]||0)}),u=[],d=[];a.forEach(function(q){var k=keyOf(q);if(duel&&q.org&&(q.org==='il'&&cat==='s'||o[q.org]++))return;if(used[k])d.push(q);else{used[k]=1;u.push(q)}});return u.concat(d)}
  var F=pool('f'),S=pool('s'),nf=Math.min(Math.floor(per/2),Math.floor(F.length/n)),ns=per-nf,rs=[],out=[],i=0;
  while(nf||ns){if(ns&&(ns>nf||i%2===0)&&!(rs[i-1]==='s'&&nf)){rs.push('s');ns--}else if(nf){rs.push('f');nf--}else{rs.push('s');ns--}i++}
  rs.forEach(function(c){out=out.concat(mix((c==='f'?F:S).splice(0,n)))});
  return mark(l,seen,out)}
function cItem(q){return {id:q.id,o:opts(q),hk:Art.HEROES[rnd(3)],out:[],by:null,pts:0}}
function cStart(l){DB.set('cset',cset);cg={lv:l,n:cset.n,per:cset.per,t:l>=AD?cset.ta==null?5:cset.ta:cset.t,pos:0,phase:'q',win:null,items:cPick(l,cset.n,cset.per).map(cItem)};csave();go('cplay')}
/* טייק 2 עובר בכל סבב לקבוצה אחרת, כדי שאף קבוצה לא תרוויח תמיד מאותה שכנה */
function cOwner(){return cg.pos%cg.n}
function cSteal(){return (cOwner()+1+Math.floor(cg.pos/cg.n)%(cg.n-1))%cg.n}
function cWho(){var it=cit();return it.tb?it.buzz:it.out.length?cSteal():cOwner()}
function cScore(g){var r={pts:0,ok:0};cg.items.forEach(function(it){if(it.by===g&&!it.tb){r.pts+=it.pts;r.ok++}});return r}
function cRank(){var a=[],g;for(g=0;g<cg.n;g++){var s=cScore(g);a.push({g:g,pts:s.pts,ok:s.ok,v:s.pts+(cg.win===g?.5:0)})}a.forEach(function(x){x.place=1+a.filter(function(y){return y.v>x.v}).length});return a.sort(function(x,y){return y.v-x.v||x.g-y.g})}
function cTop(){return cRank().filter(function(x){return x.place===1}).map(function(x){return x.g})}
/* שעון. טייק 1: זמן קריאה לפי אורך השאלה, ואז השעון מתחיל לבד. נגיעה בפס מתחילה אותו מיד (גל ניסה, ולחיצה חובה לא הייתה ברורה).
   טייק 2 והכרעה: מתחיל לבד, כי השאלה כבר הוקראה.
   בסוף הזמן לא נפסלים לבד: המורה מסמן את מה שנאמר, או לוחץ "לא ענו בזמן" */
function cKey(){var it=cit();return cg.pos+':'+it.out.length+':'+it.buzz}
function cRead(){var q=QI[cit().id],n=q.q.length;if(q.a)q.a.forEach(function(a){n+=a.charAt(0)==='#'?name(a.slice(1)).length+4:a.length});return Math.round((cg.lv>=AD?900+n*35:2000+n*75)/100)*100}
function cSync(){clearInterval(ct.iv);if(screen!=='cplay'||cg.phase!=='q'||!cg.t){ct.k='';return}
  if(ct.k!==cKey()){ct.k=cKey();ct.end=0;ct.open=0;if(cit().tb&&cit().buzz==null)return;if(cit().tb||cit().out.length)ctGo();else{ct.rd=cRead();ct.open=Date.now()+ct.rd}}
  if(ct.end||ct.open){ctTick();ct.iv=setInterval(ctTick,100)}}
function ctGo(){ct.open=0;ct.end=Date.now()+cg.t*1000;ct.last=99}
function ctTick(){var e=document.querySelector('.ctm');if(!e||busy){clearInterval(ct.iv);return}
  if(ct.open){var left=ct.open-Date.now();if(left>0){var i=e.querySelector('i');if(i&&!i.style.animationDuration){i.style.animationDuration=ct.rd/1000+'s';i.style.animationDelay='-'+((ct.rd-left)/1000).toFixed(2)+'s'}return}ctGo()}
  var ms=ct.end-Date.now(),n=Math.ceil(ms/1000);
  if(n<=0){clearInterval(ct.iv);if(ct.last>0&&ct.last<99){note(196,0,.7,'sawtooth',.12);note(147,.12,.9,'triangle',.2)}ct.last=0;if(du())return cAnswer(-1);e.className='ctm over';e.innerHTML='<b>הזמן נגמר!</b><button data-a="clate">לא ענו בזמן</button>';return}
  if(n!==ct.last){if(n<=3)note(880,0,.12,'square',.07);else note(440,0,.05,'triangle',.06);ct.last=n;e.className='ctm run'+(n<=3?' hot':'');e.innerHTML='<i style="animation-duration:'+cg.t+'s;animation-delay:-'+Math.max(0,cg.t-ms/1000).toFixed(2)+'s"></i><b role="timer">'+n+'</b>'}
  else if(!e.querySelector('[role=timer]'))ct.last=99}
function cTimer(){var it=cit();if(!cg.t||it.tb&&it.buzz==null)return '';return '<div class="ctm">'+(it.tb||it.out.length?'':'<button class="rdg" data-a="ctime"><i></i><b>קוראים את השאלה</b><span>נגיעה כאן מתחילה '+cg.t+' שניות</span></button>')+'</div>'}
function cAnswer(k){if(busy||!cg||cg.phase!=='q')return;var it=cit(),g=cWho(),ok=k===0;if(g==null||k>=0&&it.out.indexOf(k)>=0)return;busy=true;clearInterval(ct.iv);
  if(ok){it.by=g;it.pts=it.tb?0:CP[it.out.length];if(it.tb)cg.win=g;cg.phase='fb'}
  else{it.out.push(k);(it.gs=it.gs||[]).push(g);if(it.tb){it.buzz=null;if(it.gs.length===it.tb.length||it.out.filter(function(x){return x>=0}).length>=it.o.length-1)cg.phase='fb'}else cg.phase=it.out.length>1||it.o.length<3?'fb':'pass'}
  csave();var rev=cg.phase==='fb';
  [].forEach.call(document.querySelectorAll('[data-c]'),function(b){var x=+b.dataset.c;b.disabled=true;b.classList.remove('pend');b.classList.add(rev&&x===0?'right':x===k?'picked':'off')});if(!it.tb){if(ok&&it.out.length===0)kudos(cg,'t'+g,CG(g).he,[3,5]);else if(!ok&&(it.gs||[]).length===1)noKud(cg,'t'+g)}
   SFX[ok?'ok':'no']();mark10(ok,ok&&it.pts?'+'+it.pts:'');
  timer=setTimeout(function(){busy=false;if(screen==='cplay')render(1)},1200)}
function cNext(){if(busy)return;var tb=cit().tb;if(!tb&&cg.pos+1<cg.items.length){cg.pos++;cg.phase='q';SFX.tap()}
  else if(cTop().length>1){cg.phase='tie';SFX.tap()}else{cg.phase='end';SFX.fin()}csave();render(1)}
function cTie(){var us={};cg.items.forEach(function(i){us[i.id]=1});var left=Q[cg.lv].filter(function(q){return !us[q.id]&&q.one!=='rumor'&&!(du()&&q.org)}),q=mix(left.length?left:Q[cg.lv])[0],it=cItem(q);it.tb=cTop();it.buzz=null;cg.items.push(it);cg.pos=cg.items.length-1;cg.phase='q'}

function cBadge(g){return '<span class="av" style="--pc:'+CG(g).c+'">'+pBadge(CG(g).p)+'</span>'}
/* לוח התוצאות: נקודות, וכמה תשובות נכונות */
function cBoard(on,hit){var s='';for(var g=0;g<cg.n;g++){var r=cScore(g);s+='<li class="'+(on===g?'on':'')+(hit===g?' hit':'')+'" style="--pc:'+CG(g).c+'">'+cBadge(g)+'<p><b>'+r.pts+'</b><span class="cnm">'+CG(g).he+'</span><small aria-label="'+r.ok+' תשובות נכונות">✓ '+r.ok+'</small></p></li>'}return '<ol class="cb" style="--n:'+cg.n+'" aria-label="לוח התוצאות">'+s+'</ol>'}
function cHead(){var it=cit();return '<div class="pmid"><span class="tk'+(it.tb?' bo':'')+'">'+(it.tb?'הכרעה':en('TAKE '+(it.out.length&&!(cg.phase==='fb'&&it.by==null)&&!(cg.phase==='fb'&&it.by===cOwner())?2:it.out.length>1?2:1)))+'</span><span class="cnt">'+(it.tb?'שאלת הכרעה':'שאלה '+(cg.pos+1)+' מתוך '+cg.n*cg.per)+'</span></div>'}
function cTurn(g,t,s){return '<div class="turn" style="--pc:'+(g==null?'#F6B545':CG(g).c)+'">'+(g==null?'':cBadge(g))+'<p><b>'+t+'</b><small>'+s+'</small></p></div>'}
function cOpts(q,it,lock){if(q.pick)return pickGrid(q,it).replace(/data-o="(\d)"/g,function(_,k){return 'data-c="'+k+'"'+(lock||it.out.indexOf(+k)>=0?' disabled':'')+(it.out.indexOf(+k)>=0?' data-x="1"':'')});
  return '<div class="ans n'+it.o.length+'" role="group" aria-label="תשובות">'+it.o.map(function(k,n){var x=it.out.indexOf(k)>=0;return '<button class="an" data-c="'+k+'"'+(lock||x?' disabled':'')+(x?' data-x="1"':'')+'><span class="num">'+(n+1)+'</span><span class="tt">'+ansHTML(q.a[k],q.f)+'</span></button>'}).join('')+'</div>'}
function vCq(){var it=cit(),q=QI[it.id],g=cWho(),two=it.out.length&&!it.tb,v=vis(q,it),lock=g==null;
  var t=it.tb?(lock?cTurn(null,du()?'מי יודע?':'מי הרים יד ראשון?',du()?'מי שנוגע ראשון בשם שלו עונה':'רק הקבוצות שבתיקו. המורה לוחץ על הקבוצה'):cTurn(g,du()?'התור של '+nmE(CG(g).he):nmE(CG(g).he)+' עונים',du()?'תשובה נכונה מנצחת בתחרות':'תשובה נכונה, והניצחון שלהם'))
    :two?cTurn(g,'טייק 2 ל'+nmE(CG(g).l.slice(1)),'תשובה נכונה שווה 5 נקודות'):cTurn(g,'התור של '+nmE(CG(g).he),du()?'טעות? הסיכוי עובר '+CG(cSteal()).l:'מתייעצים, ונציג חדש עונה. אם טועים, טייק 2 עובר '+CG(cSteal()).l);
  var bz=it.tb&&lock?'<div class="bz" role="group" aria-label="מי עונה">'+it.tb.filter(function(x){return (it.gs||[]).indexOf(x)<0}).map(function(x){return '<button data-a="cbuzz" data-v="'+x+'" style="--pc:'+CG(x).c+'">'+cBadge(x)+'<b>'+CG(x).he+'</b></button>'}).join('')+'</div>':'';
  return bar(cHead())+'<main class="play cls '+(q.pick?'isp':v?'hasv':'nov')+(lock?' lock':'')+'"><div class="gtop">'+t+cBoard(g)+'</div>'+(v?'<div class="va">'+v+'</div>':'')
   +'<div class="qa">'+bz+(q.pick||v||bz||cg.t?'':'<div class="deco" aria-hidden="true">'+Art.svg(-74,-96,148,146,Art.slate(0,0,1,1,[cg.pos+1,1,it.out.length+1]))+'</div>')+'<h1 class="qt" tabindex="-1">'+tx(q.q)+'</h1>'+cTimer()+cOpts(q,it,lock)+'</div></main>'}
/* טעו, ולא מגלים: רק מעבירים את התור */
function vCpass(){var g=cSteal(),o=cOwner();return bar(cHead())+'<main class="stg cpass"><div class="gtop">'+cBoard(g)+'</div><h1 tabindex="-1">'+(cit().out[0]<0?'הזמן נגמר!':['כמעט!','עוד לא!','לא הפעם!'][cg.pos%3])+' התשובה עוד סודית</h1><div class="bigp" style="--pc:'+CG(g).c+'">'+pFull(CG(g).p)+'</div><p class="lead">'+(du()?'עכשיו הסיכוי של '+CG(g).he+', על 5 נקודות.':CG(o).he+(cit().out[0]<0?' לא הספיקו':' ניסו')+'. עכשיו '+CG(g).he+' יכולים לזכות ב־5 נקודות.')+'</p><button class="btn gold wide go" data-a="cpass"><b>טייק 2 '+CG(g).l+'!</b><small>חוזרים לאותה שאלה</small></button></main>'}
function vCfb(){var it=cit(),q=QI[it.id],ok=it.by!=null,v=q.pick?pickGrid(q,it,1,it.out):vis(q,it),last=it.tb||cg.pos+1===cg.items.length,wi=it.out[it.out.length-1]>=0?it.out.length-1:it.out[0]>=0?0:-1,nx=cg.pos+1;
  var t=it.tb?(ok?(du()?'ניצחון בהכרעה '+CG(it.by).l+'!':CG(it.by).he+' ניצחו בהכרעה!'):'עדיין תיקו!'):ok?(it.out.length?'טייק 2 הצליח!':YES[cg.pos%YES.length]):'הפעם אין נקודות, אבל לומדים';
  return bar(cHead())+'<main class="play cls fb '+(ok?'good':'bad')+' '+(q.pick?'isp':v?'hasv':'nov')+'"><div class="gtop">'+cBoard(-1,it.by)+'</div>'+(v?'<div class="va">'+v+'</div>':'')
   +'<div class="qa"><h1 class="vh" tabindex="-1">'+t+(ok&&!it.tb?' <span class="plus"><bdi dir="ltr">+'+it.pts+'</bdi> '+CG(it.by).l+'</span>':'')+'</h1><p class="aq">'+tx(q.q)+'</p><div class="res"><p class="lbl">התשובה הנכונה</p><p class="rt">'+rightHTML(q)+'</p><p class="ex">'+tx(q.x)+'</p></div>'+(wi>=0?chose(q,it,it.out[wi],(du()?'הבחירה של '+CG(it.gs[wi]).he:CG(it.gs[wi]).he+' בחרו')):'')
   +'<button class="btn gold wide go" data-a="cnext"><b>'+(last?(cTop().length>1?'ללוח התוצאות':'לטקס הסיום!'):'לשאלה הבאה')+'</b>'+(last?'':'<small>התור של '+CG(nx%cg.n).he+'</small>')+'</button></div></main>'}
function vCtie(){var t=cTop();return bar('')+'<main class="stg ctie"><h1 tabindex="-1">תיקו בראש!</h1><div class="pod">'+t.map(function(g){return '<div class="pd" style="--pc:'+CG(g).c+'">'+pFull(CG(g).p)+'<b>'+CG(g).he+'</b><span>'+cScore(g).pts+' נק׳</span></div>'}).join('')+'</div><p class="lead">'+(du()?'שאלה אחת. מי שנוגע ראשון בשם שלו עונה, ותשובה נכונה מנצחת.':'בשאלת ההכרעה, מי שמרים יד ראשון עונה. תשובה נכונה מנצחת.')+'</p><button class="btn gold wide go" data-a="ctie"><b>לשאלת ההכרעה</b></button><button class="btn wide" data-a="cend"><b>להישאר בתיקו</b><small>'+(du()?'שניכם במקום הראשון':'כולם במקום הראשון')+'</small></button></main>'}
function vCend(){var R=cRank(),top=R.filter(function(x){return x.place===1}),seen={},miss=[];
  cg.items.forEach(function(it){var k=qTerm(QI[it.id]);if(it.out.length&&k&&!seen[k]){seen[k]=1;miss.push(k)}});
  /* הפודיום: הראשון באמצע */
  var o=[];R.forEach(function(x,i){if(i%2)o.unshift(x);else o.push(x)});
  return bar('')+'<main class="stg end cend"><p class="kick" lang="en" dir="ltr">THAT’S A WRAP!</p><h1 tabindex="-1">'+(top.length>1?'תיקו! '+top.map(function(x){return CG(x.g).he}).join(' ו').replace(/ וה/g,' וה')+' במקום הראשון':(du()?'הניצחון של '+CG(top[0].g).he+'!':'ומקום ראשון: '+CG(top[0].g).he+'!'))+'</h1><div class="scene pod">'+o.map(function(x){return '<div class="pd p'+Math.min(x.place,4)+'" style="--pc:'+CG(x.g).c+'">'+pFull(CG(x.g).p)+'<div class="ped"><em>'+x.place+'</em><b>'+CG(x.g).he+'</b><span>'+x.pts+' נקודות</span><small>'+(x.ok===1?'תשובה נכונה אחת':x.ok+' תשובות נכונות')+(cg.win===x.g?', וניצחון בהכרעה':'')+'</small></div></div>'}).join('')+'</div>'
   +prizeBox(cg,''+(top.length>1?'לכל מי שבמקום הראשון':CG(top[0].g).l))
   +'<div class="acts"><button class="btn gold" data-a="cagain"><b>עוד משחק</b><small>'+(du()?'הפעם הצד השני פותח':'אותן קבוצות, מתחילים מאפס')+'</small></button><button class="btn" data-a="home"><b>לדף הבית</b></button></div>'
   +(miss.length?'<section class="rec"><h2>המושגים שבלבלו אותנו. כדאי לחזור עליהם:</h2><ul>'+miss.map(function(k){return '<li><p>'+term(k)+'</p><span>'+tx(G[k].d)+'</span></li>'}).join('')+'</ul></section>':'')+'</main>'}
function vCset(){var n=cset.n,per=cset.per;function seg(a,vals,cur,f){return '<div class="seg" role="group">'+vals.map(function(v){return '<button data-a="'+a+'" data-v="'+v+'" aria-pressed="'+(v===cur)+'"'+(f&&f(v)?' disabled':'')+'>'+(v||'בלי')+'</button>'}).join('')+'</div>'}
  return bar('<div class="pmid">'+LN[glevel]+'</div>')+'<main class="stg csetp"><h1 tabindex="-1">'+(glevel>=AD?'משחק לכל החבורה':'משחק לכל הכיתה')+'</h1><div class="csg">'+CT.slice(0,n).map(function(t,g){return '<div style="--pc:'+t.c+'">'+pFull(glevel>=AD?'i:'+CTI[g]:t.p)+'<b>'+t.he+'</b></div>'}).join('')+'</div>'
   +'<div class="cq"><h2 id="cqn">כמה קבוצות?</h2>'+seg('cn',[2,3,4,5],n)+'<h2>כמה שאלות לכל קבוצה?</h2>'+seg('cper',[3,5,8],per,function(v){return v*n>CMAX})+'<h2>כמה שניות לתשובה?</h2>'+seg('ct',glevel>=AD?[5,10,20,0]:[10,20,30,0],glevel>=AD?cset.ta==null?5:cset.ta:cset.t)+'</div>'
   +'<button class="btn gold wide go" data-a="cstart"><b>מתחילים!</b><small>'+n*per+' שאלות בסך הכול</small></button><p class="lead">'+(glevel>=AD?'מתחלקים לקבוצות, ובכל שאלה נציג אחר עונה. המנחה לוחץ על התשובה פעמיים.':'מחלקים את הכיתה לקבוצות, ובכל שאלה נציג אחר עונה. המורה לוחץ על התשובה פעמיים.')+'</p></main>'}
/* פרס בכאילו. נפתח בלחיצה, ונשמר כדי שלא יתחלף ברענון */
function prizeFor(g){if(g.prize==null){var P=PRIZE[g.lv>=AD?'adult':'kids'],last=DB.get('prz',[]),k=mix(P.map(function(_,i){return i})).sort(function(a,b){return last.indexOf(a)-last.indexOf(b)})[0];g.prize=k;DB.set('prz',last.filter(function(x){return x!==k}).concat(k))}return PRIZE[g.lv>=AD?'adult':'kids'][g.prize]}
function prizeBox(g,to){if(!g.popen)return '<div class="prz"><button class="btn wide pzo" data-a="prize"><b><i>🎁</i> לפתוח את הפרס החלומי</b><small>'+to+'</small></button></div>';var p=prizeFor(g);
  return '<section class="prz on" aria-label="הפרס החלומי"><div class="pzi">'+prizeSVG(p.d)+'</div><div><small>הפרס החלומי</small><b>'+tx(p.n)+'</b><button class="btn" data-a="prize">לפתוח שוב</button></div></section>'}
/* החלון של הפרס: מסך שלם, בלי גלילה, ובתוכו סצנה שלוחצים עליה (prizes.js) */
var PSND={fly:function(){noise(0,1.1,.5,700);noise(.25,1,.35,1500)},tear:function(){noise(0,.16,.8,3600);noise(.1,.2,.6,2600)},coin:function(){for(var i=0;i<9;i++)note(i%2?1568:1319,i*.1,.16,'triangle',.07)},clap:SFX.clap,star:function(){[784,988,1175,1568,1976].forEach(function(f,i){note(f,i*.08,.5,'sine',.1)})},egg:function(){noise(0,.07,.9,1800);noise(.2,.1,.9,1300);note(700,.5,.12,'triangle',.12);note(980,.62,.2,'triangle',.12)},pop:function(){for(var i=0;i<6;i++)note(260+i*70,i*.16,.12,'square',.05)},ghost:function(){[180,174,168,160].forEach(function(f,i){note(f,i*.16,.5,'sine',.16)});for(var i=0;i<6;i++)noise(.2+i*.12,.03,.4,900)},siren:function(){for(var i=0;i<6;i++)note(i%2?620:820,i*.28,.27,'sine',.08)},train:function(){for(var i=0;i<9;i++)noise(i*.2,.08,.7,i%2?320:480);note(466,.3,.7,'triangle',.07);note(554,.3,.7,'triangle',.07)},rumble:function(){noise(0,1.8,.9,120);noise(.2,1.4,.6,260)},whip:function(){noise(.28,.06,1,5200);noise(.3,.1,.7,2600)},cheer:function(){noise(0,1.6,.5,1100);noise(.1,1.4,.4,700);[523,659,784].forEach(function(f,i){note(f,.3+i*.12,.5,'triangle',.06)})},warp:function(){for(var i=0;i<10;i++)note(300+i*120,i*.07,.2,'sawtooth',.03);noise(.5,.5,.7,2400)},thunder:function(){noise(0,.12,.6,3800);noise(.35,1.6,1,160);noise(.4,1.2,.8,90)}};
/* סצנה מסרט שהופיע אצלם בשאלות. נשמרת עם המשחק, כדי שלא תתחלף */
var CHEV=5; /* צ'וקו מופיע פעם ב־5 משחקים, ולא יותר (בקשה של גל) */
function clipFor(g){if(g.clip==null){var m=CLIPS.filter(function(c){return g.items.some(function(it){var q=QI[it.id];return q.q.indexOf(c.n)>=0||q.a[0]===c.n})});g.clip=mix(m.length?m:CLIPS)[0].id}return CLIPS.filter(function(c){return c.id===g.clip})[0]||CLIPS[0]}
/* צ'וקו: בכיתות ג' עד ו' סרטון שמתנגן בתוך המשחק, בלי שום קישור החוצה. במבוגרים קישור לאינסטגרם, במשחק הראשון במכשיר ואחר כך בערך אחד מכל שלושה */
function chocoFor(g){if(g.choco==null){var n=DB.get('chn',DB.get('choco',0)?1:0);DB.set('chn',n+1);g.choco=n%CHEV===0?1+n/CHEV%CHOCO.length:0}return g.choco?CHOCO[g.choco-1]||CHOCO[0]:null}
/* הסרטון הוא לא עוד פרס, אלא ״ועוד מתנה״ (גל אישר את השם), וצבעו שונה מכל שאר הכפתורים */
function chocoHTML(g){if(navigator.onLine===false||!chocoFor(g))return '';return '<button class="btn wide pzy pzg"><b>▶ ועוד מתנה: סרטון של צ׳וקו</b><small>מהסדרה של גל זיו</small></button>'}
function chocoPlay(d){var v=document.createElement('div');v.className='pzv';v.innerHTML='<video src="media/choco-purse.mp4" poster="media/choco-purse.jpg" playsinline controls controlslist="nodownload noremoteplayback" disablepictureinpicture aria-label="צ׳וקו רודף אחרי גנב ארנקים"></video><p hidden role="alert">הסרטון לא נטען. צריך חיבור לאינטרנט. אפשר לנסות שוב אחר כך.</p><button class="btn gold wide"><b>חזרה לפרס</b></button>';
  var m=v.querySelector('video'),w=d.querySelector('.pzw');m.addEventListener('error',function(){m.hidden=true;v.querySelector('p').hidden=false});
  v.querySelector('button').addEventListener('click',function(){m.pause();v.remove();w.hidden=false;d.querySelector('.pzg').focus()});w.hidden=true;w.classList.add('seen');d.appendChild(v);v.querySelector('button').focus();var q=m.play();if(q&&q.catch)q.catch(function(){})}
/* המלצה לסרט קצר (בקשה של גל): במבוגרים, כשאין צ'וקו, בערך אחד מכל שלושה משחקים */
function shortFor(g){if(g.short==null){if(chocoFor(g)||!SHORTS.length)g.short=0;else{var n=DB.get('shn',0);DB.set('shn',n+1);g.short=n%3===1?1+Math.floor(n/3)%SHORTS.length:0}}return g.short?SHORTS[g.short-1]||SHORTS[0]:null}
function clipHTML(g){if(navigator.onLine===false)return '';var h=chocoFor(g);if(h)return '<a class="btn wide pzy" href="'+h.u+'" target="_blank" rel="noopener"><b>▶ ועוד מתנה: סרטון של צ׳וקו</b><small>'+h.n+'. נפתח באינסטגרם</small></a>';var sh=shortFor(g);if(sh)return '<a class="btn wide pzy" href="https://www.youtube.com/watch?v='+sh.id+'" target="_blank" rel="noopener"><b>▶ ועוד מתנה: המלצה לסרט קצר</b><small>״'+sh.n+'״, בבימוי '+sh.by+'. טריילר ביוטיוב, <bdi dir="ltr">'+sh.t+'</bdi> דקות</small></a>';var c=clipFor(g);return '<a class="btn wide pzy" href="https://www.youtube.com/watch?v='+c.id+'" target="_blank" rel="noopener"><b>▶ ועוד מתנה: '+(c.k?'הטריילר של ״'+c.n+'״':'קטע מ״'+c.n+'״')+'</b><small>נפתח ביוטיוב, <bdi dir="ltr">'+c.t+'</bdi> דקות</small></a>'}
function openPrize(){var c=screen==='cplay',g=c?cg:game,e=document.querySelector('.prz'),p=prizeFor(g),ad=g.lv>=AD,S=playOf(p.d,ad),many=c||!!g.grp;g.popen=1;chocoFor(g);if(ad){shortFor(g);clipFor(g)}c?csave():save();e.outerHTML=prizeBox(g,'');closePrize();
  var d=document.createElement('dialog');d.className='pd10';d.setAttribute('aria-labelledby','pzn');
  d.innerHTML='<div class="pzw"><p class="pzh">'+(many?'זכיתם בפרס חלומי!':'הפרס החלומי שלך')+'</p><button class="pzs" aria-label="'+S.tip+'"><svg viewBox="0 0 360 250" aria-hidden="true">'+S.s+'</svg><span class="tip">'+S.tip+'</span></button><div class="pzt"><h2 id="pzn">'+tx(p.n)+'</h2><p>'+tx(p.x)+'</p>'+(ad?clipHTML(g):'<small>פרס בכאילו. לחלום מותר באמת.</small>'+chocoHTML(g))+'<button class="btn gold wide pzc"><b>סגירה</b></button></div></div>';
  document.body.appendChild(d);var svg=d.querySelector('svg'),b=d.querySelector('.pzs');
  function act(a){var k='go-'+a;svg.classList.remove(k);void svg.getBoundingClientRect();svg.classList.add(k);b.classList.add('used');PSND[S.snd2&&S.snd2[a]||S.snd]()}
  b.addEventListener('click',function(ev){var t=ev.target.closest('[data-p]');act(t?t.getAttribute('data-p'):S.act)});
  var cb=d.querySelector('.pzg');if(cb)cb.addEventListener('click',function(){chocoPlay(d)});
  d.querySelector('.pzc').addEventListener('click',closePrize);d.addEventListener('close',function(){if(d.parentNode)d.remove()});
  if(d.showModal)d.showModal();else d.setAttribute('open','');b.focus();SFX.ok();live.textContent=p.n}
function closePrize(){var d=document.querySelector('.pd10');if(!d)return;d.remove();var b=document.querySelector('.prz button');if(b)b.focus()}
function page(t,b){return bar('')+'<main class="page"><h1 tabindex="-1">'+t+'</h1>'+b+'<button class="btn gold wide" data-a="backp"><b>'+(back==='play'||back==='cplay'?'חזרה למשחק':'חזרה')+'</b></button></main>'}
function vGloss(){var S=['els','ls','mls','ms','mcu','cu','ecu'],A=['low','high','bird','dutch','ots','two','pov'],l=glv||0;
  function fr(k){return '<figure>'+finder(Art.draw(k,'captain'))+'<figcaption><p>'+term(k)+'</p><span>'+tx(G[k].d)+'</span></figcaption></figure>'}
  var ks=Object.keys(G).filter(function(k){return S.indexOf(k)<0&&A.indexOf(k)<0&&(!l||G[k].l===l)});
  return page('מילון המושגים','<h2>גדלי השוט, מהרחוק לקרוב</h2><div class="gl">'+S.map(fr).join('')+'</div><h2>זוויות וסוגי שוטים</h2><div class="gl">'+A.map(fr).join('')+'</div><h2>על הסט, במצלמה ובעריכה</h2><div class="chips" role="group" aria-label="סינון לפי כיתה">'+[0].concat(LV.slice(0,4)).map(function(x){return '<button data-a="glv" data-v="'+x+'" aria-pressed="'+(x===l)+'">'+(x?LN[x]:'הכול')+'</button>'}).join('')+'</div><ul class="tl">'+ks.map(function(k){return '<li><p>'+term(k)+'</p><span>'+tx(G[k].d)+'</span></li>'}).join('')+'</ul>')}
function vHow(){return page('איך משחקים','<ol class="steps"><li><b>בוחרים דרגה.</b> לכל דרגה יש שאלות משלה.</li><li><b>עונים על 10 שאלות.</b> על פריימים, על מצלמות ועל העבודה בסט.</li><li><b>תשובה נכונה</b> שווה 10 נקודות, ואיש צוות חדש מגיע לסט.</li><li><b>טעיתם? לומדים.</b> מקבלים הסבר, והשאלה חוזרת בטייק הבא.</li><li><b>כשהצוות שלם</b> מגיעה שאלת בונוס, ואז כולם מצטלמים על הסט.</li></ol><h2>משחקים בקבוצה</h2><ol class="steps"><li><b>המסך נשאר באמצע השולחן.</b> ילדים בוחרים דמות, ומבוגרים בוחרים סמל קולנועי וכותבים את השם. כך רואים של מי התור.</li><li><b>שתי שאלות לכל אחת ואחד.</b> כולם מתייעצים, ומי שבתור לוחץ. לוחצים פעמיים על אותה תשובה כדי לאשר.</li><li><b>הציון תמיד מתוך 100,</b> בכל גודל קבוצה, אז אפשר להתחרות בין קבוצות. תיקון בטייק נוסף שווה חצי.</li><li><b>הבונוס נותן כוכבים.</b> הם מכריעים בתיקו.</li></ol><h2>תחרות בין שניים</h2><ol class="steps"><li><b>בוחרים ״שניים״ בדף הבית,</b> ואז חובבי סרטים או סיניפייל. כל אחד בוחר סמל קולנועי וכותב את השם שלו.</li><li><b>עונים לפי התור,</b> '+DPER+' שאלות לכל אחד. תשובה נכונה שווה 10 נקודות.</li><li><b>טעות? הסיכוי עובר לצד השני,</b> על 5 נקודות.</li><li><b>תיקו?</b> שאלת הכרעה: מי שנוגע ראשון בשם שלו עונה.</li></ol><h2>למבוגרים</h2><p><b>חובבי סרטים:</b> מי ביים, מי שיחק, מי כתב, ומה קרה בסרט. <b>אנשי מקצוע:</b> צילום, סאונד ועריכה, לנשים ולגברים מהתעשייה ולסטודנטיות ולסטודנטים לקולנוע. <b>סיניפייל:</b> קשה באמת, מבלקספלויטיישן ועד קוריאה.</p><p>קודם רואים את השאלה, ואז נפתחות התשובות ויש 5 שניות לענות. בקבוצה יש 10.</p><h2>כל הכיתה, עם המורה</h2><ol class="steps"><li><b>מחלקים את הכיתה ל־2 עד 5 קבוצות.</b> כולם רואים מסך אחד, והמורה לוחץ.</li><li><b>הקבוצות עונות בתורות.</b> מתייעצים, ובכל שאלה נציג אחר אומר את התשובה. תשובה נכונה שווה 10 נקודות.</li><li><b>יש שעון.</b> קודם יש זמן לקרוא את השאלה, ואז השעון מתחיל לבד. סיימתם לקרוא? נוגעים בפס ומתחילים מיד.</li><li><b>טעו? לא מגלים.</b> טייק 2 עובר לקבוצה אחרת, והיא יכולה לזכות ב־5 נקודות. לכן כדאי להקשיב גם כשזה לא התור שלכם.</li><li><b>אחרי כל שאלה</b> רואים את התשובה עם הסבר, ואת הניקוד של כולם.</li><li><b>תיקו בראש?</b> יש שאלת הכרעה: מי שמרים יד ראשון עונה.</li></ol><p class="note">במחשב או על מסך הכיתה אפשר לענות גם במקשים 1 עד 4, ולהמשיך עם Enter.</p>')}
function vAbout(){return page('על המשחק','<p>טייק 10 הוא חידון קולנוע לילדים ולילדות בכיתות ג׳ עד ו׳, ויש בו גם שלוש קטגוריות למבוגרים: חובבי סרטים, אנשי מקצוע וסיניפייל. מבית <bdi dir="ltr">G.Z aLAB</bdi> של גל זיו, במאי ומורה לקולנוע.</p><p>אין הרשמה ולא מבקשים שם. המשחק שומר רק במכשיר הזה את המבחן הפתוח, את השיאים ואת השאלות שכבר היו.</p><h2>משחקים שוב? השאלות מתחלפות</h2><p>הטלפון זוכר אילו שאלות כבר היו לכם, ובכל משחק מביא קודם שאלות שעוד לא ראיתם. כשהחדשות נגמרות, חוזרות קודם אלה שהיו הכי מזמן.</p><h2>לא יודעים? בשביל זה אנחנו כאן</h2><p>המטרה היא לא רק לבחון, אלא גם ללמד. אחרי כל שאלה יש הסבר קצר. טעיתם? בשביל זה יש טייק 2, כמו בסט אמיתי: מקבלים עוד הזדמנות.</p><p><b>ובסוף כל משחק מחכה לכם הפתעה.</b> באמת הפתעה.</p><button class="btn" data-a="wipe"><b>מחיקת השיאים וזיכרון השאלות</b></button><p class="note">גרסת ניסיון '+APP_VERSION+' · '+APP_DATE+'</p>')}
function vInstall(){var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var A='<h2>אנדרואיד (Chrome)</h2><ol class="steps"><li>לוחצים על שלוש הנקודות, למעלה בפינה של הדפדפן.</li><li>בוחרים <b>הוספה למסך הבית</b> או <b>התקנת האפליקציה</b>.</li><li>מאשרים, והאייקון מופיע בין האפליקציות.</li></ol>',
   I='<h2>אייפון ואייפד (Safari)</h2><ol class="steps"><li>לוחצים על כפתור השיתוף: ריבוע עם חץ למעלה.</li><li>גוללים ובוחרים <b>הוספה למסך הבית</b>.</li><li>לוחצים <b>הוספה</b>.</li></ol>';
  return page('הורדת האייקון לטלפון','<div class="insi"><img src="icons/take10-icon-192.png" width="96" height="96" alt="האייקון של טייק 10"><p>'+(installed()?'האייקון כבר מותקן במכשיר הזה. במכשיר נוסף עושים כך:':'האייקון נשאר במסך הבית, והמשחק נפתח בלי הדפדפן. אחרי הפתיחה הראשונה הוא עובד גם בלי אינטרנט.')+'</p></div>'+(prompt_?'<button class="btn gold wide" data-a="doInstall"><b>הורדת האייקון עכשיו</b></button>':'')+(ios?I+A:A+I))}

/* ---------- ניווט ---------- */
function render(top){var f={home:vHome,grp:vGrp,play:function(){return {q:vQ,fb:vFb,'break':vBreak,b:vB,bf:vBf,end:vEnd}[game.phase]()},cset:vCset,cplay:function(){return {q:vCq,pass:vCpass,fb:vCfb,tie:vCtie,end:vCend}[cg.phase]()},gloss:vGloss,how:vHow,about:vAbout,install:vInstall}[screen];
  document.body.className='s-'+screen+(screen==='play'?' p-'+game.phase:screen==='cplay'?' s-play p-c'+cg.phase:'');app.innerHTML=f();
  cSync();aSync();pend=null;clearTimeout(splT);if(splash&&screen==='play'&&game.phase==='q')splT=setTimeout(unsplash,1800);else splash=false;
  if(top){window.scrollTo(0,0);var t=app.querySelector('h1');if(t){t.focus({preventScroll:true})}}
  if(screen==='play'&&game.phase==='end'||screen==='cplay'&&cg.phase==='end')confetti()}
function unsplash(){splash=false;clearTimeout(splT);var e=document.querySelector('.splash');if(e)e.remove()}
/* בקבוצה יש הרבה ידיים על המסך: נגיעה ראשונה מסמנת, ושנייה על אותה תשובה מאשרת */
function sure(el){if(splash){unsplash();return false}if(screen!=='cplay'&&!game.grp||pend===el||busy||screen==='cplay'&&du())return true;if(pend)pend.classList.remove('pend');pend=el;el.classList.add('pend');SFX.tap();live.textContent='לחצו שוב לאישור';return false}
/* שיתוף: כתובת עם מספר הגרסה, כדי שוואטסאפ ייקח את התמונה העדכנית ולא אחת ישנה ששמר */
var APP_URL='https://gzfilm.github.io/take-10/';
function copyText(s){function old(){var t=document.createElement('textarea');t.value=s;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok}
  function done(ok){say(ok?'הקישור הועתק. אפשר להדביק אותו בוואטסאפ':'הקישור: '+APP_URL)}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(s).then(function(){done(true)},function(){done(old())});else done(old())}
function share(){var u=APP_URL+'?s='+APP_VERSION,d={title:'טייק 10',text:'חידון קולנוע לילדים, לילדות ולמבוגרים',url:u};ACT.closeMenu();
  if(navigator.share)navigator.share(d).catch(function(e){if(!e||e.name!=='AbortError')copyText(u)});else copyText(u)}
/* רענון: מביא את כל הקבצים מהרשת לעותק השמור ואז טוען מחדש. לא נוגע ב-localStorage, ושום דבר לא נמחק אם הרשת נופלת באמצע */
function refresh(){ACT.closeMenu();if(refresh.on)return;if(!/^https?:$/.test(location.protocol)){location.reload();return}refresh.on=true;say('מביאים את הגרסה החדשה...');
  var get=function(u){return fetch(u,{cache:'reload'}).then(function(r){if(!r.ok)throw r;return r})};
  get('index.html?r='+Date.now()).then(function(){return window.caches?caches.keys():[]}).then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('take10-')===0}).map(function(k){return caches.open(k).then(function(c){return c.keys().then(function(rs){return Promise.all(rs.map(function(r){return get(r.url).then(function(x){return c.put(r,x)})}))})})}))})
   .then(function(){return navigator.serviceWorker?navigator.serviceWorker.getRegistration().then(function(r){return r&&r.update()}).catch(function(){}):0})
   .then(function(){try{sessionStorage.setItem('take10.ref','1')}catch(e){}location.reload()},function(){refresh.on=false;say('אין חיבור לאינטרנט. נסו שוב עוד רגע')})}
function go(s){closePrize();clearTimeout(timer);busy=false;menuOpen=false;screen=s;render(1)}
function pageTo(s){if(screen==='play'||screen==='home'||screen==='grp'||screen==='cset'||screen==='cplay')back=screen;go(s)}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var w=app.querySelector('.scene'),s='';['#F6B545','#E5392B','#FFF6EC','#1F8F9C'].forEach(function(c,i){for(var j=0;j<9;j++)s+='<i style="left:'+rnd(100)+'%;background:'+c+';animation-delay:'+(.9+Math.random()*1.6).toFixed(2)+'s;animation-duration:'+(1.8+Math.random()*1.6).toFixed(2)+'s"></i>'});w.insertAdjacentHTML('beforeend','<div class="conf" aria-hidden="true">'+s+'</div>')}
function say(s){live.textContent='';setTimeout(function(){live.textContent=s},30);var t=document.getElementById('toast');t.textContent=s;t.hidden=false;clearTimeout(say.t);say.t=setTimeout(function(){t.hidden=true},2600)}
var ACT={menu:function(){menuOpen=!menuOpen;render();var e=document.querySelector(menuOpen?'.mi':'#btnMenu');if(e)e.focus()},closeMenu:function(){menuOpen=false;render();document.getElementById('btnMenu').focus()},
 sound:function(){snd=!snd;DB.set('sound',snd);render();SFX.tap()},
 home:function(){kids=false;go('home')},cat:function(v){kids=!!v;SFX.tap();render();var e=document.querySelector(kids?'.lvs .lv':'.cat');if(e)e.focus()},resume:function(){SFX.tap();go('play')},start:function(v){if(+v===E2&&!DB.get('e2open',0))return;if(mode==='c'){glevel=+v;SFX.tap();go('cset')}else if(mode==='g'||mode==='d'){glevel=+v;gsel=[];SFX.tap();go('grp')}else{SFX.clap();start(+v)}},
 prize:openPrize,cresume:function(){SFX.tap();go('cplay')},cn:function(v){cset.n=+v;if(cset.n*cset.per>CMAX)cset.per=5;SFX.tap();render()},ct:function(v){cset[glevel>=AD?'ta':'t']=+v;SFX.tap();render()},ctime:function(){ctGo();cSync()},clate:function(){cAnswer(-1)},cper:function(v){cset.per=+v;SFX.tap();render()},cstart:function(){SFX.clap();cStart(glevel)},cnext:cNext,cpass:function(){cg.phase='q';SFX.clap();csave();render(1)},ctie:function(){cTie();SFX.clap();csave();render(1)},cend:function(){cg.phase='end';SFX.fin();csave();render(1)},cbuzz:function(v){cit().buzz=+v;SFX.tap();csave();render()},cagain:function(){SFX.clap();if(du())dStart(cg.lv,[cg.duel[1],cg.duel[0]]);else cStart(cg.lv)},
 mode:function(v){mode=v;if(v==='d')kids=false;DB.set('mode',v);SFX.tap();render()},unsplash:unsplash,again:function(){SFX.clap();start(game.lv,game.grp)},stage2:function(){if(!DB.get('e2open',0))return;SFX.clap();start(E2,game.grp)},
 gpick:function(k){var i=gsel.indexOf(k),y=window.scrollY;if(i>=0)gsel.splice(i,1);else{if(mode==='d'&&gsel.length>1)gsel.pop();gsel.push(k)}SFX.tap();render();window.scrollTo(0,y)},gstart:function(){if(mode==='d'){if(gsel.length===2){SFX.clap();dStart(glevel,gsel)}}else if(gsel.length>=GMIN){SFX.clap();start(glevel,gsel)}},next:next,bnext:bNext,retake:retake,
 gloss:function(){pageTo('gloss')},how:function(){pageTo('how')},about:function(){pageTo('about')},glv:function(v){var y=window.scrollY;glv=+v;render();window.scrollTo(0,y)},
 share:share,refresh:refresh,install:function(){pageTo('install')},doInstall:function(){if(!prompt_)return;var p=prompt_;prompt_=null;p.prompt();render()},
 backp:function(){go(back==='play'&&!game?'home':back)},wipe:function(){DB.set('best',null);DB.set('e2open',null);LV.concat(EL).forEach(function(l){DB.set('seen.'+l,null);DB.set('bseen.'+l,null)});say('השיאים נמחקו')}};
/* השמות של המבוגרים נשמרים בזמן ההקלדה, בלי לצייר את המסך מחדש */
document.addEventListener('input',function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-nm');if(k==null)return;var v=e.target.value.replace(/\s+/g,' ').trim();if(v)gname[k]=v;else delete gname[k];DB.set('pnames',gname)});
document.addEventListener('keydown',function(e){if(e.key!=='Enter'||!e.target.getAttribute||e.target.getAttribute('data-nm')==null)return;e.preventDefault();var a=[].slice.call(document.querySelectorAll('[data-nm]')),i=a.indexOf(e.target);if(a[i+1])a[i+1].focus();else e.target.blur()});
document.addEventListener('click',function(e){var o=e.target.closest('[data-c]');if(o){if(!o.disabled&&sure(o))cAnswer(+o.dataset.c);return}o=e.target.closest('[data-o]');if(o){if(!o.disabled&&sure(o))answer(+o.dataset.o);return}o=e.target.closest('[data-b]');if(o){if(!o.disabled&&sure(o))bAnswer(o.dataset.b);return}var b=e.target.closest('[data-a]');if(b)ACT[b.dataset.a](b.dataset.v)});
document.addEventListener('keydown',function(e){if(e.ctrlKey||e.altKey||e.metaKey)return;if(e.key==='Escape'&&menuOpen)return ACT.closeMenu();if(menuOpen||screen!=='play'&&screen!=='cplay')return;
  if(screen==='cplay'){var x=/^[1-4]$/.test(e.key)&&cg.phase==='q'&&document.querySelectorAll('[data-c]')[+e.key-1];if(x&&!x.disabled&&sure(x))cAnswer(+x.dataset.c)}
  else if(/^[1-4]$/.test(e.key)&&game.phase==='b'){var c=document.querySelectorAll('[data-b]')[+e.key-1];if(c&&!c.disabled&&sure(c))bAnswer(c.dataset.b)}
  else if(/^[1-4]$/.test(e.key)&&game.phase==='q'){var b=document.querySelectorAll('[data-o]')[+e.key-1];if(b&&!b.disabled&&sure(b))answer(+b.dataset.o)}
  if(e.key==='Enter'&&!e.target.closest('button')){var g=document.querySelector('.go');if(g)g.click()}});
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();prompt_=e;if(screen==='install')render()});
window.addEventListener('appinstalled',function(){prompt_=null;say('האייקון נוסף. מעכשיו פותחים ממנו.')});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(function(){});
window.T10={cls:function(){return cg},rank:function(){return cRank()},state:function(){return game},cur:function(){return game&&QI[cur().id]},screen:function(){return screen}};
render();
try{if(sessionStorage.getItem('take10.ref')){sessionStorage.removeItem('take10.ref');say('המשחק מעודכן. גרסה '+APP_VERSION)}}catch(e){}
})();
