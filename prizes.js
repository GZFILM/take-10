/* ============ TAKE 10: הפרס החלומי. לכל פרס סצנה קטנה שאפשר ללחוץ עליה ============
   PLAY[ציור או ציור+מבוגרים] = {tip: מה לוחצים, s: הסצנה, act: הפעולה הראשית, snd: צליל}.
   לחיצה מדליקה על הציור את המחלקה go-<פעולה>, וכל התנועה ב-style.css (חיפוש: פרס חלומי).
   שימו לב: class עם תנועה תמיד על g פנימי, כי transform של CSS דורס את המאפיין transform. */
var PLAY=(function(){
 var K='#170D16';
 function p(d,f,w){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(w===0?'':' stroke="'+K+'" stroke-width="'+(w||4)+'" stroke-linejoin="round" stroke-linecap="round"')+'/>'}
 function c(x,y,r,f,w){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(w===0?'':' stroke="'+K+'" stroke-width="'+(w||4)+'"')+'/>'}
 function r(x,y,w,h,f){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>'}
 function t(x,y,s,v,f,o){return '<text x="'+x+'" y="'+y+'" font-family="Rubik,Arial" font-weight="900" font-size="'+s+'" text-anchor="middle" fill="'+(f||K)+'"'+(o||'')+'>'+v+'</text>'}
 function g(cls,inner,tr,st){return (tr?'<g transform="'+tr+'">':'')+'<g class="'+cls+'"'+(st?' style="'+st+'"':'')+'>'+inner+'</g>'+(tr?'</g>':'')}
 function hit(a,inner){return '<g data-p="'+a+'" class="hit">'+inner+'</g>'}
 function at(x,y,s){return 'translate('+x+' '+y+') scale('+s+')'}
 function sky(a,b){return r(0,0,360,250,a)+(b?'<ellipse cx="180" cy="262" rx="270" ry="72" fill="'+b+'"/>':'')}
 function many(n,f){var s='';for(var i=0;i<n;i++)s+=f(i);return s}
 function stars(){return many(14,function(i){return c((i*83+20)%356,(i*47+14)%130,i%3?1.6:2.6,'#FFF6EC',0)})}
 var P={};
 /* הוליווד: שלט מצויר משלנו, בעברית, על גבעה */
 P.plane={act:'plane',tip:'לוחצים על הכרטיס, ואז על המטוס',snd:'fly',snd2:{tear:'tear'},
  s:sky('#FFB26B')+c(292,66,30,'#FFE3A0',0)+p('M-10 190Q50 96 128 122Q196 78 262 124Q320 108 372 176V260H-10Z','#8A5A6B',0)+p('M-10 214Q90 138 190 158Q290 140 372 206V260H-10Z','#5E3B52',0)
   +g('sign',many(7,function(i){var x=272-i*31,y=132-[0,6,10,12,10,6,0][i];return p('M'+x+' '+(y+4)+'V'+(y+26),'',3)+t(x,y+8,44,'הוליווד'.charAt(i),'#FFF6EC',' stroke="'+K+'" stroke-width="5" paint-order="stroke"')}))
   +hit('plane',g('fly',PZ.plane,at(22,4,.86)))
   +hit('tear','<g transform="translate(98 156) rotate(-3)">'+g('tk1',p('M0 0H84L78 10L86 20L78 30L86 40L80 52H0Z','#F6B545')+t(42,34,23,'הלוך'))+g('tk2',p('M84 0H164V52H80L86 40L78 30L86 20L78 10Z','#FFE3A0')+t(124,34,23,'חזור'))+'</g>')};
 P.money={act:'rain',tip:'לוחצים על הכסף',snd:'coin',
  s:sky('#17556B','#0E3B4C')+hit('rain',g('bump',PZ.money,at(104,66,1.3)))
   +many(16,function(i){return '<g transform="translate('+((i*97+8)%318)+' -40) rotate('+((i*37)%50-25)+')"><g class="note" style="animation-delay:'+(i%8*.11).toFixed(2)+'s">'+p('M0 0H44V24H0Z',i%2?'#6FD08F':'#A6E3B4',3)+t(22,18,16,'₪')+'</g></g>'})};
 P.cap={act:'flip',tip:'לוחצים על הכובע',snd:'clap',
  s:sky('#2B1A33','#1F8F9C')+p('M180 150V214M150 222L180 196L210 222','',7)+c(180,142,26,'#FFD9A8')+hit('flip',g('flip',PZ.cap,at(112,42,1.12)))+g('pop1',p('M236 20H340V70H268L250 90V70H236Z','#FFF6EC')+t(288,53,24,'אקשן!','#A3231A'))};
 P.hat={act:'flip',tip:'לוחצים על הכובע',snd:'fly',
  s:sky('#F7B267','#C9793F')+c(300,56,26,'#FFE3A0',0)+p('M18 196V132M18 160H2V140M18 150H34V128','#3F8F62',8)+p('M120 216V170H240V216','#7A4426')+hit('flip',g('flip',PZ.hat,at(106,66,1.2)))
   +g('weed',p('M22 0A22 22 0 1 1 21 -4M-14 -12Q10 -4 12 14M-16 10Q0 -14 16 -8M-6 18Q-8 -4 4 -20','',4),'translate(-40 216)')};
 P.doll={act:'glow',tip:'לוחצים על האצבע',snd:'star',
  s:sky('#141B3C','#24406B')+stars()+c(300,52,26,'#FFF6EC',0)+hit('glow',g('halo',c(0,0,30,'#FFD98A',0)+c(0,0,17,'#FFF6EC',0),'translate(233 112)')+g('sway',PZ.doll,at(96,24,1.32)))+g('pop1',p('M20 24H124V74H112L124 92L90 74H20Z','#FFF6EC')+t(72,57,23,'הביתה!','#A3231A'))};
 P.cape={act:'soar',tip:'לוחצים על הגלימה',snd:'fly',
  s:sky('#4FA8DA')+g('cloud',c(40,196,26,'#FFF6EC',0)+c(70,186,32,'#FFF6EC',0)+c(104,198,24,'#FFF6EC',0))+g('cloud',c(270,70,18,'#FFF6EC',0)+c(294,62,24,'#FFF6EC',0)+c(320,72,18,'#FFF6EC',0))+hit('soar',g('soar',g('wave',PZ.cape),at(102,40,1.35)))+g('cloud near',c(240,226,30,'#E3F2FA',0)+c(276,214,38,'#E3F2FA',0)+c(316,228,30,'#E3F2FA',0))};
 P.wand={act:'magic',tip:'לוחצים על השרביט',snd:'star',
  s:sky('#2B1A4A','#1A0F30')+stars()+hit('magic',g('swish',PZ.wand,at(70,74,1.3)))
   +many(12,function(i){var a=i*Math.PI/6;return '<g transform="translate(196 92)"><g class="spark" style="--x:'+Math.round(Math.cos(a)*(88+i%3*24))+'px;--y:'+Math.round(Math.sin(a)*(66+i%3*14))+'px">'+p('M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z',['#F6B545','#FF8FB1','#8FE3FF'][i%3],2)+'</g></g>'})};
 function egg(a,b,baby,bg,fl,side){return {act:'crack',tip:'לוחצים על הביצה',snd:'egg',
  s:sky(bg,fl)+(side||'')+p('M112 206Q180 178 248 206Q240 236 180 238Q120 236 112 206Z','#8A5A34')
   +hit('crack',g('baby',baby,'translate(180 150)')+g('shellb',p('M124 146L138 160L152 144L166 160L180 144L194 160L208 144L222 160L236 146Q240 222 180 222Q120 222 124 146Z',a)+c(152,186,7,b,0)+c(200,196,9,b,0)+c(212,174,5,b,0))
   +g('shellt',p('M124 146Q132 88 180 58Q228 88 236 146L222 160L208 144L194 160L180 144L166 160L152 144L138 160Z',a)+c(168,102,8,b,0)+c(200,118,6,b,0)+c(156,130,5,b,0)))}}
 P.egg=egg('#6FBF8B','#3F8F62',p('M-30 40V-8Q-30 -40 0 -40Q30 -40 30 -8V40Z','#E5392B')+p('M-18 -36L-26 -58L-6 -42M18 -36L26 -58L6 -42','#F6B545')+c(-12,-14,9,'#FFF6EC',3)+c(12,-14,9,'#FFF6EC',3)+c(-11,-13,4,K,0)+c(13,-13,4,K,0)+p('M-12 6Q0 16 12 6','',3),'#35558A','#22385E');
 P.eggA=egg('#C9B98A','#8C7B4C',p('M-26 44V-10Q-26 -34 0 -34Q26 -34 26 -10V44Z','#4E7A45')+p('M-24 -14L-66 -34L-46 -2L-24 2ZM24 -14L66 -34L46 -2L24 2Z','#6E9C5C')+p('M-20 -18L-4 -10Q-10 0 -20 -6ZM20 -18L4 -10Q10 0 20 -6Z','#FF5A3C',3)+p('M-16 8H16L11 16L6 9L0 16L-6 9L-11 16Z','#FFF6EC',3),'#1C2B2E','#101A1C',
   p('M58 222Q26 222 30 184Q36 156 58 144Q80 156 86 184Q90 222 58 222Z','#B4A473')+p('M302 222Q270 222 274 184Q280 156 302 144Q324 156 330 184Q334 222 302 222Z','#B4A473')+p('M50 156L60 170L52 184M300 160L292 174L304 186','',3));
 P.cube={act:'build',tip:'לוחצים על הקובייה',snd:'pop',
  s:sky('#7EC8F2','#5FB84E')+r(290,24,38,38,'#FFE3A0')
   +many(6,function(i){var q=[[66,142],[222,142],[66,88],[222,88],[144,34],[144,88]][i];return g('bl',PZ.cube,at(q[0]-6,q[1]-14,.76),'animation-delay:'+(i*.16).toFixed(2)+'s')})
   +hit('build',g('bump',PZ.cube,at(138,128,.76)))};
 P.ticket={act:'flash',tip:'לוחצים על הכרטיס',snd:'clap',
  s:sky('#2B1A33','#4A2E5A')+p('M140 160H220L300 260H60Z','#C92C20',0)+p('M28 210V150M72 210V150M288 210V150M332 210V150','',6)+p('M28 162Q50 184 72 162M288 162Q310 184 332 162','',5)+c(28,146,7,'#F6B545',3)+c(72,146,7,'#F6B545',3)+c(288,146,7,'#F6B545',3)+c(332,146,7,'#F6B545',3)
   +hit('flash',g('bump',PZ.ticket,at(102,28,1.3)))
   +many(6,function(i){var q=[[40,60],[322,50],[70,112],[296,112],[110,30],[254,26]][i];return '<g transform="translate('+q[0]+' '+q[1]+')"><g class="flash" style="animation-delay:'+(i*.2).toFixed(1)+'s">'+p('M0 -26L6 -7L26 0L6 7L0 26L-6 7L-26 0L-6 -7Z','#FFF6EC',0)+'</g></g>'})};
 function seat(x){return p('M'+x+' 232V158Q'+x+' 142 '+(x+18)+' 142H'+(x+66)+'Q'+(x+84)+' 142 '+(x+84)+' 158V232Z','#B92A2A')+p('M'+(x-8)+' 238V196H'+(x+92)+'V238Z','#7E1420')}
 /* מי שיושב ליד: רק קו מתאר רועד באוויר, לא דמות של סרט */
 P.ticketA={act:'ghost',tip:'לוחצים על הכיסא הריק',snd:'ghost',
  s:sky('#160F1C')+p('M96 0H264L330 120H30Z','#FFF6EC22',0)+seat(28)+seat(248)+hit('ghost',seat(138)+g('ghost','<path d="M150 214V150Q150 128 168 124Q156 108 162 92Q168 78 180 78Q192 78 198 92Q204 108 192 124Q210 128 210 150V214" fill="#8FE3FF26" stroke="#BDF3FF" stroke-width="4" stroke-dasharray="11 7" stroke-linecap="round"/>'+c(172,100,4,'#BDF3FF',0)+c(188,100,4,'#BDF3FF',0))+g('corn',p('M166 186H196L192 218H170Z','#FFF6EC')+p('M174 188L176 216M187 188L185 216','',3)+c(172,182,7,'#FFE3A0',3)+c(184,178,8,'#FFE3A0',3)+c(193,184,6,'#FFE3A0',3)))+g('bump',PZ.ticket,at(14,12,.9))};
 P.badge={act:'spin',tip:'לוחצים על התג',snd:'siren',
  s:'<defs><radialGradient id="sirA"><stop offset=".2" stop-color="#FF4A38"/><stop offset="1" stop-color="#FF4A38" stop-opacity="0"/></radialGradient><radialGradient id="sirB"><stop offset=".2" stop-color="#3C9BFF"/><stop offset="1" stop-color="#3C9BFF" stop-opacity="0"/></radialGradient></defs>'+sky('#101A33')+many(6,function(i){return r(i*62-4,120-(i*37)%58,54,200,'#1B2A4E')+many(5,function(j){return r(i*62+6+(j%2)*20,136-(i*37)%58+j*18,10,9,(i+j)%3?'#2E4473':'#FFD98A')})})
   +g('sir a',c(0,125,210,'url(#sirA)',0))+g('sir b',c(360,125,210,'url(#sirB)',0))+hit('spin',g('spin',PZ.badge,at(106,48,1.25)))};
 P.bag={act:'train',tip:'לוחצים על שק השינה',snd:'train',
  s:sky('#141B3C')+stars()+c(54,46,20,'#FFF6EC',0)+p('M-10 140Q60 96 130 130Q220 88 370 134V260H-10Z','#1E3A34',0)+g('train',p('M0 0H70V40H0ZM78 0H148V40H78ZM156 0H226V40H156ZM234 40V4H268L292 24V40Z','#A3231A')+many(3,function(i){return r(i*78+10,9,18,15,'#FFE3A0')+r(i*78+40,9,18,15,'#FFE3A0')})+p('M292 30L420 14V56Z','#FFE3A055',0),'translate(-440 112)')
   +p('M-10 158H370','',5)+r(-10,161,380,99,'#2E5A45')+p('M286 226L322 212M322 226L286 212','#7A4426',7)+g('fire',p('M304 214Q284 204 296 186Q300 194 304 176Q326 194 318 208Q314 214 304 214Z','#F6B545'))+hit('train',g('jolt',PZ.bag,at(96,124,1)))+g('zzz',t(88,150,22,'z','#FFF6EC')+t(72,132,28,'z','#FFF6EC')+t(52,112,34,'z','#FFF6EC'))};
 P.sword={act:'raise',tip:'לוחצים על החרב',snd:'thunder',
  s:sky('#27324F','#1B2F2A')+c(70,40,30,'#3C4A70',0)+c(110,32,38,'#3C4A70',0)+c(260,36,40,'#3C4A70',0)+c(306,44,28,'#3C4A70',0)+g('light',r(0,0,360,250,'#DCEBFF'))+g('bolt',p('M196 -6L166 34H188L172 74L214 26H192L212 -6Z','#FFE98A',3))
   +hit('raise',g('raise','<g transform="rotate(-38 60 60)">'+PZ.sword+'</g>',at(104,72,1.26)))+p('M118 226Q130 196 180 194Q232 196 244 226Z','#5B6478')};
 /* 0.9: הסצנות של הפרסים החדשים (בקשה של גל, 15/12/2026) */
 function dots(n,cls,f){return many(n,function(i){return g(cls,f(i),'','animation-delay:'+(i%5*.12).toFixed(2)+'s')})}
 P.fedora={act:'roll',tip:'לוחצים על הכובע',snd:'rumble',
  s:sky('#5A3D28','#3E2A1C')+many(6,function(i){return p('M'+(i*64-10)+' 20h60v40h-60ZM'+(i*64+22)+' 64h60v40h-60Z','#6E4E34',3)})+p('M-10 214H370','',5)
   +hit('roll',g('flip',PZ.fedora,at(126,96,.9)))+'<g transform="translate(-70 168)">'+g('bould',c(0,0,48,'#8C7B6B')+p('M-20 -20Q0 -6 -6 16M12 -30Q16 0 30 8','',4))+'</g>'};
 P.cart={act:'ride',tip:'לוחצים על העגלה',snd:'train',
  s:sky('#2A1C14','#1A110C')+many(7,function(i){var x=i*56+8;return p('M'+x+' 0L'+(x+14)+' '+(30+i%3*14)+'L'+(x+28)+' 0Z','#4A3424',3)})+p('M-10 214Q90 150 180 190T370 150','',6)+p('M-10 230Q90 166 180 206T370 166','',4)
   +hit('ride',g('ride',PZ.cart,at(14,130,.72)))+c(300,70,10,'#F6B545',0)+c(318,84,7,'#F6B545',0)};
 P.bridge={act:'swing',tip:'לוחצים על הגשר',snd:'fly',
  s:sky('#F4A259')+c(70,60,26,'#FFE3A0',0)+p('M-10 120H70L92 260H-10Z','#7A4E2E')+p('M290 120H370V260H268Z','#7A4E2E')+p('M92 260L120 200H240L268 260Z','#2B6F8A',0)
   +hit('swing',g('swing',PZ.bridge,at(60,74,2.0)))+dots(6,'stone',function(i){return c(140+i*16,170,4,'#6E4E34',2)})};
 P.board={act:'hover',tip:'לוחצים על הסקייטבורד',snd:'star',
  s:sky('#5B3A8C','#3A2A4A')+stars()+many(5,function(i){var h=[90,130,70,110,150][i];return p('M'+(i*76-6)+' 250V'+(250-h)+'h64V250Z','#2E2340',3)})+p('M-10 214H370','',5)
   +g('halo','<ellipse cx="180" cy="206" rx="70" ry="10" fill="#6FD0F2"/>')+hit('hover',g('hov',PZ.board,at(110,120,1.15)))};
 P.house={act:'soar',tip:'לוחצים על הבית',snd:'fly',
  s:sky('#7EC8F2')+g('cloud',c(40,196,26,'#FFF6EC',0)+c(70,186,32,'#FFF6EC',0)+c(104,198,24,'#FFF6EC',0))+g('cloud',c(270,70,18,'#FFF6EC',0)+c(294,62,24,'#FFF6EC',0)+c(320,72,18,'#FFF6EC',0))
   +hit('soar',g('soar',PZ.house,at(114,46,1.3)))+g('cloud near',c(240,226,30,'#E3F2FA',0)+c(276,214,38,'#E3F2FA',0)+c(316,228,30,'#E3F2FA',0))};
 P.whip={act:'lash',tip:'לוחצים על השוט',snd:'whip',
  s:sky('#E9A35B','#B5652E')+p('M-10 150L60 90L120 140L190 70L260 130L370 80V260H-10Z','#9A4E24',0)+p('M-10 214H370','',5)
   +hit('lash',g('lash',PZ.whip,at(96,56,1.3)))+'<g transform="translate(258 70)">'+g('flash',p('M0 -26L6 -7L26 0L6 7L0 26L-6 7L-26 0L-6 -7Z','#FFF6EC',0))+'</g>'};
 P.jacket={act:'gust',tip:'לוחצים על הג׳קט',snd:'fly',
  s:sky('#F2C27B','#D9A35F')+c(300,54,24,'#FFF2C2',0)+p('M-10 200Q80 160 170 196T370 186V260H-10Z','#C98B47',0)+p('M178 16V44','',4)+p('M162 44H194','',5)
   +hit('gust',g('gust',PZ.jacket,at(118,40,1.18)))+dots(10,'sand',function(i){return c(320+i%3*14,60+i*16,3,'#FFF2C2',0)})};
 P.idol={act:'swap',tip:'לוחצים על הפסל',snd:'rumble',
  s:sky('#2B1E16','#1B120C')+g('quake',many(6,function(i){return p('M'+(i*64-10)+' 10h60v50h-60ZM'+(i*64+22)+' 64h60v50h-60Z','#4A3424',3)}))+p('M150 0H210L250 250H110Z','#FFE3A022',0)+p('M130 180H230V250H130Z','#6E4E34')
   +g('bagin',p('M160 178Q154 140 172 132L176 124H184L188 132Q206 140 200 178Z','#C9A46A'))+hit('swap',g('lift',PZ.idol,at(130,64,.86)))};
 P.clay={act:'hold',tip:'לוחצים על החרב',snd:'cheer',
  s:sky('#6C8EBF','#4C7A4A')+p('M-10 170Q70 120 150 160T300 140T370 150V260H-10Z','#3D6B3E',0)+'<g transform="translate(286 70)">'+p('M0 0V120','',5)+g('wave',p('M2 2H62V42H2Z','#1F5FAF')+p('M2 2L62 42M62 2L2 42','#FFF6EC',6))+'</g>'
   +hit('hold',g('raise',PZ.clay,at(104,54,1.3)))};
 P.car={act:'warp',tip:'לוחצים על המכונית',snd:'warp',
  s:sky('#141B3C','#2A2A3A')+stars()+p('M-10 214H370','',5)+p('M-10 232H40M80 232H130M170 232H220M260 232H310','#F6B545',4)
   +g('trail',p('M-10 196H150M-10 208H150','#FF8A2A',6))+hit('warp',g('warp',PZ.car,at(110,92,1.25)))};
 P.ring={act:'vanish',tip:'לוחצים על הטבעת',snd:'ghost',
  s:sky('#160F1C','#2B1A33')+g('halo',c(180,118,74,'#F6B54533',0))+hit('vanish',g('fade',PZ.ring,at(118,52,1.05)))};
 P.chair={act:'flash',tip:'לוחצים על הכיסא',snd:'clap',
  s:sky('#2B1A33','#4A2E5A')+p('M140 160H220L300 260H60Z','#C92C20',0)+p('M30 0L80 80M330 0L280 80','',4)+c(80,84,10,'#F6B545',3)+c(280,84,10,'#F6B545',3)
   +hit('flash',g('bump',PZ.chair,at(106,40,1.25)))
   +many(6,function(i){var q=[[40,60],[322,50],[70,140],[296,140],[110,30],[254,26]][i];return '<g transform="translate('+q[0]+' '+q[1]+')"><g class="flash" style="animation-delay:'+(i*.2).toFixed(1)+'s">'+p('M0 -26L6 -7L26 0L6 7L0 26L-6 7L-26 0L-6 -7Z','#FFF6EC',0)+'</g></g>'})};
 return P})();
function playOf(k,adult){return PLAY[adult&&PLAY[k+'A']?k+'A':k]}
if(typeof module!=='undefined')module.exports={PLAY:PLAY};
