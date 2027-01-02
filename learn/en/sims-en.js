// 功與能量（en）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。動能藍、位能綠、力學能橘、熱能紅、力與功紫
const HE={K:'v',v:'v',U:'x',E:'r',W:'f',F:'f',P:'f',N:'f',T:'f',g:'a',a:'a'};
const bar=(x,y,w,h,c,o=.75)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" style="fill:var(--${c});opacity:${o}"/>`;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const cart=(x,y,w,h,c)=>`<rect x="${x.toFixed(1)}" y="${y-h-8}" width="${w.toFixed(1)}" height="${h}" rx="4" class="${c} cargo"/>`+[.22,.78].map(k=>ball((x+w*k).toFixed(1),y-7,7,'dkf')).join('');
// 能量長條：由下往上疊。parts 是 [[值,顏色,名稱]…]，full 是滿格的值；foot 印圖例
const stack=(x,y,w,H,full,parts)=>{let b=y,g='';for(const[v,c]of parts){const h=H*v/full;b-=h;g+=bar(x,b,w,h,c)}return g+`<path d="M${x-5} ${y}h${w+10}" class="gl"/><path d="M${x} ${y-H}h${w}" class="gl dash"/>`};
const key=(x,y,L,d=18)=>L.map(([n,c],i)=>bar(x,y-9+i*d,10,10,c)+T(x+15,y+i*d,n,'sm','start')).join('');
// 曲線：f(x) 在 a～b，X、Y 是座標換算
const plot=(f,a,b,X,Y,c,n=60)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}return`<path d="${d}" class="${c}"/>`};
const clip=(id,x,y,w,h,g)=>`<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${g}</g>`;
// fx：合力隨位置改變。0～4 m 固定 8 N，之後每公尺少 4 N，到 9 m 是 −12 N
const FX=x=>x<=4?8:8-4*(x-4),WX=x=>x<=4?8*x:32+8*(x-4)-2*(x-4)**2;
Object.assign(SIMS,{
work:{side:1,cmp:1,still:1,hue:HE,h:226,ctl:[{k:'q',n:'力和位移的夾角 θ',u:'°',min:0,max:180,step:5,v:35},{k:'F',n:'施力 F',u:'N',min:10,max:50,step:5,v:40}],
 draw(s){const q=rad(s.q),k=1.75,x=176,y=112,L=s.F*k,c=s.q===90?0:Math.cos(q),tx=x+L*Math.cos(q),ty=y-L*Math.sin(q),W=s.F*5*c;
  let g=seg2(10,150,350,150,'gl')+`<rect x="${x-26}" y="${y-22}" width="52" height="60" rx="4" class="b1 pale"/>`;
  if(Math.abs(c)*L>7&&s.q&&s.q<180)g+=net(x,y,x+L*c,y)+seg2(tx,ty,x+L*c,y,'gl dash')+mk(x+L*c+(c>0?8:-8),y+22,'分量','lb r',c>0?'start':'end');
  g+=arr(x,y,tx,ty,'f')+(s.q>65&&s.q<115?lab(tx,ty-8,'施力 {F}','f','middle'):lab(tx+(c>0?8:-8),ty-8,'施力 {F}','f',c>0?'start':'end'))+ball(x,y,4,'dk');
  if(s.q>=20&&s.q<=160)g+=`<path d="M${x+20} ${y}A20 20 0 0 0 ${(x+20*Math.cos(q)).toFixed(1)} ${(y-20*Math.sin(q)).toFixed(1)}" class="gl thin"/>`;
  g+=arr(110,184,250,184,'x')+T(180,208,'位移 5.0 m','cx');
  return{svg:g,out:[['沿位移方向的分量',sg(s.F*c)+' N','F\\cos\\theta'],['功 W',sg(W,0)+' J','W=Fd\\cos\\theta']],say:s.q===90?'力和位移垂直，沿著位移方向沒有分量，不作功。':s.q<90?'夾角小於 90°，力幫忙物體前進，作正功。':'夾角大於 90°，力阻擋物體前進，作負功。'}}},
netw:{side:1,cmp:1,still:1,hue:HE,h:240,ctl:[{k:'F',n:'施力 F',u:'N',min:30,max:50,step:5,v:40},{k:'q',n:'施力和水平方向的夾角',u:'°',min:0,max:60,step:5,v:30}],
 draw(s){const q=rad(s.q),N=50-s.F*Math.sin(q),f=.4*N,W=s.F*Math.cos(q)*4,Wf=-f*4,S=W+Wf,x=90,y=76,k=1.15,H=.42;
  let g=seg2(8,104,186,104,'gl')+`<rect x="${x-28}" y="50" width="56" height="54" rx="4" class="b1 pale"/>`+arr(x,y,x+s.F*k*Math.cos(q),y-s.F*k*Math.sin(q),'f')+lab(x+s.F*k*Math.cos(q)+4,y-s.F*k*Math.sin(q)-8,'{F}','f')+arr(x,99,x-Math.max(12,f*1.8),99,'f')+lab(Math.min(x-30,x-f*1.8-4),92,'{f|k}','f','end');
  const B=(i,v,c,n)=>{const X=46+i*68,h=Math.abs(v)*H;return bar(X-18,v>=0?168-h:168,36,h,c)+T(X,v>=0?168-h-7:168+h+16,sg(v,0),'bd')+T(X,234,n,'sm')};
  let b=seg2(8,168,352,168,'gl');b+=B(0,W,'f','拉力')+B(1,Wf,'f','摩擦力')+T(182,160,'0','bd')+T(182,234,'正向力','sm')+T(250,160,'0','bd')+T(250,234,'重力','sm')+B(4,S,'v','總功');
  return{svg:b+'<g transform="translate(150 4) scale(.8)">'+g+'</g>',out:[['正向力 N',f1(N)+' N'],['動摩擦力 f<sub>k</sub>',f1(f)+' N'],['總功（動能增加）',f1(S)+' J']],say:'長條往上是正功，往下是負功。正向力和重力垂直於位移，不作功。'+(s.q?'施力往上斜，正向力變小，動摩擦力也變小。':'')}}},
fx:{side:1,cmp:1,still:1,hue:HE,h:246,ctl:[{k:'x',n:'物體的位置 x',u:'m',min:0,max:9,step:.1,v:3}],
 draw(s){const x0=40,k=33,y=126,m=5.6,X=x=>x0+x*k,Y=f=>y-f*m,W=WX(s.x),v=Math.sqrt(Math.max(0,W));
  let d=`M${X(0)} ${y}`;for(let i=0;i<=40;i++){const a=Math.min(s.x,6)*i/40;d+=`L${X(a).toFixed(1)} ${Y(FX(a)).toFixed(1)}`}d+=`L${X(Math.min(s.x,6)).toFixed(1)} ${y}z`;
  let g=`<path d="${d}" style="fill:var(--f);opacity:.28"/>`;if(s.x>6)g+=`<path d="M${X(6)} ${y}L${X(s.x)} ${Y(FX(s.x))}V${y}z" style="fill:var(--a);opacity:.28"/>`;
  g+=arr(x0,208,x0,24,'dkl')+arr(x0,y,352,y,'dkl')+T(x0+10,28,'合力 F（N）','sm','start')+T(354,y-9,'x（m）','sm','end')+[2,4,6,8].map(t=>seg2(X(t),y-4,X(t),y+4,'gl thin')+T(X(t)-(t===6?8:0),y+18,t,'sm')).join('')+[-8,8].map(f=>seg2(x0-4,Y(f),x0,Y(f),'gl thin')+T(x0-8,Y(f)+4,sg(f,0),'sm','end')).join('');
  g+=`<path d="M${X(0)} ${Y(8)}H${X(4)}L${X(9)} ${Y(-12)}" class="ln f"/>`+seg2(X(s.x),40,X(s.x),216,'gl dash')+seg2(20,234,352,234,'gl')+`<rect x="${(X(s.x)-11).toFixed(1)}" y="214" width="22" height="20" rx="3" class="b1"/>`;
  return{svg:g,out:[['累積的功 W',f1(W)+' J'],['速率 v',f1(v,2)+' m/s','W=\\frac{1}{2}mv^2'],['現在的合力 F',sg(FX(s.x))+' N']],say:s.x===0?'物體由靜止出發。':Math.abs(s.x-6)<.05?'合力剛好是零，累積的功最多，這裡跑得最快。':s.x<6?'合力是正的，功一直增加，物體愈來愈快。':s.x>=9?'合力作的正功還有剩，物體還在向右運動，只是變慢了。':'合力是負的，功開始減少，物體愈來愈慢，但是還在向右運動。'}}},
brake:{side:1,cmp:1,still:1,hue:HE,h:196,ctl:[{k:'v',n:'煞車前的車速 v',u:'m/s',min:10,max:30,step:1,v:20},{k:'u',n:'動摩擦係數',u:'',min:.3,max:.8,step:.1,v:.6,fmt:x=>x.toFixed(1)}],
 draw(s){const d=v=>v*v/(2*s.u*9.8),D=d(s.v),D0=d(10),k=1.55,x0=70,row=(y,D,n,c)=>`<rect x="0" y="${y}" width="360" height="22" class="tar"/>`+`<path d="M${x0} ${y+7}h${(D*k).toFixed(1)}M${x0} ${y+15}h${(D*k).toFixed(1)}" class="gl" style="stroke-width:3;opacity:.75"/>`+`<g transform="translate(${(x0+D*k+24).toFixed(1)} ${y+4}) scale(.55)">${carOn(0,0,0)}</g>`+T(6,y+16,n,'bd','start');
  let g=row(48,D0,'10 m/s','b1')+row(126,D,s.v+' m/s','b1');for(let i=0;i<=150;i+=50)g+=seg2(x0+i*k,152,x0+i*k,158,'gl thin')+T(x0+i*k+(i?0:4),174,i+(i===150?' m':''),'sm');
  return{svg:g,out:[['滑行距離 d',f1(D)+' m','d=\\frac{v^2}{2\\mu_kg}'],['10 m/s 時的滑行距離',f1(D0)+' m'],['距離的倍數',f1(D/D0,2)+' 倍']],say:s.v===20?'車速是 10 m/s 的 2 倍，動能是 4 倍，滑行距離也是 4 倍。':s.v===10?'把車速加大看看。':'車速是 '+f1(s.v/10,1)+' 倍，滑行距離是 '+f1(s.v*s.v/100,2)+' 倍，剛好是車速倍數的平方。'}}},
lift2:{side:1,cmp:1,hue:HE,h:236,on(k,s){s.c=0},ctl:[{k:'a',n:'甲馬達的功率',u:'W',min:50,max:250,step:25,v:200},{k:'b',n:'乙馬達的功率',u:'W',min:50,max:250,step:25,v:100}],
 step(s,dt){s.c=(s.c||0)+dt*3;if(s.c>1000/Math.min(s.a,s.b)+3)s.c=0},
 draw(s){const c=s.c??3,H=126,y=206,col=(x,P,n)=>{const t=Math.min(c,1000/P),h=t*P/1000,Y=y-22-H*h;return`<rect x="${x-30}" y="24" width="60" height="16" rx="3" class="dkf"/>`+ball(x,46,9,'plate gl')+seg2(x,54,x,Y,'gl')+`<path d="M${x-15} ${Y.toFixed(1)}h30l-4 22h-22z" class="b2"/>`+T(x,18,n+'　'+P+' W','bd')+T(x+44,(Y+16).toFixed(1),f1(t)+' s','bd','start')};
  let g=seg2(20,y,340,y,'gl')+seg2(20,y-22-H,340,y-22-H,'gl thin dash')+col(90,s.a,'甲')+col(244,s.b,'乙')+T(166,y-28-H,'5.0 m','sm')+T(180,228,'地面','sm');
  return{svg:g,out:[['各自要作的功','1000 J','W=mgh'],['甲花的時間',f1(1000/s.a)+' s','\\Delta t=\\frac{W}{P}'],['乙花的時間',f1(1000/s.b)+' s']],say:s.a===s.b?'功率相同，同時吊到。':'兩台作的功一樣多，功率大的'+(s.a>s.b?'甲':'乙')+'先吊到。'}}},
gear:{side:1,cmp:1,still:1,hue:HE,h:242,ctl:[{k:'v',n:'車速 v',u:'m/s',min:5,max:40,step:1,v:15},{k:'P',n:'輸出功率 P',u:'kW',min:20,max:60,step:5,v:40}],
 draw(s){const x0=56,X=v=>x0+v*6.8,Y=F=>196-F*13.5,F=s.P/s.v;
  let g=clip('engr',x0,18,300,178,`<path d="M${X(0)} ${Y(0)}V${Y(F)}H${X(s.v)}V${Y(0)}z" style="fill:var(--f);opacity:.22"/>`+plot(v=>s.P/v,1.4,42,X,Y,'ln f'));
  g+=arr(x0,196,x0,16,'dkl')+arr(x0,196,352,196,'dkl')+T(x0+10,16,'前進力 F（kN）','sm','start')+T(352,235,'車速 v（m/s）','sm','end')+[10,20,30,40].map(t=>seg2(X(t),196,X(t),201,'gl thin')+T(X(t),214-1,t,'sm')).join('')+[4,8,12].map(f=>seg2(x0-4,Y(f),x0,Y(f),'gl thin')+T(x0-8,Y(f)+4,f,'sm','end')).join('')+ball(X(s.v),Y(F),6,'b1');
  return{svg:g,out:[['最大前進力 F',F.toFixed(2)+' kN','F=\\frac{P}{v}'],['長方形的面積 Fv',s.P+' kW']],say:s.v<=10?'車速慢，同樣的功率可以提供很大的力，適合爬坡。':s.v>=30?'車速快，能提供的力就變小，適合平路。':'車速減半，前進力就變成 2 倍，塗色的面積（功率）不變。'}}},
up:{side:1,cmp:1,hue:HE,h:246,on(k,s){s.c=0},ctl:[{k:'v',n:'拋出的速率 v₀',u:'m/s',min:10,max:20,step:1,v:20}],
 step(s,dt){s.c=(s.c||0)+dt*.7;if(s.c>s.v/5)s.c=0},
 draw(s){const t=s.c??.9,h=Math.max(0,s.v*t-5*t*t),v=s.v-10*t,E=s.v*s.v/2,U=10*h,K=E-U,y0=222,k=9.2,x=92,y=y0-h*k;
  let g=seg2(20,y0,350,y0,'gl')+seg2(46,y0,46,y0-20*k,'gl thin')+[0,5,10,15,20].map(m=>seg2(41,y0-m*k,46,y0-m*k,'gl thin')+T(37,y0-m*k+4,m,'sm','end')).join('')+T(30,18,'高度（m）','sm','start')+ball(x,y,8,'b1');
  if(Math.abs(v)>.8)g+=arr(x,y,x,y-v*2.4,'v')+lab(x+10,y-v*1.6+5,'{v}','v');
  g+=stack(180,y0,54,184,200,[[U,'x'],[K,'v']]).replace(/<path d="M180 [\d.]+h54" class="gl dash"\/>/,seg2(174,y0-184*E/200,240,y0-184*E/200,'gl dash'))+key(252,150,[['動能 K','v'],['重力位能 U','x']])+T(207,y0+18,'力學能','sm');
  return{svg:g,out:[['動能 K',K.toFixed(0)+' J'],['重力位能 U<sub>g</sub>',U.toFixed(0)+' J','U_g=mgh'],['力學能 E',E.toFixed(0)+' J','E=K+U']],say:Math.abs(K-U)<E*.12?'動能和位能差不多各一半，高度大約是最大高度的一半。':Math.abs(v)<1.5?'接近最高點，動能幾乎全部變成重力位能。':v>0?'上升時，動能變成重力位能，總和不變。':'下降時，重力位能變回動能，總和不變。'}}},
penE:{side:1,cmp:1,hue:HE,h:246,on(k,s){s.th=rad(s.q);s.w=0},ctl:[{k:'q',n:'放手的角度',u:'°',min:20,max:90,step:5,v:60}],
 step(s,dt){if(s.th===undefined){s.th=rad(s.q);s.w=0}for(let i=0;i<8;i++){s.w-=10*Math.sin(s.th)*dt*.55/8;s.th+=s.w*dt*.55/8}const m=rad(s.q);if(Math.abs(s.th)>m){s.th=Math.sign(s.th)*m;s.w=0}},
 draw(s){const m=rad(s.q),th=s.th??m*.55,ox=128,oy=24,L=150,E=10*(1-Math.cos(m)),U=Math.min(E,10*(1-Math.cos(th))),K=Math.max(0,E-U),v=Math.sqrt(2*K),x=ox+L*Math.sin(th),y=oy+L*Math.cos(th),R=10*Math.cos(th)+v*v;
  const P=a=>[ox+L*Math.sin(a),oy+L*Math.cos(a)];let g=seg2(ox-24,oy,ox+24,oy,'gl')+seg2(ox,oy,ox,oy+L,'gl thin dash')+`<path d="M${P(-m)}A${L} ${L} 0 0 0 ${P(m)}" class="ring"/>`+seg2(ox,oy,x,y,'gl')+seg2(4,oy+L,286,oy+L,'gl thin dash')+T(6,oy+L+18,'零位面','sm','start')+ball(x,y,10,'b1');
  g+=stack(300,222,44,150,10,[[U,'x'],[K,'v']]).replace(/<path d="M300 [\d.]+h44" class="gl dash"\/>/,seg2(294,222-15*E,350,222-15*E,'gl dash'))+key(96,220,[['動能 K','v'],['重力位能 U','x']]);
  return{svg:g,out:[['動能 K',f1(K)+' J'],['重力位能 U<sub>g</sub>',f1(U)+' J'],['最低點的速率',f1(Math.sqrt(2*E),2)+' m/s','v=\\sqrt{2gh}'],['最低點的張力 T',f1(10+2*E)+' N','T=mg+\\frac{mv^2}{\\ell}']],say:s.q===90?'從水平位置放手，最低點的張力是重量（10 N）的 3 倍。':s.q===60?'從 60° 放手，最低點的張力是重量（10 N）的 2 倍。':'擺錘愈低，動能愈大，動能和位能的總和不變。'}}},
path:{side:1,cmp:1,still:1,hue:HE,h:230,seg:{k:'o',v:'a',o:[['a','直接滑下'],['b','彎曲的路'],['c','先繞遠路']]},ctl:[],
 draw(s){const A=[70,60],B=[290,165],D={a:['M70 60L290 165',7],b:['M70 60C120 190 180 180 200 110S250 90 290 165',10.5],c:['M70 60C20 10 200 -10 330 40S350 150 290 165',14.8]}[s.o];
  let g=seg2(70,60,344,60,'gl thin dash')+`<path d="${D[0]}" class="gl" style="stroke-width:4"/>`+arr(344,112,344,63,'dkl')+arr(344,112,344,165,'dkl')+seg2(290,165,350,165,'gl thin dash')+T(336,116,'3.0 m','sm','end')+ball(...A,7,'b1')+ball(...B,7,'b2')+T(A[0]-14,A[1]+6,'A','bd','end')+T(B[0],B[1]+24,'B','bd');
  g+=arr(30,110,30,152,'f')+mk(40,148,'重力 {mg}','lb f');
  return{svg:g,out:[['路線的長度',f1(D[1])+' m'],['重力作的功','30 J','W_g=mgh'],['摩擦力作的功','−'+f1(2*D[1],0)+' J','W=-f_kd']],say:s.o==='a'?'路線最短，摩擦力作的負功最少。換一條路看看重力的功。':'路線變長，摩擦力作的負功變多，重力作的功還是 30 J。'}}},
rough:{side:1,cmp:1,hue:HE,h:240,on(k,s){s.c=0},ctl:[{k:'h',n:'出發的高度 h',u:'m',min:1,max:3,step:.5,v:2},{k:'u',n:'動摩擦係數',u:'',min:.2,max:.6,step:.1,v:.4,fmt:x=>x.toFixed(1)}],
 step(s,dt){s.c=(s.c||0)+dt*.5;if(s.c>2.7)s.c=0},
 draw(s){const c=s.c??1.4,k=30,y=128,xr=112,S=16,D=s.h/s.u,E=10*s.h,a=Math.min(1,c),b=Math.max(0,Math.min(1,c-1));
  // 坡道：高度 h(1−p)²；水平段用等減速的時間比例
  const R=p=>[20+(xr-20)*p,y-s.h*k*(1-p)**2],p=a<1?a*a:1,sl=D*(1-(1-b)**2),pt=a<1?R(p):[xr+sl*S,y],U=a<1?E*(1-p)**2:0,Q=E*sl/D,K=E-U-Q;let d='';for(let i=0;i<=30;i++)d+=(i?'L':'M')+R(i/30).map(z=>z.toFixed(1));
  let g=`<path d="${d}L${xr} ${y+10}H20z" class="road"/><path d="${d}" class="gl"/>`+`<rect x="${xr}" y="${y}" width="248" height="10" class="tar"/>`+seg2(xr,y,360,y,'gl')+[...Array(20)].map((_,i)=>seg2(xr+6+i*12.4,y+9,xr+11+i*12.4,y+2,'gl thin')).join('');
  g+=seg2(xr+D*S,y-26,xr+D*S,y,'gl thin dash')+T(Math.min(xr+D*S,340),y-32,'停止','sm')+`<rect x="${(pt[0]-9).toFixed(1)}" y="${(pt[1]-18).toFixed(1)}" width="18" height="17" rx="3" class="b1"/>`+T(236,y+26,'粗糙的水平面','sm')+T(66,y+26,'光滑坡道','sm');
  const W=8.8,X=20;g+=bar(X,176,U*W,24,'x')+bar(X+U*W,176,K*W,24,'v')+bar(X+(U+K)*W,176,Q*W,24,'a')+`<path d="M${X} 170V206M${X+E*W} 170V206" class="gl thin"/>`+[['重力位能','x',20],['動能','v',118],['熱能','a',190]].map(([n,c,x])=>bar(x,218,10,10,c)+T(x+15,228,n,'sm','start')).join('');
  return{svg:g,out:[['原來的力學能',E.toFixed(0)+' J','E=mgh'],['滑行距離 d',f1(D,1)+' m','d=\\frac{h}{\\mu_k}'],['產生的熱能',Q.toFixed(0)+' J','f_kd']],say:c<1?'坡道是光滑的，重力位能變成動能，力學能不變。':b<1?'動摩擦力作負功，動能逐漸變成熱能。':'物體停止，原來的力學能全部變成熱能。質量 1.0 kg，g 取 10 m/s²。'}}},
loop:{side:1,cmp:1,hue:HE,h:256,on(k,s){s.st=null},ctl:[{k:'v',n:'最低點的初速',u:'m/s',min:3,max:9,step:.1,v:7.5}],
 // th 從最低點逆時針量；離開軌道後改成拋物線
 step(s,dt){if(!s.st)s.st={th:0,w:s.v,f:0,t:0};const q=s.st;dt*=.45;if(q.f){if(q.L){q.L+=dt;if(q.L>.5)s.st=null;return}q.x+=q.vx*dt;q.y+=q.vy*dt-5*dt*dt;q.vy-=10*dt;const r=Math.hypot(q.x,q.y);if(r>=1&&(q.y<0||q.x*q.vx>0)){q.x/=r;q.y/=r;q.L=.001}return}
  for(let i=0;i<10;i++){const d=dt/10;q.w-=10*Math.sin(q.th)*d/2;q.th+=q.w*d;q.w-=10*Math.sin(q.th)*d/2;const N=q.w*q.w+10*Math.cos(q.th);if(N<0&&s.v*s.v<49.9){q.f=1;q.t=0;q.x=Math.sin(q.th);q.y=-Math.cos(q.th);q.vx=q.w*Math.cos(q.th);q.vy=q.w*Math.sin(q.th);return}}if(s.v*s.v>=49.9){const e=s.v*s.v-20*(1-Math.cos(q.th));q.w=Math.sqrt(Math.max(e,.01))}},
 draw(s){const q=s.st||{th:.9,f:0,w:Math.sqrt(Math.max(0,s.v*s.v-20*(1-Math.cos(.9))))},cx=180,cy=126,R=104,x=q.f?q.x:Math.sin(q.th),y=q.f?q.y:-Math.cos(q.th),px=cx+x*(R-10),py=cy-y*(R-10),v2=s.v*s.v,full=v2>=49.9,osc=v2<=20.05;
  let g=ball(cx,cy,R,'gl').replace('class="gl"','class="gl" style="fill:none;stroke-width:4"')+ball(cx,cy,3,'dk')+seg2(cx-R,cy,cx+R,cy,'gl thin dash')+T(cx,cy+18,'圓心','sm');
  if(!full&&!osc){const a=(v2/10-2)/3,X=cx+R*Math.sqrt(1-a*a),Y=cy-R*a;g+=seg2(X-8,Y,X+12,Y,'gl')+T(X+16,Y+(a>.85?-4:5),'離開','sm','start')}
  if(!q.f){const v=Math.abs(q.w),N=Math.max(0,q.w*q.w+10*Math.cos(q.th)),n=Math.min(70,N*1.1);g+=arr(px,py,px-x*n,py+y*n,'f')+arr(px,py,px+Math.cos(q.th)*q.w*7,py-Math.sin(q.th)*q.w*7,'v')}
  g+=ball(px,py,9,'b1')+mk(8,22,'速度 {v}','lb v')+mk(8,42,'正向力 {N}','lb f');
  const top=v2-40;return{svg:g,out:[['繞完整圈至少要','7.07 m/s','v=\\sqrt{5gR}'],['最高點的速率',full?f1(Math.sqrt(top),2)+' m/s':'到不了最高點'],['最高點的正向力 N',full?f1(Math.max(0,top-10)/10,1)+' 倍重量':'無']],say:full?'速率夠大，小球可以繞完整圈。':osc?'上升不超過圓心的高度就停下來，沿著軌道滑回去，來回擺動。':'超過圓心的高度後，正向力變成零，小球離開軌道，沿著拋物線落下。'}}},
spE:{side:1,cmp:1,still:1,hue:HE,h:266,ctl:[{k:'x',n:'伸長量 x',u:'cm',min:0,max:20,step:1,v:10},{k:'k',n:'彈性常數 k',u:'N/m',min:100,max:300,step:50,v:200}],
 draw(s){const x=s.x/100,F=s.k*x,U=.5*s.k*x*x,ox=60,X=c=>ox+c*13,Y=f=>222-f*2.1;
  let g=`<rect x="6" y="14" width="8" height="42" class="dkf"/>`+seg2(6,58,352,58,'gl')+spr(14,X(s.x)+30,38)+`<rect x="${X(s.x)+30}" y="24" width="24" height="32" rx="3" class="b1"/>`;
  if(F>4)g+=arr(X(s.x)+54,40,X(s.x)+54+F*.45,40,'f');
  g+=`<path d="M${X(0)} ${Y(0)}L${X(s.x)} ${Y(F)}V${Y(0)}z" style="fill:var(--x);opacity:.4"/>`+arr(ox,222,ox,84,'dkl')+arr(ox,222,350,222,'dkl')+`<path d="M${X(0)} ${Y(0)}L${X(20)} ${Y(s.k*.2)}" class="ln f"/>`+T(ox+10,90,'手的力 F（N）','sm','start')+T(350,260,'伸長量 x（cm）','sm','end')+[5,10,15,20].map(t=>seg2(X(t),222,X(t),227,'gl thin')+(t<20?T(X(t),239,t,'sm'):T(X(t),239,t,'sm'))).join('')+[20,40,60].map(f=>seg2(ox-4,Y(f),ox,Y(f),'gl thin')+T(ox-8,Y(f)+4,f,'sm','end')).join('')+ball(X(s.x),Y(F),5,'b1');
  return{svg:g,out:[['手的力 F',f1(F)+' N','F=kx'],['彈性位能 U<sub>s</sub>',f1(U,2)+' J','U_s=\\frac{1}{2}kx^2'],['伸長 10 cm 時的彈性位能',f1(s.k*.005,2)+' J']],say:!s.x?'彈簧是原長，沒有儲存能量。':s.x===20?'伸長量是 10 cm 的 2 倍，彈性位能是 4 倍。':'三角形的底是伸長量，高是力，面積就是彈性位能。'}}},
shmE:{side:1,cmp:1,hue:HE,h:262,ctl:[{k:'R',n:'振幅 R',u:'cm',min:8,max:20,step:1,v:16}],
 step(s,dt){s.ph+=dt*1.7},
 draw(s){const x=s.R*Math.cos(s.ph),k=100,U=.5*k*(x/100)**2,E=.5*k*(s.R/100)**2,K=E-U,cx=150,X=c=>cx+c*6,Y=e=>222-e*62;
  let g=`<rect x="4" y="16" width="8" height="42" class="dkf"/>`+seg2(4,60,300,60,'gl')+spr(12,X(x)-14,40)+`<rect x="${(X(x)-14).toFixed(1)}" y="26" width="28" height="32" rx="3" class="b1"/>`+seg2(cx,14,cx,222,'gl thin dash');
  g+=plot(a=>.5*k*(a/100)**2,-20.5,20.5,X,Y,'ln x')+seg2(X(-s.R),Y(E),X(s.R),Y(E),'ln r')+seg2(X(x),Y(0),X(x),Y(U),'ln x').replace('class="ln x"','class="ln x" style="stroke-width:7;stroke-linecap:butt"')+seg2(X(x),Y(U),X(x),Y(E),'ln v').replace('class="ln v"','class="ln v" style="stroke-width:7;stroke-linecap:butt"')+seg2(10,222,292,222,'gl')+[-20,-10,0,10,20].map(t=>seg2(X(t),222,X(t),227,'gl thin')+T(X(t),241,sg(t,0),'sm')).join('')+T(150,258,'位置 x（cm）','sm');
  g+=stack(312,222,34,124,2,[[U,'x'],[K,'v']]).replace(/<path d="M312 [\d.]+h34" class="gl dash"\/>/,'');
  g+=key(276,84,[['動能 K','v'],['彈性位能','x']]);
  return{svg:g,out:[['動能 K',f1(K,2)+' J'],['彈性位能 U<sub>s</sub>',f1(U,2)+' J','U_s=\\frac{1}{2}kx^2'],['力學能 E',f1(E,2)+' J','E=\\frac{1}{2}kR^2'],['最大速率',f1(s.R/10,2)+' m/s']],say:K<E*.08?'接近端點，速率接近零，能量幾乎都是彈性位能。':U<E*.08?'接近平衡點，彈簧接近原長，能量幾乎都是動能。':'綠色加藍色的高度一直等於橘線，力學能不變。'}}},
urg:{side:1,cmp:1,still:1,hue:HE,h:242,ctl:[{k:'r',n:'到地心的距離 r',u:'R',min:1,max:8,step:.1,v:2,fmt:x=>x.toFixed(1)+' R'}],
 draw(s){const x0=34,X=r=>x0+r*39,Y=u=>50-u*150,u=-1/s.r;
  let g=`<rect x="${x0}" y="50" width="39" height="158" class="ea" opacity=".35"/>`+T(x0+20,196,'地球','sm')+plot(r=>-1/r,1,8,X,Y,'ln x')+arr(x0,214,x0,18,'dkl')+arr(x0,50,356,50,'dkl')+T(x0+8,20,'重力位能 U','sm','start')+T(356,38,'距離 r','sm','end')+[1,2,4,6,8].map(t=>seg2(X(t),46,X(t),54,'gl thin')+T(X(t)+(t===8?-4:0),40-(t===8?0:0),t===8?'':t+'R','sm')).join('')+T(x0-6,54,'0','sm','end')+seg2(x0,Y(-1),X(1),Y(-1),'gl thin dash');
  g+=seg2(X(s.r),50,X(s.r),Y(u),'gl dash')+ball(X(s.r),Y(u),7,'b1')+T(X(1)+8,Y(-1)+6,'−GMm/R','sm','start');
  return{svg:g,out:[['重力位能 U',sg(u,3)+' GMm/R','U=-\\frac{GMm}{r}'],['引力（地面的幾倍）',f1(1/s.r/s.r,3)+' 倍','F=\\frac{GMm}{r^2}'],['到無窮遠還需要的能量',f1(1/s.r,3)+' GMm/R']],say:s.r===1?'在地球表面，位能最小，被束縛得最緊。':s.r>=6?'曲線很平，表示引力很小，位能接近零。':'離地球愈遠，位能愈大，但還是負的。曲線愈陡的地方，引力愈大。'}}},
orb:{side:1,cmp:1,hue:HE,h:264,ctl:[{k:'r',n:'軌道半徑 r',u:'R',min:1.2,max:4,step:.1,v:2,fmt:x=>x.toFixed(1)+' R'}],
 step(s,dt){s.ph+=dt*2.6/s.r**1.5},
 draw(s){const cx=106,cy=126,k=24,x=cx+s.r*k*Math.cos(s.ph),y=cy-s.r*k*Math.sin(s.ph),K=.5/s.r,v=Math.sqrt(1/s.r)*30;
  let g=ball(cx,cy,(s.r*k).toFixed(1),'ring')+ball(cx,cy,k,'ea')+arr(x,y,x-v*Math.sin(s.ph),y-v*Math.cos(s.ph),'v')+ball(x,y,6,'b1');
  const y0=94,H=150,B=(X,v,c,n)=>{const h=Math.abs(v)*H;return bar(X-15,v>0?y0-h:y0,30,h,c)+T(X,v>0?y0-h-7:y0+h+16,sg(v,2),'bd')+T(X,257,n,'sm')};
  g+=seg2(222,y0,356,y0,'gl')+B(244,K,'v','動能')+B(289,-2*K,'x','位能')+B(334,-K,'net','力學能');
  return{svg:g,out:[['動能 K',f1(K,3)+' GMm/R','K=\\frac{GMm}{2r}'],['重力位能 U','−'+f1(2*K,3)+' GMm/R'],['力學能 E','−'+f1(K,3)+' GMm/R','E=-\\frac{GMm}{2r}']],say:s.r>=3?'軌道高，速率小，動能小；力學能比較接近零，也就是比較大。':'動能的大小是位能的一半，和力學能的大小相同。'}}},
esc:{side:1,cmp:1,still:1,hue:HE,h:246,ctl:[{k:'v',n:'射出的初速',u:'km/s',min:4,max:13,step:.1,v:9}],
 draw(s){const x0=34,ve=11.2,e=(s.v/ve)**2-1,X=r=>x0+r*39,Y=u=>78-u*128,rm=e<-.002?-1/e:Infinity,end=Math.min(rm,8.1);
  let g=`<rect x="${x0}" y="${78}" width="39" height="136" class="ea" opacity=".35"/>`+T(x0+20,204,'地球','sm')+`<path d="M${X(1)} ${Y(-1)}${(()=>{let d='';for(let i=0;i<=40;i++){const r=1+(end-1)*i/40;d+='L'+X(r).toFixed(1)+' '+Y(-1/r).toFixed(1)}return d})()}L${X(end).toFixed(1)} ${Y(e).toFixed(1)}L${X(1)} ${Y(e).toFixed(1)}z" style="fill:var(--v);opacity:.22"/>`+plot(r=>-1/r,1,8.1,X,Y,'ln x')+`<line x1="${X(1)}" y1="${Y(e).toFixed(1)}" x2="${X(end).toFixed(1)}" y2="${Y(e).toFixed(1)}" class="ln r"/>`;
  g+=arr(x0,220,x0,18,'dkl')+arr(x0,78,356,78,'dkl')+T(x0+8,18,'能量','sm','start')+T(356,66,'距離 r','sm','end')+T(x0-6,82,'0','sm','end')+[2,4,6].map(t=>seg2(X(t),74,X(t),82,'gl thin')+T(X(t),Math.abs(e)<.2&&e>=0?68:68,t+'R','sm')).join('');
  if(rm<=8.1)g+=ball(X(rm),Y(e),7,'b1')+seg2(X(rm),Y(e),X(rm),214,'gl dash')+T(X(rm)+(X(rm)>290?-6:6),212,'最高點','sm',X(rm)>290?'end':'start');
  g+=T(X(1)+(e<-.6?60:12),e<-.6?236:236,'藍色的高度是動能','sm','start');
  const h=(rm-1)*6370,out=e>=-.002;return{svg:g,out:[['力學能 E',sg(e,2)+' GMm/R'],['最高點的離地高度',out?'沒有最高點':h>99999?(h/1e4).toFixed(0)+' 萬 km':h.toFixed(0)+' km'],['到無窮遠時的速率',out?f1(Math.sqrt(Math.max(0,s.v*s.v-ve*ve)))+' km/s':'到不了']],say:Math.abs(s.v-ve)<.05?'剛好是脫離速度，力學能是零，到無窮遠時速率也剛好是零。':out?'力學能大於零，橘線和綠線不再相交，物體一去不回，而且到無窮遠時還有剩餘的速率。':rm>8.1?'已經可以飛得很遠，但是最後還是會掉回來。':'力學能小於零，橘線碰到綠線的地方動能是零，物體從這裡掉回來。'}}},
// 進階頁 adv-blocks：丹尼斯的積木
blkE:{side:1,cmp:1,still:1,hue:HE,h:250,seg:{k:'o',v:'0',o:[['0','窗戶關好'],['1','窗外有 2 塊']]},ctl:[{k:'b',n:'藏在箱子裡',u:'塊',min:0,max:8,step:1,v:4},{k:'w',n:'沉在水裡',u:'塊',min:0,max:8,step:1,v:3}],
 draw(s){const o=s.o==='1'?2:0,n=28-o-s.b-s.w,bk=(x,y)=>`<rect x="${x}" y="${y}" width="13" height="13" rx="2" class="b1"/>`,m=500+100*s.b,h=15+.5*s.w,top=184-62-s.w*4;let g=seg2(0,184,360,184,'gl');
  for(let i=0;i<n;i++)g+=bk(8+i%7*16,168-Math.floor(i/7)*16);
  g+=`<rect x="10" y="12" width="92" height="58" rx="3" style="fill:#bfe3f7;stroke:#6b4a2b;stroke-width:4"/>`+(o?bk(36,50)+bk(58,50):seg2(56,12,56,70,'gl thin')+seg2(10,41,102,41,'gl thin'));
  g+=`<rect x="146" y="100" width="76" height="54" rx="4" style="fill:#c98f4e;stroke:#6b4a2b;stroke-width:3"/><path d="M142 100H226" style="stroke:#6b4a2b;stroke-width:7;stroke-linecap:round"/>`+`<rect x="150" y="158" width="68" height="25" rx="4" class="dkf"/><text x="184" y="176" text-anchor="middle" style="fill:#ffe08a;font-size:15px;font-weight:700">${m} g</text>`+T(184,88,'不准打開','sm');
  g+=`<rect x="262" y="${top}" width="82" height="${184-top}" style="fill:#7d6a4a"/><path d="M262 74V184H344V74" class="gl"/>`+T(303,top-8,'水深 '+h.toFixed(1)+' cm','sm');
  [['看得到',n,56],['箱子裡',s.b,184],['水裡',s.w,303]].forEach(([t,k,x])=>g+=T(x,206,t,'sm')+T(x,232,k,'bd'));g+=T(120,232,'＋','bd')+T(244,232,'＋','bd');
  return{svg:g,out:[['箱子裡的積木',s.b+' 塊','\\frac{m_{\\text{箱}}-500}{100}'],['水裡的積木',s.w+' 塊','\\frac{h_{\\text{水}}-15.0}{0.5}'],['三項的總和',28-o+' 塊']],say:o?'總和變成 26 塊。公式沒有錯，是有 2 塊離開了房間。':s.b+s.w?'看得到的變少了，但是把三項加起來，還是 28 塊。':'積木全部看得到，直接數就是 28 塊。'}}}
});
