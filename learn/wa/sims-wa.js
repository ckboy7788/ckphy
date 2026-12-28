// 水波（wa）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。波長綠、波速與前進方向藍、頻率紅
const HA={lam:1,v:'v',lambda:'x',f:'a'};
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const WT='#3f93cf'; // 水的顏色
const water=(x,y,w,h,o=.2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${WT};opacity:${o}"/>`;
const CR=`stroke:${WT};stroke-width:3.2;fill:none`,TR=`stroke:${WT};stroke-width:1.8;stroke-dasharray:5 5;fill:none`,NEW='stroke:var(--x);stroke-width:4;fill:none';
const ln=(x1,y1,x2,y2,st)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="${st}"/>`;
const cir=(x,y,r,st)=>r>0?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" style="${st}"/>`:'';
const clipR=(id,x,y,w,h,g)=>`<clipPath id="wa-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wa-${id})">${g}</g>`;
// 一束直線波：通過 (ox,oy)，沿單位向量 (ux,uy) 前進，相位 p（0 到 1），半寬 hw；只畫波峰，tr 時加畫波谷
const beam=(ox,oy,ux,uy,lam,p,hw,R,tr)=>{let g='';const N=Math.ceil(R/lam)+1;for(let j=-N;j<=N;j++)for(const h of tr?[0,.5]:[0]){const s=(j+p+h)*lam;if(Math.abs(s)>R)continue;const x=ox+ux*s,y=oy+uy*s;g+=ln(x-uy*hw,y+ux*hw,x+uy*hw,y-ux*hw,h?TR:CR)}return g};
const rings=(x,y,lam,p,R,tr)=>{let g='';for(let j=0;(j+p)*lam<R;j++){g+=cir(x,y,(j+p)*lam,CR);if(tr&&(j+(p+.5)%1)*lam<R)g+=cir(x,y,(j+(p+.5)%1)*lam,TR)}return g};
const arcA=(x,y,r,a,b)=>`<path d="M${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 ${b>a?1:0} ${(x+r*Math.cos(b)).toFixed(1)} ${(y+r*Math.sin(b)).toFixed(1)}" class="gl"/>`;
const go=(s,dt,k=.6)=>{s.p=((s.p||0)+dt*k)%1};
const dimh=(x1,x2,y,t)=>arr((x1+x2)/2,y,x1,y,'dkl')+arr((x1+x2)/2,y,x2,y,'dkl')+(t?T((x1+x2)/2,y-7,t,'cx'):'');
// 水面的俯視圖：把每一點的位移算出來，波峰畫深色。同一組參數只算一次
const FC={};
const field=(key,w,h,f)=>{if(FC[key])return FC[key];if(typeof document==='undefined'||!document.createElement)return'';const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),m=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=f(i+.5,j+.5),k=4*(j*w+i);m.data[k]=38;m.data[k+1]=126;m.data[k+2]=190;m.data[k+3]=Math.max(0,Math.min(255,118+118*v))}x.putImageData(m,0,0);return FC[key]=c.toDataURL()};
const pic=(u,x,y,w,h)=>u?`<image href="${u}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`:'';
// 波程差是 q 個波長的雙曲線（波源在 cx±c，水平線 y0，只畫上半部到 y1），長度單位是像素
const hyp=(cx,y0,c,dl,y1,sgn,st)=>{const a=dl/2;if(a<.01)return ln(cx,y0,cx,y1,st);if(a>c-.01)return ln(cx+sgn*c,y0,cx+sgn*400,y0,st);const b=Math.sqrt(c*c-a*a);let d='';for(let i=0;i<=40;i++){const Y=(y0-y1)*i/40;d+=(i?'L':'M')+(cx+sgn*a*Math.sqrt(1+Y*Y/b/b)).toFixed(1)+' '+(y0-Y).toFixed(1)}return`<path d="${d}" style="fill:none;${st}"/>`};
const AL='stroke:#d9480f;stroke-width:2.6',NL='stroke:var(--ink);stroke-width:2.2;stroke-dasharray:6 5';
const twoS=(s,flip,P)=>{const lam=44,c=s.d*lam/2,cx=180,y0=226,y1=40,id=`${flip}-${s.d}`,k=2*PI/lam,u=field(id,176,100,(i,j)=>{const x=4+i*2-cx,y=y0-(y1+j*2);return .5*(Math.cos(k*Math.hypot(x+c,y)-.4)+(flip?-1:1)*Math.cos(k*Math.hypot(x-c,y)-.4))});
 let g=pic(u,4,40,352,200),L='',lb='';const nm=(q,sg_)=>{const a=q*lam/2;if(a>c-.5)return;const b=Math.sqrt(Math.max(0,c*c-a*a)),x=cx+sg_*a*Math.sqrt(1+186*186/b/b);if(x>14&&x<346){const an=Number.isInteger(q)!==!!flip,n=an?(flip?q+.5:q):(flip?q:q+.5);lb+=T(x.toFixed(1),32,(an?'A':'N')+`<tspan dy="4" font-size="10">${n}</tspan>`,an?'':'bd')}};
 for(let q=0;q<=s.d+1e-9;q+=.5){const an=Number.isInteger(q)!==!!flip;for(const e of q?[1,-1]:[1]){L+=hyp(cx,y0,c,q*lam,y1,e,an?AL:NL);nm(q,e)}}
 g+=clipR('two'+(flip?'b':'a'),4,40,352,200,L)+lb+ball(cx-c,y0,6,'dkf')+ball(cx+c,y0,6,'dkf')+T(cx-c,258,'S₁','bd')+T(cx+c,258,'S₂','bd');return g};
Object.assign(SIMS,{
front:{side:1,cmp:1,hue:HA,h:230,seg:{k:'m',v:'l',o:[['l','直線波'],['c','圓形波']]},ctl:[{k:'w',n:'波長 λ',u:'cm',min:2,max:5,step:.5,v:4,fmt:x=>x.toFixed(1)+' cm'}],
 step(s,dt){go(s,dt)},
 draw(s){const L=s.w*15,p=s.p||0;let g=water(8,8,344,190);if(s.m==='l'){g+=clipR('fr',8,8,344,190,beam(30,103,1,0,L,p,95,330,1))+[58,148].map(y=>arr(150,y,206,y,'ln v')).join('');const a=30+(p+Math.ceil((60-30)/L-p))*L;g+=dimh(a,a+L,180,'')+T(a+L+8,185,'波長 λ','cx','start')}
  else{g+=clipR('fr',8,8,344,190,rings(180,103,L,p,240,1))+ball(180,103,5,'dkf')+[0,60,120,180,240,300].map(q=>{const c=Math.cos(rad(q)),z=Math.sin(rad(q));return arr(180+48*c,103+48*z,180+88*c,103+88*z,'ln v')}).join('')+T(180,128,'波源','sm')}
  return{svg:g+T(180,222,'實線：波峰　虛線：波谷　箭頭：前進方向','sm'),out:[['波長 λ',s.w.toFixed(1)+' cm'],['箭頭和波前的夾角','90°']],say:s.m==='l'?'直線波的波前互相平行，都往同一個方向前進。':'圓形波的波前是同心圓，從波源向四面八方前進。'}}},
huy:{side:1,cmp:1,still:1,hue:HA,h:230,seg:{k:'m',v:'l',o:[['l','直線波'],['c','圓形波']]},ctl:[{k:'t',n:'經過的時間 t',u:'s',min:0,max:.3,step:.01,v:.2,fmt:x=>x.toFixed(2)+' s'}],
 draw(s){const r=s.t*300;let g=water(8,8,344,196),w='';if(s.m==='l'){for(let y=20;y<200;y+=18){w+=`<path d="M100 ${(y-r).toFixed(1)}A${Math.max(.1,r)} ${Math.max(.1,r)} 0 0 1 100 ${(y+r).toFixed(1)}" class="gl thin"/>`+ball(100,y,3.2,'dkf')}g+=clipR('hu',8,8,344,196,ln(100,8,100,204,CR.replace('3.2','4.5'))+w+(r?ln(100+r,8,100+r,204,NEW):''));if(r>24)g+=arr(100,110,100+r,110,'ln v')+T(100+r/2,100,'vt','cv');g+=T(92,24,'原來的波前','sm','end').replace('y="24"','y="32"')+(r>12?T(108+r,32,'新的波前','cx','start'):'')}
  else{const x0=70,y0=106,R=60;for(let q=-80;q<=80;q+=20){const x=x0+R*Math.cos(rad(q)),y=y0+R*Math.sin(rad(q)),a=rad(q);w+=(r?`<path d="M${(x-r*Math.sin(a)*-1).toFixed(1)} ${(y-r*Math.cos(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(x-r*Math.sin(a)).toFixed(1)} ${(y+r*Math.cos(a)).toFixed(1)}" class="gl thin"/>`:'')+ball(x,y,3.2,'dkf')}g+=clipR('hu',8,8,344,196,cir(x0,y0,R,CR.replace('3.2','4.5'))+w+(r?cir(x0,y0,R+r,NEW):''))+ball(x0,y0,5,'dkf')+T(x0,y0+22,'波源','sm');if(r>24)g+=arr(x0+R,y0,x0+R+r,y0,'ln v')+T(x0+R+r/2,y0-10,'vt','cv');g+=T(344,28,'綠線：新的波前','cx','end')}
  return{svg:g,out:[['子波的半徑 vt',f1(30*s.t)+' cm'],['波速 v','30 cm/s']],say:s.t===0?'每一點剛要發出子波。':s.m==='l'?'子波連成一條直線，新波前和原來的波前平行。':'和所有子波相切的線是更大的圓，圓心仍然是波源。'}}},
tank:{side:1,cmp:1,hue:HA,h:298,ctl:[{k:'w',n:'波長 λ',u:'cm',min:2,max:4,step:.25,v:3,fmt:x=>x.toFixed(2)+' cm'}],
 step(s,dt){go(s,dt,.25)},
 draw(s){const L=s.w*30,p=s.p||0,k=2*PI/L,A=6.5*(L/90)**2,y0=92,yp=236,f=x=>A*Math.cos(k*(x-180)-2*PI*p),df=x=>-A*k*Math.sin(k*(x-180)-2*PI*p);let d='',g='';for(let x=14;x<=346;x+=3)d+=(x>14?'L':'M')+x+' '+(y0-f(x)).toFixed(1);
  g+=`<path d="${d}V128H14z" style="fill:${WT};opacity:.45"/><path d="${d}" style="fill:none;stroke:${WT};stroke-width:3"/><rect x="10" y="128" width="340" height="6" class="gl thin" style="fill:var(--card)"/>`;
  const B=new Array(84).fill(0);for(let x=-40;x<400;x+=1){const X=x+.25*df(x)*(yp-y0),i=Math.floor((X-12)/4);if(i>=0&&i<84)B[i]++}for(let x=20;x<=340;x+=16){const X=x+.25*df(x)*(yp-y0);g+=ln(x,16,x,y0-f(x),'stroke:#e6a700;stroke-width:1.5;opacity:.8')+ln(x,y0-f(x),X,yp,'stroke:#e6a700;stroke-width:1.5;opacity:.8')}
  g+=`<rect x="10" y="${yp}" width="340" height="16" style="fill:#333"/>`+B.map((b,i)=>`<rect x="${12+4*i}" y="${yp}" width="4.3" height="16" style="fill:#fff6cf;opacity:${Math.min(1,b/11).toFixed(2)}"/>`).join('');
  for(let j=-3;j<4;j++){const x=180+(j+p)*L;if(x>30&&x<330)g+=T(x.toFixed(1),yp+34,'亮','bd');const y=x+L/2;if(y>30&&y<330)g+=T(y.toFixed(1),yp+34,'暗','sm')}
  g+=T(14,15,'平行光','sm','start')+T(346,284,'白紙','sm','end').replace('y="284"','y="222"')+T(180,291,'亮紋在波峰的正下方','sm');
  return{svg:g,out:[['波長 λ',s.w.toFixed(2)+' cm'],['相鄰亮紋的距離',s.w.toFixed(2)+' cm']],say:'光線通過波峰後會聚，通過波谷後散開。光源是平行光時，相鄰亮紋的距離等於波長。'}}},
flect:{side:1,cmp:1,hue:HA,h:240,ctl:[{k:'q',n:'入射角',u:'°',min:0,max:70,step:5,v:40}],
 step(s,dt){go(s,dt)},
 draw(s){const a=rad(s.q),S=Math.sin(a),C=Math.cos(a),x=180,y=196,p=s.p||0,L=26;let g=water(8,8,344,188)+clipR('fl',8,8,344,188,`<g style="opacity:.95">${beam(x,y,S,C,L,p,36,0+300,0)}</g><g style="opacity:.55">${s.q?beam(x,y,S,-C,L,p,36,300,0):''}</g>`);
  g+=`<rect x="8" y="196" width="344" height="14" class="dkf"/>`+seg2(x,y,x,22,'gl dash')+T(x+6,20,'法線','sm','start').replace('x="186"',`x="${s.q<15?x+46:x+6}"`)+arr(x-150*S,y-150*C,x-8*S,y-8*C,'ln v')+(s.q?arr(x+8*S,y-8*C,x+150*S,y-150*C,'ln v'):'');
  if(s.q>=15)g+=arcA(x,y,54,-PI/2-a,-PI/2)+arcA(x,y,54,-PI/2,-PI/2+a)+T(x-74*Math.sin(a/2),y-74*Math.cos(a/2)+5,'θ<tspan dy="4" font-size="10">i</tspan>','bd')+T(x+74*Math.sin(a/2),y-74*Math.cos(a/2)+5,'θ<tspan dy="4" font-size="10">r</tspan>','bd');
  return{svg:g+T(180,230,'擋板','sm'),out:[['入射角',s.q+'°'],['反射角',s.q+'°','\\theta_r=\\theta_i'],['入射波前和擋板的夾角',s.q+'°']],say:s.q?'反射前後，波前的間隔相同，表示波長不變。':'波垂直射向擋板，沿原路反射回去。'}}},
echo:{side:1,cmp:1,hue:HA,h:220,ctl:[{k:'d',n:'波源到擋板的距離',u:'cm',min:3,max:8,step:.5,v:6,fmt:x=>x.toFixed(1)+' cm'}],
 step(s,dt){go(s,dt)},
 draw(s){const X=200,y=104,D=s.d*18,p=s.p||0,L=36;let g=water(8,8,X-8,192)+`<rect x="${X}" y="8" width="8" height="192" class="dkf"/>`+clipR('ec',8,8,X-8,192,rings(X-D,y,L,p,330)+`<g style="stroke-dasharray:none">${rings(X+D,y,L,p,330).replace(new RegExp(WT,'g'),'var(--f)')}</g>`)+clipR('ed',X+8,8,144,192,rings(X+D,y,L,p,D).replace(new RegExp(WT,'g'),'var(--f)').replace(/stroke-width:3.2/g,'stroke-width:1.4;stroke-dasharray:4 5'));
  g+=ball(X-D,y,6,'dkf')+T(X-D,y+22,'S','bd')+(X+D<350?ball(X+D,y,6,'b2')+T(Math.min(X+D,318),y+24,'假想波源','cf'):'')+dimh(X-D,X,186,'').replace('</text>','</text>')+dimh(X+8,Math.min(X+D,350),186,'')+T(100,216,'藍：入射波　紫：反射波','sm');
  return{svg:g,out:[['波源到擋板',f1(s.d)+' cm'],['假想波源到擋板',f1(s.d)+' cm'],['兩個圓心相距',f1(2*s.d)+' cm']],say:'反射波的圓心在擋板後面，和真正的波源對稱。'}}},
deep:{side:1,cmp:1,hue:HA,h:220,ctl:[{k:'f',n:'頻率 f',u:'Hz',min:5,max:12,step:1,v:8},{k:'v',n:'淺水區的波速 v',u:'cm/s',min:15,max:30,step:1,v:20}],
 step(s,dt){go(s,dt,s.f/14)},
 draw(s){const a=30/s.f,b=s.v/s.f,K=22,p=s.p||0;let g=water(8,24,172,150,.42)+water(180,24,172,150,.14)+clipR('d1',8,24,172,150,beam(180,99,1,0,a*K,p,75,180,0))+clipR('d2',180,24,172,150,beam(180,99,1,0,b*K,p,75,180,0))+seg2(180,24,180,180,'gl')+T(94,18,'深水區','bd')+T(266,18,'淺水區','bd')+arr(60,99,60+34,99,'ln v')+arr(250,99,250+34*s.v/30,99,'ln v');
  g+=dimh(100-a*K/2,100+a*K/2,194,'')+dimh(266-b*K/2,266+b*K/2,194,'')+T(100,214,'波長 '+a.toFixed(1)+' cm','cx')+T(266,214,'波長 '+b.toFixed(1)+' cm','cx');
  return{svg:g,out:[['深水區的波長 λ',a.toFixed(2)+' cm','\\lambda_1=\\frac{v_1}{f}'],['淺水區的波長 λ',b.toFixed(2)+' cm','\\lambda_2=\\frac{v_2}{f}'],['兩區的頻率 f','都是 '+s.f+' Hz']],say:s.v===30?'兩邊的波速相同，表示一樣深，波前的間隔也相同。':'每秒走進界面的波前和離開的一樣多，所以頻率相同。淺水區走得慢，波前就擠在一起。'}}},
frac:{side:1,cmp:1,hue:HA,h:270,seg:{k:'r',v:'0.75',o:[['0.75','乙區較淺'],['1','一樣深'],['1.33','乙區較深']]},ctl:[{k:'q',n:'入射角',u:'°',min:0,max:45,step:1,v:45}],
 step(s,dt){go(s,dt)},
 draw(s){const r=+s.r===1.33?4/3:+s.r,a=rad(s.q),b=Math.asin(r*Math.sin(a)),x=180,y=130,L=27,p=s.p||0,h=46,hb=h*Math.cos(b)/Math.cos(a),o=r<1?[.42,.14]:r>1?[.14,.42]:[.28,.28];
  let g=water(8,8,344,122,o[0])+water(8,130,344,122,o[1])+clipR('r1',8,8,344,122,beam(x,y,Math.sin(a),Math.cos(a),L,p,h,220,0))+clipR('r2',8,130,344,122,beam(x,y,Math.sin(b),Math.cos(b),L*r,p,hb,220,0))+seg2(8,130,352,130,'gl')+seg2(x,14,x,248,'gl dash');
  g+=arr(x-112*Math.sin(a),y-112*Math.cos(a),x-6*Math.sin(a),y-6*Math.cos(a),'ln v')+arr(x+6*Math.sin(b),y+6*Math.cos(b),x+112*Math.sin(b),y+112*Math.cos(b),'ln v')+T(16,28,'甲區'+(r<1?'（深）':r>1?'（淺）':''),'bd','start')+T(16,246,'乙區'+(r<1?'（淺）':r>1?'（深）':''),'bd','start')+T(x+34,22,'法線','sm','start');
  if(s.q>=15)g+=arcA(x,y,44,-PI/2-a,-PI/2)+arcA(x,y,44,PI/2,PI/2-b)+T(x-62*Math.sin(a/2),y-62*Math.cos(a/2)+4,'θ<tspan dy="4" font-size="10">1</tspan>','bd')+T(x+64*Math.sin(b/2),y+64*Math.cos(b/2)+6,'θ<tspan dy="4" font-size="10">2</tspan>','bd');
  return{svg:g,out:[['入射角',s.q+'°'],['折射角',(b*180/PI).toFixed(0)+'°','\\sin\\theta_2=\\frac{v_2}{v_1}\\sin\\theta_1'],['乙區的波速',r===1?'和甲區相同':'甲區的 '+r.toFixed(2)+' 倍']],say:!s.q?'波垂直進入，方向不變，只有波長改變。':r<1?'進入淺水區，波前擠在一起，前進方向偏向法線。':r>1?'進入深水區，波前拉開，前進方向偏離法線。':'兩區一樣深，沒有折射。'}}},
pair:{side:1,cmp:1,hue:HA,h:330,ctl:[{k:'x',n:'P 點的位置',u:'cm',min:-7,max:7,step:.25,v:0,fmt:x=>sg(x,2)+' cm'}],
 step(s,dt){s.t=((s.t||0)+dt*.5)%2},
 draw(s){const L=40,x1=130,x2=230,y=170,t=s.t||0,p=t%1,xp=180+s.x*20,yp=60,r1=Math.hypot(xp-x1,y-yp),r2=Math.hypot(xp-x2,y-yp),q=Math.abs(r1-r2)/L,u=(r,t)=>Math.cos(2*PI*(t-r/L)),A=2*Math.abs(Math.cos(PI*q));
  let g=water(8,8,344,186)+clipR('pa',8,8,344,186,rings(x1,y,L,p,300,1)+rings(x2,y,L,p,300,1).replace(new RegExp(WT,'g'),'var(--f)'))+seg2(x1,y,xp,yp,'gl')+seg2(x2,y,xp,yp,'gl')+ball(x1,y,6,'dkf')+ball(x2,y,6,'dkf')+T(x1-16,y+5,'S₁','bd')+T(x2+16,y+5,'S₂','bd')+ball(xp,yp,7,'b1')+T(xp,yp-14,'P','bd');
  const y0=266,X=t=>30+t*150,H=24;g+=arr(30,y0,350,y0,'dkl')+arr(30,322,30,206,'dkl')+T(38,212,'P 點的位移','sm','start')+T(350,326,'時間','sm','end');
  const cv=(f,st)=>{let d='';for(let i=0;i<=100;i++){const z=i/50;d+=(i?'L':'M')+X(z).toFixed(1)+' '+(y0-H*f(z)).toFixed(1)}return`<path d="${d}" style="fill:none;${st}"/>`};
  g+=cv(z=>u(r1,z),`stroke:${WT};stroke-width:2`)+cv(z=>u(r2,z),'stroke:var(--f);stroke-width:2;stroke-dasharray:6 4')+cv(z=>u(r1,z)+u(r2,z),'stroke:#ef8b00;stroke-width:3.6')+seg2(X(t),212,X(t),318,'gl thin dash')+ball(X(t),y0-H*(u(r1,t)+u(r2,t)),5.5,'b1');
  return{svg:g,out:[['到兩個波源的距離差',(q*2).toFixed(2)+' cm'],['距離差是波長的',q.toFixed(2)+' 倍'],['P 點的振幅',A.toFixed(1)+' A']],say:A>1.95?'兩個波的步調相同，P 點以 2 倍的振幅上下振動，是腹點。':A<.12?'兩個波的步調相反，P 點幾乎不動，是節點。':'兩個波的步調不完全相同，振幅介於 0 和 2 倍之間。'}}},
lines:{side:1,cmp:1,still:1,hue:HA,h:268,ctl:[{k:'x',n:'P 點的位置（波長的倍數）',u:'',min:-3.5,max:3.5,step:.05,v:1.2,fmt:x=>sg(x,2)},{k:'d',n:'兩波源的距離（波長的倍數）',u:'',min:1,max:4,step:.5,v:3,fmt:x=>x.toFixed(1)}],
 draw(s){const L=44,c=s.d*L/2,xp=180+s.x*L,yp=112,r1=Math.hypot(xp-180+c,226-yp),r2=Math.hypot(xp-180-c,226-yp),q=Math.abs(r1-r2)/L,n=Math.round(q),m=Math.round(q+.5),N=['中央','第一','第二','第三','第四','第五'];
  const w=Math.abs(q-n)<.06?N[n]+'腹線':Math.abs(q-m+.5)<.06?N[m]+'節線':'兩條線之間';
  return{svg:twoS(s,0)+seg2(180-c,226,xp,yp,'gl')+seg2(180+c,226,xp,yp,'gl')+ball(xp,yp,7,'b1')+T(xp+(xp>330?-15:15),yp-8,'P','bd'),out:[['波程差',q.toFixed(2)+' λ','\\Delta\\ell'],['P 點在',w]],say:w.includes('腹')?'波程差是整數個波長，兩個波步調相同。':w.includes('節')?'波程差是半波長的奇數倍，兩個波互相抵銷。':'波源的距離愈大，線的條數愈多。A 是腹線，N 是節線。'}}},
swap:{side:1,cmp:1,still:1,hue:HA,h:268,seg:{k:'m',v:'1',o:[['0','同相'],['1','反相']]},ctl:[{k:'d',n:'兩波源的距離（波長的倍數）',u:'',min:.6,max:4,step:.2,v:2.2,fmt:x=>x.toFixed(1)}],
 draw(s){const f=+s.m,i=2*Math.floor(s.d+1e-9)+1,h=2*Math.floor(s.d+.5+1e-9);return{svg:twoS(s,f),out:[['腹線',(f?h:i)+' 條'],['節線',(f?i:h)+' 條']],say:f?'反相時，中央線是節線，節線的總數是奇數。':'同相時，中央線是腹線，腹線的總數是奇數。'}}},
count:{side:1,cmp:1,hue:HA,h:220,ctl:[{k:'d',n:'兩波源的距離（波長的倍數）',u:'',min:.5,max:5,step:.1,v:2.5,pm:0,fmt:x=>x.toFixed(1)}],
 step(s,dt){s.p=((s.p||0)+dt*3)%(2*PI)},
 draw(s){const K=60,cx=180,y=96,c=s.d*K/2,co=Math.cos(s.p||0);let g='',w=(q,st)=>{let d='';for(let i=0;i<=120;i++){const x=-c+2*c*i/120;d+=(i?'L':'M')+(cx+x).toFixed(1)+' '+(y-34*q*Math.cos(2*PI*x/K)).toFixed(1)}return`<path d="${d}" style="fill:none;${st}"/>`};
  g+=w(1,'stroke:var(--mut,#888);stroke-width:1.6;stroke-dasharray:4 4')+w(-1,'stroke:var(--mut,#888);stroke-width:1.6;stroke-dasharray:4 4')+w(co,`stroke:${WT};stroke-width:4`)+seg2(cx-c,y,cx+c,y,'gl thin');
  const na=2*Math.floor(s.d+1e-9)+1,nn=2*Math.floor(s.d+.5+1e-9);for(let j=-20;j<=20;j++){const x=j*K/4;if(Math.abs(x)>c+.01)continue;g+=j%2?`<circle cx="${cx+x}" cy="${y}" r="5" style="fill:var(--card);stroke:var(--ink);stroke-width:2.4"/>`:ball(cx+x,y,5,'b1')}
  g+=T(cx-c,y+58,'S₁','bd')+T(cx+c,y+58,'S₂','bd')+seg2(cx-c,y,cx-c,y+42,'gl thin dash')+seg2(cx+c,y,cx+c,y+42,'gl thin dash')+(s.d>=.6?dimh(cx-K/4,cx+K/4,40,'半個波長'):'')+ball(80,206,5,'b1')+T(92,211,'腹點','sm','start')+`<circle cx="190" cy="206" r="5" style="fill:var(--card);stroke:var(--ink);stroke-width:2.4"/>`+T(202,211,'節點','sm','start');
  return{svg:g,out:[['腹線',na+' 條'],['節線',nn+' 條']],say:Math.abs(s.d*2-Math.round(s.d*2))<1e-6?(Math.round(s.d*2)%2?'兩個波源剛好在節點上，波源外側的直線也是節線。':'兩個波源剛好在腹點上，波源外側的直線也是腹線。'):'正中央是腹點，往兩邊輪流是節點和腹點，左右對稱。'}}},
slit:{side:1,cmp:1,still:1,hue:HA,h:250,ctl:[{k:'d',n:'開口的寬度（波長的倍數）',u:'',min:1,max:12,step:.5,v:6,fmt:x=>x.toFixed(1)}],
 draw(s){const L=20,k=2*PI/L,w=s.d*L,N=Math.max(6,Math.round(s.d*5)),n0=[];const u=field('sl'+s.d,172,82,(i,j)=>{const x=8+i*2-180,y=172-(8+j*2);let re=0,im=0;for(let q=0;q<N;q++){const X=x-w*((q+.5)/N-.5),r=Math.max(3,Math.hypot(X,y)),a=(1+y/r)/2/Math.sqrt(r),z=k*r;re+=a*Math.cos(z);im+=a*Math.sin(z)}const c=w/N/Math.sqrt(L);return Math.max(-1,Math.min(1,1.05*c*(re*Math.cos(PI/4)+im*Math.sin(PI/4))))});
  let g=pic(u,8,8,344,164)+water(8,180,344,48,.3)+water(180-w/2,170,w,10,.3)+[0,1].map(j=>ln(8,190+j*L,352,190+j*L,CR)).join('')+`<rect x="8" y="170" width="${(172-w/2).toFixed(1)}" height="10" class="dkf"/><rect x="${(180+w/2).toFixed(1)}" y="170" width="${(172-w/2).toFixed(1)}" height="10" class="dkf"/>`+arr(40,226,40,190,'ln v')+T(180,246,'直線波由下往上','sm');
  return{svg:g,out:[['開口寬度',s.d.toFixed(1)+' λ'],['通過後的波長','不變']],say:s.d<=1.5?'開口和波長差不多，通過後幾乎是圓形波，散開到兩側。':s.d<=5?'開口是波長的幾倍，中間比較平直，兩側明顯彎曲。':'開口比波長大很多，波大多直直前進，只有邊緣彎曲。'}}},
lamp:{side:1,cmp:1,still:1,hue:HA,h:280,ctl:[{k:'H',n:'燈泡到水面的距離 H',u:'cm',min:20,max:50,step:5,v:40},{k:'D',n:'水面到白紙的距離 D',u:'cm',min:5,max:30,step:5,v:20}],
 draw(s){const K=2.8,y0=22,yw=y0+K*s.H,yp=yw+K*s.D,r=(s.H+s.D)/s.H;let g=ball(180,y0,8,'b1')+T(194,y0+5,'燈泡','sm','start')+`<rect x="60" y="${yw-3}" width="240" height="7" style="fill:${WT};opacity:.5"/><rect x="14" y="${yp}" width="332" height="5" class="dkf"/>`+T(306,yw+5,'水面','sm','start')+T(346,yp+20,'白紙','sm','end');
  for(const x of[-60,-20,20,60]){g+=ln(180,y0,180+x*r,yp,'stroke:#e6a700;stroke-width:1.6')+ln(180+x,yw-6,180+x,yw+6,'stroke:var(--ink);stroke-width:4')+`<rect x="${(180+x*r-5).toFixed(1)}" y="${yp-2}" width="10" height="9" style="fill:#ffd23f"/>`}
  g+=T(180,yw-10,'λ','cx')+T(180,yp+24,'視波長','cx');
  return{svg:g,out:[['真正的波長 λ','2.0 cm'],['視波長',(2*r).toFixed(1)+' cm'],['放大的倍數',r.toFixed(2)+' 倍','\\frac{H+D}{H}']],say:'白紙離水面愈遠，或燈泡離水面愈近，視波長就愈大。'}}},
shoal:{side:1,cmp:1,hue:HA,h:220,ctl:[{k:'h',n:'水深 h',u:'m',min:10,max:4000,step:10,v:4000}],
 step(s,dt){go(s,dt,.25)},
 draw(s){const v=Math.sqrt(9.8*s.h),km=v*3.6,lam=v*1200/1000,p=s.p||0,Lp=26+230*v/198,A=Math.min(26,5*Math.pow(4000/s.h,.25)),y0=62,f=x=>A*Math.pow(Math.max(0,Math.cos(PI*(x-180)/Lp-PI*p)),2)*1;let d='';for(let x=10;x<=350;x+=2)d+=(x>10?'L':'M')+x+' '+(y0-A*(.5+.5*Math.cos(2*PI*((x-180)/Lp-p)))+A/2).toFixed(1);const yb=y0+30+90*s.h/4000;
  let g=`<path d="${d}V${yb}H10z" style="fill:${WT};opacity:.4"/><path d="${d}" style="fill:none;stroke:${WT};stroke-width:3.4"/><rect x="10" y="${yb}" width="340" height="${200-yb}" class="road"/>`+arr(300,(y0+yb)/2+6,300,yb,'dkl')+arr(300,(y0+yb)/2+6,300,y0,'dkl')+T(292,(y0+yb)/2+10,'水深 h','sm','end')+arr(40,20,40+20+100*v/198,20,'ln v')+T(68+100*v/198,25,'波速 v','cv','start')+T(180,215,'波的高度與深度沒有照比例畫','sm');
  return{svg:g,out:[['波速 v',km.toFixed(0)+' km/h','v=\\sqrt{gh}'],['波長 λ（週期 20 分鐘）',lam.toFixed(0)+' km']],say:s.h>=2000?'在深海，海嘯和客機差不多快，但是波很長，船上的人幾乎感覺不到。':s.h>=200?'水變淺，波速變慢，波長變短。':'靠近岸邊，波速慢下來，能量擠在一起，浪變高。'}}},
hysn:{side:1,cmp:1,still:1,hue:HA,h:270,ctl:[{k:'t',n:'時間（B 到達 C 時是 1）',u:'',min:0,max:1,step:.02,v:.6,fmt:x=>x.toFixed(2)}],
 draw(s){const a=rad(40),r=.6,b=Math.asin(r*Math.sin(a)),AC=210,ax=80,y=130,cx=ax+AC,BC=AC*Math.sin(a),t=s.t,ux=Math.sin(a),uy=Math.cos(a);
  const Bx=cx-BC*ux,By=y-BC*uy,bx=Bx+ux*BC*t,by=By+uy*BC*t,kx=ax+AC*t,R=BC*r*t,dx=ax+R*Math.sin(b),dy=y+R*Math.cos(b);let g=water(8,8,344,122,.38)+water(8,130,344,122,.13)+seg2(8,y,352,y,'gl')+T(16,28,'深水區','sm','start')+T(16,246,'淺水區','sm','start');
  g+=ln(ax,y,Bx,By,CR)+ln(Bx,By,cx,y,'stroke:var(--mut,#888);stroke-width:1.6;stroke-dasharray:5 4');for(const q of[.2,.4,.6,.8])if(q<t){const R2=BC*r*(t-q),x=ax+AC*q;g+=`<path d="M${(x-R2).toFixed(1)} ${y}A${R2.toFixed(1)} ${R2.toFixed(1)} 0 0 0 ${(x+R2).toFixed(1)} ${y}" class="gl thin"/>`+ball(x,y,2.6,'dkf')}
  if(t>.01)g+=clipR('hy',8,8,344,244,`<path d="M${(ax-R).toFixed(1)} ${y}A${R.toFixed(1)} ${R.toFixed(1)} 0 0 0 ${(ax+R).toFixed(1)} ${y}" class="gl"/>`)+ln(dx,dy,kx,y,NEW)+(t<.99?ln(kx,y,bx,by,NEW):'')+arr(ax,y,dx,dy,'ln v')+T(dx-6,dy+20,'D','bd');
  if(t>.05)g+=arr(Bx,By,bx,by,'ln v');g+=ball(ax,y,4.5,'dkf')+ball(cx,y,4.5,'dkf')+ball(Bx,By,4.5,'dkf')+T(ax-12,y-8,'A','bd')+T(cx+12,y-8,'C','bd')+T(Bx-14,By+4,'B','bd');
  if(t>.9)g+=arcA(cx,y,56,PI,PI-b)+T(cx-74,y+22,'θ<tspan dy="4" font-size="10">2</tspan>','sm');g+=arcA(ax,y,40,0,-a)+T(ax+56,y-10,'θ<tspan dy="4" font-size="10">1</tspan>','sm');
  return{svg:g,out:[['B 端走的距離',f1(BC*t/20)+' cm','v_1t'],['A 點子波的半徑',f1(R/20)+' cm','v_2t']],say:t===0?'波前 AB 的 A 端剛碰到界面，B 端還在深水區。':t<.99?'A 點的子波在淺水區走得比較慢，波前在界面上折了一個彎。':'B 端到達 C 點。CD 和所有子波相切，就是折射後的波前。'}}}
});
