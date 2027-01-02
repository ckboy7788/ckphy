// 萬有引力（gr）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。力紫、速度藍、加速度與重力場紅、合力橘
const HG={v:'v',a:'a',g:'a',F:'f',W:'f'};
const sci=(x,n=1)=>{let e=Math.floor(Math.log10(x)),m=x/10**e;if(+m.toFixed(n)>=10){m/=10;e++}return m.toFixed(n)+'×10'+[...String(e)].map(c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')};
let NC=0;
// 初速換成圓軌道速率的倍數；7.9 km/s（取兩位有效數字）當作剛好是圓
const ORB=v=>Math.abs(v-7.9)<.01?1:v/7.92;
const STR=[[14,20],[52,64],[96,14],[140,48],[208,18],[262,40],[312,16],[344,70],[22,130],[70,190],[334,140],[300,205],[118,226],[230,232],[348,240],[36,250],[160,12],[284,120]];
const night=(h,g)=>{const id='ng'+(NC=(NC+1)%4000);return`<clipPath id="${id}"><rect x="0" y="0" width="360" height="${h}" rx="10"/></clipPath><g class="ngt" clip-path="url(#${id})"><rect x="0" y="0" width="360" height="${h}" class="nsky"/>${STR.filter(p=>p[1]<h).map(([x,y],i)=>ball(x,y,i%3?.8:1.3,'star')).join('')}${g}</g>`};
const earth=(x,y,R,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${R/20})"><circle r="20" class="ea"/><path d="M-15 -9q6 -8 15 -7q3 6 -4 9q-3 4 -6 10q-6 -4 -5 -12zM4 3q8 -5 12 1q-1 10 -8 13q-6 -4 -4 -14zM-6 14q4 -2 6 2l-4 2z" class="land"/></g>`;
const ell=(cx,cy,a,b,c='orb')=>`<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" class="${c}"/>`;
// 由平均近點角求離心近點角
const kep=(M,e)=>{let E=M;for(let i=0;i<12;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E};
const rows=(ys,l)=>ys.map((y,i)=>T(4,y,l[i],i?'':'bd','start')).join('');
const man=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" class="hum"><circle cx="0" cy="-47" r="6"/><path d="M0 -40V-20M0 -20L-7 0M0 -20L7 0M0 -36L-11 -26M0 -36L11 -26"/></g>`;
const apple=(x,y,k=1,r=0)=>`<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) rotate(${r.toFixed(1)}) scale(${k})"><path d="M0 -5C-3 -8 -9 -7 -9 0C-9 6 -4 10 0 8C4 10 9 6 9 0C9 -7 3 -8 0 -5z" class="apl"/><path d="M0 -5Q0 -9 2 -11" class="stm"/><path d="M1 -8Q5 -13 9 -10Q6 -6 1 -8z" class="land"/></g>`;
const sph=(cx,cy,R,t)=>(la,lo)=>{const b=rad(t),x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo);return[cx+R*x,cy-R*(y*Math.cos(b)-z*Math.sin(b)),y*Math.sin(b)+z*Math.cos(b)]};
// 球面上的線：看得到的一側畫實線，背面畫淡虛線
const lineG=(p,c,o=1)=>{let d=['',''],k=-1;p.forEach((q,i)=>{const h=q[2]<-.001?1:0,t=q[0].toFixed(1)+' '+q[1].toFixed(1);if(h!==k){if(i)d[h]+='M'+p[i-1][0].toFixed(1)+' '+p[i-1][1].toFixed(1)+'L'+t;else d[h]+='M'+t;k=h}else d[h]+='L'+t});return(d[1]?`<path d="${d[1]}" class="${c}" style="fill:none;stroke-dasharray:3 6;opacity:${o*.5}"/>`:'')+(d[0]?`<path d="${d[0]}" class="${c}" style="fill:none;opacity:${o}"/>`:'')};
Object.assign(SIMS,{
grav:{side:1,cmp:1,hue:HG,h:214,still:1,ctl:[{k:'m1',n:'甲的質量 m₁',u:'kg',min:100,max:300,step:50,v:200},{k:'m2',n:'乙的質量 m₂',u:'kg',min:100,max:300,step:50,v:200},{k:'r',n:'兩球心的距離 r',u:'m',min:1,max:3,step:.5,v:1}],
 draw(s){const F=6.67e-11*s.m1*s.m2/s.r**2,L0=150*s.m1*s.m2/s.r**2/9e4,L=Math.max(26,L0),x1=180-s.r*42,x2=180+s.r*42,y=94,R=m=>6+Math.cbrt(m/100)*6,p1=Math.max(66,x1+L/2-10),p2=Math.min(294,x2-L/2+10);
  const g=seg2(x1,y,x1,196)+seg2(x2,y,x2,196)+ball(x1,y,R(s.m1),'b2')+ball(x2,y,R(s.m2),'b1')+arr(x1,y-6,x1+L,y-6,'f')+arr(x2,y+6,x2-L,y+6,'f')+mk(p1,34,'乙吸引甲的力 {F}','lb f','middle')+mk(p2,160,'甲吸引乙的力 {F}','lb f','middle')+seg2(x1+L/2,41,x1+L/2,y-11,'gl thin')+seg2(x2-L/2,144,x2-L/2,y+11,'gl thin')+T(x1-R(s.m1)-5,y+5,'甲','bd','end')+T(x2+R(s.m2)+5,y+5,'乙','bd','start')+arr(180,190,x1,190,'dkl')+arr(180,190,x2,190,'dkl')+T(180,208,'距離 r');
  return{svg:g,out:[['引力 F',sci(F)+' N','F=\\frac{Gm_1m_2}{r^2}']],say:(s.m1===s.m2?'兩個力一樣大、方向相反，都指向對方。':(s.m1>s.m2?'甲':'乙')+'的質量比較大，但是兩個力還是一樣大、方向相反。')+(L0<26?'（箭頭太短，已放大畫出）':'')}}},
nul:{cmp:1,hue:HG,h:176,still:1,seg:{k:'k',v:4,o:[[1,'質量 1：1'],[4,'質量 4：1'],[9,'質量 9：1']]},on(k,s){},ctl:[{k:'x',n:'太空船離甲的球心 x',u:'格',min:3,max:9,step:.5,v:5}],
 draw(s){const u=26,x0=24,X=x0+s.x*u,k=+s.k,q=Math.sqrt(k),b=12*q/(1+q),f0=k/b**2,A=k/s.x**2/f0,B=1/(12-s.x)**2/f0,cap=v=>Math.min(74,32*v),y=76,n=B-A,zero=Math.abs(n)<.02;
  let g=[...Array(13)].map((_,i)=>seg2(x0+i*u,120,x0+i*u,i%3?125:129,'gl thin')+(i%3?'':T(x0+i*u,144,i,'sm'))).join('')+seg2(x0,120,x0+12*u,120,'gl thin');
  g+=ball(x0,y,k===1?13:k===4?17:21,'ju')+ball(x0+12*u,y,13,'mo')+T(x0,y-28,'甲','bd')+T(x0+12*u,y-22,'乙','bd');
  g+=`<path d="M${X} ${y-13}q8 8 7 20h-14q-1 -12 7 -20zM${X-7} ${y+3}l-6 9h26l-6 -9z" class="mo"/>`+arr(X,y-4,X-cap(A),y-4,'f')+arr(X,y-4,X+cap(B),y-4,'f');
  const la=Math.max(66,X-Math.max(22,cap(A)/2)),lb=Math.min(294,X+Math.max(22,cap(B)/2));g+=mk(la,y-24,'{F|甲}','lb f','middle')+mk(lb,y-24,'{F|乙}','lb f','middle');
  if(!zero)g+=net(X,y+28,X+Math.sign(n)*Math.max(18,cap(Math.abs(n))),y+28);
  g+=T(180,166,'離甲的球心的距離（格）','sm');
  return{svg:night(176,g),out:[['甲的引力是乙的幾倍',f1(k*(12-s.x)**2/s.x**2,2)+' 倍','\\frac{F_{\\text{甲}}}{F_{\\text{乙}}}=\\frac{M_{\\text{甲}}}{M_{\\text{乙}}}\\times\\frac{(12-x)^2}{x^2}'],['合力',zero?'零':n>0?'指向乙':'指向甲']],say:zero?'兩個引力一樣大、方向相反，合力是零。'+(k>1?'這個位置離質量大的甲比較遠。':''):'合力指向'+(n>0?'乙':'甲')+'。'+(Math.max(A,B)*32>74?'（太長的箭頭只畫一部分）':'')}}},
cav:{side:1,cmp:1,h:262,still:1,seg:{k:'b',v:'0',o:[['0','移開大球'],['1','放上大球']]},ctl:[{k:'M',n:'大球的質量 M',u:'kg',min:50,max:150,step:10,v:100},{k:'D',n:'鏡子到尺標的距離 D',u:'m',min:1,max:3,step:.5,v:2}],
 draw(s){const on=s.b==='1',q=on?rad(10*s.M/150):0,px=116,py=84,L=64,al=rad(34),Y=py+64+s.D*20,sx=t=>px+(Y-py)*Math.tan(al+t),c=Math.cos(q),z=Math.sin(q),e1=[px+L*c,py-L*z],e2=[px-L*c,py+L*z],S=[px-(Y-py)*Math.tan(al),Y];
  let g=(on?seg2(px-L-14,py,px+L+14,py):'')+(on?ball(px+L+3,py-46,20,'b2')+ball(px-L-3,py+46,20,'b2')+T(px+L+3,py-41,'大球','sm')+T(px-L-3,py+51,'大球','sm'):'')+seg2(...e1,...e2,'gl')+ball(...e1,8,'b1')+ball(...e2,8,'b1')+T(e1[0]+13,e1[1]+(on?30:5),'小球','sm','start');
  g+=`<path d="M${S[0]} ${S[1]}L${px} ${py}" class="beamr"/>`+(on?`<path d="M${px} ${py}L${sx(0)} ${Y}" class="gl dash"/>`:'')+`<path d="M${px} ${py}L${sx(2*q)} ${Y}" class="beamr"/>`+seg2(px-13*c,py+13*z,px+13*c,py-13*z,'gl').replace('/>',' style="stroke-width:6"/>')+T(px,py-15,'鏡子','sm');
  g+=`<circle cx="${S[0]}" cy="${S[1]}" r="8" class="glow"/>`+T(S[0]+12,S[1]+5,'光源','sm','start')+`<rect x="${px+44}" y="${Y}" width="${352-px-44}" height="7" class="road"/>`+[...Array(17)].map((_,i)=>seg2(px+48+i*11.5,Y,px+48+i*11.5,Y+7,'gl thin')).join('')+T(352,Y-8,'尺標','sm','end')+ball(sx(2*q),Y,5,'glow');
  if(on)g+=arr(sx(0),Y+20,sx(2*q),Y+20,'x')+T((sx(0)+sx(2*q))/2,Y+38,'光點移動 Δx','cx');
  const th=s.M*1e-5;return{svg:g,out:[['桿子轉過的角度 θ',on?f1(th*1e3,1)+'×10⁻³ rad':'0'],['光點移動的距離 Δx',on?f1(2*th*s.D*1e3,1)+' mm':'0','\\Delta x\\approx2\\theta D']],say:on?'大球吸引旁邊的小球，桿子轉動，反射光跟著偏。':'還沒放大球，桿子停在原來的位置。'}}},
gh:{side:1,cmp:1,hue:HG,h:252,still:1,ctl:[{k:'h',n:'離地面的高度 h',u:'R',min:0,max:6,step:.5,v:1}],
 draw(s){const u=40,x0=46,y=46,r=1+s.h,X=x0+r*u,g0=9.8/r/r,L=Math.max(12,74*g0/9.8),Y0=226,H=88,py=v=>Y0-H*v/9.8;let d='';for(let i=0;i<=120;i++){const q=1+i*.05;d+=(i?'L':'M')+(x0+q*u).toFixed(1)+' '+py(9.8/q/q).toFixed(1)}
  let g=earth(x0,y,40)+seg2(X,y,X,98)+seg2(X,134,X,Y0)+seg2(x0,y,x0,Y0)+arr(X,y,X-L,y,'f')+ball(X,y,7,'b2')+mk(X+(s.h>4?-6:12),y-14,'重力 {m g}','lb f',s.h>4?'end':'start')+ball(x0,y,3,'dk');
  g+=arr((x0+X)/2,95,x0,95,'dkl')+arr((x0+X)/2,95,X,95,'dkl')+T(Math.max(x0+42,(x0+X)/2),112,'離地心 r','','middle');
  g+=arr(x0,Y0,350,Y0,'dkl')+arr(x0,Y0,x0,122,'dkl')+[1,2,3,4,5,6,7].map(i=>seg2(x0+i*u,Y0,x0+i*u,Y0+5,'gl thin')+T(x0+i*u,Y0+19,(i>1?i:'')+'R','sm')).join('')+[[9.8,'9.8'],[4.9,'4.9']].map(a=>seg2(x0-4,py(a[0]),x0,py(a[0]),'gl thin')+T(x0-7,py(a[0])+5,a[1],'sm','end')).join('')+`<path d="${d}" class="ln a"/>`+seg2(x0,py(g0),X,py(g0))+ball(X,py(g0),6,'b1')+T(x0+8,130,'重力加速度 g（m/s²）','ca','start')+T(355,Y0+20,'r','bd','end');
  return{svg:g,out:[['離地心 r＝R＋h',f1(r,1)+' R'],['重力加速度 g',f1(g0,2)+' m/s²','g=\\frac{GM}{r^2}'],['60 kg 的人的重量 W',f1(60*g0,0)+' N','W=mg']],say:s.h?`離地心是 ${+r.toFixed(1)} 倍，重力加速度是地表的 1/${+(r*r).toFixed(2)}。`:'在地球表面，重力加速度是 9.8 m/s²。'}}},
// 地球內部的重力場（進階頁）：剖面圖的箭頭和下方的 g–r 圖共用同一條水平軸
ins:{side:1,cmp:1,hue:HG,h:300,still:1,ctl:[{k:'r',n:'離地心的距離 r',u:'R',min:0,max:3,step:.1,v:.5,pm:1}],
 draw(s){const c=[96,96],u=60,G=q=>q<=1?q:1/q/q,Y0=274,H=74,py=v=>Y0-H*v,r=s.r,X=c[0]+r*u,g0=G(r),L=g0<.01?0:Math.max(20,46*g0),inn=r<.999;
  let g=ball(...c,u,'ea').replace('/>',' style="opacity:.22"/>')+(r>.01?ball(...c,u*Math.min(1,r),'ea').replace('/>',' style="opacity:.5"/>'):'')+`<circle cx="${c[0]}" cy="${c[1]}" r="${u}" class="gl" style="fill:none"/>`;
  for(const[q,n,o]of[[.5,8,0],[1,8,PI/8],[1.45,8,0]])for(let i=0;i<n;i++){if(!o&&!i)continue;const a=o+i*2*PI/n,l=26*G(q),x=c[0]+q*u*Math.cos(a),y=c[1]-q*u*Math.sin(a);g+=arr(+x.toFixed(1),+y.toFixed(1),+(x-l*Math.cos(a)).toFixed(1),+(y+l*Math.sin(a)).toFixed(1),'a')}
  g+=seg2(X,c[1],X,Y0)+seg2(c[0]+u,c[1]+30,c[0]+u,Y0)+arr(X,c[1],X-L,c[1],'f')+ball(...c,3,'dk')+ball(X,c[1],6,'b2')+mk(352,24,'重力場 {g}','lb a','end')+mk(352,46,'重力 {m g}','lb f','end');
  let d=`M${c[0]} ${Y0}L${c[0]+u} ${py(1)}`;for(let i=1;i<=100;i++){const q=1+i*.031;d+='L'+(c[0]+q*u).toFixed(1)+' '+py(G(q)).toFixed(1)}
  g+=arr(c[0],Y0,350,Y0,'dkl')+arr(c[0],Y0,c[0],182,'dkl')+[1,2,3].map(i=>seg2(c[0]+i*u,Y0,c[0]+i*u,Y0+5,'gl thin')+T(c[0]+i*u,Y0+20,(i>1?i:'')+'R','sm')).join('')+T(c[0],Y0+20,'0','sm')+[[1,'9.8'],[.5,'4.9']].map(a=>seg2(c[0]-4,py(a[0]),c[0],py(a[0]),'gl thin')+T(c[0]-7,py(a[0])+5,a[1],'sm','end')).join('')+`<path d="${d}" class="ln a"/>`+seg2(c[0],py(g0),X,py(g0))+ball(X,py(g0),6,'b1')+T(c[0]+u+16,196,'重力加速度 g（m/s²）','ca','start')+T(352,Y0+20,'r','bd','end');
  return{svg:g,out:[['重力加速度 g',f1(9.8*g0,2)+' m/s²',inn?'g=g_0\\frac{r}{R}':'g=g_0\\frac{R^2}{r^2}'],['有引力的質量',(!inn?'100':r<.05?'0':f1(r**3*100,r<.3?1:0))+'%',inn?'\\frac{r^3}{R^3}':'']],say:r<.01?'在地心，四面八方的引力互相抵消，重力加速度是零。':inn?'在地球裡面，只有藍色的球有引力，外面那一層球殼的引力互相抵消。':r<1.01?'在地球表面，重力加速度最大。':'在地球外面，整個地球都有引力，離得愈遠，重力加速度愈小。'}}},
fld:{side:1,cmp:1,hue:HG,h:262,still:1,seg:{k:'m',v:2,o:[[0,'不放'],[1,'1 kg'],[2,'2 kg'],[4,'4 kg']]},ctl:[],
 draw(s){const c=[180,132],R=30,m=+s.m,g0=9.8/2.5**2;let g=[1.85,2.5,3.4].map(q=>`<circle cx="${c[0]}" cy="${c[1]}" r="${(q*R).toFixed(1)}" class="eqg"/>`).join('');for(const[q,n,o]of[[1.85,8,.39],[2.5,8,0],[3.4,16,.2]])for(let i=0;i<n;i++){const a=o+i*2*PI/n,l=84/q/q,x=c[0]+q*R*Math.cos(a)*1,y=c[1]-q*R*Math.sin(a);if(q===2.5&&i===0&&m)continue;g+=arr(x,y,x-l*Math.cos(a),y+l*Math.sin(a),'a')}
  const X=c[0]+2.5*R;g+=earth(...c,R)+mk(20,26,'重力場 {g}','lb a')+T(20,46,'虛線：等重力線','sm','start')+[[1.85,-1.57],[2.5,-1.18],[3.4,-1.57]].map(([q,a])=>T((c[0]+q*R*Math.cos(a)).toFixed(1),(c[1]-q*R*Math.sin(a)+4).toFixed(1),f1(9.8/q/q,2),'sm ca')).join('')+T(352,256,'圓上的數字是 g（N/kg）','sm','end');
  if(m){g+=ball(X,c[1],4+m*.8,'b2')+arr(X,c[1],X-12*m,c[1],'f')+seg2(X+3,c[1]-12,X+42,c[1]-44,'gl thin')+mk(X+30,c[1]-50,'重力 {W}','lb f')+T(X+14,c[1]+5,m+' kg','bd','start')}else g+=T(X+10,c[1]+5,'沒有物體','sm','start');
  return{svg:g,out:[['這個位置的重力場強度 g',f1(g0,2)+' N/kg','g=\\frac{GM}{r^2}'],['物體所受的重力 W',m?f1(m*g0,1)+' N':'沒有物體','W=mg'],['每 1 kg 所受的重力',m?f1(g0,2)+' N/kg':'　','\\frac{W}{m}']],say:m?'質量愈大，受到的重力愈大，但是每 1 kg 所受的重力不變。':'拿走物體，紅色的重力場還在，因為它是地球建立的。'}}},
// 三種場比一比（進階頁）：場線、放一個物體看受力；磁場用兩個磁極的場線
tri:{side:1,cmp:1,hue:HG,h:286,still:1,seg:{k:'k',v:'g',o:[['g','重力場'],['b','磁場'],['p','正電荷電場'],['n','負電荷電場']]},ctl:[{k:'q',n:'物體的方位',u:'°',min:0,max:345,step:15,v:30},{k:'r',n:'離中心的距離',u:'格',min:2.5,max:4,step:.5,v:3}],
 draw(s){const c=[180,143],u=31,k=s.k,a=rad(s.q),P=[c[0]+s.r*u*Math.cos(a),c[1]-s.r*u*Math.sin(a)],d=[Math.cos(a),-Math.sin(a)],tip=(x,y,p,q,z=7)=>{const l=Math.hypot(p,q);p/=l;q/=l;return`<path d="M${(x+p*z).toFixed(1)} ${(y+q*z).toFixed(1)}L${(x-p*z*.6-q*z*.75).toFixed(1)} ${(y-q*z*.6+p*z*.75).toFixed(1)}L${(x-p*z*.6+q*z*.75).toFixed(1)} ${(y-q*z*.6-p*z*.75).toFixed(1)}z" class="hd a"/>`};
  if(k!=='b'){const o=k==='p'?1:-1,L=350/s.r**2;let g=[2,3,4].map(r=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r*u}" class="eqg"/>`).join('');
   for(let i=0;i<12;i++){const b=i*PI/6+PI/12,x=Math.cos(b),y=-Math.sin(b);g+=`<line x1="${(c[0]+20*x).toFixed(1)}" y1="${(c[1]+20*y).toFixed(1)}" x2="${(c[0]+134*x).toFixed(1)}" y2="${(c[1]+134*y).toFixed(1)}" class="ln a fl1"/>`+tip(c[0]+78*x,c[1]+78*y,o*x,o*y)}
   g+=k==='g'?earth(...c,20):ball(...c,17,k==='p'?'b1':'ea')+`<text x="${c[0]}" y="${c[1]+7}" text-anchor="middle" style="fill:#fff;font-size:22px;font-weight:700">${k==='p'?'＋':'−'}</text>`;
   g+=arr(...P,P[0]+o*d[0]*L,P[1]+o*d[1]*L,'f')+ball(...P,8,k==='g'?'b2':'b1')+(k==='g'?'':`<text x="${P[0]}" y="${P[1]+5}" text-anchor="middle" style="fill:#fff;font-size:14px;font-weight:700">＋</text>`);
   g+=k==='g'?mk(10,22,'重力場 {g}','lb a')+mk(10,42,'重力 {F}','lb f'):mk(10,22,'電場 {E}','lb a')+mk(10,42,'靜電力 {F}','lb f');
   return{svg:g,out:[['誰建立的場（場源）',k==='g'?'地球的質量':k==='p'?'正電荷':'負電荷'],['誰會受力',k==='g'?'有質量的物體':'帶電的物體'],['場的強度',`4 格處的 ${+((4/s.r)**2).toFixed(2)} 倍`]],say:k==='g'?'重力場都指向地心，只會吸引，不會排斥。':k==='p'?'正電荷的電場向外。帶正電的物體被推開；帶負電的物體受力方向相反，會被吸引。':'負電荷的電場向內，圖形和重力場一樣。帶正電的物體被吸引；帶負電的物體會被推開。'}}
  // 磁場
  const M=30,N=[c[0]+M,c[1]],S=[c[0]-M,c[1]],B=(x,y)=>{const p=Math.hypot(x-N[0],y-N[1])**3,q=Math.hypot(x-S[0],y-S[1])**3;return[(x-N[0])/p-(x-S[0])/q,(y-N[1])/p-(y-S[1])/q]};let g='';
  for(const b of[12,36,62,90,122])for(const w of[1,-1]){let x=N[0]+9*Math.cos(rad(b)),y=N[1]-w*9*Math.sin(rad(b)),D=`M${x.toFixed(1)} ${y.toFixed(1)}`,t=null,far=null;for(let i=0;i<700;i++){const v=B(x,y),l=Math.hypot(...v);x+=v[0]/l*2;y+=v[1]/l*2;if(i%3===2)D+=`L${x.toFixed(1)} ${y.toFixed(1)}`;if(!t&&x<=c[0]&&b>12)t=[x,y,...v];if(!far&&i===38)far=[x,y,...v];if(Math.hypot(x-S[0],y-S[1])<9||x<-20||x>380||y<-20||y>306)break}g+=`<path d="${D}" class="ln a fl1"/>`+(t&&t[1]>8&&t[1]<278?tip(...t):far?tip(...far):'')}
  g+=`<rect x="${c[0]-42}" y="${c[1]-12}" width="42" height="24" class="ea"/><rect x="${c[0]}" y="${c[1]-12}" width="42" height="24" class="b1"/><text x="${c[0]-24}" y="${c[1]+6}" text-anchor="middle" style="fill:#fff;font-size:16px;font-weight:700">S</text><text x="${c[0]+24}" y="${c[1]+6}" text-anchor="middle" style="fill:#fff;font-size:16px;font-weight:700">N</text>`;
  const v=B(...P),t=Math.atan2(v[1],v[0])*180/PI;g+=ball(...P,17,'cmpb')+`<g transform="translate(${P[0].toFixed(1)} ${P[1].toFixed(1)}) rotate(${t.toFixed(1)})"><path d="M14 0L0 -5V5z" class="b1"/><path d="M-14 0L0 -5V5z" class="ea"/></g>`+mk(10,22,'磁場 {B}','lb a')+T(10,42,'圓圈是指南針','sm','start');
  return{svg:`<clipPath id="tri-c"><rect width="360" height="286"/></clipPath><g clip-path="url(#tri-c)">${g}</g>`,out:[['誰建立的場（場源）','磁鐵、電流'],['誰會受力','磁鐵、電流']],say:'磁場在磁鐵外面從 N 極指向 S 極，場線是封閉的曲線。指南針紅色的 N 極指著磁場的方向。'}}},
jump:{h:318,bare:1,ctl:[],step(s,dt){s.t=((s.t||0)+dt)%4.6},
 draw(s){const P=[['地球','1','1',9.8,'ea'],['月球','0.012','0.27',1.6,'mo'],['火星','0.107','0.53',3.7,'mars'],['木星','318','11.2',24.8,'ju']],X=i=>126+66*i,t=s.t===undefined?.5:s.t,k=30;let g='';
  P.forEach(([n,m,r,a,c],i)=>{const x=X(i),z=t<6/a?3*t-a*t*t/2:0,H=4.5/a,id='jp'+i,y=164;g+=`<clipPath id="${id}"><rect x="${x-31}" y="4" width="62" height="184" rx="8"/></clipPath><g class="ngt" clip-path="url(#${id})"><rect x="${x-31}" y="4" width="62" height="184" class="nsky"/>${[[-22,20],[14,30],[24,74],[-26,92],[4,56]].map(p=>ball(x+p[0],p[1],1,'star')).join('')}<ellipse cx="${x}" cy="${y+30}" rx="52" ry="32" class="${c}"/>${seg2(x-28,y-H*k-53*.93,x+28,y-H*k-53*.93,'star dash2')}${man(x,y-z*k,.93)}</g>`+T(x,208,n,'bd')+T(x,234,m)+T(x,260,r)+T(x,286,a.toFixed(1),'bd')+T(x,312,H.toFixed(2)+' m','bd')});
  g+=rows([208,234,260,286,312],['星球','質量（倍）','半徑（倍）','g（m/s²）','跳起高度'])+[191,215,241,267,293].map(y=>seg2(2,y,358,y,'gl thin')).join('')+T(4,30,'起跳速率','','start')+T(4,50,'都是 3 m/s','','start')+T(4,82,'虛線：頭頂','sm','start')+T(4,100,'最高的位置','sm','start');
  return{svg:g,out:[]}}},
area:{side:1,cmp:1,hue:HG,h:250,ctl:[{k:'e',n:'軌道扁的程度（離心率，0 是圓）',u:'',min:0,max:.6,step:.1,v:.5}],
 step(s,dt){s.ph+=dt*2*PI/9},
 draw(s){const a=104,b=a*Math.sqrt(1-s.e**2),cx=180,cy=126,S=[cx-a*s.e,cy],P=M=>{const E=kep(M,s.e);return[cx-a*Math.cos(E),cy+b*Math.sin(E),1-s.e*Math.cos(E)]},sec=(m0,m1,c)=>{let d=`M${S[0]} ${S[1]}`;for(let i=0;i<=16;i++){const p=P(m0+(m1-m0)*i/16);d+=`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`}return`<path d="${d}z" class="${c}"/>`},w=PI/12,M=s.ph,p=P(M),q=P(M+.002),l=Math.hypot(q[0]-p[0],q[1]-p[1]),v=Math.sqrt(2/p[2]-1);
  let g=ell(cx,cy,a,b)+sec(-w,w,'swq')+sec(PI-w,PI+w,'swq')+sec(M-2*w,M,'swp')+seg2(...S,p[0],p[1],'gl thin')+ball(...S,11,'sunb')+T(S[0],S[1]+29,'太陽','sm')+arr(p[0],p[1],p[0]+(q[0]-p[0])/l*40*v,p[1]+(q[1]-p[1])/l*40*v,'v')+earth(p[0],p[1],8);
  if(s.e)g+=T(cx-a-8,cy+5,'近日點','sm','end')+T(cx+a+8,cy+5,'遠日點','sm','start');g+=mk(14,24,'速度 {v}','lb v');
  return{svg:night(250,g),out:[['和太陽的距離',f1(p[2],2)+' AU'],['速率 v',f1(29.8*v,1)+' km/s'],['1 個月掃過的面積',f1(PI*Math.sqrt(1-s.e**2)/12,3)+' AU²']],say:s.e?'近日點的扇形短而寬，遠日點的扇形長而窄，面積一樣大。':'軌道是圓時，距離不變，速率也不變。'}}},
kep3:{h:348,bare:1,ctl:[],step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const P=[['水星',.387,.241,'merc',5],['金星',.723,.615,'venus',7],['地球',1,1,'ea',7.500],['火星',1.524,1.881,'mars',6]],t=(s.t||0)/7,c=[180,122],u=74,X=i=>142+62*i;let o=ball(...c,12,'sunb');
  P.forEach(([n,R,T0,k,r],i)=>{const a=2*PI*t/T0+[.6,2.4,4.2,5.6][i],x=c[0]+R*u*Math.cos(a),y=c[1]-R*u*Math.sin(a);o+=ell(...c,R*u,R*u)+ball(x,y,r,k)+T(x,y<30?y+r+15:y-r-5,n,'sm')});
  let g=night(244,o);P.forEach(([n,R,T0],i)=>{const x=X(i)+4;g+=T(x,264,n,'bd')+T(x,290,R.toFixed(3))+T(x,316,T0.toFixed(3))+T(x,342,(R**3/T0**2).toFixed(2),'bd')});
  g+=rows([264,290,316,342],['行星','平均半徑 R（AU）','週期 T（年）','R³÷T²']).replace(/平均半徑 R（AU）/,'半徑 R（AU）')+[271,297,323].map(y=>seg2(2,y,358,y,'gl thin')).join('');
  return{svg:g,out:[]}}},
sat:{side:1,cmp:1,hue:HG,h:270,seg:{k:'s',v:'v',o:[['v','看速度'],['f','看引力']]},ctl:[{k:'r',n:'軌道半徑 r（地球半徑 R 的倍數）',u:'R',min:1,max:7,step:.2,v:3}],
 step(s,dt){s.ph+=dt*2*PI/(1.41*s.r**1.5)},
 draw(s){const c=[180,135],u=17,q=s.ph,X=c[0]+s.r*u*Math.cos(q),Y=c[1]-s.r*u*Math.sin(q),v=7.92/Math.sqrt(s.r),a=9.8/s.r**2,T0=1.41*s.r**1.5;
  let g=ell(...c,s.r*u,s.r*u)+earth(...c,u)+seg2(...c,X,Y);
  if(s.s==='v')g+=arr(X,Y,X-Math.sin(q)*62*v/7.92,Y-Math.cos(q)*62*v/7.92,'v')+mk(14,24,'速度 {v}','lb v');else{const l=Math.max(22,70/s.r**2);g+=arr(X,Y,X-Math.cos(q)*l,Y+Math.sin(q)*l,'f')+mk(14,24,'地球的引力 {F}','lb f')}
  g+=ball(X,Y,6,'sats');
  return{svg:night(270,g),out:[['加速度 a',f1(a,2)+' m/s²','a=\\frac{GM}{r^2}'],['速率 v',f1(v,2)+' km/s','v=\\sqrt{\\frac{GM}{r}}'],['週期 T',f1(T0,1)+' 小時','T=2\\pi\\sqrt{\\frac{r^3}{GM}}']],say:s.s==='v'?'速度沿著軌道的切線方向。':'引力指向地心，就是衛星的向心合力。'+(70/s.r**2<22?'（箭頭太短，已放大畫出）':'')}}},
can:{side:1,cmp:1,hue:HG,h:262,still:1,btn:{k:'go',n:['發射','再發射一次']},on(k,s){s.tr=null;s.end=0;if(k==='go'){s.go=1;s.p=[0,1,ORB(s.v),0];s.tr=[[0,1]];s.n=0}else s.go=0},ctl:[{k:'v',n:'水平初速 v',pm:1,u:'km/s',min:2,max:9,step:.1,v:5}],
 step(s,dt){if(!s.go||s.end)return;const N=30,h=Math.min(dt,.05)*2*PI/6/N;let[x,y,a,b]=s.p;for(let i=0;i<N&&!s.end;i++){let r=(x*x+y*y)**1.5;a-=x/r*h/2;b-=y/r*h/2;x+=a*h;y+=b*h;r=(x*x+y*y)**1.5;a-=x/r*h/2;b-=y/r*h/2;s.n+=h;if(x*x+y*y<.99){s.end=1}}s.p=[x,y,a,b];if(s.tr.length<900)s.tr.push([x,y])},
 draw(s){const c=[180,108],R=62,D=(x,y)=>{const r=Math.hypot(x,y),k=(R*r+9*Math.min(1,Math.max(0,(r-.99)/.01)))/r;return[c[0]+x*k,c[1]-y*k]},w=ORB(s.v),orb=s.v>=7.9;let g=`<path d="M${c[0]-15} ${c[1]-R+3}L${c[0]-4} ${c[1]-R-10}H${c[0]+4}L${c[0]+15} ${c[1]-R+3}z" class="rock1"/>`+earth(...c,R,-20)+`<rect x="${c[0]-8}" y="${c[1]-R-13}" width="15" height="6" rx="2" class="mo"/>`;
  g+=arr(c[0]+7,c[1]-R-10,c[0]+7+s.v*8,c[1]-R-10,'v')+mk(c[0]+16+s.v*8,c[1]-R-6,'初速 {v}','lb v');
  if(s.tr)g+=`<path d="${s.tr.map((p,i)=>(i?'L':'M')+D(...p).map(z=>z.toFixed(1)).join(' ')).join('')}" class="pth"/>`+ball(...D(s.p[0],s.p[1]),5,'sats');
  const a=1/(2-w*w);return{svg:night(262,g),out:[['結果',!s.tr?'還沒發射':s.end?'落回地面':orb?(s.v>7.95?'橢圓軌道':'剛好是圓軌道'):'飛行中'],['繞地球一圈的時間',orb?f1(84.6*a**1.5,0)+' 分鐘':'　']],say:!s.tr?'按「發射」，看砲彈飛到哪裡。':s.end?'初速不夠，砲彈飛了一段就落地。':orb?(s.v>7.95?'初速超過 7.9 km/s，軌道變成橢圓，還是會回到發射點。':'初速 7.9 km/s，軌道剛好是圓。砲彈往下掉的程度和地面彎下去的一樣，永遠碰不到地面。'):'砲彈一邊前進，一邊往下掉。'}}},
geo:{h:372,bare:1,ctl:[],step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const c=[180,128],u=16.6,t=(s.t||0)/14,A=k=>2*PI*t*k+.7,at=(r,a)=>[c[0]+r*u*Math.cos(a),c[1]-r*u*Math.sin(a)],e=A(1),X=i=>150+80*i;
  let g=[1.35,4.16,6.62].map(r=>ell(...c,r*u,r*u)).join('')+seg2(...at(1,e),...at(6.62,e),'star dash2')+earth(...c,u,-e*180/PI)+ball(...at(1,e),3.5,'pb');
  [[1.35,24/1.54,'b2','太空站'],[4.16,2,'mars','GPS'],[6.62,1,'sats','同步']].forEach(([r,k,cl,n],i)=>{const p=at(r,A(k)+(i===1?1.4:0));g+=ball(...p,6,cl);if(i)g+=T(p[0],p[1]-10,n,'sm')});g=night(268,g+T(180,260,'黃點是地面的觀察者，同步衛星永遠在正上方','sm'));
  [['太空站','400 km','93 分鐘','7.7 km/s'],['GPS 衛星','2 萬 km','12 小時','3.9 km/s'],['同步衛星','3.6 萬 km','24 小時','3.1 km/s']].forEach((a,i)=>a.forEach((x,j)=>g+=T(X(i),288+26*j,x,j===0||j===2?'bd':'')));
  g+=rows([288,314,340,366],['衛星','離地高度','週期 T','速率 v'])+[295,321,347].map(y=>seg2(2,y,358,y,'gl thin')).join('');
  return{svg:g,out:[]}}},
wl:{side:1,cmp:1,hue:HG,h:216,still:1,ctl:[{k:'a',n:'箱子向下的加速度 a',u:'m/s²',min:0,max:9.8,step:.7,v:0}],
 draw(s){const N=50*(9.8-s.a),l=v=>v/490*84,x=180,y=178,n=N>1;
  let g=`<rect x="66" y="14" width="228" height="194" rx="6" class="boxw"/><rect x="138" y="${y}" width="84" height="18" rx="4" class="road"/><rect x="156" y="${y+3}" width="48" height="12" rx="2" class="win"/><text x="180" y="${y+13}" class="tx" text-anchor="middle" style="fill:#fff;stroke:none;font-size:11px">${f1(N/9.8)} kgw</text><g class="man"><circle cx="${x}" cy="${y-124}" r="13"/><path d="M${x} ${y-110}V${y-52}M${x} ${y-52}L${x-14} ${y-3}M${x} ${y-52}L${x+14} ${y-3}M${x} ${y-100}L${x-24} ${y-68}M${x} ${y-100}L${x+24} ${y-68}"/></g>`;
  g+=arr(x-6,y-84,x-6,y-84+l(490),'f')+mk(x-22,y-34,'重力 {m g}','lb f','end')+(n?arr(x+6,y-2,x+6,y-2-l(N),'f')+mk(x+22,y-34,'正向力 {N}','lb f'):T(x+22,y-34,'正向力是零','cf','start'));
  return{svg:g,out:[['重力 mg','490 N','mg=50\\times9.8'],['正向力 N',f1(N,0)+' N','N=m(g-a)'],['磅秤讀數（視重）',f1(N/9.8)+' kgw']],say:!s.a?'箱子靜止，正向力剛好等於重力。':n?'重力不變，正向力變小，磅秤的讀數跟著變小。':'箱子自由落下，人和磅秤一起往下掉，互相不擠壓，磅秤讀數是零。'}}},
// 太空船和太空人一起繞地球：外面看軌跡和加速度，船內看太空人飄浮（老師 2026-12-26）
iss:{side:1,cmp:1,hue:HG,h:286,ctl:[],seg:{k:'m',v:'o',o:[['o','從外面看'],['i','進到船內看']]},step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const t=s.t||0,q=.5+2*PI*t/14,out=[['太空船的加速度 a','8.7 m/s²'],['太空人的加速度 a','8.7 m/s²'],['太空人和地板之間的正向力 N','0']];
  const flo=(x,y,k,r)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${k})" class="hum"><circle cx="0" cy="-22" r="6.500"/><path d="M0 -15V5M0 -11L-11 -15L-17 -8M0 -11L11 -14L16 -21M0 5L-7 14L-3 24M0 5L8 13L14 22"/></g>`;
  if(s.m==='o'){const c=[180,143],r=102,P=[c[0]+r*Math.cos(q),c[1]-r*Math.sin(q)],n=Math.min(1,(q-.5)/2/PI),A=.5,e=[c[0]+r*Math.cos(A),c[1]-r*Math.sin(A)];
   let g=(n>=1?ell(...c,r,r,'pth trl'):`<path d="M${e.map(z=>z.toFixed(1)).join(' ')}A${r} ${r} 0 ${n>.5?1:0} 0 ${P.map(z=>z.toFixed(1)).join(' ')}" class="pth trl"/>`)+earth(...c,28,-t*4);
   g+=`<g transform="translate(${P[0].toFixed(1)} ${P[1].toFixed(1)}) rotate(${(90-q*180/PI).toFixed(1)}) scale(1.4)"><path d="M40 -12h9l5 -5v34l-5 -5h-9z" class="crat"/><path d="M-28 -23H34Q42 -23 42 -15V15Q42 23 34 23H-28Q-46 20 -54 0Q-46 -20 -28 -23z" class="mo"/><rect x="-34" y="-18" width="70" height="36" rx="7" class="nsky"/>${flo(8,-1,.68,0)}${apple(-20,2,.8,0)}</g>`;
   return{svg:night(286,g),out,say:'太空船、太空人和蘋果沿同一個圓一起轉彎，加速度一樣大，都指向地心。'}}
  // 船內：鏡頭跟著太空船走，窗外的地球和星星往後移動
  const id='iw'+(NC=(NC+1)%4000),b=Math.sin(t*.9)*4,x=176+Math.sin(t*.5)*5,y=122+b,d=t*16;
  let w=[...Array(9)].map((_,i)=>ball((((i*53+d)%250)+250)%250+30,44+(i*37)%62,i%3?1:1.6,'star')).join('')+`<circle cx="150" cy="420" r="262" class="ea"/>`+[0,1,2].map(i=>{const a=((i*24+t*5)%72-36)*PI/180;return`<ellipse cx="${(150+246*Math.sin(a)).toFixed(1)}" cy="${(420-246*Math.cos(a)).toFixed(1)}" rx="${26-i*5}" ry="8" transform="rotate(${(a*180/PI).toFixed(1)} ${(150+246*Math.sin(a)).toFixed(1)} ${(420-246*Math.cos(a)).toFixed(1)})" class="land"/>`}).join('');
  let g=`<rect x="0" y="0" width="360" height="286" class="cabin"/><path d="M0 26H360M0 238H360" class="gl thin"/><clipPath id="${id}"><rect x="30" y="38" width="238" height="150" rx="34"/></clipPath><g clip-path="url(#${id})"><rect x="30" y="38" width="238" height="150" class="nsky"/>${w}</g><rect x="30" y="38" width="238" height="150" rx="34" class="wfr"/><rect x="0" y="240" width="360" height="46" class="floor"/>`;
  g+=`<rect x="136" y="236" width="80" height="16" rx="4" class="mo"/><text x="176" y="249" text-anchor="middle" style="fill:#16233f;font-size:12px;font-weight:700">0 kgw</text>`+T(226,257,'磅秤','sm','start');
  g+=flo(x,y,1.9,-8+4*Math.sin(t*.4))+arr(x,y-4,x,y+84,'f')+mk(x+14,y+78,'引力 {F}','lb f')+T(84,226,'正向力是零','cf');
  g+=apple(82,116-b,2,t*10%360);
  const c=[316,84],m=[c[0]+27*Math.cos(q),c[1]-27*Math.sin(q)];g+=ball(...c,38,'nsky')+ell(...c,27,27)+earth(...c,12)+ball(m[0].toFixed(1),m[1].toFixed(1),5,'sats')+T(316,140,'現在位置','sm');
  return{svg:night(286,g),out,say:'太空人仍然受到地球的引力，但他和太空船一起轉彎，碰不到地板，看起來就飄在中間。蘋果也一樣。'}}},
mid2:{side:1,cmp:1,hue:HUE,h:290,wait:1,on(k,s){s.u=0},ctl:[{k:'x',n:'離中點的位移 x（向右為正）',u:'d',min:-1.5,max:1.5,step:.1,v:1,live:1}],
 step(s,dt){let x=s.q===undefined||s.x!==s.sx?s.x:s.q,u=s.x!==s.sx?0:s.u||0;const N=10,h=dt*1.6/N;for(let i=0;i<N;i++){u-=x/(1+x*x)**1.5*h;x+=u*h}s.q=x;s.u=u;s.x=s.sx=Math.round(x*100)/100},
 draw(s){const u=95,c=[180,145],x=s.x===s.sx&&s.q!==undefined?s.q:s.x,X=c[0]+x*u,A=[c[0],c[1]-u],B=[c[0],c[1]+u],r2=1+x*x,L=95/r2,r=Math.sqrt(r2),ux=-x/r,uy=1/r,P=[X,c[1]],a=[X+ux*L,c[1]-uy*L],b=[X+ux*L,c[1]+uy*L],F=2*x/r2/r,near=Math.abs(x)<.05;
  let g=seg2(14,c[1],346,c[1])+seg2(...A,...B)+(near?'':para(P,a,b)+net(...P,X-Math.sign(x)*Math.max(16,Math.abs(2*ux*L)),c[1]))+arr(...P,...a,'f')+arr(...P,...b,'f')+ball(...A,19,'ju')+ball(...B,19,'ju')+ball(...P,7,'sats')+T(A[0]+27,A[1]+5,'M','bd','start')+T(B[0]+27,B[1]+5,'M','bd','start')+T(c[0]+(x>0?-10:10),c[1]-26,'d','',x>0?'end':'start')+T(c[0]+(x>0?-8:8),c[1]+19,'中點','sm',x>0?'end':'start')+mk(12,24,'引力 {F}','lb f')+mk(12,44,'合力 {F}','lb r');
  return{svg:night(290,g),out:[['位移 x',mg(x,2)+' d'],['合力 F',f1(Math.abs(F),2)+' GMm/d²'+(near?'':x>0?'，向左':'，向右')],['當作簡諧運動算出的合力',f1(Math.abs(2*x),2)+' GMm/d²','\\res{F}\\approx\\frac{2GMm}{d^3}x']],say:near?'在中點，兩個引力互相抵消，合力是零。':Math.abs(x)<=.25?'離中點很近，兩種算法的結果差不多，可以當作簡諧運動。':'離中點比較遠，兩種算法差很多，不能當作簡諧運動。'}}},
ring:{side:1,cmp:1,hue:HG,h:224,still:1,ctl:[{k:'q',n:'圓環的位置（角度 θ）',u:'°',min:15,max:165,step:5,v:60}],
 draw(s){const a=72,O=[96,108],r=200,P=[O[0]+r,O[1]],q=rad(s.q),x=O[0]+a*Math.cos(q),h=a*Math.sin(q),d=Math.hypot(P[0]-x,h),ca=(P[0]-x)/d,sa=h/d,L=58,A=[P[0]-L*ca,P[1]-L*sa],B=[P[0]-L*ca,P[1]+L*sa],al=Math.asin(sa);
  let g=ball(...O,a,'ea').replace('/>',' style="opacity:.28"/>')+`<circle cx="${O[0]}" cy="${O[1]}" r="${a}" class="gl" style="fill:none"/><ellipse cx="${x}" cy="${O[1]}" rx="${h*.2}" ry="${h}" class="gl" style="fill:none;stroke-width:5"/>`;
  g+=seg2(...O,...P)+seg2(...O,x,O[1]-h)+seg2(x,O[1]-h,...P,'gl thin')+seg2(x,O[1]+h,...P,'gl thin');
  g+=`<path d="M${O[0]+18} ${O[1]}A18 18 0 0 0 ${O[0]+18*Math.cos(q)} ${O[1]-18*Math.sin(q)}" class="gl thin" style="fill:none"/>`+T(O[0]+29*Math.cos(q/2),O[1]-29*Math.sin(q/2)+6,'θ');
  g+=para(P,A,B)+net(...P,P[0]-2*L*ca,P[1])+arr(...P,...A,'f')+arr(...P,...B,'f')+ball(...P,6,'b1')+ball(...O,3.5,'dk')+seg2(...O,O[0]-a*.77,O[1]-a*.64)+T(O[0]-24,O[1]-26,'b','bd')+T(O[0]-10,O[1]+18,'O','bd')+T(P[0]+12,P[1]+6,'P','bd','start');
  const m=[x+(P[0]-x)*.38,O[1]-h*.62];g+=T(m[0]+8,m[1]-9,'s','bd')+mk(352,34,'引力 {F}','lb f','end')+mk(352,56,'合力 {F}','lb r','end');
  g+=arr((O[0]+P[0])/2,200,O[0],200,'dkl')+arr((O[0]+P[0])/2,200,P[0],200,'dkl')+T((O[0]+P[0])/2,219,'距離 r');
  return{svg:g,out:[['圓環到 P 的距離 s',f1(d/a,2)+' b','s^2=b^2+r^2-2br\\cos \\theta'],['s 和 OP 的夾角 α',f1(al*180/PI,1)+'°','\\cos \\alpha=\\frac{s^2+r^2-b^2}{2sr}']],say:'垂直於 OP 的分量互相抵消，合力指向球心 O。'}}},
hoh:{h:348,bare:1,ctl:[],step(s,dt){s.t=((s.t||0)+dt)%19},
 draw(s){const c=[180,130],r1=34,r3=108,a=71,T1=2,T2=2*(a/r1)**1.5,T3=2*(r3/r1)**1.5,t=s.t||0,b=Math.sqrt(r1*r3),cx=c[0]-(a-r1);let p,n;
  if(t<2*T1){const q=2*PI*t/T1;p=[c[0]+r1*Math.cos(q),c[1]-r1*Math.sin(q)];n=0}else if(t<2*T1+T2/2){const E=kep((t-2*T1)*2*PI/T2,1-r1/a);p=[cx+a*Math.cos(E),c[1]-b*Math.sin(E)];n=1}else{const q=PI+2*PI*(t-2*T1-T2/2)/T3;p=[c[0]+r3*Math.cos(q),c[1]-r3*Math.sin(q)];n=2}
  let g=ell(...c,r1,r1,n===0?'pth':'orb')+ell(cx,c[1],a,b,n===1?'pth':'orb')+ell(...c,r3,r3,n===2?'pth':'orb')+earth(...c,15)+T(c[0]+r1+7,c[1]+18,'Q','bd','start')+T(c[0]-r3-8,c[1]+5,'P','bd','end')+T(c[0]+24,c[1]-32,'1','bd')+T(cx-6,c[1]-b-6,'2','bd')+T(c[0]+80,c[1]-82,'3','bd')+ball(...p,6,'sats');
  let o=night(262,g);[['軌道 1','圓','1'],['軌道 2','橢圓',(T2/T1).toFixed(1)],['軌道 3','圓',(T3/T1).toFixed(1)]].forEach((q,i)=>q.forEach((x,j)=>o+=T(150+82*i,286+26*j,x,j===1?'':'bd')));
  o+=rows([286,312,338],['軌道','形狀','週期（比值）'])+[293,319].map(y=>seg2(2,y,358,y,'gl thin')).join('');return{svg:o,out:[]}}},
// 進階頁 adv-curved：球面上的三角形和圓。sph 把緯度、經度（弧度）投影到畫面，回傳 [x, y, 前後]
triG:{side:1,cmp:1,still:1,hue:HG,h:236,seg:{k:'m',v:'s',o:[['s','球面'],['p','平面']]},ctl:[{k:'q',n:'頂角',u:'°',min:30,max:120,step:5,v:60,pm:1}],
 draw(s){const q=rad(s.q),sp=s.m==='s',b=sp?90:(180-s.q)/2,sum=s.q+2*b;let g='';
  if(sp){const P=sph(180,118,104,25),h=q/2,N=P(PI/2,0),A=P(0,-h),B=P(0,h),m=(f,a,z)=>[...Array(41)].map((_,i)=>f(a+(z-a)*i/40)),L=m(u=>P(u,-h),PI/2,0),E=m(u=>P(0,u),-h,h),Rr=m(u=>P(u,h),0,PI/2);
   g+=ball(180,118,104,'sphG" style="fill:#9ccdea;fill-opacity:.5;stroke:var(--ink);stroke-width:1.5')+lineG(m(u=>P(0,u),-PI,PI),'gl thin');for(const l of[-120,-90,-60,-30,0,30,60,90,120,150,180])g+=lineG(m(u=>P(u,rad(l)),0,PI/2),'gl thin',.35);
   g+=`<path d="M${[...L,...E,...Rr].map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}z" style="fill:#ffc83d;fill-opacity:.45;stroke:var(--a);stroke-width:3;stroke-linejoin:round"/>`;
   for(const k of[-1,1]){const c=[P(.13,k*h),P(.13,k*(h-.13)),P(0,k*(h-.13))];g+=`<path d="M${c.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}" class="gl" style="stroke-width:1.6"/>`}
   g+=T(N[0],N[1]-10,s.q+'°','bd')+T(A[0]-6,A[1]+19,'90°','bd','end')+T(B[0]+6,B[1]+19,'90°','bd','start')+T(342,20,'北極在上方','sm','end')}
  else{const l=128,x=l*Math.sin(q/2),y=l*Math.cos(q/2),t=118-y/2,u=118+y/2;g+=`<rect x="14" y="14" width="332" height="208" rx="6" style="fill:#bfe3f7;fill-opacity:.35;stroke:var(--ink);stroke-width:1.2"/><path d="M180 ${t.toFixed(1)}L${(180-x).toFixed(1)} ${u.toFixed(1)}H${(180+x).toFixed(1)}z" style="fill:#ffc83d;fill-opacity:.45;stroke:var(--a);stroke-width:3;stroke-linejoin:round"/>`+T(180,t-10,s.q+'°','bd')+T(180-x,u+20,b+'°','bd')+T(180+x,u+20,b+'°','bd')}
  return{svg:g,out:[['三個角加起來',sum+'°',sp?`${s.q}\\deg+90\\deg+90\\deg`:''],['比 180° 多',sum-180+'°']],say:!sp?'在平面上，不管頂角多大，三個角加起來都是 180°。':s.q===90?'三個角都是直角，加起來 270°。在平面上畫不出這種三角形。':'三角形愈大，三個角加起來就超過 180° 愈多。'}}},
cirG:{side:1,cmp:1,still:1,hue:HG,h:272,ctl:[{k:'r',n:'沿球面量的半徑 r',u:'cm',min:2,max:24,step:1,v:12,pm:1}],
 draw(s){const a=s.r/10,C=20*PI*Math.sin(a),F=2*PI*s.r,P=sph(180,98,88,52),m=(f,u,z)=>[...Array(81)].map((_,i)=>f(u+(z-u)*i/80)),la=PI/2-a,k=1.28,N=P(PI/2,0);
  let g=ball(180,98,88,'sphG" style="fill:#9ccdea;fill-opacity:.5;stroke:var(--ink);stroke-width:1.5')+lineG(m(u=>P(0,u),-PI,PI),'gl thin',.5)+lineG(m(u=>P(la,u),-PI,PI),'ln v')+lineG(m(u=>P(PI/2-u,rad(70)),0,a),'ln a')+ball(N[0].toFixed(1),N[1].toFixed(1),5,'dkf')+T(N[0]-10,N[1]-8,'中心','sm','end')+T(12,20,'球的半徑 10 cm','sm','start');
  [['平面 2πr',F,'#8a94a6',210],['球面 C',C,'var(--v)',240]].forEach(([t,v,c,y])=>g+=T(84,y+13,t,'sm','end')+`<rect x="92" y="${y}" width="${(v*k).toFixed(1)}" height="17" style="fill:${c}"/>`+T((98+v*k).toFixed(1),y+13,v.toFixed(1)+' cm','sm','start'));
  return{svg:g,out:[['球面上的圓周長 C',C.toFixed(1)+' cm'],['由圓周推算的半徑',(C/2/PI).toFixed(1)+' cm','\\frac{C}{2\\pi}'],['多出來的半徑 Δr',(s.r-C/2/PI).toFixed(1)+' cm','r-\\frac{C}{2\\pi}']],say:s.r<=4?'圓很小的時候，和平面幾乎沒有差別。':s.r>=17?'超過赤道以後，半徑愈長，圓周反而愈短。':'半徑愈大，圓周長比平面的 2πr 短得愈多。'}}}
});
