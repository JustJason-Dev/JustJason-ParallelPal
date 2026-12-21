// Original vector furnishings, rendered without external assets.
function furniture(a,b,t,p){const R=(dx,dy,w,h,c,r=5)=>{let d=decor();let map={'#936f65':d.wood,'#b9907e':d.wood,'#76576b':d.wood,'#d5ae91':d.wood,'#8e91c5':d.fabric,'#b6a4c9':d.fabric,'#f1dfc5':d.counter,'#f1eee7':d.appliance,'#8e91c5':d.bedColor};let col=map[c]||c;rect(a+dx,b+dy,w,h,col,d.roomStyle==='Modern'?Math.min(r,3):d.roomStyle==='Retro'?Math.max(r,10):r);if(w>35&&h>20){line(a+dx+5,b+dy+3,a+dx+w-5,b+dy+3,'#ffffff55',2);line(a+dx+5,b+dy+h-3,a+dx+w-5,b+dy+h-3,'#00000022',2);if(map[c]===d.wood&&d.roomStyle==='Classic') {ctx.strokeStyle='#ffffff44';ctx.lineWidth=2;ctx.strokeRect(a+dx+7,b+dy+7,w-14,h-14)}if(map[c]===d.wood&&d.roomStyle==='Cozy cottage')for(let k=12;k<w-5;k+=16)line(a+dx+k,b+dy+5,a+dx+k,b+dy+h-5,'#00000015',1)}}, C=(dx,dy,r,c)=>circle(a+dx,b+dy,r,c), L=(x,y,u,v,c,w)=>line(a+x,b+y,a+u,b+v,c,w);t=t.toLowerCase();
if(/floor|sweep|mop|vacuum|rake/.test(t)){R(-92,-92,184,88,'#b6a4c9',14);for(let i=0;i<6;i++)L(-80,-80+i*12,80,-80+i*12,'#d9cbe7',2);}
else if(/bed|sofa|rest/.test(t)){R(-85,-110,170,105,'#76576b');R(-80,-105,160,96,'#e9d7bd');R(-73,-100,65,27,'#fff6e9');R(8,-100,65,27,'#fff6e9');R(-78,-69,156,58,'#8e91c5');if(p<1)R(-70+35*p,-58,65*(1-p),34,'#b7a1d5');}
else if(/washer|dry/.test(t)){R(-52,-120,104,114,'#f1eee7');C(0,-59,35,'#657d91');C(0,-59,27,'#a8d3dc');C(30,-105,6,'#9d789d');}
else if(/toilet/.test(t)){R(-35,-115,70,45,'#fff9ee');C(0,-48,40,'#fff9ee');C(0,-48,25,'#a8cbd1');R(-19,-22,38,18,'#fff9ee');}
else if(/shower/.test(t)){R(-65,-122,130,118,'#b3d7dd');for(let i=0;i<5;i++)L(-60+i*30,-120,-60+i*30,-8,'#e4f4f4',2);L(42,-110,42,-77,'#657785',5);L(42,-110,12,-110,'#657785',5);}
else if(/plant|weed|water|flower/.test(t)){R(-90,-90,180,85,'#927257');for(let i=0;i<5;i++){let xx=-65+i*32;R(xx-10,-40,20,25,'#c67d58');L(xx,-40,xx,-75,'#527d53',4);C(xx-7,-65,10,'#79a66c');C(xx+7,-75,10,'#5f9565');}}
else if(/exercise|stretch|walk|squat/.test(t)){R(-85,-80,170,65,'#7ca7a2',14);R(-75,-75,150,4,'#b5d9cf');}
else {R(-90,-105,180,100,'#936f65');R(-94,-110,188,64,'#f1dfc5');for(let i=0;i<3;i++){R(-83+i*57,-40,52,31,'#b9907e');C(-57+i*57,-26,3,decor().metal);let ds=decor().cabinetStyle;if(ds==='Shaker') {ctx.strokeStyle='#ffffff55';ctx.strokeRect(a-79+i*57,b-36,44,23)}if(ds==='Slatted')for(let k=0;k<4;k++)L(-77+i*57+k*10,-36,-77+i*57+k*10,-13,'#00000033',1);if(ds==='Glass')R(-79+i*57,-36,44,15,'#b8d5d9',2);}
if(/dish|sink|bowl/.test(t)){R(-65,-100,130,47,'#809da6');R(-58,-94,116,35,'#adc8cb');L(0,-109,0,-91,'#657785',5);L(0,-109,17,-109,'#657785',5);}
else if(/stove/.test(t)){R(-70,-104,140,53,'#555965');for(let i=0;i<4;i++)C(-45+i*30,-78,11,'#30343d');}
else if(/computer|type/.test(t)){R(-48,-132,96,62,'#45485f');R(-42,-126,84,49,'#9dc6d6');R(-12,-70,24,13,'#45485f');R(-45,-56,90,8,'#77778b');}
else if(/mirror/.test(t)){R(-45,-145,90,80,'#8c789b');R(-39,-139,78,68,'#c0dce3');}
else if(/drawer|closet|grocer|away|shelves/.test(t)){R(-78,-140,156,87,'#b9907e');for(let i=0;i<3;i++){R(-73,-135+i*27,146,24,'#d5ae91');C(0,-123+i*27,4,'#654c4d');}}
else {R(-45,-93,90,33,'#f9f4e8');L(0,-92,0,-61,'#c8b5aa',2);}}
let n=Math.ceil(Number($('clutter').value)*(1-p));for(let i=0;i<n;i++){let dx=-70+(i%5)*32,dy=-43+Math.floor(i/5)*15;if(/dish|sink/.test(t)){C(dx,dy,10,'#f9e8d2');C(dx,dy,6,'#b99878');}else if(/floor|mop|sweep|vacuum/.test(t)){C(dx,dy,5,'#92715e');C(dx+5,dy+4,3,'#a78b70');}else {R(dx-8,dy-5,20,12,['#d58b85','#8d83ba','#79a69c'][i%3],3);}}
if(p>=1){text('✦',a+77,b-92,24,'#fff9dc');}text(jobs.find(j=>j.p<1)?.t.toLowerCase()===t?'• '+t:t,a,b+16,13);}
