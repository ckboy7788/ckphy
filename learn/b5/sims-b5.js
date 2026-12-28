// 能量（b5）的圖。多數沿用選修 en、he、at、ci 與 th 的圖，kin2、joule、convE、effi、emc、rod、pp、modr 是本章新做的
const T_=T;
// ===== 取自 en
(()=>{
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
  return{svg:g,out:[['沿位移方向的分量',sg(s.F*c)+' N',''],['功 W',sg(W,0)+' J','']],say:s.q===90?'力和位移垂直，沿著位移方向沒有分量，不作功。':s.q<90?'夾角小於 90°，力幫忙物體前進，作正功。':'夾角大於 90°，力阻擋物體前進，作負功。'}}},
up:{side:1,cmp:1,hue:HE,h:246,on(k,s){s.c=0},ctl:[{k:'v',n:'拋出的速率 v₀',u:'m/s',min:10,max:20,step:1,v:20}],
 step(s,dt){s.c=(s.c||0)+dt*.7;if(s.c>s.v/5)s.c=0},
 draw(s){const t=s.c??.9,h=Math.max(0,s.v*t-5*t*t),v=s.v-10*t,E=s.v*s.v/2,U=10*h,K=E-U,y0=222,k=9.2,x=92,y=y0-h*k;
  let g=seg2(20,y0,350,y0,'gl')+seg2(46,y0,46,y0-20*k,'gl thin')+[0,5,10,15,20].map(m=>seg2(41,y0-m*k,46,y0-m*k,'gl thin')+T(37,y0-m*k+4,m,'sm','end')).join('')+T(30,18,'高度（m）','sm','start')+ball(x,y,8,'b1');
  if(Math.abs(v)>.8)g+=arr(x,y,x,y-v*2.4,'v')+lab(x+10,y-v*1.6+5,'{v}','v');
  g+=stack(180,y0,54,184,200,[[U,'x'],[K,'v']]).replace(/<path d="M180 [\d.]+h54" class="gl dash"\/>/,seg2(174,y0-184*E/200,240,y0-184*E/200,'gl dash'))+key(252,150,[['動能 K','v'],['重力位能 U','x']])+T(207,y0+18,'力學能','sm');
  return{svg:g,out:[['動能 K',K.toFixed(0)+' J'],['重力位能 U<sub>g</sub>',U.toFixed(0)+' J','U_g=mgh'],['力學能 E',E.toFixed(0)+' J','E=K+U']],say:Math.abs(K-U)<E*.12?'動能和位能差不多各一半，高度大約是最大高度的一半。':Math.abs(v)<1.5?'接近最高點，動能幾乎全部變成重力位能。':v>0?'上升時，動能變成重力位能，總和不變。':'下降時，重力位能變回動能，總和不變。'}}},
rough:{side:1,cmp:1,hue:HE,h:240,on(k,s){s.c=0},ctl:[{k:'h',n:'出發的高度 h',u:'m',min:1,max:3,step:.5,v:2},{k:'u',n:'動摩擦係數',u:'',min:.2,max:.6,step:.1,v:.4,fmt:x=>x.toFixed(1)}],
 step(s,dt){s.c=(s.c||0)+dt*.5;if(s.c>2.7)s.c=0},
 draw(s){const c=s.c??1.4,k=30,y=128,xr=112,S=16,D=s.h/s.u,E=10*s.h,a=Math.min(1,c),b=Math.max(0,Math.min(1,c-1));
  // 坡道：高度 h(1−p)²；水平段用等減速的時間比例
  const R=p=>[20+(xr-20)*p,y-s.h*k*(1-p)**2],p=a<1?a*a:1,sl=D*(1-(1-b)**2),pt=a<1?R(p):[xr+sl*S,y],U=a<1?E*(1-p)**2:0,Q=E*sl/D,K=E-U-Q;let d='';for(let i=0;i<=30;i++)d+=(i?'L':'M')+R(i/30).map(z=>z.toFixed(1));
  let g=`<path d="${d}L${xr} ${y+10}H20z" class="road"/><path d="${d}" class="gl"/>`+`<rect x="${xr}" y="${y}" width="248" height="10" class="tar"/>`+seg2(xr,y,360,y,'gl')+[...Array(20)].map((_,i)=>seg2(xr+6+i*12.4,y+9,xr+11+i*12.4,y+2,'gl thin')).join('');
  g+=seg2(xr+D*S,y-26,xr+D*S,y,'gl thin dash')+T(Math.min(xr+D*S,340),y-32,'停止','sm')+`<rect x="${(pt[0]-9).toFixed(1)}" y="${(pt[1]-18).toFixed(1)}" width="18" height="17" rx="3" class="b1"/>`+T(236,y+26,'粗糙的水平面','sm')+T(66,y+26,'光滑坡道','sm');
  const W=8.8,X=20;g+=bar(X,176,U*W,24,'x')+bar(X+U*W,176,K*W,24,'v')+bar(X+(U+K)*W,176,Q*W,24,'a')+`<path d="M${X} 170V206M${X+E*W} 170V206" class="gl thin"/>`+[['重力位能','x',20],['動能','v',118],['熱能','a',190]].map(([n,c,x])=>bar(x,218,10,10,c)+T(x+15,228,n,'sm','start')).join('');
  return{svg:g,out:[['原來的力學能',E.toFixed(0)+' J','E=mgh'],['滑行距離 d',f1(D,1)+' m','d=\\frac{h}{\\mu_k}'],['產生的熱能',Q.toFixed(0)+' J','f_kd']],say:c<1?'坡道是光滑的，重力位能變成動能，力學能不變。':b<1?'動摩擦力作負功，動能逐漸變成熱能。':'物體停止，原來的力學能全部變成熱能。質量 1.0 kg，g 取 10 m/s²。'}}},
lift2:{side:1,cmp:1,hue:HE,h:236,on(k,s){s.c=0},ctl:[{k:'a',n:'甲馬達的功率',u:'W',min:50,max:250,step:25,v:200},{k:'b',n:'乙馬達的功率',u:'W',min:50,max:250,step:25,v:100}],
 step(s,dt){s.c=(s.c||0)+dt*3;if(s.c>1000/Math.min(s.a,s.b)+3)s.c=0},
 draw(s){const c=s.c??3,H=126,y=206,col=(x,P,n)=>{const t=Math.min(c,1000/P),h=t*P/1000,Y=y-22-H*h;return`<rect x="${x-30}" y="24" width="60" height="16" rx="3" class="dkf"/>`+ball(x,46,9,'plate gl')+seg2(x,54,x,Y,'gl')+`<path d="M${x-15} ${Y.toFixed(1)}h30l-4 22h-22z" class="b2"/>`+T(x,18,n+'　'+P+' W','bd')+T(x+44,(Y+16).toFixed(1),f1(t)+' s','bd','start')};
  let g=seg2(20,y,340,y,'gl')+seg2(20,y-22-H,340,y-22-H,'gl thin dash')+col(90,s.a,'甲')+col(244,s.b,'乙')+T(166,y-22-H+16,'5.0 m','sm')+T(180,228,'地面','sm');
  return{svg:g,out:[['各自要作的功','1000 J','W=mgh'],['甲花的時間',f1(1000/s.a)+' s','\\Delta t=\\frac{W}{P}'],['乙花的時間',f1(1000/s.b)+' s']],say:s.a===s.b?'功率相同，同時吊到。':'兩台作的功一樣多，功率大的'+(s.a>s.b?'甲':'乙')+'先吊到。'}}},
spE:{side:1,cmp:1,still:1,hue:HE,h:266,ctl:[{k:'x',n:'伸長量 x',u:'cm',min:0,max:20,step:1,v:10},{k:'k',n:'彈性常數 k',u:'N/m',min:100,max:300,step:50,v:200}],
 draw(s){const x=s.x/100,F=s.k*x,U=.5*s.k*x*x,ox=60,X=c=>ox+c*13,Y=f=>222-f*2.1;
  let g=`<rect x="6" y="14" width="8" height="42" class="dkf"/>`+seg2(6,58,352,58,'gl')+spr(14,X(s.x)+30,38)+`<rect x="${X(s.x)+30}" y="24" width="24" height="32" rx="3" class="b1"/>`;
  if(F>4)g+=arr(X(s.x)+54,40,X(s.x)+54+F*.45,40,'f');
  g+=`<path d="M${X(0)} ${Y(0)}L${X(s.x)} ${Y(F)}V${Y(0)}z" style="fill:var(--x);opacity:.4"/>`+arr(ox,222,ox,84,'dkl')+arr(ox,222,350,222,'dkl')+`<path d="M${X(0)} ${Y(0)}L${X(20)} ${Y(s.k*.2)}" class="ln f"/>`+T(ox+10,90,'手的力 F（N）','sm','start')+T(350,260,'伸長量 x（cm）','sm','end')+[5,10,15,20].map(t=>seg2(X(t),222,X(t),227,'gl thin')+(t<20?T(X(t),239,t,'sm'):T(X(t),239,t,'sm'))).join('')+[20,40,60].map(f=>seg2(ox-4,Y(f),ox,Y(f),'gl thin')+T(ox-8,Y(f)+4,f,'sm','end')).join('')+ball(X(s.x),Y(F),5,'b1');
  return{svg:g,out:[['手的力 F',f1(F)+' N','F=kx'],['彈性位能 U<sub>s</sub>',f1(U,2)+' J','U_s=\\frac{1}{2}kx^2'],['伸長 10 cm 時的彈性位能',f1(s.k*.005,2)+' J']],say:!s.x?'彈簧是原長，沒有儲存能量。':s.x===20?'伸長量是 10 cm 的 2 倍，彈性位能是 4 倍。':'三角形的底是伸長量，高是力，面積就是彈性位能。'}}},
kin2:{side:1,cmp:1,still:1,hue:HE,h:212,ctl:[{k:'m',n:'質量 m',u:'kg',min:1,max:4,step:1,v:2},{k:'v',n:'速率 v',u:'m/s',min:1,max:6,step:1,v:3}],draw(s){const K=s.m*s.v*s.v/2,w=26+s.m*9,x0=60,k=3.9;let g=seg2(10,92,350,92,'gl')+`<rect x="${110-w/2}" y="${92-w*.8}" width="${w}" height="${w*.8}" rx="4" class="b2"/>`+arr(110+w/2+4,92-w*.4,110+w/2+4+s.v*22,92-w*.4,'v','v',8,5)+T(110,114,s.m+' kg','sm')+T(12,140,'動能','bd','start');g+=`<rect x="${x0}" y="150" width="${(K*k).toFixed(1)}" height="22" style="fill:var(--v)"/>`;for(let i=0;i<=72;i+=18)g+=seg2(x0+i*k,174,x0+i*k,180,'gl thin')+T(x0+i*k,196,i+(i===72?' J':''),'sm');return{svg:g,out:[['動能 K',f1(K)+' J','K=\\frac{1}{2}mv^2']],say:'質量變成 2 倍，動能變成 2 倍。速率變成 2 倍，動能變成 4 倍。'}}},
});
})();
// ===== 取自 th
(()=>{
// 熱與物態變化（th）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。溫度紅、熱量紫
const HT={t:'a',T:'a',Q:'f'},WS=4190;
// 溫度換成填色：冷藍、熱紅
const hot=t=>{const k=Math.max(0,Math.min(1,t/100));return`rgb(${Math.round(70+165*k)},${Math.round(140-60*k)},${Math.round(215-155*k)})`};
const rect=(x,y,w,h,f,o=1)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" fill="${f}" opacity="${o}"/>`;
const box=(x,y,w,h,c='gl')=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${(+w).toFixed(1)}" height="${(+h).toFixed(1)}" class="${c}"/>`;
// 溫度計：bx 是中心，y0 到 y1 是刻度範圍，k 是液柱比例 0～1
const thermo=(x,y0,y1,k)=>`<rect x="${x-6}" y="${y0-8}" width="12" height="${y1-y0+16}" rx="6" class="gl"/><circle cx="${x}" cy="${y1+14}" r="11" class="b1h"/><rect x="${x-3}" y="${(y1-(y1-y0)*k).toFixed(1)}" width="6" height="${((y1-y0)*k+12).toFixed(1)}" class="b1h"/>`;
const minus=(x,n=0)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const MET={al:['鋁',900],fe:['鐵',450],cu:['銅',385],alc:['酒精',2440]};
// 三相圖的界線：[溫度 ℃, 壓力 atm]，中間用對數內插
const PH={w:{sub:[[-70,2.6e-6],[-60,1.07e-5],[-40,1.27e-4],[-20,1.02e-3],[-10,2.56e-3],[.01,.00604]],vap:[[.01,.00604],[20,.0231],[40,.0728],[60,.1967],[80,.4675],[100,1],[120,1.96],[140,3.566],[160,6.1]],tp:[.01,.00604],k:-.0075},
 c:{sub:[[-130,.0033],[-120,.0129],[-110,.0454],[-100,.137],[-90,.367],[-78.5,1],[-70,1.95],[-56.6,5.11]],vap:[[-56.6,5.11],[-40,9.92],[-20,19.4],[0,34.4],[20,56.5],[31,72.8]],tp:[-56.6,5.11],k:.018}};
const lerpP=(L,t)=>{for(let i=1;i<L.length;i++)if(t<=L[i][0]){const[a,b]=[L[i-1],L[i]];return Math.exp(Math.log(a[1])+(Math.log(b[1])-Math.log(a[1]))*(t-a[0])/(b[0]-a[0]))}return Infinity};
const lerpT=(L,p)=>{for(let i=1;i<L.length;i++)if(p<=L[i][1]*1.0001){const[a,b]=[L[i-1],L[i]];return a[0]+(b[0]-a[0])*(Math.log(p)-Math.log(a[1]))/(Math.log(b[1])-Math.log(a[1]))}return null};
const patm=p=>p>=10?p.toFixed(0):p>=.95?p.toFixed(1):p>=.095?p.toFixed(2):p>=.0095?p.toFixed(3):p.toFixed(4);
// 三相圖。D 是物質資料，溫度 t0～t1，壓力 10^p0～10^p1
const phase=(D,t0,t1,p0,p1,def,tick,names)=>({side:1,cmp:1,still:1,hue:HT,h:270,ctl:[{k:'t',n:'溫度 t',u:'℃',min:t0,max:t1,step:1,v:def[0],pm:1,fmt:x=>minus(x)+' ℃'},{k:'p',n:'壓力 P',u:'atm',min:p0,max:p1,step:.1,v:def[1],pm:0,fmt:x=>patm(10**x)+' atm'}],
 draw(s){const x0=52,x1=350,y0=26,y1=226,X=t=>x0+(t-t0)/(t1-t0)*(x1-x0),Y=p=>y1-(Math.log10(p)-p0)/(p1-p0)*(y1-y0),p=10**s.p,t=s.t,[Tt,Pt]=D.tp,tf=P=>Tt+D.k*(P-Pt),top=10**p1;
  const pts=L=>L.filter(a=>a[1]>=10**p0*.2),pl=(L)=>pts(L).map(a=>X(a[0]).toFixed(1)+' '+Y(a[1]).toFixed(1)),id='ph'+(D===PH.w?'w':'c');
  const sub=pl(D.sub),vap=pl(D.vap),fus=[...Array(12)].map((_,i)=>{const q=Pt*(top/Pt)**(i/11);return X(tf(q)).toFixed(1)+' '+Y(q).toFixed(1)}),end=D===PH.c;
  let g=`<defs><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}"/></clipPath></defs><g clip-path="url(#${id})">`;
  g+=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" class="phg"/><path d="M${x0-200} ${y1+200}L${sub.join('L')}L${fus.join('L')}L${fus[11].split(' ')[0]} -50L${x0-200} -50z" class="phs"/>`;
  g+=`<path d="M${vap.join('L')}${end?`L${vap.at(-1).split(' ')[0]} -50`:`L${x1+90} ${y0-90}`}L${fus[11].split(' ')[0]} -50L${[...fus].reverse().join('L')}z" class="phl"/>`;
  g+=`<path d="M${sub.join('L')}M${vap.join('L')}M${fus.join('L')}" class="gl"/>`+seg2(x0,Y(p),x1,Y(p),'gl dash')+seg2(X(t),y0,X(t),y1,'gl dash')+'</g>';
  g+=box(x0,y0,x1-x0,y1-y0,'gl thin')+tick.map(a=>seg2(X(a),y1,X(a),y1+5,'gl thin')+T(X(a),y1+19,minus(a),'sm')).join('');for(let i=p0;i<=p1;i++)g+=seg2(x0-5,Y(10**i),x0,Y(10**i),'gl thin')+T(x0-8,Y(10**i)+4,i<-2?'0.001':String(+(10**i).toFixed(3)),'sm','end');
  g+=T(201,262,'溫度 t（℃）','sm')+T(4,15,'壓力 P（atm）','sm','start');names.forEach(n=>g+=T(X(n[1]),Y(n[2]),n[0],'bd'));
  g+=ball(X(Tt),Y(Pt),4.5,'dk')+T(X(Tt)+8,Y(Pt)+16,'三相點','sm','start')+(end?ball(X(31),Y(72.8),4,'dk')+T(X(31)-6,Y(72.8)-7,'臨界點','sm','end'):'')+ball(X(t),Y(p),7,'b1h');
  const above=p>Pt,mp=above?tf(p):null,bp=above?lerpT(D.vap,p):null,sp=above?null:lerpT(D.sub,p),nr=(a,b)=>b!==null&&Math.abs(a-b)<.5;
  let st;if(above)st=nr(t,mp)?'固體和液體共存':t<mp?'固體':bp!==null&&nr(t,bp)?'液體和氣體共存':bp===null?(end?(t>31?'超臨界流體':'液體'):'液體'):t<bp?'液體':'氣體';else st=nr(t,sp)?'固體和氣體共存':t<sp?'固體':'氣體';
  const f=x=>x===null?'沒有':minus(x,Math.abs(x)<1&&Math.abs(x)>.004?1:0).replace(/^−0(\.0)?$/,'0')+' ℃';
  return{svg:g,out:[['狀態',st],above?['這個壓力下的熔點',f(mp)]:['這個壓力下的昇華點',f(sp)],...(above?[['這個壓力下的沸點',bp===null?(end?'沒有':'高於 '+t1+' ℃'):f(bp)]]:[])],
   say:!above?'壓力低於三相點，圖上的水平線只經過固體和氣體，所以固體受熱會直接昇華。':bp===null&&end?'壓力超過臨界點，液體和氣體之間沒有明顯的分界。':'壓力高於三相點，溫度由低到高，會依序經過固體、液體、氣體。'}}});
// 水的密度（kg/m³），Tanaka 2001
const rhoW=t=>999.97495*(1-(t-3.983035)**2*(t+301.797)/(522528.9*(t+69.34881)));

Object.assign(SIMS,{
part:{side:1,cmp:1,h:216,hue:HT,ctl:[{k:'t',n:'溫度 t',u:'℃',min:-35,max:135,step:10,v:-15,fmt:x=>minus(x)+' ℃'}],
 step(s,dt){s.c=(s.c||0)+dt},
 draw(s){const c=s.c||0,K=s.t<0?0:s.t<100?1:2,x0=80,y0=12,w=200,h=192,N=36,tri=(p,L)=>{p=((p%(2*L))+2*L)%(2*L);return p>L?2*L-p:p},v=Math.sqrt((s.t+273)/273);let g=box(x0,y0,w,h);
  for(let i=0;i<N;i++){const a=i*2.399,b=i*1.71;let x,y;
   if(K===0){const A=1.2+(s.t+35)/35*1.6;x=x0+100-(5-2*(i%6))*11+A*Math.sin(c*17+a);y=y0+h-12-Math.floor(i/6)*22+A*Math.cos(c*19+b)}
   else if(K===1){const q=.5+(s.t/100)*.9;x=x0+12+(i%9)*22+10*Math.sin(c*q*1.3+a)+7*Math.sin(c*q*2.1+b);y=y0+h-12-Math.floor(i/9)*21+6*Math.sin(c*q*1.7+b*2)+3*Math.cos(c*q*2.6+a);x=Math.max(x0+10,Math.min(x0+w-10,x));y=Math.min(y0+h-10,y)}
   else{const sp=90*v*(.6+.8*((i*7)%10)/10);if(i%3)continue;x=x0+10+tri(i*53+c*sp*Math.cos(a),w-20);y=y0+10+tri(i*37+c*sp*Math.sin(a),h-20)}
   g+=ball(x.toFixed(1),y.toFixed(1),9,'mol')}
  return{svg:g,out:[['狀態',['固體（冰）','液體（水）','氣體（水蒸氣）'][K]],['絕對溫度 T',(s.t+273.15).toFixed(0)+' K']],say:['分子在固定的位置附近振動，排列很規則。溫度愈高，振動得愈激烈。','分子還是靠得很近，但是可以互相滑動，所以沒有固定的形狀。','分子離得很遠，幾乎不受彼此的吸引，到處飛，充滿整個容器。'][K]}}},
eqm:{side:1,cmp:1,h:216,hue:HT,on(k,s){s.c=0},ctl:[{k:'a',n:'甲原來的溫度 t甲',u:'℃',min:0,max:100,step:10,v:90},{k:'b',n:'乙原來的溫度 t乙',u:'℃',min:0,max:100,step:10,v:20}],
 step(s,dt){s.c=(s.c||0)+dt;if(s.c>9)s.c=0},
 draw(s){const d=(s.a-s.b)*Math.exp(-(s.c||0)*.62),m=(s.a+s.b)/2,ta=m+d/2,tb=m-d/2,D=Math.abs(d),cup=(x,t,n)=>rect(x,70,104,106,hot(t),.75)+box(x,70,104,106)+thermo(x+52,26,120,t/100)+T(x+(x<150?22:82),64,n,'bd')+T(x+52,202,f1(t,1)+' ℃','bd ca');
  let g=cup(76,ta,'甲')+cup(180,tb,'乙');
  if(D>1.5){const w=2+D/9,q=d>0?1:-1,y=162,L=30;g+=`<g class="htf"><path d="M${180-q*L} ${y}H${180+q*(L-12)}" class="f" fill="none" stroke-width="${w.toFixed(1)}"/><path d="M${180+q*L} ${y}l${-q*14} ${-5-w/2}v${10+w}z" class="hd f"/></g>`+T(180,148,'熱量 Q','cf')}
  return{svg:g,out:[['兩杯水的溫度差',f1(D,1)+' ℃'],['平衡溫度',f1(m,1)+' ℃']],say:s.a===s.b?'兩杯水的溫度本來就相同，已經是熱平衡，沒有熱量流動。':D<1.5?'兩邊的溫度幾乎相同，達成熱平衡，熱量不再流動。':`熱量從溫度高的${d>0?'甲':'乙'}流到溫度低的${d>0?'乙':'甲'}。溫度差愈小，流得愈慢。`}}},
});
})();
// ===== 取自 he
(()=>{
// 熱學（he）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。壓力紫、體積綠、溫度紅、動能與速率藍
const HG={gas:1,P:'f',V:'x',T:'a',K:'v',U:'v',v:'v',Q:'a',W:'f',F:'f'};
const bar=(x,y,w,h,c,o=.75)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" style="fill:var(--${c});opacity:${o}"/>`;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const plot=(f,a,b,X,Y,c,n=60)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}return`<path d="${d}" class="${c}"/>`};
const fold=u=>{u=((u%2)+2)%2;return u>1?2-u:u},hs=i=>{const z=Math.sin(i*12.9898+4.1)*43758.5453;return z-Math.floor(z)};
// 分子：在 (x,y,w,h) 的盒子裡來回反彈，c 是走過的路程，每一個的速率不同
const mol=(n,c,x,y,w,h,r,cls,z=0)=>[...Array(n)].map((_,i)=>{const a=hs(i+z)*2*PI,v=.6+.8*hs(i+z+50),X=x+r+fold(hs(i+z+100)*2+c*v*Math.cos(a)/w)*(w-2*r),Y=y+r+fold(hs(i+z+150)*2+c*v*Math.sin(a)/h)*(h-2*r);return ball(X.toFixed(1),Y.toFixed(1),r,cls)}).join('');
const hotc=T=>`color-mix(in srgb,var(--a) ${Math.max(0,Math.min(100,(T-200)/5)).toFixed(0)}%,var(--v))`; // 冷藍熱紅的底色
const room=(x,y,w,h,T)=>`<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" style="fill:${hotc(T)};opacity:.2"/>`;
const HG_='#8d99a5'; // 水銀
const tube=(d,w=20)=>`<path d="${d}" style="fill:none;stroke:var(--ink);stroke-width:${w}"/><path d="${d}" style="fill:none;stroke:var(--card);stroke-width:${w-4}"/>`;
const merc=(d,w=16)=>`<path d="${d}" style="fill:none;stroke:${HG_};stroke-width:${w}"/>`;
const flow=(s,dt,k=60)=>{s.c=(s.c||0)+dt*k};
const cyl=(x,w,yb,h,T,n,c)=>room(x,yb-h,w,h,T)+mol(n,c,x,yb-h,w,h,3.4,'dkf')+`<path d="M${x} 30V${yb}H${x+w}V30" class="gl"/><rect x="${x+2}" y="${(yb-h-10).toFixed(1)}" width="${w-4}" height="10" class="b1"/><path d="M${x+w/2} ${(yb-h-10).toFixed(1)}V${Math.max(4,yb-h-40).toFixed(1)}" class="gl" style="stroke-width:5"/>`;

Object.assign(SIMS,{
zero:{side:1,cmp:1,still:1,hue:HG,h:230,seg:{k:'m',v:'P',o:[['P','體積固定'],['V','壓力固定']]},ctl:[{k:'t',n:'攝氏溫度 t',u:'°C',min:-150,max:200,step:10,v:100}],
 draw(s){const X=t=>46+(t+273)*.62,Y=p=>186-p*72,p=(s.t+273)/273,n=s.m==='P'?'壓力 P':'體積 V',c=s.m==='P'?'f':'x';
  let g=arr(20,186,356,186,'dkl')+arr(X(0),186,X(0),20,'dkl')+T(X(0)+12,26,n+'（0 °C 時是 1）','sm','start')+T(354,224,'溫度 t（°C）','sm','end')+[-200,-100,0,100,200].map(t=>seg2(X(t),186,X(t),191,'gl thin')+T(X(t),203,sg(t,0),'sm')).join('')+T(20,172,'−273','bd','start')+seg2(X(0)-4,Y(1),X(0)+4,Y(1),'gl thin')+T(X(0)-8,Y(1)-4,'1','sm','end');
  for(const[k,q]of[[1,c],[.55,'']]){const f=t=>k*(t+273)/273;g+=plot(f,-150,210,X,Y,q?'ln '+q:'gl thin',2)+plot(f,-273,-150,X,Y,'gl dash',2)}
  g+=seg2(X(s.t),186,X(s.t),Y(p),'gl thin dash')+ball(X(-273),186,5,'dkf')+ball(X(s.t),Y(p),6,'b1');
  return{svg:g,out:[['絕對溫度 T',(s.t+273)+' K','T=t+273'],[n,p.toFixed(2)+' 倍'],[n[0]==='壓'?'P 除以 T':'V 除以 T','不變',s.m==='P'?'\\frac{P}{T}=\\text{定值}':'\\frac{V}{T}=\\text{定值}']],say:'兩條直線代表不同的'+(s.m==='P'?'體積':'壓力')+'，往低溫延長後都交在 −273 °C。'+(s.t<0?'真實的氣體在到達這個溫度以前就變成液體了。':'')}}},
});
})();
// ===== 取自 at
(()=>{
// 原子結構（at）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。總能量與光子能量紅、動能與速率藍、位能綠、力紫
const HT={at:1,E:'a',K:'v',U:'x',F:'f',v:'v'},POS='#e8590c',NEG='light-dark(#2b4a9b,#5f94f2)',D2=PI/180;
const f1_=v=>(+v).toFixed(1);
const ln_=(x1,y1,x2,y2,st)=>`<line x1="${f1_(x1)}" y1="${f1_(y1)}" x2="${f1_(x2)}" y2="${f1_(y2)}" style="${st}"/>`;
const rc_=(x,y,w,h,st)=>`<rect x="${f1_(x)}" y="${f1_(y)}" width="${f1_(w)}" height="${f1_(h)}" style="${st}"/>`;
const pa_=(d,st)=>`<path d="${d}" style="fill:none;${st}"/>`;
const clip_=(id,x,y,w,h,g)=>`<clipPath id="at-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#at-${id})">${g}</g>`;
const A_=(x1,y1,x2,y2,c,lb,dx,dy)=>arr(...[x1,y1,x2,y2].map(v=>+f1_(v)),c,lb,dx,dy);
const N_=(x1,y1,x2,y2,lb,dx,dy)=>net(...[x1,y1,x2,y2].map(v=>+f1_(v)),lb,dx,dy);
const B_=(x,y,r,c)=>ball(f1_(x),f1_(y),r,c);
const chg=(x,y,s,r=9)=>`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:${s>0?POS:s<0?NEG:'#8a93a5'}"/>`+(s?ln_(x-r*.5,y,x+r*.5,y,`stroke:#fff;stroke-width:${Math.max(1.6,r*.2)}`):'')+(s>0?ln_(x,y-r*.5,x,y+r*.5,`stroke:#fff;stroke-width:${Math.max(1.6,r*.2)}`):'');
// ⊙（o>0）、⊗（o<0）：io 是磁場或力的記號，wr 是導線的切口
const io=(x,y,o,r=8,c='var(--x)',w=2)=>r<1.5||!o?'':`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${f1_(r)}" style="fill:light-dark(#fff,#10202e);stroke:${c};stroke-width:${w}"/>`+(o>0?`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${f1_(Math.max(1.4,r*.3))}" style="fill:${c}"/>`:ln_(x-r*.62,y-r*.62,x+r*.62,y+r*.62,`stroke:${c};stroke-width:${w}`)+ln_(x-r*.62,y+r*.62,x+r*.62,y-r*.62,`stroke:${c};stroke-width:${w}`));
const wr=(x,y,o,r=12)=>o?io(x,y,o,r,'var(--a)',3):`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:light-dark(#fff,#10202e);stroke:#8a93a5;stroke-width:3"/>`;
const bg=(x0,y0,x1,y1,dx,dy,o,op=.42)=>{let g='';for(let y=y0;y<=y1+.1;y+=dy)for(let x=x0;x<=x1+.1;x+=dx)g+=io(x,y,o,5.5,'var(--x)',1.4);return`<g style="opacity:${op}">${g}</g>`};
const hd=(x,y,u,v,c,k=5.5)=>`<path d="M${f1_(x+u*k)} ${f1_(y+v*k)}L${f1_(x-u*k-v*k*.9)} ${f1_(y-v*k+u*k*.9)}L${f1_(x-u*k+v*k*.9)} ${f1_(y-v*k-u*k*.9)}z" style="fill:${c}"/>`;
const angL=(x,y,r,a0,a1,t='θ')=>{const p=a=>f1_(x+r*Math.cos(a))+' '+f1_(y-r*Math.sin(a)),m=(a0+a1)/2;return Math.abs(a1-a0)<.05?'':pa_(`M${p(a0)}A${r} ${r} 0 ${Math.abs(a1-a0)>PI?1:0} ${a1>a0?0:1} ${p(a1)}`,'stroke:currentColor;stroke-width:1.5')+T(f1_(x+(r+12)*Math.cos(m)),f1_(y-(r+12)*Math.sin(m)+5),t,'bd')};
// 圓形線圈的磁場（必歐—沙伐定律逐段相加）：軸沿 x，y 由軸線量起
const sup=(n,e)=>`${n}×10${e}`,sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n),sA=v=>sg(v,0)+' A';
const IO=o=>`<svg class="ioc" viewBox="0 0 20 20" role="img" aria-label="${o>0?'穿出紙面':'穿入紙面'}"><circle cx="10" cy="10" r="8"/>${o>0?'<circle cx="10" cy="10" r="2.6" class="d"/>':'<path d="M5 5L15 15M5 15L15 5"/>'}</svg>`;
// 棒形磁鐵：中心 (x,y)，v=1 是直立；d>0 時 N 極在右方（直立時在下方）
const MC={};
const mag=(x,y,L,h,d,v=0)=>{const n=['#d7263d','N','#fff'],q=['#9aa6b8','S','#17303f'],[a,b]=d>0?[q,n]:[n,q],R=(X,Y,c)=>(v?rc_(X-h/2,Y-L/4,h,L/2,'fill:'+c[0])+`<text x="${f1_(X)}" y="${f1_(Y+6)}"`:rc_(X-L/4,Y-h/2,L/2,h,'fill:'+c[0])+`<text x="${f1_(X)}" y="${f1_(Y+6)}"`)+` text-anchor="middle" style="fill:${c[2]};font-weight:700;font-size:16px">${c[1]}</text>`;return v?R(x,y-L/4,a)+R(x,y+L/4,b):R(x-L/4,y,a)+R(x+L/4,y,b)};
// 檢流計：d 由 −1 到 1
const gal=(x,y,d,r=30)=>{const a=PI/2-d*1.05;return`<path d="M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}z" style="fill:light-dark(#fff,#1a3042);stroke:currentColor;stroke-width:1.6"/>`+[-1,0,1].map(q=>{const b=PI/2-q*1.05;return ln_(x+(r-6)*Math.cos(b),y-(r-6)*Math.sin(b),x+r*Math.cos(b),y-r*Math.sin(b),'stroke:currentColor;stroke-width:1.4')}).join('')+ln_(x,y,x+(r-7)*Math.cos(a),y-(r-7)*Math.sin(a),'stroke:var(--a);stroke-width:3')+B_(x,y,3.5,'dkf')};
// 電阻：水平或直立的鋸齒線
const rz=(x0,y0,x1,y1,st='stroke:currentColor;stroke-width:2.4')=>{const L=Math.hypot(x1-x0,y1-y0),u=(x1-x0)/L,w=(y1-y0)/L;let d=`M${f1_(x0)} ${f1_(y0)}`;for(let i=0;i<8;i++){const k=L*(i+.5)/8,s=i%2?7:-7;d+=`L${f1_(x0+u*k-w*s)} ${f1_(y0+w*k+u*s)}`}return pa_(d+`L${f1_(x1)} ${f1_(y1)}`,st)};
// 座標軸：原點 (x,y)、寬 w、往上 u、往下 d
const ax=(x,y,w,u,d,lx,ly,c='')=>A_(x,y,x+w,y,'dkl')+A_(x,y+d,x,y-u,'dkl')+T(x+w,y+17,lx,'bd','end')+T(x-7,y-u+12,ly,c||'bd','end');
const plot=(x0,y0,k,h,n,f,st)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f1_(x0+k*i/n)+' '+f1_(y0-h*f(i/n));return pa_(d,st)};
const RED='stroke:var(--a);stroke-width:3',GRN='stroke:var(--x);stroke-width:3',DSH='stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.2;opacity:.7',WIR='stroke:currentColor;stroke-width:2.2';
// 矩形線圈：o>0 逆時針、o<0 順時針、0 沒有電流
const loop=(x,y,w,h,o,q=8)=>{const c=o?'var(--a)':'#8a93a5';let g=rc_(x,y,w,h,`fill:none;stroke:${c};stroke-width:4`);if(o&&w>24)g+=hd(x+w/2,y,-o,0,c,q)+hd(x+w/2,y+h,o,0,c,q);if(o)g+=hd(x,y+h/2,0,o,c,q)+hd(x+w,y+h/2,0,-o,c,q);return g};
const TUR=o=>o>0?'逆時針':'順時針';
const wl=p=>{const v=10**p,u=v>=1e3?[1e3,' km']:v>=1?[1,' m']:v>=.01?[.01,' cm']:v>=1e-3?[1e-3,' mm']:v>=1e-6?[1e-6,' μm']:v>=1e-9?[1e-9,' nm']:[1e-12,' pm'],n=v/u[0];return(n>=100?Math.round(n/10)*10:n>=10?Math.round(n):n.toFixed(1))+u[1]};

// 電路的零件：bat 直立的電池（p=1 正極在上），bah 橫放的電池（p=1 正極在右）
const CUT='var(--sun)';
const bat=(x,y,p=1)=>rc_(x-6,y-5,12,10,`fill:${CUT}`)+ln_(x-17,y-5*p,x+17,y-5*p,'stroke:currentColor;stroke-width:3')+ln_(x-9,y+5*p,x+9,y+5*p,'stroke:currentColor;stroke-width:6')+T(x+17,y+(p>0?-11:21),'+','bd');
const bah=(x,y,p=1)=>rc_(x-5,y-6,10,12,`fill:${CUT}`)+ln_(x+5*p,y-17,x+5*p,y+17,'stroke:currentColor;stroke-width:3')+ln_(x-5*p,y-9,x-5*p,y+9,'stroke:currentColor;stroke-width:6')+T(x+14*p,y-9,'+','bd');
const cw=I=>f1_(Math.max(1.6,Math.min(8,I)));
const Wi=(d,c='currentColor',w=2.4)=>pa_(d,`stroke:${c};stroke-width:${w};stroke-linejoin:round`);
// 電阻：先把導線擦掉再畫鋸齒；(x,y) 是中心，v=1 是直立
const res=(x,y,v,c='currentColor',L=46)=>v?rc_(x-5,y-L/2,10,L,`fill:${CUT}`)+rz(x,y-L/2,x,y+L/2,`stroke:${c};stroke-width:2.6`):rc_(x-L/2,y-5,L,10,`fill:${CUT}`)+rz(x-L/2,y,x+L/2,y,`stroke:${c};stroke-width:2.6`);
const lamp=(x,y,b,n='',r=17)=>(b>.004?`<circle cx="${x}" cy="${y}" r="${f1_(r+4+15*Math.sqrt(b))}" style="fill:#ffd43b;opacity:${(.18+.4*Math.sqrt(b)).toFixed(2)}"/>`:'')+`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${b>.004?`rgb(255,${Math.round(246-20*Math.sqrt(b))},${Math.round(214-150*Math.sqrt(b))})`:'#aeb8c6'};stroke:#4a5568;stroke-width:2"/>`+ln_(x-r*.7,y-r*.7,x+r*.7,y+r*.7,'stroke:#4a5568;stroke-width:2')+ln_(x-r*.7,y+r*.7,x+r*.7,y-r*.7,'stroke:#4a5568;stroke-width:2')+(n?T(x,y+r+21,n,'bd'):'');
const met=(x,y,t,c,r=17)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${CUT};stroke:${c};stroke-width:2.6"/><text x="${x}" y="${y+6}" text-anchor="middle" style="fill:${c};font-weight:700;font-size:17px">${t}</text>`;
const nd=(x,y)=>B_(x,y,4.5,'dkf');
// 沿著折線移動的電荷：P 是折線的點，gap 是間距，ph 是已走的距離
const flo=(P,gap,ph,c='var(--a)',r=4.5)=>{const S=[];let L=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);S.push([L,d]);L+=d}let g='';const n=Math.max(1,Math.round(L/gap)),q=L/n;for(let k=0;k<n;k++){let s=(((k*q+ph)%L)+L)%L,i=S.findIndex(([a,d])=>s<=a+d);if(i<0)i=S.length-1;const u=(s-S[i][0])/S[i][1];g+=`<circle cx="${f1_(P[i][0]+(P[i+1][0]-P[i][0])*u)}" cy="${f1_(P[i][1]+(P[i+1][1]-P[i][1])*u)}" r="${r}" style="fill:${c}"/>`}return g};
const bar=(x,y,w,h,c,op=.8)=>rc_(x,y,Math.max(0,w),h,`fill:${c};opacity:${op}`);
const go_=(s,dt,v)=>{s.p=((s.p||0)+dt*v)%1e5};
// 這一章另外用的零件：wc 波長（nm）的顏色，pho 波包形的光子，vg 可見光的彩色底
const EV=1.602e-19,HP=6.63e-34,CL=3e8,Me_=9.11e-31,BLK='stroke:currentColor;stroke-width:2.2',BG='light-dark(#fff,#10202e)';
const wc=n=>n<380?'#8f5bd6':n<430?'#7a3fe0':n<490?'#2f6fe4':n<560?'#2f9e44':n<590?'#e0a800':n<612?'#f0761a':n<=750?'#d7263d':'#8c4a4a';
const wn=n=>n<10?'X 射線':n<380?'紫外線':n<430?'紫光':n<490?'藍光':n<560?'綠光':n<590?'黃光':n<630?'橙光':n<=750?'紅光':'紅外線';
const pho=(x,y,a,c,L=26,k=3,h=5)=>{const u=Math.cos(a),w=Math.sin(a);let d='';for(let i=0;i<=24;i++){const q=i/24,s=-L/2+L*q,e=Math.sin(q*PI)*h*Math.sin(q*k*2*PI);d+=(i?'L':'M')+f1_(x+u*s-w*e)+' '+f1_(y+w*s+u*e)}return pa_(d,`stroke:${c};stroke-width:2.4`)+hd(x+u*(L/2+3),y+w*(L/2+3),u,w,c,4)};
const vg=(x,y,w,h,op=.35)=>[[400,430,'#7a3fe0'],[430,490,'#2f6fe4'],[490,560,'#2f9e44'],[560,590,'#e0c000'],[590,630,'#f0761a'],[630,700,'#d7263d']].map(([a,b,c])=>rc_(x+w*(a-400)/300,y,w*(b-a)/300+.4,h,`fill:${c};opacity:${op}`)).join('');
const pl=(l,T)=>1/(l**5*(Math.exp(1.4388e7/(l*T))-1)); // 黑體的輻射強度（l 用 nm，沒有乘常數）
const el_=(x,y,r=6)=>chg(x,y,-1,r);
const lbW=(x,y,t,c='bd',a)=>`<g style="paint-order:stroke;stroke:${BG};stroke-width:6px">${T(x,y,t,c,a)}</g>`;

// 這一章另外用的零件
const DK='#101827',HL=[656.3,486.1,434.0,410.2],EN=n=>-13.6/n/n,RN=1/91.13,rnd=(k=1)=>{let q=k*7919+1;return()=>(q=(q*48271)%2147483647)/2147483647};
// 光譜：x 起點、w 寬，波長 a～b；m：c 連續、e 亮線、a 暗線；L 是線的波長
const spec=(x,y,w,h,m,L=[],a=390,b=710)=>{const X=l=>x+w*(l-a)/(b-a);let g=rc_(x,y,w,h,'fill:'+DK);if(m!=='e'){for(let i=0;i<64;i++){const l=a+(b-a)*(i+.5)/64;g+=rc_(x+w*i/64,y,w/64+.6,h,'fill:'+spc(l))}}return g+L.map(l=>rc_(X(l)-1.3,y,2.6,h,'fill:'+(m==='e'?spc(l):DK))).join('')};
const spc=l=>{let r=0,g=0,b=0;if(l<440){r=(440-l)/60*.75;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;const k=l<420?.45+.55*(l-380)/40:l>690?.4+.6*(730-l)/40:1,q=v=>Math.round(255*Math.max(0,Math.min(1,v*Math.max(.35,Math.min(1,k)))));return`rgb(${q(r)},${q(g)},${q(b)})`};
const prot=(x,y,r)=>B_(x,y,r,'')+`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:${POS};stroke:#fff;stroke-width:.8"/>`,neut=(x,y,r)=>`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:#8a93a5;stroke:#fff;stroke-width:.8"/>`;
// 一團核子：Z 個質子、N 個中子，(x,y) 是中心，r 是核子的半徑
const nucl=(x,y,Z,N,r=6)=>{const A=Z+N,R=rnd(Z*13+N);let g='',z=Z,t=[];for(let i=0;i<A;i++){const a=i*2.39996,d=A<2?0:r*1.05*Math.sqrt(i+.35);const p=R()<z/(A-i);if(p)z--;t.push([x+d*Math.cos(a),y+d*Math.sin(a),p])}return t.reverse().map(([a,b,p])=>p?prot(a,b,r):neut(a,b,r)).join('')};
const NZ={1:'H',2:'He',3:'Li',4:'Be',5:'B',6:'C',7:'N',8:'O',18:'Ar',19:'K',36:'Kr',56:'Ba',81:'Tl',82:'Pb',83:'Bi',84:'Po',86:'Rn',88:'Ra',90:'Th',91:'Pa',92:'U'},NN={1:'氫',2:'氦',3:'鋰',4:'鈹',5:'硼',6:'碳',7:'氮',8:'氧'};
// 核的寫法：左上質量數、左下原子序
const nsy=(x,y,A,Z,t,c='')=>T(x-2,y-7,A,'sm','end')+T(x-2,y+9,Z,'sm','end')+T(x,y+5,t,'bd '+c,'start');
const lev=(x,w,y,t,on,c='var(--a)')=>ln_(x,y,x+w,y,`stroke:${on?c:'currentColor'};stroke-width:${on?4:1.8}`)+(t?T(x+w+6,y+5,t,on?'ca':'sm','start'):'');
const cor=(x,y,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${POS}"/>`+ln_(x-r*.5,y,x+r*.5,y,'stroke:#fff;stroke-width:2')+ln_(x,y-r*.5,x,y+r*.5,'stroke:#fff;stroke-width:2');
const ringd=(x,y,r,on)=>`<circle cx="${x}" cy="${y}" r="${f1_(r)}" style="fill:none;stroke:${on?'var(--v)':'currentColor'};stroke-width:${on?2.4:1};${on?'':'stroke-dasharray:3 5;opacity:.55'}"/>`;
// α 粒子受原子核排斥的路徑（單位：畫面的點），k 是強度，m='u' 是西瓜模型（半徑 R 的均勻正電）
const TRJ={};const traj=(b,k,m='n',R=95,x0=-190)=>{const key=[b,k,m,R].join();if(TRJ[key])return TRJ[key];let x=x0,y=-b,u=1,w=0,P=[[x,y]],mn=1e9,dt=.6;for(let i=0;i<2600;i++){const r2=x*x+y*y,r=Math.sqrt(r2),h=m==='n'?dt*Math.min(1,Math.max(.04,r/26)):dt;mn=Math.min(mn,r);const f=m==='u'&&r<R?k*r/R**3/r:k/r2/Math.max(r,.4);u+=f*x*h;w+=f*y*h;x+=u*h;y+=w*h;if(i%3===0)P.push([x,y]);if(Math.abs(x)>200||Math.abs(y)>170)break}return TRJ[key]={P,mn,th:Math.atan2(Math.abs(w),u)/D2}};
const path_=(P,x,y)=>'M'+P.map(p=>f1_(x+p[0])+' '+f1_(y+p[1])).join('L');
const alp=(x,y,r=5)=>`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:${POS};stroke:#fff;stroke-width:1"/>`;
const jit=(s,dt)=>{s.p=((s.p||0)+dt)%1e4};
const BE=[[2,1.11,'氘'],[3,2.83,'氚'],[4,7.07,'氦 4'],[6,5.33,'鋰 6'],[9,6.46,'鈹 9'],[12,7.68,'碳 12'],[16,7.98,'氧 16'],[27,8.33,'鋁 27'],[56,8.79,'鐵 56'],[62,8.79,'鎳 62'],[84,8.72,'氪 84'],[120,8.5,'錫 120'],[141,8.33,'鋇 141'],[208,7.87,'鉛 208'],[235,7.59,'鈾 235'],[238,7.57,'鈾 238']];
const hlfC=[];const hlf=()=>{if(!hlfC.length){for(let i=0;i<256;i++)hlfC.push(Math.log2(256/(i+.5)));const R=rnd(3);for(let i=255;i;i--){const j=Math.floor(R()*(i+1));[hlfC[i],hlfC[j]]=[hlfC[j],hlfC[i]]}const J=rnd(9);hlfC.forEach((v,i)=>hlfC[i]=v*(.94+.12*J()))}return hlfC};
// 氫原子 1s、2s 的電子雲，投影在平面上；單位長度 26（n=1）、11.5（n=2）對應 a0
const CLD={};const cldP=m=>{if(CLD[m])return CLD[m];const R=rnd(m*31),u=m===1?26:11.5,P=[],mx=m===1?.55:.2;while(P.length<1600){const r=R()*(m===1?6:12),f=m===1?4*r*r*Math.exp(-2*r):r*r*(2-r)**2*Math.exp(-r)/8;if(R()*mx*1.02<f){const c=2*R()-1,a=2*PI*R(),q=r*Math.sqrt(1-c*c);if(q*u<118)P.push([q*u*Math.cos(a),q*u*Math.sin(a)])}}return CLD[m]=P};
const fhR=V=>{let y=V/16*.55;const b=[4.9,9.8,14.7];b.forEach((c,i)=>{const z=(V-c);if(z>-.15)y-=(.13+.05*i)*Math.min(1,Math.max(0,(z+.15)/.7))*Math.max(0,1-Math.max(0,z-.55)/3.6)});return Math.max(0,Math.min(1,y*1.75))};
const fhI=V=>{let a=0;for(let i=-6;i<=6;i++)a+=fhR(Math.max(0,V+i*.11));return a/13*Math.min(1,V/.7)};

Object.assign(SIMS,{
fis:{side:1,cmp:1,wait:1,hue:HT,h:262,btn:{k:'go',n:['射入一個中子','重新開始']},ctl:[{k:'k',n:'引起下一次分裂的中子',u:' 個',min:1,max:3,step:1,v:2}],on(k,s){s.t=0;if(k==='k')s.go=false},step(s,dt){if(s.go)s.t=Math.min(4.2,(s.t||0)+dt*.8)},draw(s){const t=s.go?s.t||0:0,k=s.k,N=[1,k,k*k,k**3],X=[64,146,228,310];let g='';const Y=(l,i)=>118+(i-(N[l]-1)/2)*Math.min(64,208/N[l]);const rr=l=>N[l]>9?5:N[l]>4?8:14;for(let l=0;l<4;l++)for(let i=0;i<N[l];i++){const y=Y(l,i),r=rr(l),d=t-l-.9;if(l){const p=Y(l-1,i/k|0),e=Math.max(0,Math.min(1,(t-l+.1)/.9));if(t>l-.1&&e<1)g+=neut(X[l-1]+16+(X[l]-X[l-1]-22)*e,p+(y-p)*e,3.4);if(t>l-.1)g+=ln_(X[l-1]+14,p,X[l]-r,y,'stroke:#8a93a5;stroke-width:1;opacity:.5')}
if(d<0)g+=`<circle cx="${X[l]}" cy="${f1_(y)}" r="${r}" style="fill:#7a9a4a;stroke:#fff;stroke-width:1"/>`+(r>12?`<text x="${X[l]}" y="${f1_(y+5)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:14px">U</text>`:'');else{const o=Math.min(1,d*3)*r*.8;g+=`<circle cx="${X[l]}" cy="${f1_(y)}" r="${f1_(r*1.7)}" style="fill:#ffd43b;opacity:${f1_(Math.max(0,.8-d*1.4))}"/><circle cx="${X[l]}" cy="${f1_(y-o)}" r="${f1_(r*.72)}" style="fill:#c0763a"/><circle cx="${X[l]}" cy="${f1_(y+o)}" r="${f1_(r*.62)}" style="fill:#5b8ab0"/>`}}
const e=Math.min(1,t/.9);if(t<.9)g+=neut(8+36*e,118,4.5);g+=X.map((x,i)=>T(x,254,'第 '+(i+1)+' 代','sm')).join('');const c=N.filter((_,l)=>t>=l+.9).reduce((a,b)=>a+b,0);return{svg:g,out:[['每一代的分裂次數',N.join('、')+'',''],['已經分裂',c+' 次','']],say:k===1?'每次剛好引起一次，反應保持穩定。核電廠就是這樣控制的。':'每一代變成 '+k+' 倍，很短的時間內就放出巨大的能量。'}}},
pen:{side:1,cmp:1,hue:HT,h:226,seg:{k:'m',v:'p',o:[['n','沒有擋板'],['p','一張紙'],['a','鋁板 5 mm'],['l','鉛板 3 cm']]},ctl:[],step(s,dt){go_(s,dt,60)},draw(s){const m=s.m,X=190,w={n:0,p:3,a:14,l:44}[m],p=s.p||0;let g=rc_(8,28,30,176,'fill:#5d667c')+T(8,18,'放射源','sm','start');if(m!=='n')g+=rc_(X,22,w,188,`fill:${{p:'light-dark(#c9b98f,#d8c99b)',a:'#aeb8c6',l:'#4a5568'}[m]}`);const R=[['α',52,m==='n'?1:0,2],['β',116,m==='n'||m==='p'?1:0,6],['γ',180,m==='l'?.35:1,99]];R.forEach(([n,y,k],i)=>{const e=k?318:X+(m==='p'?0:i===0?1:Math.min(w-2,5));g+=ln_(40,y,Math.min(e,X),y,DSH)+(k?ln_(X+w,y,318,y,DSH):'')+T(338,y+6,n,k===1?'bd':k?'':'sm');for(let j=0;j<6;j++){const x=44+((p+j*50)%300);if(x>e||x>322)continue;if(k<1&&k>0&&x>X+w&&j%3)continue;g+=i===0?alp(x,y,6):i===1?el_(x,y,4.5):pho(x,y,0,'#8f5bd6',24)}});return{svg:g,out:[['能通過的',{n:'α、β、γ',p:'β、γ',a:'γ',l:'只剩一部分 γ'}[m],'']],say:{n:'三種射線都能到達右邊。',p:'一張紙就擋住 α 射線。人的皮膚也擋得住，但吃進身體裡就很危險。',a:'幾毫米的鋁板擋住 β 射線。',l:'鉛板只能讓 γ 射線減少，沒辦法完全擋住。'}[m]}}},
eqb:{side:1,cmp:1,still:1,hue:HT,h:246,seg:{k:'m',v:0,o:[[0,'發現質子'],[1,'發現中子'],[2,'中子撞硼'],[3,'鈾分裂']]},ctl:[],draw(s){const E=[{L:[[4,2,'He'],[14,7,'N']],R:[[17,8,'O']],x:[1,1,'質子',1]},{L:[[4,2,'He'],[9,4,'Be']],R:[[12,6,'C']],x:[1,0,'中子',1]},{L:[[1,0,'n'],[10,5,'B']],R:[[7,3,'Li']],x:[4,2,'α 粒子',1]},{L:[[1,0,'n'],[235,92,'U']],R:[[141,56,'Ba'],[92,36,'Kr']],x:[1,0,'中子',3]}][+s.m],n=E.L.length+E.R.length+1,w=n===5?66:80,x0=180-(n-1)*w/2;let g='',i=0;const B=(q,un)=>{const x=x0+w*i,y=52;i++;g+=`<text x="${x-(q[2].length>1?17:11)}" y="${y-12}" text-anchor="end" class="tx cv">${un?'?':q[0]}</text><text x="${x-(q[2].length>1?17:11)}" y="${y+12}" text-anchor="end" class="tx ca">${un?'?':q[1]}</text><text x="${x}" y="${y+7}" text-anchor="middle" class="tx bd" style="font-size:22px">${un?'X':q[2]}</text>`+(un&&E.x[3]>1?T(x-22,y+6,'','bd','end')+T(x+20,y+6,'三個','sm','start'):'');return x};E.L.forEach((q,j)=>{const x=B(q);g+=j===0?T(x+w/2-7,59,'+','bd'):T(x+(n===5?16:w/2-6),59,'→','bd')});E.R.forEach(q=>{const x=B(q);g+=T(x+w/2-7,59,'+','bd')});B(E.x,1);const sA=E.L.reduce((p,q)=>p+q[0],0),sZ=E.L.reduce((p,q)=>p+q[1],0),rA=E.R.reduce((p,q)=>p+q[0],0),rZ=E.R.reduce((p,q)=>p+q[1],0),br=(y,t,c,tot,p,cl)=>T(18,y-10,t,cl,'start')+rc_(18,y,324,20,'fill:light-dark(#fff,#132331);stroke:currentColor;stroke-width:1.4')+rc_(18,y,324*p/tot,20,`fill:${c};opacity:.55`)+rc_(18+324*p/tot,y,324*(1-p/tot),20,'fill:#e0a800;opacity:.75')+T(18+324*p/tot/2,y+38,'已知 '+p,'sm')+T(342,y+38,'剩下 '+(tot-p),'sm','end')+T(342,y-10,'反應前共 '+tot,'sm','end');g+=br(110,'質量數','var(--v)',sA,rA,'cv')+br(190,'電荷','var(--a)',sZ,rZ,'ca');return{svg:g,out:[['X 的質量數',(sA-rA)/E.x[3]+(E.x[3]>1?'（三個共 3）':''),''],['X 的電荷',(sZ-rZ)/E.x[3]+'',''],['X 是',E.x[2],'']],say:'左邊加起來，減掉右邊已經知道的，剩下的就是 X。'}}},
joule:{side:1,cmp:1,hue:HT,h:236,btn:{k:'go',n:['放下重物','重新開始']},ctl:[{k:'m',n:'重物的質量 m',u:' kg',min:5,max:20,step:5,v:10},{k:'n',n:'落下的次數',u:' 次',min:1,max:40,step:1,v:21}],on(k,s){s.t=0;if(k!=='go')s.go=false},step(s,dt){if(s.go)s.t=Math.min(3,(s.t||0)+dt)},draw(s){const d=s.go?(s.t||0)/3:0,W=s.m*10*2*s.n*d,c=W/4.2,dT=c/100,p=(d*3)%1,yb=s.go&&d<1?52+p*110:s.go?162:52,q=d*60;let g=ln_(20,30,300,30,'stroke:currentColor;stroke-width:4')+`<circle cx="60" cy="38" r="9" style="fill:#8a93a5"/>`+ln_(60,38,205,38,'stroke:currentColor;stroke-width:2')+ln_(60,40,60,yb,'stroke:currentColor;stroke-width:2')+rc_(42,yb,36,34,'fill:#5d6b80')+`<text x="60" y="${f1_(yb+22)}" text-anchor="middle" style="fill:#fff;font-size:13px;font-weight:700">${s.m} kg</text>`+ln_(20,198,100,198,'stroke:currentColor;stroke-width:3')+A_(108,125,108,62,'dkl')+A_(108,125,108,194,'dkl')+T(114,132,'2.0 m','sm','start');g+=rc_(150,96,112,104,'fill:#58a9dc;opacity:.5')+pa_('M150 76V200H262V76','stroke:currentColor;stroke-width:3')+ln_(205,30,205,184,'stroke:currentColor;stroke-width:4');const w=Math.abs(Math.cos(q))*36+4;for(const y of[126,166])g+=rc_(205-w,y-9,2*w,18,'fill:#b0713a');g+=T(206,222,'100 g 的水','sm');const h=Math.min(86,dT*2.05);g+=rc_(300,64,16,110,'fill:light-dark(#fff,#1a3042);stroke:currentColor;stroke-width:1.6')+`<circle cx="308" cy="184" r="14" style="fill:#d7263d"/>`+rc_(304,160-h,8,h+20,'fill:#d7263d')+T(308,54,'水溫','sm');return{svg:g,out:[['重力所作的功',W.toFixed(0)+' J','mgh'],['換成熱量',c.toFixed(0)+' 卡',''],['水溫升高',dT.toFixed(1)+' ℃','']],say:!s.go?'按「放下重物」，讓它一次又一次落下，帶動葉片攪拌水。':d<1?'重物減少的重力位能，經過葉片變成水的熱能。':'每 4.2 J 的功，使 1 g 的水升高 1 ℃，效果和 1 卡的熱量相同。g 取 10 m/s²。'}}},
convE:{side:1,cmp:1,hue:HT,h:236,seg:{k:'m',v:'h',o:[['h','水力'],['f','火力'],['n','核能'],['w','風力'],['s','太陽能板']]},ctl:[],step(s,dt){s.t=((s.t||0)+dt*.5)%1},draw(s){const M={h:[['水的重力位能','高處的水'],['動能','水推動渦輪機'],['電能','發電機']],f:[['化學能','煤、天然氣燃燒'],['熱能','把水變成蒸汽'],['動能','蒸汽推動渦輪機'],['電能','發電機']],n:[['核能','鈾核分裂'],['熱能','把水變成蒸汽'],['動能','蒸汽推動渦輪機'],['電能','發電機']],w:[['動能','風'],['動能','葉片轉動'],['電能','發電機']],s:[['光能','太陽光'],['電能','太陽能板']]}[s.m],n=M.length,H=228/n,C={'水的重力位能':'#0a7a55','化學能':'#8a5a2b','熱能':'#d7263d','動能':'#2160c4','電能':'#b37400','核能':'#7a35b5','光能':'#b37400'};let g='';M.forEach(([a,b],i)=>{const y=6+i*H,h=Math.min(44,H-16);g+=`<rect x="60" y="${f1_(y)}" width="240" height="${f1_(h)}" rx="9" style="fill:${C[a]}"/><text x="76" y="${f1_(y+h/2+6)}" style="fill:#fff;font-weight:700;font-size:16px">${a}</text><text x="286" y="${f1_(y+h/2+5)}" text-anchor="end" style="fill:#fff;font-size:13px">${b}</text>`;if(i<n-1){const y1=y+h+2,y2=6+(i+1)*H-3;g+=A_(180,y1,180,y2,'dkl')}});const k=Math.min(n-1,Math.floor((s.t||0)*n)),y=6+k*H,h=Math.min(44,H-16);g+=`<circle cx="44" cy="${f1_(y+h/2)}" r="7" style="fill:var(--a)"/>`;return{svg:g,out:[['轉換的次數',(n-1)+' 次',''],['最後得到','電能','']],say:{h:'抽蓄水力可以反過來，用多餘的電把水抽回高處，等於把電能存成重力位能。',f:'燃燒會排放二氧化碳。',n:'和火力的差別，只在產生熱能的方法。',w:'空氣的動能帶動葉片，不需要燃料。',s:'唯一不用渦輪機和發電機的方式，光直接產生電流。'}[s.m]}}},
effi:{side:1,cmp:1,still:1,hue:HT,h:222,ctl:[{k:'a',n:'第一段的效率',u:' %',min:10,max:95,step:5,v:40},{k:'b',n:'第二段的效率',u:' %',min:10,max:95,step:5,v:80}],draw(s){const a=s.a/100,b=s.b/100,H=120,y=24,w1=H*a,w2=w1*b,o='#c9882f',r='#d7263d';let g=rc_(10,y,84,H,'fill:'+o)+rc_(94,y,106,w1,'fill:'+o)+rc_(200,y,110,w2,'fill:'+o);const dn=(x,y1,h,t)=>`<path d="M${x} ${f1_(y1)}h26v${f1_(h)}h-26z" style="fill:${r};opacity:.75"/>`+ln_(x+13,y1+h,x+13,168,`stroke:${r};stroke-width:3`)+hd(x+13,172,0,1,r,6)+T(x+13,192,t,'sm');g+=dn(94,y+w1,H-w1,(100-s.a).toFixed(0)+' J 熱')+dn(200,y+w2,w1-w2,(100*a*(1-b)).toFixed(0)+' J 熱')+hd(320,y+w2/2,1,0,o,9);g+=`<text x="52" y="${y+H/2+6}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:16px">100 J</text>`+T(52,16,'輸入','sm')+T(147,16,'第一段','sm')+T(255,16,'第二段','sm')+T(180,216,'紅色是散失的熱能','sm');return{svg:g,out:[['有用的能量',(100*a*b).toFixed(0)+' J',''],['總效率',(100*a*b).toFixed(0)+' %',''],['總能量','還是 100 J','']],say:'兩段的效率要相乘。轉換的次數愈多，最後剩下有用的能量愈少，但是總能量沒有減少。'}}},
emc:{side:1,cmp:1,still:1,hue:HT,h:200,ctl:[{k:'m',n:'減少的質量 Δm',u:' g',min:.1,max:2,step:.1,v:1,fmt:v=>v.toFixed(1)+' g'}],draw(s){const E=s.m*9,k=E*1e13/3.6e6,h=k/4200;let g=`<circle cx="60" cy="88" r="${f1_(8+s.m*9)}" style="fill:#7a35b5"/>`+T(60,140,'減少 '+s.m.toFixed(1)+' g','sm')+A_(100,88,146,88,'dkl')+T(123,76,'× c²','bd');const n=Math.round(h/500),N=Math.min(28,n);for(let i=0;i<N;i++){const x=166+(i%7)*26,y=34+Math.floor(i/7)*30;g+=`<path d="M${x} ${y+9}l10 -9l10 9v11h-20z" style="fill:#c9882f"/>`}g+=T(256,166,'每個房子代表 500 戶的一年用電','sm')+T(256,184,'每戶每年以 4200 度計算','sm');return{svg:g,out:[['放出的能量',E.toFixed(1)+'×10¹³ J','\\Delta mc^2'],['換成電能',(k/1e7).toFixed(2)+'×10⁷ 度',''],['大約可供應',Math.round(h/100)*100+' 戶用一年','']],say:'這是全部變成電能的理想情形。實際的核電廠，大約只有三分之一變成電能。'}}},
rod:{side:1,cmp:1,hue:HT,h:250,ctl:[{k:'x',n:'控制棒插入的深度',u:' %',min:0,max:100,step:10,v:50}],step(s,dt){const k=(50-s.x)/50;s.P=Math.max(.08,Math.min(2.4,(s.P??1)*Math.exp(k*dt*.9)));s.t=(s.t||0)+dt},draw(s){const P=s.P??1,X=[62,92,122,152,182],d=s.x/100*116;let g=rc_(30,46,184,166,'fill:#58a9dc;opacity:.45')+pa_('M30 30V212H214V30','stroke:currentColor;stroke-width:4');X.forEach((x,i)=>{g+=rc_(x-6,72,12,122,'fill:#e8590c');if(i<4)g+=rc_(x+10.5,Math.max(2,d-38),9,d+78-Math.max(2,d-38),'fill:#2f3e63')});const n=Math.round(P*9);for(let i=0;i<n;i++){const q=(s.t||0)*1.4+i*2.4;g+=`<circle cx="${f1_(122+82*Math.sin(q*1.3+i))}" cy="${f1_(132+56*Math.cos(q+i*1.7))}" r="3.4" style="fill:currentColor"/>`}const b=Math.min(1,P/2.4)*150;g+=rc_(262,44,34,150,'fill:none;stroke:currentColor;stroke-width:1.6')+rc_(262,194-b,34,b,`fill:${P>1.5?'#d7263d':'#c9882f'}`)+ln_(254,194-62.5,304,194-62.5,'stroke:currentColor;stroke-width:1.4;stroke-dasharray:4 4')+T(306,136,'正常','sm','start')+T(279,34,'功率','sm')+T(122,236,'橘：燃料　藍黑：控制棒　黑點：中子','sm');return{svg:g,out:[['平均引起下一次分裂',s.x===50?'剛好 1 個':s.x<50?'超過 1 個':'不到 1 個',''],['功率',P.toFixed(2)+' 倍','']],say:s.x===50?'每次分裂剛好引起一次分裂，功率保持不變。':s.x<50?'控制棒往上拉，吸收的中子變少，反應愈來愈快。實際的電廠會自動把控制棒插入。':'控制棒插得深，吸收的中子變多，反應愈來愈慢，最後停止。'}}},
pp:{side:1,cmp:1,still:1,hue:HT,h:210,seg:{k:'m',v:1,o:[[1,'第一步'],[2,'第二步'],[3,'第三步'],[4,'合起來']]},ctl:[],draw(s){const nk=(x,y,p,n,l,r=12)=>{const N=p+n,a=N===1?[[0,0]]:N===2?[[-.8,0],[.8,0]]:N===3?[[-.85,.5],[.85,.5],[0,-.9]]:[[-.85,-.85],[.85,.85],[.85,-.85],[-.85,.85]];return a.map((q,i)=>`<circle cx="${f1_(x+q[0]*r)}" cy="${f1_(y+q[1]*r)}" r="${r}" style="fill:${i<p?'#e8590c':'#8a93a5'};stroke:#fff;stroke-width:1.4"/>`).join('')+T(x,y+46,l,'sm')},pl=(x,y=88)=>T(x,y+6,'＋','bd'),ar=(x,x2)=>A_(x,88,x2,88,'dkl');const e=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="6" style="fill:#d7263d"/>`+T(x+11,y+5,l,'sm','start'),w=(x,y,l)=>pa_(`M${x-8} ${y}q4 -9 8 0t8 0`,'stroke:#b37400;stroke-width:3')+T(x+13,y+5,l,'sm','start');let g='';if(s.m===1)g=nk(40,88,1,0,'氫')+pl(76)+nk(112,88,1,0,'氫')+ar(142,184)+nk(222,88,1,1,'氘')+e(276,64,'正電子')+`<circle cx="276" cy="112" r="4" style="fill:none;stroke:currentColor;stroke-width:1.6"/>`+T(287,117,'微中子','sm','start');if(s.m===2)g=nk(40,88,1,1,'氘')+pl(82)+nk(116,88,1,0,'氫')+ar(144,188)+nk(232,88,2,1,'氦 3')+w(294,88,'γ 光子');if(s.m===3)g=nk(38,88,2,1,'氦 3')+pl(82)+nk(124,88,2,1,'氦 3')+ar(156,194)+nk(234,88,2,2,'氦 4')+pl(276)+nk(302,64,1,0,'',10)+nk(332,112,1,0,'',10)+T(318,148,'2 個氫','sm');if(s.m===4)g=[0,1,2,3].map(i=>nk(34+(i%2)*40,66+(i>>1)*44,1,0,'',12)).join('')+T(54,150,'4 個氫','sm')+ar(108,160)+nk(206,88,2,2,'氦 4')+e(262,56,'2 正電子')+`<circle cx="262" cy="88" r="4" style="fill:none;stroke:currentColor;stroke-width:1.6"/>`+T(273,93,'2 微中子','sm','start')+w(262,120,'2 γ 光子');g+=T(180,190,'橘色是質子，灰色是中子','sm');return{svg:g,out:s.m===4?[['減少的質量','約 0.7 %',''],['放出的能量','約 4.3×10⁻¹² J','']]:[['反應前的電荷',['','＋2','＋2','＋4'][s.m],''],['反應後的電荷',['','＋2','＋2','＋4'][s.m],'']],say:{1:'一個質子變成中子，這是弱核力的作用。這一步非常慢，所以太陽能穩定發光幾十億年。',2:'氘再抓住一個質子，變成氦 3，放出 γ 光子。',3:'兩個氦 3 合成一個氦 4，同時還出兩個質子。',4:'前兩步要各進行兩次。總共用掉 4 個氫，得到 1 個氦 4。'}[s.m]}}},
modr:{side:1,cmp:1,still:1,hue:HT,h:246,seg:{k:'m',v:'w',o:[['w','水'],['d','重水'],['b','鈹'],['c','石墨']]},ctl:[{k:'n',n:'碰撞的次數',u:' 次',min:0,max:120,step:1,v:10}],draw(s){const Z={w:.924,d:.515,b:.209,c:.158},N={w:'水',d:'重水',b:'鈹',c:'石墨'},z=Z[s.m],X=n=>46+n*2.45,L=e=>204-(Math.log10(e)+2)*20,E=n=>Math.max(.025,2e6*Math.exp(-z*n)),n0=Math.log(2e6/.025)/z;let g=A_(46,204,352,204,'dkl')+A_(46,210,46,18,'dkl')+T(350,238,'碰撞的次數','sm','end')+T(56,22,'中子的動能（每格 100 倍）','sm','start');for(const n of[0,30,60,90,120])g+=ln_(X(n),204,X(n),209,'stroke:currentColor')+T(X(n),222,n,'sm');for(const[e,t]of[[1e6,'10⁶'],[1e4,'10⁴'],[1e2,'100'],[1,'1'],[.01,'0.01']])g+=ln_(42,L(e),46,L(e),'stroke:currentColor')+T(40,L(e)+4,t,'sm','end');g+=ln_(46,L(.025),346,L(.025),'stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.2')+T(346,48,'虛線：慢中子的動能','sm','end');for(const k in Z){const e=Math.log(2e6/.025)/Z[k];g+=pa_(`M${X(0)} ${f1_(L(2e6))}L${f1_(X(e))} ${f1_(L(.025))}`,k===s.m?'stroke:var(--v);stroke-width:4':'stroke:#8a93a5;stroke-width:1.6;opacity:.6')}g+=B_(X(s.n),L(E(s.n)),6,'dkf');const v=E(s.n);return{svg:g,out:[['中子的動能',v>=1e6?(v/1e6).toFixed(2)+'×10⁶ eV':v>=1e3?(v/1e3).toFixed(1)+'×10³ eV':v>=1?v.toFixed(0)+' eV':v.toFixed(3)+' eV',''],['變成慢中子要碰撞','約 '+Math.round(n0)+' 次','']],say:N[s.m]+(s.m==='w'?'裡的氫原子核和中子的質量幾乎相同，每次碰撞平均損失最多。':s.m==='c'?'的碳原子核是中子的 12 倍重，中子每次只損失一點動能。':'的原子核比中子重一些，需要的次數比水多。')+(s.n>=n0?'現在已經是慢中子了。':'')}}},
});
})();
// ===== 取自 ci
(()=>{
// 電路學（ci）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。電流紅、電壓和電動勢綠、電功率紫
const HC={ci:1,V:'x',ε:'x',I:'a',P:'f'},POS='#e8590c',NEG='#2b4a9b',D2=PI/180;
const f1_=v=>(+v).toFixed(1);
const ln_=(x1,y1,x2,y2,st)=>`<line x1="${f1_(x1)}" y1="${f1_(y1)}" x2="${f1_(x2)}" y2="${f1_(y2)}" style="${st}"/>`;
const rc_=(x,y,w,h,st)=>`<rect x="${f1_(x)}" y="${f1_(y)}" width="${f1_(w)}" height="${f1_(h)}" style="${st}"/>`;
const pa_=(d,st)=>`<path d="${d}" style="fill:none;${st}"/>`;
const clip_=(id,x,y,w,h,g)=>`<clipPath id="ci-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#ci-${id})">${g}</g>`;
const A_=(x1,y1,x2,y2,c,lb,dx,dy)=>arr(...[x1,y1,x2,y2].map(v=>+f1_(v)),c,lb,dx,dy);
const N_=(x1,y1,x2,y2,lb,dx,dy)=>net(...[x1,y1,x2,y2].map(v=>+f1_(v)),lb,dx,dy);
const B_=(x,y,r,c)=>ball(f1_(x),f1_(y),r,c);
const chg=(x,y,s,r=9)=>`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:${s>0?POS:s<0?NEG:'#8a93a5'}"/>`+(s?ln_(x-r*.5,y,x+r*.5,y,`stroke:#fff;stroke-width:${Math.max(1.6,r*.2)}`):'')+(s>0?ln_(x,y-r*.5,x,y+r*.5,`stroke:#fff;stroke-width:${Math.max(1.6,r*.2)}`):'');
// ⊙（o>0）、⊗（o<0）：io 是磁場或力的記號，wr 是導線的切口
const io=(x,y,o,r=8,c='var(--x)',w=2)=>r<1.5||!o?'':`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${f1_(r)}" style="fill:light-dark(#fff,#10202e);stroke:${c};stroke-width:${w}"/>`+(o>0?`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${f1_(Math.max(1.4,r*.3))}" style="fill:${c}"/>`:ln_(x-r*.62,y-r*.62,x+r*.62,y+r*.62,`stroke:${c};stroke-width:${w}`)+ln_(x-r*.62,y+r*.62,x+r*.62,y-r*.62,`stroke:${c};stroke-width:${w}`));
const wr=(x,y,o,r=12)=>o?io(x,y,o,r,'var(--a)',3):`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:light-dark(#fff,#10202e);stroke:#8a93a5;stroke-width:3"/>`;
const bg=(x0,y0,x1,y1,dx,dy,o,op=.42)=>{let g='';for(let y=y0;y<=y1+.1;y+=dy)for(let x=x0;x<=x1+.1;x+=dx)g+=io(x,y,o,5.5,'var(--x)',1.4);return`<g style="opacity:${op}">${g}</g>`};
const hd=(x,y,u,v,c,k=5.5)=>`<path d="M${f1_(x+u*k)} ${f1_(y+v*k)}L${f1_(x-u*k-v*k*.9)} ${f1_(y-v*k+u*k*.9)}L${f1_(x-u*k+v*k*.9)} ${f1_(y-v*k-u*k*.9)}z" style="fill:${c}"/>`;
const angL=(x,y,r,a0,a1,t='θ')=>{const p=a=>f1_(x+r*Math.cos(a))+' '+f1_(y-r*Math.sin(a)),m=(a0+a1)/2;return Math.abs(a1-a0)<.05?'':pa_(`M${p(a0)}A${r} ${r} 0 ${Math.abs(a1-a0)>PI?1:0} ${a1>a0?0:1} ${p(a1)}`,'stroke:currentColor;stroke-width:1.5')+T(f1_(x+(r+12)*Math.cos(m)),f1_(y-(r+12)*Math.sin(m)+5),t,'bd')};
// 圓形線圈的磁場（必歐—沙伐定律逐段相加）：軸沿 x，y 由軸線量起
const sup=(n,e)=>`${n}×10${e}`,sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n),sA=v=>sg(v,0)+' A';
const IO=o=>`<svg class="ioc" viewBox="0 0 20 20" role="img" aria-label="${o>0?'穿出紙面':'穿入紙面'}"><circle cx="10" cy="10" r="8"/>${o>0?'<circle cx="10" cy="10" r="2.6" class="d"/>':'<path d="M5 5L15 15M5 15L15 5"/>'}</svg>`;
// 棒形磁鐵：中心 (x,y)，v=1 是直立；d>0 時 N 極在右方（直立時在下方）
const MC={};
const mag=(x,y,L,h,d,v=0)=>{const n=['#d7263d','N','#fff'],q=['#9aa6b8','S','#17303f'],[a,b]=d>0?[q,n]:[n,q],R=(X,Y,c)=>(v?rc_(X-h/2,Y-L/4,h,L/2,'fill:'+c[0])+`<text x="${f1_(X)}" y="${f1_(Y+6)}"`:rc_(X-L/4,Y-h/2,L/2,h,'fill:'+c[0])+`<text x="${f1_(X)}" y="${f1_(Y+6)}"`)+` text-anchor="middle" style="fill:${c[2]};font-weight:700;font-size:16px">${c[1]}</text>`;return v?R(x,y-L/4,a)+R(x,y+L/4,b):R(x-L/4,y,a)+R(x+L/4,y,b)};
// 檢流計：d 由 −1 到 1
const gal=(x,y,d,r=30)=>{const a=PI/2-d*1.05;return`<path d="M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}z" style="fill:light-dark(#fff,#1a3042);stroke:currentColor;stroke-width:1.6"/>`+[-1,0,1].map(q=>{const b=PI/2-q*1.05;return ln_(x+(r-6)*Math.cos(b),y-(r-6)*Math.sin(b),x+r*Math.cos(b),y-r*Math.sin(b),'stroke:currentColor;stroke-width:1.4')}).join('')+ln_(x,y,x+(r-7)*Math.cos(a),y-(r-7)*Math.sin(a),'stroke:var(--a);stroke-width:3')+B_(x,y,3.5,'dkf')};
// 電阻：水平或直立的鋸齒線
const rz=(x0,y0,x1,y1,st='stroke:currentColor;stroke-width:2.4')=>{const L=Math.hypot(x1-x0,y1-y0),u=(x1-x0)/L,w=(y1-y0)/L;let d=`M${f1_(x0)} ${f1_(y0)}`;for(let i=0;i<8;i++){const k=L*(i+.5)/8,s=i%2?7:-7;d+=`L${f1_(x0+u*k-w*s)} ${f1_(y0+w*k+u*s)}`}return pa_(d+`L${f1_(x1)} ${f1_(y1)}`,st)};
// 座標軸：原點 (x,y)、寬 w、往上 u、往下 d
const ax=(x,y,w,u,d,lx,ly,c='')=>A_(x,y,x+w,y,'dkl')+A_(x,y+d,x,y-u,'dkl')+T(x+w,y+17,lx,'bd','end')+T(x-7,y-u+12,ly,c||'bd','end');
const plot=(x0,y0,k,h,n,f,st)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f1_(x0+k*i/n)+' '+f1_(y0-h*f(i/n));return pa_(d,st)};
const RED='stroke:var(--a);stroke-width:3',GRN='stroke:var(--x);stroke-width:3',DSH='stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.2;opacity:.7',WIR='stroke:currentColor;stroke-width:2.2';
// 矩形線圈：o>0 逆時針、o<0 順時針、0 沒有電流
const loop=(x,y,w,h,o,q=8)=>{const c=o?'var(--a)':'#8a93a5';let g=rc_(x,y,w,h,`fill:none;stroke:${c};stroke-width:4`);if(o&&w>24)g+=hd(x+w/2,y,-o,0,c,q)+hd(x+w/2,y+h,o,0,c,q);if(o)g+=hd(x,y+h/2,0,o,c,q)+hd(x+w,y+h/2,0,-o,c,q);return g};
const TUR=o=>o>0?'逆時針':'順時針';
const wl=p=>{const v=10**p,u=v>=1e3?[1e3,' km']:v>=1?[1,' m']:v>=.01?[.01,' cm']:v>=1e-3?[1e-3,' mm']:v>=1e-6?[1e-6,' μm']:v>=1e-9?[1e-9,' nm']:[1e-12,' pm'],n=v/u[0];return(n>=100?Math.round(n/10)*10:n>=10?Math.round(n):n.toFixed(1))+u[1]};

// 電路的零件：bat 直立的電池（p=1 正極在上），bah 橫放的電池（p=1 正極在右）
const CUT='var(--sun)';
const bat=(x,y,p=1)=>rc_(x-6,y-5,12,10,`fill:${CUT}`)+ln_(x-17,y-5*p,x+17,y-5*p,'stroke:currentColor;stroke-width:3')+ln_(x-9,y+5*p,x+9,y+5*p,'stroke:currentColor;stroke-width:6')+T(x+17,y+(p>0?-11:21),'+','bd');
const bah=(x,y,p=1)=>rc_(x-5,y-6,10,12,`fill:${CUT}`)+ln_(x+5*p,y-17,x+5*p,y+17,'stroke:currentColor;stroke-width:3')+ln_(x-5*p,y-9,x-5*p,y+9,'stroke:currentColor;stroke-width:6')+T(x+14*p,y-9,'+','bd');
const cw=I=>f1_(Math.max(1.6,Math.min(8,I)));
const Wi=(d,c='currentColor',w=2.4)=>pa_(d,`stroke:${c};stroke-width:${w};stroke-linejoin:round`);
// 電阻：先把導線擦掉再畫鋸齒；(x,y) 是中心，v=1 是直立
const res=(x,y,v,c='currentColor',L=46)=>v?rc_(x-5,y-L/2,10,L,`fill:${CUT}`)+rz(x,y-L/2,x,y+L/2,`stroke:${c};stroke-width:2.6`):rc_(x-L/2,y-5,L,10,`fill:${CUT}`)+rz(x-L/2,y,x+L/2,y,`stroke:${c};stroke-width:2.6`);
const lamp=(x,y,b,n='',r=17)=>(b>.004?`<circle cx="${x}" cy="${y}" r="${f1_(r+4+15*Math.sqrt(b))}" style="fill:#ffd43b;opacity:${(.18+.4*Math.sqrt(b)).toFixed(2)}"/>`:'')+`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${b>.004?`rgb(255,${Math.round(246-20*Math.sqrt(b))},${Math.round(214-150*Math.sqrt(b))})`:'#aeb8c6'};stroke:#4a5568;stroke-width:2"/>`+ln_(x-r*.7,y-r*.7,x+r*.7,y+r*.7,'stroke:#4a5568;stroke-width:2')+ln_(x-r*.7,y+r*.7,x+r*.7,y-r*.7,'stroke:#4a5568;stroke-width:2')+(n?T(x,y+r+21,n,'bd'):'');
const met=(x,y,t,c,r=17)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${CUT};stroke:${c};stroke-width:2.6"/><text x="${x}" y="${y+6}" text-anchor="middle" style="fill:${c};font-weight:700;font-size:17px">${t}</text>`;
const nd=(x,y)=>B_(x,y,4.5,'dkf');
// 沿著折線移動的電荷：P 是折線的點，gap 是間距，ph 是已走的距離
const flo=(P,gap,ph,c='var(--a)',r=4.5)=>{const S=[];let L=0;for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);S.push([L,d]);L+=d}let g='';const n=Math.max(1,Math.round(L/gap)),q=L/n;for(let k=0;k<n;k++){let s=(((k*q+ph)%L)+L)%L,i=S.findIndex(([a,d])=>s<=a+d);if(i<0)i=S.length-1;const u=(s-S[i][0])/S[i][1];g+=`<circle cx="${f1_(P[i][0]+(P[i+1][0]-P[i][0])*u)}" cy="${f1_(P[i][1]+(P[i+1][1]-P[i][1])*u)}" r="${r}" style="fill:${c}"/>`}return g};
const bar=(x,y,w,h,c,op=.8)=>rc_(x,y,Math.max(0,w),h,`fill:${c};opacity:${op}`);
const go_=(s,dt,v)=>{s.p=((s.p||0)+dt*v)%1e5};

Object.assign(SIMS,{
house:{side:1,cmp:1,still:1,hue:HC,h:258,ctl:[['a','電視 165 W',1],['b','吸塵器 550 W',0],['c','電鍋 770 W',1],['d','電暖器 1100 W',0]].map(([k,n,v])=>({k,n,u:'',min:0,max:1,step:1,v,fmt:x=>x?'開':'關'})),draw(s){const Q=[['電視',1.5,s.a],['吸塵器',5,s.b],['電鍋',7,s.c],['電暖器',10,s.d]],I=Q.reduce((p,q)=>p+q[1]*q[2],0),ov=I>15,A=ov?'#d7263d':'var(--a)',X=i=>112+i*66;let g='';let rest=I,px=40;Q.forEach(([n,i,on],j)=>{g+=Wi(`M${px} 40H${X(j)}M${px} 172H${X(j)}`,rest>0?A:'#8a93a5',cw(1.6+rest*.36));px=X(j);rest-=i*on});Q.forEach(([n,i,on],j)=>{const x=X(j);g+=Wi(`M${x} 40V172`,on?A:'#8a93a5',on?cw(1.6+i*.36):2)+rc_(x-27,88,54,36,`fill:${on?'#fff3bf':'light-dark(#e7ebf0,#24384a)'};stroke:${on?A:'#8a93a5'};stroke-width:2;rx:6`)+`<text x="${x}" y="111" text-anchor="middle" style="font-size:14px;font-weight:700;fill:${on?'#17303f':'#6b7688'}">${n}</text>`+T(x+6,150,on?i.toFixed(i%1?1:0)+' A':'0',on?'ca':'sm','start')});g+=T(34,111,'110 V','cx')+bar(20,208,Math.min(24,I)*13,20,A)+ln_(20+15*13,200,20+15*13,234,'stroke:currentColor;stroke-width:2.5')+T(20+15*13,248,'上限 15 A','sm')+T(20,200,'總電流','sm','start');return{svg:g,out:[['總電流 I',I.toFixed(1)+' A',''],['狀態',ov?'<b style="color:#d7263d">超過上限</b>':'安全','']],say:ov?'電線過熱，可能熔化起火。斷路器應該在這之前跳開。':'每個電器的電壓都是 110 V。多開一個，總電流就多一份。'}}},
ground:{side:1,cmp:1,hue:HC,h:264,seg:{k:'m',v:'n',o:[['n','沒有接地線'],['g','有接地線']]},ctl:[],step(s,dt){go_(s,dt,s.m==='g'?80:26)},draw(s){const G=s.m==='g',p=s.p||0;let g=rc_(0,232,360,32,'fill:#a98a62')+rc_(86,96,104,132,'fill:#e7ecf2;stroke:#5d667c;stroke-width:3;rx:6')+`<circle cx="138" cy="170" r="34" style="fill:#9fc6e2;stroke:#5d667c;stroke-width:4"/>`+rc_(96,106,84,16,'fill:#c5cdd8')+T(138,88,'洗衣機','sm')+Wi('M10 60H64V140H86','#4a5568',5)+T(12,48,'電源線','sm','start')+`<path d="M86 128l5 8 -4 3 6 9" style="fill:none;stroke:#d7263d;stroke-width:3"/>`;g+=`<g style="fill:#2b4a9b;stroke:#2b4a9b"><circle cx="262" cy="92" r="17"/><path d="M262 112V176M262 126L192 140M262 126L290 160M262 174L246 230M262 174L280 230" style="fill:none;stroke-width:11;stroke-linecap:round;stroke-linejoin:round"/></g>`;if(G)g+=Wi('M110 228V252','#2f9e44',6)+Wi('M92 252H128M98 258H122','#2f9e44',3)+`<text x="136" y="253" style="fill:#17303f;font-weight:700;font-size:15px">接地線</text>`;const base=[[10,60],[64,60],[64,140],[88,140]];g+=G?flo([...base,[88,222],[110,226],[110,252]],22,p):flo([...base,[92,100],[188,100],[190,140],[262,126],[262,174],[246,230]],30,p);return{svg:g,out:[['通過人體的電流',G?'幾乎是 0':'<b style="color:#d7263d">危險</b>',''],['主要的路徑',G?'外殼、接地線、地面':'外殼、人體、地面','']],say:G?'接地線的電阻很小，漏電幾乎都由它流走。電流很大時，斷路器也會跳開。':'外殼的電位升高，人一碰到，電流就經過身體流到地面。'}}},
});
})();
