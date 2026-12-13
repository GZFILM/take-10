/* ============ TAKE 10: המשחק ============ */
(function(){
'use strict';
var APP_VERSION='0.2',APP_DATE='13/12/2026';
var LV=[3,4,5,6],LN={3:'כיתה ג׳',4:'כיתה ד׳',5:'כיתה ה׳',6:'כיתה ו׳'},LT={3:'הצעד הראשון לסט',4:'מכירים את הצוות',5:'זוויות ותנועה',6:'ברמה של מקצוענים'};
var POINTS=10,NQ=10;
var app=document.getElementById('app'),live=document.getElementById('live');
/* שמירה במכשיר בלבד, עם קידומת משלנו, כי כל האפליקציות יושבות על אותה כתובת */
var mem={},DB={get:function(k,d){try{var v=localStorage.getItem('take10.'+k);return v==null?(k in mem?mem[k]:d):JSON.parse(v)}catch(e){return k in mem?mem[k]:d}},
 set:function(k,v){mem[k]=v;try{if(v==null){localStorage.removeItem('take10.'+k);delete mem[k]}else localStorage.setItem('take10.'+k,JSON.stringify(v))}catch(e){}}};
var game=DB.get('game',null),screen='home',back='home',menuOpen=false,prompt_=null,busy=false,timer=0,glv=0,gsel=[],glevel=3,mode=DB.get('mode','g'),pend=null,splash=false,splT=0;
var GMIN=3,GMAX=7,PER=2; /* קבוצה: 3 עד 7 ילדים, שתי שאלות לכל ילד */
var QI={};LV.forEach(function(l){Q[l].forEach(function(q){QI[q.id]=q})});
if(game&&(!game.items||!game.items.every(function(it){return QI[it.id]})))game=null;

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
function keyOf(q){return q.t||(q.pick||q.a)[0].replace('#','')}
function pickQs(l,grp){var seen=DB.get('seen.'+l,{}),used={},out=[];
  function take(cat,n){var pool=mix(Q[l].filter(function(q){return q.cat===cat})).sort(function(a,b){return (seen[a.id]||0)-(seen[b.id]||0)}),got=[];
    /* בכל מבחן לפחות שאלה אחת של זיהוי איש צוות לפי הציוד */
    if(n&&cat==='s'){var w=pool.filter(function(q){return q.who&&!used[keyOf(q)]})[0];if(w){used[keyOf(w)]=1;got.push(w)}}
    pool.forEach(function(q){if(got.length<n&&!used[keyOf(q)]&&(!q.who||got.filter(function(x){return x.who}).length<2)){used[keyOf(q)]=1;got.push(q)}});
    pool.forEach(function(q){if(got.length<n&&got.indexOf(q)<0)got.push(q)});return mix(got)}
  var i,r;
  if(grp){var n=grp.length,gf=take('f',n),gs=take('s',n);for(r=0;r<PER;r++)for(i=0;i<n;i++)out.push((r+i)%2?gs.pop():gf.pop())} /* לכל ילד שאלת פריים אחת ושאלת סט אחת */
  else{var f=take('f',NQ/2),s=take('s',NQ/2);for(i=0;i<NQ/2;i++)out.push(f[i],s[i])}
  out.forEach(function(q){seen[q.id]=(seen[q.id]||0)+1});DB.set('seen.'+l,seen);return out}
function opts(q){return mix((q.pick||q.a).map(function(_,i){return i}))}
function start(l,grp){var qs=pickQs(l,grp),hs=mix(Art.HEROES);
  game={lv:l,take:1,score:0,pos:0,queue:qs.map(function(_,i){return i}),ans:null,phase:'q',items:qs.map(function(q,i){return {id:q.id,o:opts(q),hk:hs[i%3],first:null,done:false}})};if(grp)game.grp=grp.slice();splash=!!grp;
  save();go('play')}
function save(){DB.set('game',game)}
function cur(){return game.items[game.queue[game.pos]]}
function N(){return game.items.length}
/* בקבוצה גודל הצוות הוא מספר השאלות. משלימים מאנשי צוות של כיתות אחרות, ומעצבת התפאורה תמיד בפנים */
function team(){var T=Art.TEAM[game.lv];if(!game.grp)return T;T=T.concat(Object.keys(Art.CREW).filter(function(k){return T.indexOf(k)<0})).slice(0,N());if(T.indexOf('set')<0)T[T.length-1]='set';return T}
function who(p){return game.grp[(p==null?game.queue[game.pos]:p)%game.grp.length]}
/* קבוצה: תמיד מתוך 100. טייק ראשון = מלוא הנקודות, תיקון = חצי */
function gscore(){var x=0;game.items.forEach(function(i){if(i.done)x+=i.first?1:.5});return Math.round(100*x/N())}
function stars(){return game.bon?game.bon.pts/POINTS:0}
function joined(){return team().filter(function(_,i){return game.items[i].done})}
function missing(){var m=[];game.items.forEach(function(it,i){if(!it.done)m.push(i)});return m}

function answer(i){if(busy||!game||game.phase!=='q')return;var it=cur(),ok=i===0;busy=true;it.sel=i;if(it.first===null)it.first=ok;
  if(ok){it.done=true;var was=game.score;game.score=game.grp?gscore():was+POINTS;game.gain=game.score-was}
  game.phase='fb';game.ans=i;save();
  [].forEach.call(document.querySelectorAll('[data-o]'),function(b){var k=+b.dataset.o;b.disabled=true;b.classList.add(k===0?'right':k===i?'picked':'off')});
  SFX[ok?'ok':'no']();
  timer=setTimeout(function(){busy=false;if(screen==='play')render(1)},900)}
/* שאלת בונוס, אחרי שהצוות שלם: חלק 1 השם באנגלית, חלק 2 מה עושים. אין בה טייק נוסף */
function bonus(){var b=DB.get('bseen.'+game.lv,{}),k=mix(BLV[game.lv]).sort(function(x,y){return (b[x]||0)-(b[y]||0)})[0];b[k]=(b[k]||0)+1;DB.set('bseen.'+game.lv,b);
  game.bon={k:k,step:1,pts:0};bopts();game.phase='b'}
function bopts(){var k=game.bon.k;game.bon.o=mix([k].concat(mix(BLV[game.lv].filter(function(x){return x!==k})).slice(0,game.lv===3?2:3)));game.bon.ans=null}
function bAnswer(k){if(busy||game.phase!=='b')return;var b=game.bon,ok=k===b.k;busy=true;b.ans=k;if(ok){if(!game.grp)game.score+=POINTS;b.pts+=POINTS}game.phase='bf';save();
  [].forEach.call(document.querySelectorAll('[data-b]'),function(e){var x=e.dataset.b;e.disabled=true;e.classList.add(x===b.k?'right':x===k?'picked':'off')});SFX[ok?'ok':'no']();
  timer=setTimeout(function(){busy=false;if(screen==='play')render(1)},900)}
function bNext(){if(busy)return;if(game.bon.step===1){game.bon.step=2;bopts();game.phase='b';SFX.tap()}else{game.phase='end';record();SFX.fin()}save();render(1)}
function next(){if(busy)return;SFX.tap();game.ans=null;
  if(game.pos+1<game.queue.length){game.pos++;game.phase='q';splash=!!game.grp}
  else if(missing().length)game.phase='break';else bonus();
  save();render(1)}
/* טייק נוסף: רק השאלות שעוד לא נענו נכון, בסדר תשובות חדש. מטייק 3 נשארות שתי תשובות */
function retake(){game.take++;game.queue=missing();game.pos=0;game.phase='q';game.queue.forEach(function(i){var it=game.items[i],q=QI[it.id],wrong=it.sel;it.o=opts(q);if(game.take>2){var keep=1+rnd((q.pick||q.a).length-1);if(wrong)keep=wrong;it.o=it.o.filter(function(k){return k===0||k===keep})}});SFX.clap();splash=!!game.grp;save();render(1)}
function record(){if(game.grp)return;var f=game.items.filter(function(i){return i.first}).length,b=DB.get('best',{});if(!(b[game.lv]>=f)){b[game.lv]=f;DB.set('best',b)}}

/* ---------- חלקי מסך ---------- */
var IC={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',on:'<path d="M4 9.5v5h3.5L12 19V5L7.5 9.500zM15.5 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',off:'<path d="M4 9.500v5h3.500L12 19V5L7.5 9.500zM16 9.500l5 5m0-5l-5 5"/>',
 home:'<path d="M4 11l8-7 8 7M6.5 9.500V20h11V9.5"/>',book:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',phone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10.5 18.500h3"/>',how:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.500a2.5 2.5 0 1 1 3.5 2.300c-.7.3-1 .8-1 1.700M12 16.800v.1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.1"/>'};
function ico(k){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}
function name(k,f){return f&&FEM[k]||G[k].he}
function term(k,f){return '<b>'+nb(h(name(k,f)))+'</b>'+en(G[k].en)}
function ansHTML(a,f){return a.charAt(0)==='#'?term(a.slice(1),f):'<b>'+tx(a)+'</b>'}
function bar(mid){return '<header class="bar"><button class="rb" data-a="menu" id="btnMenu" aria-expanded="'+menuOpen+'" aria-controls="menu">'+ico('menu')+'<span>תפריט</span></button><div class="mid">'+(mid||'')+'</div><button class="rb" data-a="sound" aria-label="'+(snd?'השתקת הסאונד':'הפעלת הסאונד')+'" aria-pressed="'+!snd+'">'+ico(snd?'on':'off')+'</button></header>'+(menuOpen?menu():'')}
function installed(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
function menu(){function it(a,i,t,s){return '<button class="mi" role="menuitem" data-a="'+a+'">'+ico(i)+'<span><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</span></button>'}
  return '<div class="veil" data-a="closeMenu"></div><nav class="menu" id="menu" role="menu" aria-label="תפריט">'
   +it('home','home','דף הבית',game&&game.phase!=='end'&&screen==='play'?'המבחן נשמר, ואפשר להמשיך אותו':'')
   +it('gloss','book','מילון המושגים','כל המילים, בעברית ובאנגלית')
   +it('install','phone','הורדת האייקון לטלפון',installed()?'כבר מותקן כאן. ככה מוסיפים למכשיר נוסף':'או לטאבלט. נפתח כמו אפליקציה')
   +it('how','how','איך משחקים','')
   +it('about','info','על המשחק','')+'</nav>'}
function finder(inner,tag,cls){return '<div class="finder '+(cls||'')+'">'+inner+'<i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>'+(tag?'<span class="tag">'+tag+'</span>':'')+'</div>'}
/* מי בתור. כולם רואים, ורק מי שבתור לוחץ */
function turn(){if(!game.grp)return '';var b=/^b/.test(game.phase),k=b?'':who(),p=Art.PLAYERS[k];
  return '<div class="turn" style="--pc:'+(b?'#F6B545':p.c)+'">'+(b?'<p><b>בונוס לכל הקבוצה</b><small>מחליטים יחד על תשובה אחת</small></p>'
   :'<span class="av">'+Art.playerBadge(k)+'</span><p><b>'+(game.phase==='fb'?p.he+(p.f?' ענתה':' ענה'):'התור של '+p.he)+'</b><small>'+(game.phase==='fb'?(game.take>1?'תיקון בטייק '+game.take:'עכשיו קוראים יחד את ההסבר'):'מתייעצים יחד, ו'+p.he+(p.f?' לוחצת':' לוחץ'))+'</small></p>')+'</div>'}
function splashHTML(){if(!splash||!game.grp||game.phase!=='q')return '';var k=who(),p=Art.PLAYERS[k];return '<div class="splash" data-a="unsplash" style="--pc:'+p.c+'" aria-hidden="true"><div>'+Art.playerFull(k)+'<p>'+(game.take>1?'טייק '+game.take:'התור של')+'</p><b>'+p.he+'</b></div></div>'}
function strip(fresh){var s=strip0(fresh);return game.grp?'<div class="gtop">'+turn()+s+'</div>':s}
function strip0(fresh){var T=team();return '<ol class="strip" style="--n:'+N()+'" aria-label="הצוות: '+joined().length+' מתוך '+N()+'">'+T.map(function(k,i){var it=game.items[i],now=game.queue[game.pos]===i&&/^(q|fb)$/.test(game.phase);
  return '<li class="'+(it.done?'in':it.first===false?'wait':'')+(now?' now':'')+(fresh===i?' fresh':'')+'">'+(it.done?Art.crewBadge(k):Art.ghostBadge())+'</li>'}).join('')+'</ol>'}

/* ---------- מסכים ---------- */
function vHome(){var best=DB.get('best',{}),on=game&&game.phase!=='end';
  return bar()+'<main class="home"><section class="marq" aria-label="טייק 10"><div class="lights" aria-hidden="true"></div><div class="board"><p class="kick" lang="en" dir="ltr">HOLLYWOOD MOVIE QUIZ</p><h1 tabindex="-1"><span lang="en" dir="ltr" aria-label="Take 10">TAKE<em>10</em></span></h1><p class="sub">מבחן הקולנוע הגדול</p></div></section>'
  +'<div class="cast" aria-hidden="true">'+Art.svg(-190,-196,380,206,'<g transform="translate(-98 0) scale(.94)">'+Art.hero('captain',{mood:'grin'})+'</g><g transform="translate(98 0) scale(.94)">'+Art.hero('space')+'</g>'+Art.hero('bolt',{L:[[-42,-104],[-20,-88]],R:[[42,-104],[20,-88]]}),'trio').replace('slice','meet').replace('xMidYMid','xMidYMax')+'</div>'
  +'<section class="pick"><div class="mode" role="group" aria-label="איך משחקים"><button data-a="mode" data-v="g" aria-pressed="'+(mode==='g')+'"><b>קבוצה</b><small>'+GMIN+' עד '+GMAX+' על מסך אחד</small></button><button data-a="mode" data-v="s" aria-pressed="'+(mode!=='g')+'"><b>לבד</b><small>10 שאלות</small></button></div>'
  +(on?'<button class="btn gold wide" data-a="resume"><b>ממשיכים את המבחן</b><small>'+LN[game.lv]+(game.grp?' · קבוצה של '+game.grp.length:'')+' · '+joined().length+' מתוך '+N()+' כבר בצוות</small></button>':'')
  +'<h2>'+(on?'או מתחילים מבחן חדש':'באיזו כיתה אתם?')+'</h2><div class="lvs">'+LV.map(function(l){return '<button class="lv l'+l+'" data-a="start" data-v="'+l+'"><b>'+LN[l]+'</b><small>'+(mode!=='g'&&best[l]!=null?'השיא: '+best[l]+' מתוך 10 בטייק הראשון':LT[l])+'</small></button>'}).join('')+'</div></section>'
  +'<footer class="foot"><b lang="en" dir="ltr">G.Z <i>a</i>LAB</b><small>גרסת ניסיון '+APP_VERSION+'</small></footer></main>'}

var WHO={'who:director':'director','who:camera':'dp','who:actor':'actor','who:light':'gaffer','who:sound':'boomop','who:set':'setd','who:makeup':'makeup','who:costume':'costume','who:clapper':'ac','who:producer':'producer','who:stunt':'stunt','who:ad':'ad','who:scriptsup':'scriptsup','who:focus':'focus','who:grip':'grip'};
var FP={'who:director':1,'who:actor':1,'who:sound':1,'who:set':1,'who:makeup':1,'who:producer':1,'who:ad':1,'who:scriptsup':1}; /* הדמויות שמצוירות כנשים */
function vis(q,it){return q.v?finder(Art.draw(q.v,it.hk)):''}
function pickGrid(q,it,done){return '<div class="pg n'+it.o.length+(done?' done':'')+'" role="group" aria-label="בחרו פריים">'+it.o.map(function(k,n){var key=q.pick[k],nm=WHO[key]?{he:name(WHO[key],FP[key]),en:G[WHO[key]].en}:G[key]?G[key]:{thirds:{he:'על קו השליש'},center:{he:'בדיוק באמצע'},edge:{he:'חתוכה בקצה'},corner:{he:'דחוקה בפינה'}}[key];
   var c='<span class="num">'+(n+1)+'</span>'+Art.draw(key,it.hk);
   return done?'<div class="pf '+(k===0?'right':k===game.ans?'picked':'off')+'">'+c+'<span class="cap"><b>'+nm.he+'</b>'+(nm.en?en(nm.en):'')+'</span></div>':'<button class="pf" data-o="'+k+'" aria-label="פריים '+(n+1)+'">'+c+'</button>'}).join('')+'</div>'}
function head(){return '<div class="pmid"><span class="tk" lang="en" dir="ltr">TAKE '+game.take+'</span><span class="cnt">'+(game.take>1?'שאלה '+(game.pos+1)+' מתוך '+game.queue.length:'שאלה '+(game.pos+1)+' מתוך '+N())+'</span><span class="sc" aria-label="'+game.score+' נקודות"><b>'+game.score+'</b><span class="pt"> נק׳</span></span></div>'}
function vQ(){var it=cur(),q=QI[it.id],v=q.pick?pickGrid(q,it):vis(q,it);
  return bar(head())+'<main class="play '+(q.pick?'isp':v?'hasv':'nov')+'">'+strip()+(v&&!q.pick?'<div class="va">'+v+'</div>':'')
   +'<div class="qa">'+(q.pick||v?'':'<div class="deco" aria-hidden="true">'+Art.svg(-74,-96,148,146,Art.slate(0,0,1,1,[game.queue[game.pos]+1,1,game.take]))+'</div>')+'<h1 class="qt" tabindex="-1">'+tx(q.q)+'</h1>'
   +(q.pick?v:'<div class="ans n'+it.o.length+'" role="group" aria-label="תשובות">'+it.o.map(function(k,n){return '<button class="an" data-o="'+k+'"><span class="num">'+(n+1)+'</span><span class="tt">'+ansHTML(q.a[k],q.f)+'</span></button>'}).join('')+'</div>')+'</div>'+splashHTML()+'</main>'}
var YES=['בול!','יש!','מדויק!','איזה טייק!','בדיוק ככה!'],NO=['כמעט!','עוד לא, אבל לומדים','לא נורא, יהיה עוד טייק'];
var THUMB={shallow:'dof',est:'size:els'},NOTHUMB={light:1};
function thumb(k,hk){if(Art.SIZES[k])return Art.size(k,hk);if(THUMB[k])return Art.draw(THUMB[k],hk);return Art.V[k]?Art.draw(k,hk):''}
function vFb(){var i=game.queue[game.pos],it=game.items[i],q=QI[it.id],ok=game.ans===0,k=team()[i],c=Art.CREW[k],last=game.pos+1===game.queue.length;
  var v=q.pick?pickGrid(q,it,1):vis(q,it),chosen='';
  if(!ok){var a=q.pick?(WHO[q.pick[game.ans]]?'#'+WHO[q.pick[game.ans]]:'#'+q.pick[game.ans]):q.a[game.ans],g=a.charAt(0)==='#'?G[a.slice(1)]:null;
    if(g){var pk=q.pick&&WHO[q.pick[game.ans]]?q.pick[game.ans]:'',t=q.pick?'':thumb(a.slice(1),it.hk);chosen='<div class="cmp">'+(t?finder(t,'','sm'):'')+'<p><span>בחרתם</span> <b>'+nb(name(a.slice(1),pk?FP[pk]:q.f))+'</b> '+en(g.en)+'<br>'+tx(pk?Art.CREW[pk.slice(4)].d:g.d)+'</p></div>'}
    else if(!q.pick)chosen='<div class="cmp"><p><span>בחרתם</span> <b>'+tx(a)+'</b></p></div>'}
  var right=q.pick?(q.who?term(q.t,FP[q.pick[0]]):G[q.pick[0]]?term(q.pick[0]):'<b>הדמות על קו השליש</b>'):ansHTML(q.a[0],q.f);
  return bar(head())+'<main class="play fb '+(ok?'good':'bad')+' '+(q.pick?'isp':v?'hasv':'nov')+'">'+strip(ok?i:-1)+(v?'<div class="va">'+v+'</div>':'')
   +'<div class="qa"><h1 class="vh" tabindex="-1">'+(ok?YES[(i+game.take)%YES.length]:NO[(i+game.take)%NO.length])+(ok?' <span class="plus"><bdi dir="ltr">+'+(game.gain||POINTS)+'</bdi> נקודות</span>':'')+'</h1>'
   +'<div class="res"><p class="lbl">'+(ok?'התשובה':'התשובה הנכונה')+'</p><p class="rt">'+right+'</p><p class="ex">'+tx(q.x)+'</p></div>'+chosen
   +'<div class="join '+(ok?'':'later')+'">'+(ok?Art.crewFull(k):Art.ghostBadge())+'<p>'+(ok?'<small>נוסף לצוות שלכם</small><b>'+c.he+'</b>'+en(c.en)+'<span>'+tx(c.d)+'</span>':'<b>'+c.he+(' '+(/^ה?(במאית|שחקנית|מאפרת|מפיקה|מעצבת)|^אשת|^עוזרת|^אחראית/.test(c.he)?'תצטרף':'יצטרף')+' בטייק הבא</b><span>השאלה הזו תחזור, ותוכלו לענות שוב.</span>'))+'</p></div>'
   +'<button class="btn gold wide go" data-a="next"><b>'+(last?(missing().length?'לראות את הסט':'לשאלת הבונוס'):'לשאלה הבאה')+'</b>'+(game.grp&&!last?'<small>התור של '+Art.PLAYERS[who(game.queue[game.pos+1])].he+'</small>':'')+'</button></div></main>'}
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
  return bar('')+'<main class="stg end"><p class="kick" lang="en" dir="ltr">THAT’S A WRAP!</p><h1 tabindex="-1">'+(f===NQ?'מושלם! הכול בטייק הראשון':'זה ראפ! הצוות שלכם שלם')+'</h1><div class="scene full">'+Art.stage(team(),team())+'<div class="curt a"></div><div class="curt b"></div></div>'
   +'<div class="sum"><p><b>'+game.score+'</b><span>נקודות</span></p><p><b>10</b><span>אנשי צוות</span></p><p><b>'+f+'<small> מתוך 10</small></b><span>בטייק הראשון</span></p></div>'
   +'<div class="acts"><button class="btn gold" data-a="again"><b>עוד מבחן</b><small>'+LN[game.lv]+', שאלות אחרות</small></button><button class="btn" data-a="home"><b>לבחור כיתה</b></button></div>'
   +(miss.length?'<section class="rec"><h2>הצטרפו רק בטייק נוסף. כדאי לזכור:</h2><ul>'+miss.map(li).join('')+'</ul></section>':'')
   +(rest.length?'<section class="rec"><h2>המושגים שידעתם מיד</h2><ul>'+rest.map(li).join('')+'</ul></section>':'')+'</main>'}
/* סיום של קבוצה: ציון ענק שרואים מרחוק, כי משווים בין הקבוצות בכיתה */
function vEndG(f,miss,rest,li){var s=stars();
  return bar('')+'<main class="stg end grpend"><section class="show"><p class="kick" lang="en" dir="ltr">THAT’S A WRAP!</p><h1 tabindex="-1">'+(f===N()?'מושלם! הכול בטייק הראשון':'זה ראפ! הצוות שלכם שלם')+'</h1><p class="big"><b>'+game.score+'</b><span>מתוך 100</span></p><p class="st" aria-label="'+s+' כוכבי בונוס מתוך 2"><i class="'+(s>0?'on':'')+'">★</i><i class="'+(s>1?'on':'')+'">★</i><span>כוכבי בונוס</span></p><div class="pls">'+game.grp.map(function(k){return '<span class="av" style="--pc:'+Art.PLAYERS[k].c+'">'+Art.playerBadge(k)+'</span>'}).join('')+'</div><p class="lead">'+f+' מתוך '+N()+' בטייק הראשון. מרימים את המסך ומראים לכיתה!</p></section>'
   +'<div class="scene full">'+Art.stage(team(),team())+'<div class="curt a"></div><div class="curt b"></div></div>'
   +'<div class="acts"><button class="btn gold" data-a="again"><b>עוד סיבוב</b><small>אותה קבוצה, שאלות אחרות</small></button><button class="btn" data-a="home"><b>קבוצה חדשה</b><small>בוחרים כיתה ודמויות</small></button></div>'
   +(miss.length?'<section class="rec"><h2>תיקנתם בטייק נוסף. כדאי לזכור:</h2><ul>'+miss.map(li).join('')+'</ul></section>':'')
   +(rest.length?'<section class="rec"><h2>המושגים שידעתם מיד</h2><ul>'+rest.map(li).join('')+'</ul></section>':'')+'</main>'}
/* בחירת קבוצה: כל ילד נוגע בדמות. סדר הבחירה הוא סדר התורות */
function vGrp(){var n=gsel.length,ks=Object.keys(Art.PLAYERS);
  return bar('<div class="pmid">'+LN[glevel]+'</div>')+'<main class="stg grp"><h1 tabindex="-1">מי בקבוצה?</h1><p class="lead">שמים את המסך באמצע. כל ילד נוגע בדמות אחת, לפי הסדר סביב השולחן.</p><div class="cs">'+ks.map(function(k){var p=Art.PLAYERS[k],i=gsel.indexOf(k);return '<button data-a="gpick" data-v="'+k+'" aria-pressed="'+(i>=0)+'" style="--pc:'+p.c+'">'+Art.playerFull(k)+'<b>'+p.he.replace(/^ה(?!על)/,'').replace('גיבור העל','גיבור על')+'</b>'+(i>=0?'<span class="num">'+(i+1)+'</span>':'')+'</button>'}).join('')+'</div>'
   +'<button class="btn gold wide go" data-a="gstart"'+(n<GMIN?' disabled':'')+'><b>'+(n<GMIN?(n?'עוד '+(GMIN-n===1?'אחד':GMIN-n)+' לפחות':'בוחרים דמויות'):'מתחילים!')+'</b><small>'+(n<GMIN?'אפשר '+GMIN+' עד '+GMAX+' ילדים':n+' ילדים, '+n*PER+' שאלות, '+PER+' לכל אחד')+'</small></button></main>'}
function page(t,b){return bar('')+'<main class="page"><h1 tabindex="-1">'+t+'</h1>'+b+'<button class="btn gold wide" data-a="backp"><b>'+(back==='play'?'חזרה למבחן':'חזרה')+'</b></button></main>'}
function vGloss(){var S=['els','ls','mls','ms','mcu','cu','ecu'],A=['low','high','bird','dutch','ots','two','pov'],l=glv||0;
  function fr(k){return '<figure>'+finder(Art.draw(k,'captain'))+'<figcaption><p>'+term(k)+'</p><span>'+tx(G[k].d)+'</span></figcaption></figure>'}
  var ks=Object.keys(G).filter(function(k){return S.indexOf(k)<0&&A.indexOf(k)<0&&(!l||G[k].l===l)});
  return page('מילון המושגים','<h2>גדלי השוט, מהרחוק לקרוב</h2><div class="gl">'+S.map(fr).join('')+'</div><h2>זוויות וסוגי שוטים</h2><div class="gl">'+A.map(fr).join('')+'</div><h2>על הסט, במצלמה ובעריכה</h2><div class="chips" role="group" aria-label="סינון לפי כיתה">'+[0].concat(LV).map(function(x){return '<button data-a="glv" data-v="'+x+'" aria-pressed="'+(x===l)+'">'+(x?LN[x]:'הכול')+'</button>'}).join('')+'</div><ul class="tl">'+ks.map(function(k){return '<li><p>'+term(k)+'</p><span>'+tx(G[k].d)+'</span></li>'}).join('')+'</ul>')}
function vHow(){return page('איך משחקים','<ol class="steps"><li><b>בוחרים כיתה.</b> לכל כיתה יש שאלות משלה.</li><li><b>עונים על 10 שאלות.</b> על פריימים, על מצלמות ועל העבודה בסט.</li><li><b>תשובה נכונה</b> שווה 10 נקודות, ואיש צוות חדש מגיע לסט.</li><li><b>טעיתם? לומדים.</b> מקבלים הסבר, והשאלה חוזרת בטייק הבא.</li><li><b>כשהצוות שלם</b> מגיעה שאלת בונוס, ואז כולם מצטלמים על הסט.</li></ol><h2>משחקים בקבוצה</h2><ol class="steps"><li><b>המסך נשאר באמצע השולחן.</b> כל ילד בוחר דמות, והדמות מראה של מי התור.</li><li><b>לכל ילד שתי שאלות.</b> כולם מתייעצים, ומי שבתור לוחץ. לוחצים פעמיים על אותה תשובה כדי לאשר.</li><li><b>הציון תמיד מתוך 100,</b> בכל גודל קבוצה, אז אפשר להתחרות בין קבוצות. תיקון בטייק נוסף שווה חצי.</li><li><b>הבונוס נותן כוכבים.</b> הם מכריעים בתיקו.</li></ol><p class="note">במחשב או על מסך הכיתה אפשר לענות גם במקשים 1 עד 4, ולהמשיך עם Enter.</p>')}
function vAbout(){return page('על המשחק','<p>טייק 10 הוא מבחן קולנוע לכיתות ג׳ עד ו׳, מבית <bdi dir="ltr">G.Z aLAB</bdi> של גל זיו, במאי ומורה לקולנוע.</p><p>אין הרשמה ולא מבקשים שם. המשחק שומר רק במכשיר הזה את המבחן הפתוח ואת השיא של כל כיתה.</p><button class="btn" data-a="wipe"><b>מחיקת השיאים מהמכשיר</b></button><p class="note">גרסת ניסיון '+APP_VERSION+' · '+APP_DATE+'</p>')}
function vInstall(){var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var A='<h2>אנדרואיד (Chrome)</h2><ol class="steps"><li>לוחצים על שלוש הנקודות, למעלה בפינה של הדפדפן.</li><li>בוחרים <b>הוספה למסך הבית</b> או <b>התקנת האפליקציה</b>.</li><li>מאשרים, והאייקון מופיע בין האפליקציות.</li></ol>',
   I='<h2>אייפון ואייפד (Safari)</h2><ol class="steps"><li>לוחצים על כפתור השיתוף: ריבוע עם חץ למעלה.</li><li>גוללים ובוחרים <b>הוספה למסך הבית</b>.</li><li>לוחצים <b>הוספה</b>.</li></ol>';
  return page('הורדת האייקון לטלפון','<div class="insi"><img src="icons/take10-icon-192.png" width="96" height="96" alt="האייקון של טייק 10"><p>'+(installed()?'האייקון כבר מותקן במכשיר הזה. במכשיר נוסף עושים כך:':'האייקון נשאר במסך הבית, והמשחק נפתח בלי הדפדפן. אחרי הפתיחה הראשונה הוא עובד גם בלי אינטרנט.')+'</p></div>'+(prompt_?'<button class="btn gold wide" data-a="doInstall"><b>הורדת האייקון עכשיו</b></button>':'')+(ios?I+A:A+I))}

/* ---------- ניווט ---------- */
function render(top){var f={home:vHome,grp:vGrp,play:function(){return {q:vQ,fb:vFb,'break':vBreak,b:vB,bf:vBf,end:vEnd}[game.phase]()},gloss:vGloss,how:vHow,about:vAbout,install:vInstall}[screen];
  document.body.className='s-'+screen+(screen==='play'?' p-'+game.phase:'');app.innerHTML=f();
  pend=null;clearTimeout(splT);if(splash&&screen==='play'&&game.phase==='q')splT=setTimeout(unsplash,1800);else splash=false;
  if(top){window.scrollTo(0,0);var t=app.querySelector('h1');if(t){t.focus({preventScroll:true})}}
  if(screen==='play'&&game.phase==='end')confetti()}
function unsplash(){splash=false;clearTimeout(splT);var e=document.querySelector('.splash');if(e)e.remove()}
/* בקבוצה יש הרבה ידיים על המסך: נגיעה ראשונה מסמנת, ושנייה על אותה תשובה מאשרת */
function sure(el){if(splash){unsplash();return false}if(!game.grp||pend===el||busy)return true;if(pend)pend.classList.remove('pend');pend=el;el.classList.add('pend');SFX.tap();live.textContent='לחצו שוב לאישור';return false}
function go(s){clearTimeout(timer);busy=false;menuOpen=false;screen=s;render(1)}
function pageTo(s){if(screen==='play'||screen==='home'||screen==='grp')back=screen;go(s)}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var w=app.querySelector('.scene'),s='';['#F6B545','#E5392B','#FFF6EC','#1F8F9C'].forEach(function(c,i){for(var j=0;j<9;j++)s+='<i style="left:'+rnd(100)+'%;background:'+c+';animation-delay:'+(.9+Math.random()*1.6).toFixed(2)+'s;animation-duration:'+(1.8+Math.random()*1.6).toFixed(2)+'s"></i>'});w.insertAdjacentHTML('beforeend','<div class="conf" aria-hidden="true">'+s+'</div>')}
function say(s){live.textContent='';setTimeout(function(){live.textContent=s},30);var t=document.getElementById('toast');t.textContent=s;t.hidden=false;clearTimeout(say.t);say.t=setTimeout(function(){t.hidden=true},2600)}
var ACT={menu:function(){menuOpen=!menuOpen;render();var e=document.querySelector(menuOpen?'.mi':'#btnMenu');if(e)e.focus()},closeMenu:function(){menuOpen=false;render();document.getElementById('btnMenu').focus()},
 sound:function(){snd=!snd;DB.set('sound',snd);render();SFX.tap()},
 home:function(){go('home')},resume:function(){SFX.tap();go('play')},start:function(v){if(mode==='g'){glevel=+v;gsel=[];SFX.tap();go('grp')}else{SFX.clap();start(+v)}},
 mode:function(v){mode=v;DB.set('mode',v);SFX.tap();render()},unsplash:unsplash,again:function(){SFX.clap();start(game.lv,game.grp)},
 gpick:function(k){var i=gsel.indexOf(k),y=window.scrollY;if(i>=0)gsel.splice(i,1);else gsel.push(k);SFX.tap();render();window.scrollTo(0,y)},gstart:function(){if(gsel.length>=GMIN){SFX.clap();start(glevel,gsel)}},next:next,bnext:bNext,retake:retake,
 gloss:function(){pageTo('gloss')},how:function(){pageTo('how')},about:function(){pageTo('about')},glv:function(v){var y=window.scrollY;glv=+v;render();window.scrollTo(0,y)},
 install:function(){pageTo('install')},doInstall:function(){if(!prompt_)return;var p=prompt_;prompt_=null;p.prompt();render()},
 backp:function(){go(back==='play'&&!game?'home':back)},wipe:function(){DB.set('best',null);LV.forEach(function(l){DB.set('seen.'+l,null);DB.set('bseen.'+l,null)});say('השיאים נמחקו')}};
document.addEventListener('click',function(e){var o=e.target.closest('[data-o]');if(o){if(!o.disabled&&sure(o))answer(+o.dataset.o);return}o=e.target.closest('[data-b]');if(o){if(!o.disabled&&sure(o))bAnswer(o.dataset.b);return}var b=e.target.closest('[data-a]');if(b)ACT[b.dataset.a](b.dataset.v)});
document.addEventListener('keydown',function(e){if(e.ctrlKey||e.altKey||e.metaKey)return;if(e.key==='Escape'&&menuOpen)return ACT.closeMenu();if(menuOpen||screen!=='play')return;
  if(/^[1-4]$/.test(e.key)&&game.phase==='b'){var c=document.querySelectorAll('[data-b]')[+e.key-1];if(c&&!c.disabled&&sure(c))bAnswer(c.dataset.b)}
  if(/^[1-4]$/.test(e.key)&&game.phase==='q'){var b=document.querySelectorAll('[data-o]')[+e.key-1];if(b&&!b.disabled&&sure(b))answer(+b.dataset.o)}
  if(e.key==='Enter'&&!e.target.closest('button')){var g=document.querySelector('.go');if(g)g.click()}});
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();prompt_=e;if(screen==='install')render()});
window.addEventListener('appinstalled',function(){prompt_=null;say('האייקון נוסף. מעכשיו פותחים ממנו.')});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(function(){});
window.T10={state:function(){return game},cur:function(){return game&&QI[cur().id]},screen:function(){return screen}};
render();
})();
