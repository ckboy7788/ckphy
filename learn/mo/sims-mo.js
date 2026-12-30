// 動量與角動量（mo）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。動量、角動量綠，速度藍，力、衝量、力矩紫
const HM={p:'x',v:'v',a:'a',F:'f',J:'f',L:'x',T:'f'};
const guy=(x,y,k=1,f=1)=>`<g transform="translate(${x.toFixed(1)} ${y}) scale(${k*f} ${k})" class="gl" stroke-linecap="round"><circle cy="-47" r="6"/><path d="M0 -40V-20M0 -20L-7 0M0 -20L7 0M0 -36L13 -33M0 -34L12 -28"/></g>`;
const cart=(x,y,w,h,c)=>`<rect x="${x.toFixed(1)}" y="${y-h-8}" width="${w.toFixed(1)}" height="${h}" rx="4" class="${c} cargo"/>`+[.22,.78].map(k=>ball((x+w*k).toFixed(1),y-7,7,'dkf')).join('');
const bar=(x,y,w,h,c,o=.3)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" style="fill:var(--${c});opacity:${o}"/>`;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
// 橢圓軌道與夜空，和 gr/sims-gr.js 相同
let NC=0;
const STR=[[14,20],[52,64],[96,14],[140,48],[208,18],[262,40],[312,16],[344,70],[22,130],[70,190],[334,140],[300,205],[118,226],[230,232],[348,240],[36,250],[160,12],[284,120]];
const kep=(M,e)=>{let E=M;for(let i=0;i<12;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E};
const ell=(cx,cy,a,b,c='orb')=>`<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" class="${c}"/>`;
const night=(h,g)=>{const id='ng'+(NC=(NC+1)%4000);return`<clipPath id="${id}"><rect x="0" y="0" width="360" height="${h}" rx="10"/></clipPath><g class="ngt" clip-path="url(#${id})"><rect x="0" y="0" width="360" height="${h}" class="nsky"/>${STR.filter(p=>p[1]<h).map(([x,y],i)=>ball(x,y,i%3?.8:1.3,'star')).join('')}${g}</g>`};
const earth=(x,y,R,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${R/20})"><circle r="20" class="ea"/><path d="M-15 -9q6 -8 15 -7q3 6 -4 9q-3 4 -6 10q-6 -4 -5 -12zM4 3q8 -5 12 1q-1 10 -8 13q-6 -4 -4 -14zM-6 14q4 -2 6 2l-4 2z" class="land"/></g>`;
Object.assign(SIMS,{
mom:{side:1,cmp:1,still:1,hue:HM,h:190,ctl:[{k:'m',n:'質量 m',u:'kg',min:1,max:10,step:1,v:4},{k:'v',n:'速度 v',u:'m/s',min:-6,max:6,step:.5,v:4,fmt:x=>sg(x)+' m/s'}],
 draw(s){const p=s.m*s.v,w=26+s.m*3,x=180,y=118,d=s.v<0?-1:1,V=s.v*18,Q=p*2.4;
  let g=seg2(10,y,350,y,'gl')+cart(x-w/2,y,w,22+s.m*2.4,'b1');
  if(s.v)g+=arr(x,48,x+V,48,'v')+lab(x+V/2,36,'速度 {v}','v','middle')+arr(x,146,x+Q,146,'x')+lab(x+Q/2,172,'動量 {p}','x','middle');else g+=T(x,150,'靜止，動量是零','sm');
  return{svg:g+T(350,20,'向右為正','sm','end'),out:[['動量 p',sg(p)+' kg·m/s','\\vec{p}=m\\vec{v}']],say:!s.v?'速度是零，不管質量多大，動量都是零。':'動量的方向和速度相同，都是向'+(d>0?'右。':'左，所以是負的。')}}},
tri:{side:1,cmp:1,still:1,hue:HM,h:236,ctl:[{k:'q',n:'飛出方向改變的角度',u:'°',min:0,max:180,step:5,v:120},{k:'v',n:'飛出的速率 v₂',u:'m/s',min:20,max:40,step:5,v:30}],
 draw(s){const m=.15,k=22,O=[185,192],q=rad(s.q),A=[O[0]+4.5*k,O[1]],P=m*s.v*k,B=[O[0]+P*Math.cos(q),O[1]-P*Math.sin(q)],J=Math.hypot(A[0]-B[0],A[1]-B[1])/k,mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,flat=Math.abs(Math.sin(q))<.2;
  let g=seg2(20,O[1],340,O[1],'gl thin dash');
  const off=flat?12:0; // 三個箭頭幾乎在一直線上時，把衝量往下移開並排
  g+=arr(...O,...A,'x')+lab(O[0]+(flat?28:60),O[1]+(flat?-9:24),'{p|1}','x','middle')+arr(...O,...B,'x')+(flat?lab(q<1?B[0]+12:B[0]+16,B[1]-(q<1?22:12),'{p|2}','x','middle'):lab(B[0]+(q>PI/2?-10:10)*1,B[1]-6,'{p|2}','x',q>PI/2?'end':'start'));
  if(J>.15)g+=arr(A[0],A[1]+off*1.4,B[0],B[1]+off*1.4,'f')+(flat?lab(mx,O[1]+36,'衝量 {J}','f','middle'):lab(mx+12,my-6,'衝量 {J}','f'));
  if(!flat)g+=`<path d="M${O[0]+26} ${O[1]}A26 26 0 0 0 ${(O[0]+26*Math.cos(q)).toFixed(1)} ${(O[1]-26*Math.sin(q)).toFixed(1)}" class="gl thin"/>`;
  g+=ball(...O,4,'dk');return{svg:g,out:[['原來的動量 p₁','4.5 kg·m/s'],['後來的動量 p₂',f1(m*s.v,2)+' kg·m/s'],['衝量 J',f1(J,2)+' N·s','\\vec{J}=\\vec{p}_2-\\vec{p}_1']],say:s.q===180?'球沿原路飛回，兩個動量方向相反，相減後最大，需要的衝量最大。':s.q===0?'方向沒有改變，衝量只用來改變速率。'+(s.v===30?'速率也沒變，衝量是零。':''):'衝量從原來動量的尖端，指向後來動量的尖端。角度愈大，衝量愈大。'}}},
ftg:{side:1,cmp:1,still:1,hue:HM,h:226,ctl:[{k:'a',n:'0 到 4 秒的力 F₁',u:'N',min:2,max:12,step:1,v:8},{k:'b',n:'4 到 8 秒的力 F₂',u:'N',min:-12,max:12,step:1,v:4,fmt:x=>sg(x,0)+' N'}],
 draw(s){const x0=50,w=34,y=118,k=6.6,X=t=>x0+t*w,Y=f=>y-f*k,J1=4*s.a,J2=4*s.b,J=J1+J2;
  let g=bar(X(0),Y(s.a),4*w,s.a*k,'f')+bar(X(4),s.b>0?Y(s.b):y,4*w,Math.abs(s.b)*k,s.b<0?'a':'f');
  g+=arr(x0,206,x0,14,'dkl')+arr(x0,y,346,y,'dkl')+T(x0+10,20,'F（N）','sm','start')+T(350,y-8,'t（s）','sm','end')+[4,8].map(t=>seg2(X(t),y-4,X(t),y+4,'gl thin')).join('')+T(X(4)+(s.b<0?-8:8),y+16,'4','sm')+T(X(8)+8,y+16,'8','sm')+[-12,-6,6,12].map(f=>seg2(x0-4,Y(f),x0,Y(f),'gl thin')+T(x0-8,Y(f)+4,sg(f,0),'sm','end')).join('');
  g+=`<path d="M${X(0)} ${Y(s.a)}H${X(4)}V${Y(s.b)}H${X(8)}" class="ln f"/>`;
  g+=T(X(2),s.a<4?Y(s.a)-8:Y(s.a/2)+5,'面積 '+J1,'bd')+(s.b?T(X(6),Math.abs(s.b)<4?(s.b>0?Y(s.b)-(s.b>1?8:14):Y(s.b)+(s.b<-2?20:30)):Y(s.b/2)+5,'面積 '+sg(J2,0),'bd'):'');
  return{svg:g,out:[['4 秒末的速度',f1(J1/4)+' m/s'],['8 秒末的速度',sg(J/4)+' m/s'],['總衝量 J',sg(J,0)+' N·s','J=mv-0']],say:J===0?'正的面積和負的面積剛好抵消，總衝量是零，物體最後靜止。':s.b<0?(J<0?'負的面積比較大，物體先向前加速，再減速，最後反方向運動。':'後半段的力和運動方向相反，速度變小，但是還沒有減到零。'):s.b===0?'後半段沒有受力，速度維持不變。':'兩段的面積都是正的，速度一直增加。'}}},
cush:{side:1,cmp:1,still:1,hue:HM,h:220,ctl:[{k:'t',n:'停下來的時間 Δt',u:'毫秒',min:10,max:80,step:5,v:40}],
 draw(s){const x0=44,y=184,X=t=>x0+t*3.6,k=4,cv=(t,c)=>{const pk=.24/(t/1000)*PI/2;let d='';for(let i=0;i<=40;i++)d+=(i?'L':'M')+X(t*i/40).toFixed(1)+' '+(y-k*pk*Math.sin(PI*i/40)).toFixed(1);return d},F=240/s.t,near=s.t<=10;
  let g=near?'':`<path d="${cv(10)}" class="gl thin"/>`+T(X(5)+22,48,'10 毫秒停止','sm','start');
  g+=`<path d="${cv(s.t)}z" style="fill:var(--f);opacity:.25"/><path d="${cv(s.t)}" class="ln f"/>`+seg2(X(0),y-F*k,X(s.t),y-F*k,'gl dash')+seg2(X(s.t),y-F*k,X(s.t),y,'gl dash')+(s.t>45?mk(X(s.t/2),y-F*k*PI/2-9,'平均作用力 '+f1(F)+' N','lb f','middle'):mk(Math.max(X(s.t)+8,X(10)+14),y-F*k+5,'平均作用力 '+f1(F)+' N','lb f'));
  g+=arr(x0,y,x0,14,'dkl')+arr(x0,y,350,y,'dkl')+T(x0+9,18,'力 F','cf','start')+T(350,y+20,'時間 t（毫秒）','sm','end')+[20,40,60,80].slice(0,2).map(t=>T(X(t),y+18,t,'sm')+seg2(X(t),y,X(t),y+5,'gl thin')).join('')+[20,40].map(f=>T(x0-7,y-f*k+4,f,'sm','end')+seg2(x0-4,y-f*k,x0,y-f*k,'gl thin')).join('');
  return{svg:g,out:[['動量變化量的大小','0.24 kg·m/s'],['平均作用力 F',f1(F)+' N','F=\\frac{\\Delta p}{\\Delta t}']],say:near?'時間很短，力就很大。把時間加長看看。':`停下來的時間變成 ${f1(s.t/10)} 倍，平均作用力就變成 ${f1(s.t/10)} 分之一，曲線下的面積不變。`}}},
push:{side:1,cmp:1,hue:HM,h:214,on(k,s){s.c=0},ctl:[{k:'a',n:'甲的質量 m甲',u:'kg',min:40,max:80,step:5,v:60},{k:'b',n:'乙的質量 m乙',u:'kg',min:40,max:80,step:5,v:60}],
 step(s,dt){s.c=(s.c||0)+dt*.7;if(s.c>2.5)s.c=0},
 draw(s){const c=s.c??1.6,t=Math.max(0,Math.min(c-.6,1.7)),P=18,va=120/s.a,vb=120/s.b,y=140,xa=164-va*t*P,xb=196+vb*t*P,go=c>.6;
  let g=`<rect x="0" y="${y}" width="360" height="74" rx="8" class="sky"/>`+seg2(0,y,360,y,'gl thin')+guy(xa,y,.7+s.a/200)+guy(xb,y,.7+s.b/200,-1);
  g+=T(xa,y+16,'甲','bd')+T(xb,y+16,'乙','bd');
  if(go)g+=arr(xa,62,xa-va*15,62,'v')+lab(xa-va*7,50,'{v|甲}','v','middle')+arr(xb,62,xb+vb*15,62,'v')+lab(xb+vb*7,50,'{v|乙}','v','middle')+arr(xa,172,xa-48,172,'x')+lab(xa-24,194,'{p|甲}','x','middle')+arr(xb,172,xb+48,172,'x')+lab(xb+24,194,'{p|乙}','x','middle');else g+=T(180,40,'互相推對方，推力大小相等','sm');
  return{svg:g,out:[['甲的速度',(go?'−'+f1(va,2):'0')+' m/s'],['乙的速度',(go?f1(vb,2):'0')+' m/s'],['甲、乙的動量',go?'−120、+120 kg·m/s':'0、0'],['總動量','0 kg·m/s']],say:s.a===s.b?'質量相同，兩個人的動量大小相等，速率也相等。':'兩個人的動量大小還是相等，質量比較小的'+(s.a<s.b?'甲':'乙')+'速率比較大。'}}},
stick:{side:1,cmp:1,hue:HM,h:236,on(k,s){s.c=0},ctl:[{k:'v',n:'甲車撞前的速率 v₁',u:'m/s',min:1,max:6,step:.5,v:4},{k:'m',n:'乙車的質量 m₂',u:'kg',min:1,max:6,step:.5,v:2}],
 step(s,dt){s.c=(s.c||0)+dt*.7;if(s.c>3)s.c=0},
 draw(s){const c=s.c??1.8,P=13,m1=2,V=m1*s.v/(m1+s.m),y=96,w1=46,w2=34+s.m*5,hit=c>=1,t=hit?Math.min(c-1,1.6):c-1,x1=(hit?84+V*t*P:84+s.v*t*P),x2=hit?x1+w1:130,p=m1*s.v,k=20;
  let g=seg2(6,y,354,y,'gl')+cart(x1,y,w1,30,'b1')+cart(x2,y,w2,24+s.m*2,'b2')+T(x1+w1/2,y-18,'甲','bd')+T(x2+w2/2,y-18,'乙','bd');
  const v=hit?V:s.v;g+=arr(x1+w1/2,34,x1+w1/2+v*14,34,'v')+lab(x1+w1/2+v*7,22,hit?'{v}':'{v|1}','v','middle');
  const row=(Y,n,a,b,on)=>T(8,Y+17,n,'bd','start')+`<g opacity="${on?1:.3}">`+bar(62,Y,a*k,26,'x',.75)+(b?`<rect x="${62+a*k}" y="${Y}" width="${b*k}" height="26" class="b2"/>`:'')+'</g>'+seg2(62+(a+b)*k,Y-4,62+(a+b)*k,Y+30,'gl thin');
  g+=T(8,128,'水平方向的動量','sm','start')+row(142,'撞前',p,0,!hit)+row(186,'撞後',m1*V,s.m*V,hit)+T(62,228,'綠色是甲車，黃色是乙車','sm','start');
  return{svg:g,out:[['撞前的總動量',f1(p)+' kg·m/s'],['撞後的速率 v',f1(V,2)+' m/s','v=\\frac{m_1v_1}{m_1+m_2}'],['撞後的總動量',f1(p)+' kg·m/s']],say:'甲車把一部分動量傳給乙車，兩條長度相同，總動量不變。乙車愈重，撞後就愈慢。'}}},
drop:{side:1,cmp:1,hue:HM,h:214,seg:{k:'o',v:'i',o:[['i','沙落進車裡'],['l','沙從車底漏出']]},ctl:[{k:'m',n:'落入或漏出的沙',u:'kg',min:0,max:4,step:.5,v:2}],
 step(s,dt){s.c=(s.c||0)+dt*(s.o==='i'?12/(4+s.m):3);s.d=(s.d||0)+dt},
 draw(s){const I=s.o==='i',M=I?4+s.m:8-s.m,V=I?12/M:3,sx=-(s.c||0)*22%60,y=170,h=I?s.m*7:28-s.m*7,d=(s.d||0)*70;
  let g=seg2(0,y,360,y,'gl')+[...Array(8)].map((_,i)=>seg2(i*60+sx,y+6,i*60+sx+26,y+6,'gl thin')).join('');
  g+=`<rect x="124" y="${y-16-h}" width="92" height="${h}" fill="#d9a441"/>`+`<path d="M120 ${y-58}V${y-14}H220V${y-58}" class="gl" style="stroke-width:4"/>`+ball(142,y-7,7,'dkf')+ball(198,y-7,7,'dkf');
  if(I)g+=`<path d="M146 14H194L176 44H164z" class="dkf"/>`+[...Array(6)].map((_,i)=>{const Y=46+(i*11+d)%Math.max(8,y-64-h);return ball(170+i*3%7-3,Y.toFixed(1),2.2,'gdot').replace('class="gdot"','fill="#d9a441"')}).join('');
  else if(s.m<4)g+=[...Array(5)].map((_,i)=>ball(170+i*3%7-3,(y-12+(i*3+d)%13).toFixed(1),2.2,'').replace('class=""','fill="#d9a441"')).join('');
  g+=arr(226,130,226+V*26,130,'v')+lab(226+V*13,118,'{v}','v','middle')+T(8,206,'車子一直往右前進，畫面跟著車子移動','sm','start');
  return{svg:g,out:[['車和車內沙的質量',f1(M)+' kg'],['車速 v',f1(V,2)+' m/s'],['車和車內沙的動量',f1(M*V)+' kg·m/s']],say:I?(s.m?'車和沙的總動量不變，質量變大，所以車速變慢。':'還沒有沙落下，車速是 3.0 m/s。'):(s.m?'漏出的沙帶著原來的速度離開，車上剩下的動量變小，但是車速不變。':'還沒有沙漏出，車速是 3.0 m/s。')}}},
cm2:{side:1,cmp:1,still:1,hue:HM,h:190,ctl:[{k:'a',n:'左邊的質量 m₁',u:'kg',min:1,max:8,step:1,v:4},{k:'b',n:'右邊的質量 m₂',u:'kg',min:1,max:8,step:1,v:2}],
 draw(s){const x0=46,x1=314,y=62,d1=6*s.b/(s.a+s.b),d2=6-d1,X=x0+(x1-x0)*d1/6,r=m=>9+m*2.1;
  let g=seg2(x0,y,x1,y,'gl')+`<path d="M${X} ${y+2}l-15 34h30z" class="b2"/>`+ball(x0,y,r(s.a),'b1')+ball(x1,y,r(s.b),'b1')+T(x0,24,'m₁','bd')+T(x1,24,'m₂','bd');
  g+=seg2(x0,92,x0,150,'gl thin dash')+seg2(x1,92,x1,150,'gl thin dash')+seg2(X,100,X,150,'gl thin dash');const D=(a,b,t)=>{const m=(a+b)/2;return arr(m,140,a,140,'dkl')+arr(m,140,b,140,'dkl')+T(m,t==='d₁'?162:162,t,'bd')};
  g+=D(x0,X,'d₁')+D(X,x1,'d₂')+T(X,184,'質心','bd');
  return{svg:g,out:[['距離 d₁',f1(d1,2)+' m'],['距離 d₂',f1(d2,2)+' m'],['m₁d₁ 和 m₂d₂','都是 '+f1(s.a*d1,1)+' kg·m','m_1d_1=m_2d_2']],say:s.a===s.b?'質量相同，質心在正中央。':'質心比較靠近質量大的那一邊。'}}},
boom:{side:1,cmp:1,hue:HM,h:228,on(k,s){s.c=0},ctl:[{k:'a',n:'A 占全部質量的比例',u:'%',min:30,max:70,step:10,v:30},{k:'u',n:'爆炸後 A、B 的相對速率',u:'m/s',min:0,max:8,step:1,v:6}],
 step(s,dt){s.c=(s.c||0)+dt*1.1;if(s.c>7.2)s.c=0},
 draw(s){const T0=3,k=3.25,c=s.c??4.8,t=Math.min(c,6),vx=40/3,x0=24,y0=194,f=s.a/100,H=4.9*9,X=x=>x0+x*k,Y=q=>y0-(H-4.9*(q-3)**2)*k,xc=vx*t,e=Math.max(0,t-T0),xa=xc+s.u*(1-f)*e,xb=xc-s.u*f*e;
  const path=(g,a,b)=>{let d='';for(let i=0;i<=30;i++){const q=a+(b-a)*i/30;d+=(i?'L':'M')+X(g(q)).toFixed(1)+' '+Y(q).toFixed(1)}return d};
  let g=seg2(6,y0,354,y0,'gl')+`<path d="${path(q=>vx*q,0,6)}" class="gl dash"/>`;
  if(e>0&&s.u)g+=`<path d="${path(q=>vx*q+s.u*(1-f)*(q-3),3,t)}" class="gl thin"/><path d="${path(q=>vx*q-s.u*f*(q-3),3,t)}" class="gl thin"/>`;
  if(e>0&&e<.35&&s.u)g+=`<circle cx="${X(40)}" cy="${Y(3)}" r="${(10+e*60).toFixed(0)}" class="ring"/>`;
  const r=q=>5+q*8;g+=seg2(X(xa),Y(t),X(xb),Y(t),'gl thin');
  if(e>0&&s.u)g+=ball(X(xa),Y(t),r(f),'b1')+ball(X(xb),Y(t),r(1-f),'ea');else g+=ball(X(xc),Y(t),11,'b1');
  g+=ball(X(xc),Y(t),4.5,'').replace('class=""','style="fill:var(--net);stroke:var(--paper,#fff)"');
  if(e>.6&&s.u>1)g+=T(X(xa)+r(f)+4,Y(t)-10,'A','bd','start')+T(X(xb)-r(1-f)-4,Y(t)-10,'B','bd','end');
  g+=T(X(0),y0+20,'0','sm')+T(X(80),y0+20,'80 m（質心）','sm')+T(X(40),22,'最高點爆炸','sm');
  return{svg:g,out:[['A 的落點',f1(80+s.u*(1-f)*3)+' m'],['B 的落點',f1(80-s.u*f*3)+' m'],['質心的落點','80.0 m','x_C=\\frac{m_1x_1+m_2x_2}{m_1+m_2}']],say:s.u?'爆炸力是內力。A、B 往兩邊分開，質心仍然沿著虛線前進。':'沒有爆炸，整個砲彈沿著虛線前進。'}}},
walk:{side:1,cmp:1,still:1,hue:HM,h:206,ctl:[{k:'s',n:'人在船上走的距離',u:'m',min:0,max:4,step:.1,v:2.5},{k:'M',n:'船的質量 M',u:'kg',min:50,max:300,step:25,v:150}],
 draw(s){const k=52,m=50,d=m*s.s/(m+s.M),x0=128,X=x0-d*k,y=128,px=X+s.s*k,xc=x0+s.M*2/(m+s.M)*k,L=4*k,hull=(x,c)=>`<path d="M${x-12} ${y}H${x+L+12}L${x+L-12} ${y+26}H${x+12}z" ${c}/>`;
  let g=`<rect x="0" y="${y+14}" width="360" height="64" class="sky"/>`+hull(x0,'class="gl thin dash" style="fill:none"')+hull(X,'fill="#a9713f"')+guy(px,y,1.15);
  g+=seg2(xc,30,xc,y+44,'ln r thin dash')+lab(xc,24,'質心','r','middle');
  if(d*k>5)g+=arr(x0,y+50,X,y+50,'x')+T((x0+X)/2,y+70,'船的位移','cx');if(px-x0>8)g+=arr(x0,y-72,px,y-72,'x')+(px-x0>70?T(Math.max(x0-6,40),y-68,'人的位移','cx','end'):T(x0-6,y-68,'人的位移','cx','end'));
  return{svg:g,out:[['船相對於岸邊的位移',f1(d,2)+' m，向左'],['人相對於岸邊的位移',f1(s.s-d,2)+' m，向右'],['質量乘以位移的大小','都是 '+f1(s.M*d,0)+' kg·m']],say:s.s?'人往右走，船就往左退，質心一直在同一個位置。'+(s.M>=250?'船很重，所以退得很少。':s.M===50?'人和船一樣重，兩者的位移大小相等。':''):'人還沒有開始走。人的質量是 50 kg，船長 4.0 m。'}}},
lin:{side:1,cmp:1,hue:HM,h:222,ctl:[{k:'x',n:'質點的位置',u:'m',min:-6,max:6,step:.1,v:4,live:1,fmt:x=>sg(x)+' m'},{k:'d',n:'O 到運動直線的垂直距離',u:'m',min:1,max:5,step:.5,v:3}],
 step(s,dt){s.x=+(s.x+dt*2.4).toFixed(3);if(s.x>6)s.x=-6},
 draw(s){const k=23,ox=170,oy=182,px=ox+s.x*k,py=oy-s.d*k,r=Math.hypot(s.x,s.d),q=Math.atan2(s.d,s.x),u=[Math.cos(q),-Math.sin(q)];
  let g=seg2(8,py,352,py,'gl thin dash')+seg2(ox,oy,ox,py,'gl dash')+`<path d="M${ox} ${py+8}h8v-8" class="gl thin"/>`+arr(ox,oy,px,py,'dkl');
  g+=seg2(px,py,px+u[0]*34,py+u[1]*34,'gl thin dash')+`<path d="M${px+22} ${py}A22 22 0 0 0 ${(px+22*u[0]).toFixed(1)} ${(py+22*u[1]).toFixed(1)}" class="gl thin"/>`+T(px+33*Math.cos(q/2),py-33*Math.sin(q/2)+4,'θ','sm');
  const far=Math.abs(s.x)>1.6;g+=T(far?ox+(s.x>0?-8:8):ox-(s.x>0?8:-8),(oy+py)/2+5,'r⊥','bd',s.x>0?'end':'start')+(far?T(ox+s.x*k*.5+(s.x>0?12:-12),oy-s.d*k*.5+16,'r','bd'):'');
  g+=arr(px,py,px+48,py,'v')+lab(px+40,py+19,'{v}','v','middle')+ball(px,py,7,'b1')+ball(ox,oy,4,'dk')+T(ox,oy+20,'O','bd');
  return{svg:g,out:[['距離 r 和夾角 θ',f1(r)+' m，'+f1(q*180/PI,0)+'°'],['垂直距離 r⊥',f1(s.d)+' m','r_{\\perp}=r\\sin\\theta'],['角動量 L',f1(6*s.d)+' kg·m²/s','L=mvr_{\\perp}']],say:'質量 2.0 kg，速率 3.0 m/s。r 和 θ 一直改變，但是垂直距離不變，所以角動量不變。'}}},
swg:{side:1,cmp:1,still:1,hue:HM,h:262,ctl:[{k:'q',n:'從水平位置往下擺的角度',u:'°',min:0,max:90,step:1,v:35}],
 draw(s){const q=rad(s.q),v=Math.sqrt(19.6*Math.sin(q)),ox=90,oy=44,R=150,x=ox+R*Math.cos(q),y=oy+R*Math.sin(q),tq=9.8*Math.cos(q);
  let g=seg2(64,oy-10,102,oy-10,'gl')+seg2(ox,oy-10,ox,oy,'gl')+`<path d="M${ox+R} ${oy}A${R} ${R} 0 0 1 ${ox} ${oy+R}" class="ring"/>`+seg2(ox,oy,x,y,'gl');
  if(x-ox>8)g+=seg2(ox,oy,x,oy,'gl dash')+seg2(x,oy,x,y,'gl thin dash')+(x-ox>64?T((ox+x)/2,oy-14,'力臂','sm'):'');
  g+=arr(x,y,x,y+50,'f')+lab(x+8,y+48,'重力 {mg}','f');if(v>.3)g+=arr(x,y,x-Math.sin(q)*v*13,y+Math.cos(q)*v*13,'v')+lab(x-Math.sin(q)*v*13-8,y+Math.cos(q)*v*13+(s.q>80?-10:4),'{v}','v','end');
  g+=ball(x,y,9,'b1')+ball(ox,oy,4,'dk')+T(ox-12,oy+5,'O','bd','end');
  return{svg:g,out:[['速率 v',f1(v,2)+' m/s'],['重力的力矩 τ',f1(tq,1)+' N·m','\\tau=mg\\ell\\cos\\theta'],['角動量 L',f1(v,2)+' kg·m²/s','L=mv\\ell']],say:!s.q?'剛放手時，角動量是零，但是力臂最長，力矩最大，角動量增加得最快。':s.q===90?'到達最低點，力矩是零，角動量最大，這一瞬間不再增加。':'力臂愈來愈短，力矩愈來愈小。角動量還在增加，只是增加得愈來愈慢。'}}},
pull:{side:1,cmp:1,hue:HM,h:250,ctl:[{k:'r',n:'圓的半徑 r',u:'m',min:.5,max:1,step:.05,v:1}],
 step(s,dt){s.ph+=dt*1.1/(s.r*s.r)},
 draw(s){const cx=180,cy=126,R=s.r*98,x=cx+R*Math.cos(s.ph),y=cy-R*Math.sin(s.ph),v=2/s.r,w=2/(s.r*s.r),F=.5*v*v/s.r,V=[x-Math.sin(s.ph)*v*17,y-Math.cos(s.ph)*v*17],f=16+F*1.5;
  let g=`<rect x="24" y="4" width="312" height="242" rx="10" class="plate"/>`+ball(cx,cy,98,'ring pale')+ball(cx,cy,R.toFixed(1),'ring')+seg2(cx,cy,x,y,'gl')+arr(x,y,x-Math.cos(s.ph)*f,y+Math.sin(s.ph)*f,'f')+arr(x,y,...V,'v')+ball(cx,cy,5,'dkf')+ball(x,y,8,'b1');
  g+=mk(32,24,'速度 {v}','lb v')+mk(32,44,'張力 {T}','lb f')+T(328,24,'從上往下看','sm','end');
  return{svg:g,out:[['速率 v',f1(v,2)+' m/s','r_1v_1=r_2v_2'],['角速度 ω',f1(w,2)+' rad/s','r_1^2\\omega_1=r_2^2\\omega_2'],['張力 T',f1(F,1)+' N','T=\\frac{mv^2}{r}'],['角動量 L','1.00 kg·m²/s']],say:s.r===1?'半徑 1.0 m 時，速率是 2.00 m/s，角速度是 2.00 rad/s。把半徑縮短看看。':`半徑變成 ${f1(s.r,2)} 倍，速率變成 ${f1(1/s.r,2)} 倍，角速度變成 ${f1(1/s.r/s.r,2)} 倍，角動量不變。`}}},
kpl:{side:1,cmp:1,hue:HM,h:250,ctl:[{k:'e',n:'離心率（0 是圓）',u:'',min:0,max:.6,step:.1,v:.5}],
 step(s,dt){s.ph+=dt*2*PI/9},
 draw(s){const a=104,b=a*Math.sqrt(1-s.e**2),cx=180,cy=126,S=[cx-a*s.e,cy],P=M=>{const E=kep(M,s.e);return[cx-a*Math.cos(E),cy+b*Math.sin(E),1-s.e*Math.cos(E)]},sec=(m0,m1,c)=>{let d=`M${S[0]} ${S[1]}`;for(let i=0;i<=16;i++){const p=P(m0+(m1-m0)*i/16);d+=`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`}return`<path d="${d}z" class="${c}"/>`},w=PI/12,M=s.ph,p=P(M),q=P(M+.002),l=Math.hypot(q[0]-p[0],q[1]-p[1]),v=Math.sqrt(2/p[2]-1);
  let g=ell(cx,cy,a,b)+sec(-w,w,'swq')+sec(PI-w,PI+w,'swq')+sec(M-2*w,M,'swp')+seg2(...S,p[0],p[1],'gl thin')+ball(...S,11,'sunb')+T(S[0],S[1]+29,'太陽','sm')+arr(p[0],p[1],p[0]+(q[0]-p[0])/l*40*v,p[1]+(q[1]-p[1])/l*40*v,'v')+earth(p[0],p[1],8);
  if(s.e)g+=T(cx-a-8,cy+5,'近日點','sm','end')+T(cx+a+8,cy+5,'遠日點','sm','start');g+=mk(14,24,'速度 {v}','lb v');
  return{svg:night(250,g),out:[['現在的距離 r',f1(p[2],2)+' AU'],['現在的速率 v',f1(29.8*v,1)+' km/s'],['近日點、遠日點的距離',f1(1-s.e,1)+'、'+f1(1+s.e,1)+' AU'],['近日點、遠日點的速率',f1(29.8*Math.sqrt((1+s.e)/(1-s.e)),1)+'、'+f1(29.8*Math.sqrt((1-s.e)/(1+s.e)),1)+' km/s','r_{\\text{近}}v_{\\text{近}}=r_{\\text{遠}}v_{\\text{遠}}']],say:s.e?'遠日點的距離是近日點的 '+f1((1+s.e)/(1-s.e),1)+' 倍，速率就是近日點的 '+f1((1+s.e)/(1-s.e),1)+' 分之一。':'軌道是圓時，距離不變，速率也不變。'}}}
});
