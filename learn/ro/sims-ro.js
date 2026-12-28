// 繩波（ro）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。波長與位移綠、波速與速度藍、張力紫、頻率紅
const HR={lam:1,v:'v',lambda:'x',y:'x',F:'f',f:'a'};
const bar=(x,y,w,h,c,o=.75)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" style="fill:var(--${c});opacity:${o}"/>`;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
// 畫一條波形：f(x) 是向上的高度（像素），由 a 畫到 b
const wv=(f,a,b,y0,st,n=170)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+x.toFixed(1)+' '+(y0-f(x)).toFixed(1)}return`<path d="${d}" style="fill:none;stroke-linejoin:round;${st}"/>`};
const RP='stroke:#c98a3c;stroke-width:4.5',TH='stroke:var(--mut,#888);stroke-width:1.8;stroke-dasharray:5 4',ls=(c,w=2.4,d='')=>`stroke:var(--${c});stroke-width:${w}${d?';stroke-dasharray:'+d:''}`;
const hump=(u,w)=>Math.abs(u)<w?Math.pow(Math.cos(u/w*PI/2),2):0; // 平滑的隆起，半寬 w
const tri=(u,a,b)=>u>0?(u<a?1-u/a:0):(u>-b?1+u/b:0); // 三角形：u>0 是前緣（長 a），u<0 是後緣（長 b）
const dim=(x1,x2,y,t,c='')=>arr((x1+x2)/2,y,x1,y,'dkl')+arr((x1+x2)/2,y,x2,y,'dkl')+T((x1+x2)/2,y-7,t,c);
const wall=(x,y,h)=>`<rect x="${x}" y="${y-h/2}" width="12" height="${h}" class="dkf"/>`;
const rod=(x,y,h,yr)=>seg2(x,y-h/2,x,y+h/2,'gl')+`<ellipse cx="${x}" cy="${yr.toFixed(1)}" rx="8" ry="4.5" style="fill:none;stroke:#c98a3c;stroke-width:4"/>`;
Object.assign(SIMS,{
rope:{side:1,cmp:1,hue:HR,h:210,seg:{k:'m',v:'p',o:[['p','脈衝波'],['c','週期波']]},ctl:[{k:'A',n:'波的高度',u:'cm',min:10,max:40,step:5,v:30}],
 step(s,dt){s.t=((s.t??1)+dt)%600},
 draw(s){const t=s.t??1,x0=26,L=352,v=90,w=44,per=(L-x0+2*w)/v+.8,y0=112,p=s.m==='p',tt=t%per,f=x=>p?s.A*hump(x-(x0-w+v*tt),w):s.A*Math.sin(2*PI*(v*t-(x-x0))/130),mx=176,h=f(mx);
  let g=seg2(x0,y0,L,y0,'gl thin dash')+wv(f,x0,L,y0,RP);
  for(let i=1;i<13;i++){const x=x0+25*i;if(Math.abs(x-mx)>3)g+=ball(x,y0-f(x),3.4,'dkf')}
  g+=seg2(mx,y0-46,mx,y0+46,'gl thin dash')+ball(mx,y0-h,7,'b1')+ball(x0,y0-f(x0),8,'dkf')+T(20,y0+66,'手（波源）','sm','start')+arr(214,30,276,30,'ln v')+T(284,35,'波前進的方向','cv','start').replace('x="284"','x="202"').replace('"start"','"end"');
  const hit=Math.abs(h)>.8;
  return{svg:g,out:[['橘色記號的高度',sg(h,0)+' cm'],['橘色記號左右移動','0 cm']],say:p?(hit?'波正在通過，記號上下移動，左右位置沒有改變。':tt*v-w>mx-x0?'波已經離開，記號回到原來的位置。':'波還沒有到，記號不動。'):'波一直向右走，每個記號都在原處上下振動。'}}},
long:{side:1,cmp:1,hue:HR,h:230,ctl:[{k:'A',n:'振幅',u:'格',min:2,max:10,step:1,v:7}],
 step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const w=(s.t||0)*2.2,lam=132,k=2*PI/lam,A=s.A,n=27,X=i=>16+i*12.6,u=x=>A*Math.sin(w-k*x),y1=80,m=13;let g=T(12,18,'橫波','bd','start')+T(12,140,'縱波','bd','start')+arr(286,18,346,18,'ln v')+T(278,23,'波前進的方向','cv','end');
  for(let i=0;i<n;i++){const x=X(i),c=i===m?'b1':'dkf',r=i===m?6:3.6;g+=ball(x,(y1-2.4*u(x)).toFixed(1),r,c);for(const y of[156,170,184])g+=ball((x+u(x)).toFixed(1),y,i===m&&y===170?6:3.4,i===m&&y===170?'b1':'dkf')}
  const xm=X(m);g=arr(xm,y1,xm,y1-36,'dkl')+arr(xm,y1,xm,y1+36,'dkl')+g+arr(xm,208,xm-20,208,'dkl')+arr(xm,208,xm+20,208,'dkl')+T(xm+28,212,'振動方向','sm','start')+T(xm+10,y1+40,'振動方向','sm','start');
  for(const[ph,a,b]of[[0,'','密部'],[PI,'','疏部']])for(let j=-1;j<4;j++){const x=((w-ph)%(2*PI))/k+j*lam;if(x>22&&x<340&&(x<xm-34||x>xm+90))g+=T(x.toFixed(1),212,b,'sm')}
  for(const[ph,b,d]of[[PI/2,'波峰',-1],[3*PI/2,'波谷',1]])for(let j=-1;j<4;j++){const x=((w-ph)%(2*PI))/k+j*lam;if(x>22&&x<340&&(d<0?Math.abs(x-xm)>24:x<xm-26||x>xm+96))g+=T(x.toFixed(1),(y1+d*(2.4*A+(d<0?8:18))).toFixed(1),b,'sm')}
  return{svg:g,out:[['橫波的質點','上下振動'],['縱波的質點','左右振動']],say:'波都向右前進。橘色質點只在原來的位置附近來回，縱波的密部和疏部則一路往右移動。'}}},
race:{side:1,cmp:1,hue:HR,h:230,on(k,s){s.t=0},ctl:[{k:'F',n:'乙繩的張力 F',u:'N',min:10,max:160,step:10,v:40},{k:'m',n:'乙繩的線密度 μ',u:'kg/m',min:.05,max:.4,step:.05,v:.4,fmt:x=>x.toFixed(2)+' kg/m'}],
 step(s,dt){const v2=Math.sqrt(s.F/s.m),e=10/Math.min(20,v2);s.t=(s.t||0)+dt*.22;if(s.t>e+.3)s.t=0},
 draw(s){const v1=20,v2=Math.sqrt(s.F/s.m),t=s.t||0,X=x=>24+x*31;
  const row=(y,v,mu,F,n)=>{const c=X(Math.min(10,v*t)),done=v*t>=10,w=2.4+mu*13;return T(24,y-46,`${n}　張力 ${F} N、線密度 ${mu.toFixed(2)} kg/m`,'sm','start')+wv(x=>30*hump(x-c,22),24,334,y,`stroke:${n==='甲'?'#c98a3c':'#7c5a3a'};stroke-width:${w.toFixed(1)}`)+wall(334,y,44)+(done?T(330,y-46,'到達','bd','end'):arr(Math.min(c,284),y+16,Math.min(c,284)+13+v*.9,y+16,'ln v'))};
  return{svg:row(76,v1,.10,40,'甲')+row(176,v2,s.m,s.F,'乙')+T(179,222,'繩長都是 10 m','sm'),out:[['甲繩的波速 v','20.0 m/s','v=\\sqrt{\\frac{F}{\\mu}}'],['乙繩的波速 v',f1(v2)+' m/s'],['乙繩需要的時間',(10/v2).toFixed(2)+' s']],say:Math.abs(v2-v1)<.05?'張力和線密度的比值相同，兩個波同時到達。':v2>v1?'乙繩的張力和線密度的比值較大，波跑得比較快。':'乙繩的張力和線密度的比值較小，波跑得比較慢。'}}},
uv:{side:1,cmp:1,still:1,hue:HR,h:306,seg:{k:'m',v:'a',o:[['a','前後對稱'],['b','前緣較陡']]},ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:.6,step:.01,v:.2}],
 draw(s){const a=s.m==='a'?.8:.4,b=1.6-a,X=x=>20+x*80,xp=2.3,front=1.9+4*s.t,c=front-a,y0=104,H=46,e=s.t-.1,vf=.1/(a/4),vb=.1/(b/4),u=e<=1e-9||e>.4-1e-9?0:e<a/4-1e-9?vf:e<=a/4+1e-9?0:-vb,h=tri(xp-c,a,b);
  let g=seg2(16,y0,350,y0,'gl thin dash')+wv(x=>H*tri((x-20)/80-c,a,b),16,350,y0,RP,334)+seg2(X(xp),40,X(xp),y0+16,'gl thin dash')+arr(40,24,100,24,'ln v')+T(108,29,'波速 4.0 m/s','cv','start')+ball(X(xp),y0-H*h,6.5,'b1')+T(X(xp)-12,y0+20,'P','bd');
  if(u)g+=arr(X(xp),y0-H*h,X(xp),y0-H*h-Math.sign(u)*(12+38*Math.abs(u)),'ln v');
  const X2=t=>70+t*440,Y=v=>220-v*48;g+=arr(70,284,70,150,'dkl')+arr(70,220,350,220,'dkl')+T(78,152,'P 點的速度（m/s）','sm','start')+T(350,297,'時間（s）','sm','end')+[-1,-.5,.5,1].map(v=>seg2(66,Y(v),70,Y(v),'gl thin')+T(62,Y(v)+4,sg(v),'sm','end')).join('')+[.1,.2,.3,.4,.5,.6].map(t=>seg2(X2(t),220,X2(t),224,'gl thin')+T(X2(t),281,t.toFixed(1),'sm')).join('');
  const p=[[0,0],[.1,0],[.1,vf],[.1+a/4,vf],[.1+a/4,-vb],[.5,-vb],[.5,0],[.6,0]];g+=`<path d="M${p.map(q=>X2(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1)).join('L')}" class="ln v"/>`+seg2(X2(s.t),160,X2(s.t),268,'gl thin dash')+ball(X2(s.t),Y(u),5.5,'b1');
  return{svg:g,out:[['波速 v','4.0 m/s'],['P 點的速度',sg(u,2)+' m/s'],['P 點的位移',(h*10).toFixed(1)+' cm']],say:e<=1e-9?'波還沒有到，P 點不動。':e>=.4-1e-9?'波已經離開，P 點又靜止了。':u>0?'前緣正在通過，P 點等速上升。前緣愈陡，上升愈快。':u<0?'後緣正在通過，P 點等速下降。':'波峰剛好到達 P 點，P 點正要由上升變成下降。'}}},
per:{side:1,cmp:1,hue:HR,h:210,ctl:[{k:'f',n:'頻率 f',u:'Hz',min:1,max:3,step:.5,v:2,fmt:x=>x.toFixed(1)+' Hz'},{k:'v',n:'波速 v',u:'m/s',min:1,max:3,step:.5,v:2,fmt:x=>x.toFixed(1)+' m/s'},{k:'A',n:'振幅 A',u:'cm',min:10,max:40,step:5,v:30}],
 step(s,dt){s.p=((s.p||0)+2*PI*s.f*dt*.4)%(2*PI)},
 draw(s){const lam=s.v/s.f,px=100,k=2*PI/(lam*px),p=s.p||0,x0=26,L=352,y0=120,f=x=>s.A*Math.sin(p-k*(x-x0)),yc=y0-s.A;
  let c=x0+((p-PI/2+4*PI)%(2*PI))/k;let g=seg2(x0,y0,L,y0,'gl thin dash')+wv(f,x0,L,y0,RP,330)+ball(x0,y0-f(x0),8,'dkf')+T(14,190,'波源','sm','start');
  const a=c,b=c+lam*px;if(b<L)g+=seg2(a,yc-4,a,50,'gl thin dash')+seg2(b,yc-4,b,50,'gl thin dash')+dim(a,b,56,'波長 λ','cx');else{const q=x0+((p+PI/2)%(2*PI))/k;if(q+lam*px<L)g+=seg2(q,y0+s.A+3,q,184,'gl thin dash')+seg2(q+lam*px,y0+s.A+3,q+lam*px,184,'gl thin dash')+dim(q,q+lam*px,182,'波長 λ','cx')}
  g+=arr(56,22,56+s.v*22,22,'ln v')+T(64+s.v*22,27,'波速 v','cv','start');
  return{svg:g,out:[['波長 λ',lam.toFixed(2)+' m','\\lambda=\\frac{v}{f}'],['週期',(1/s.f).toFixed(2)+' s','T=\\frac{1}{f}']],say:'頻率變大，波長變短。波速變大，波長變長。振幅只改變高低，不影響波長。'}}},
xt:{side:1,cmp:1,hue:HR,h:330,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:4,step:.02,v:.4,live:1,fmt:x=>x.toFixed(2)+' s'}],
 step(s,dt){s.t+=dt*.6;if(s.t>4)s.t=0},
 draw(s){const y=(x,t)=>Math.sin(PI*t-PI/2*x),xp=3,X=x=>44+x*36,H=36,y1=90,y2=246,h=y(xp,s.t),Xt=t=>44+t*72;
  let g=arr(44,y1,352,y1,'dkl')+arr(44,144,44,28,'dkl')+T(52,24,'波形圖：位移 y（cm）','sm','start')+T(354,154,'位置 x（m）','sm','end')+wv(x=>H*y((x-44)/36,s.t),44,340,y1,RP)+[2,4,6,8].map(v=>seg2(X(v),y1,X(v),y1+4,'gl thin')+T(X(v),139,v,'sm')).join('');
  g+=arr(44,y2,352,y2,'dkl')+arr(44,300,44,184,'dkl')+T(52,180,'P 點的振動圖：位移 y（cm）','sm','start')+T(354,324,'時間 t（s）','sm','end')+wv(x=>H*y(xp,(x-44)/72),44,340,y2,ls('x',2,'2 4'))+wv(x=>H*y(xp,(x-44)/72),44,Math.max(44.1,Xt(s.t)),y2,ls('x',3.4))+[1,2,3,4].map(v=>seg2(Xt(v),y2,Xt(v),y2+4,'gl thin')+T(Xt(v),297,v,'sm')).join('');
  for(const q of[y1,y2])g+=T(38,q-H+4,'5','sm','end')+T(38,q+H+4,'−5','sm','end')+T(38,q+4,'0','sm','end');
  g+=seg2(X(xp),y1-46,X(xp),y1+40,'gl thin dash')+ball(X(xp),y1-H*h,7,'b1')+T(X(xp)+14,y1-42,'P','bd')+ball(Xt(s.t),y2-H*h,6,'b1')+arr(236,30,286,30,'ln v')+T(293,35,'波速','cv','start');
  return{svg:g,out:[['P 點的位移',sg(5*h)+' cm'],['波長 λ（看上圖）','4.0 m'],['週期 T（看下圖）','2.0 s'],['波速 v','2.0 m/s','v=\\frac{\\lambda}{T}']],say:'兩個橘色圓點的高度永遠相同。上圖是整條繩子的一瞬間，下圖是同一個點的全部過程。'}}},
dir:{side:1,cmp:1,still:1,hue:HR,h:230,seg:{k:'m',v:'r',o:[['r','波向右'],['l','波向左']]},ctl:[{k:'x',n:'P 點的位置（波長的倍數）',u:'',min:0,max:2,step:.05,v:.4,fmt:x=>x.toFixed(2)}],
 draw(s){const d=s.m==='r'?1:-1,Lm=156,X=x=>24+x*Lm,A=46,y0=122,f=x=>A*Math.sin(2*PI*(x-24)/Lm),xp=X(s.x),h=f(xp),u=-d*Math.cos(2*PI*s.x),still=Math.abs(u)<.05;
  let g=seg2(14,y0,350,y0,'gl thin dash')+wv(x=>f(x-d*15),18,344,y0,TH)+wv(f,18,344,y0,RP)+arr(d>0?150:210,24,d>0?210:150,24,'ln v')+T(180,46,'波前進的方向','cv');
  if(!still)g+=arr(xp,y0-h,xp,y0-h-u*42,'ln v');g+=ball(xp,y0-h,7,'b1')+T(xp+(xp>320?-14:14),y0-h+(h<0?20:u>0||still?-10:-12)+(still&&h>0?0:0),'P','bd');
  g+=T(180,212,'實線：現在　虛線：下一刻','sm');
  return{svg:g,out:[['P 點的速度',still?'零':(u>0?'向上':'向下')+(Math.abs(u)>.97?'，最大':'')],['P 點的位移',Math.abs(h)<1?'零':h>0?'向上':'向下']],say:still?'P 點剛好在波峰或波谷，這一瞬間速度是零。':`虛線在 P 點的位置比實線${u>0?'高':'低'}，所以 P 點正往${u>0?'上':'下'}。`}}},
refl:{side:1,cmp:1,hue:HR,h:220,seg:{k:'m',v:'x',o:[['x','固定端'],['o','自由端']]},ctl:[{k:'A',n:'波的高度',u:'cm',min:2,max:4,step:.5,v:3,fmt:x=>x.toFixed(1)+' cm'}],
 step(s,dt){s.t=(s.t||0)+dt;if(s.t>7)s.t=0},
 draw(s){const fx=s.m==='x',L=316,a=20,b=64,t=s.t||0,c=40+88*t,H=s.A*11,y0=112,e=fx?-1:1,inc=x=>H*tri(x-c,a,b),re=x=>e*H*tri(2*L-x-c,a,b),f=x=>inc(x)+re(x),yl=f(L),st=c+a<L?0:c-b>L?2:1;
  let g=seg2(14,y0,L,y0,'gl thin dash')+wv(f,14,L,y0,RP,300)+(fx?wall(L,y0,120):rod(L,y0,160,y0-yl))+T(L-4,214,fx?'固定端':'自由端','bd');
  const xc=st===0?c:2*L-c;if(st!==1&&xc>30)g+=arr(xc+(st?18:-18),y0+(st&&fx?-22:26),xc+(st?-18:18)+(st?-14:14),y0+(st&&fx?-22:26),'ln v')+T(Math.max(60,Math.min(xc,250)),y0+(st&&fx?-30:46),st?'反射波':'入射波','cv');
  return{svg:g,out:[['端點現在的位移',sg(yl/11)+' cm'],['端點最大的位移',(fx?0:2*s.A).toFixed(1)+' cm'],['反射波',fx?'上下顛倒，左右相反':'上下不顛倒，左右相反']],say:st===0?'入射波向右前進，較陡的一側在前面。':st===1?(fx?'端點不能動，牆把繩子往反方向拉。':'端點沒有東西拉住，衝到比原來的波更高的位置。'):'反射波向左前進，較陡的一側仍然在前面，'+(fx?'但是上下顛倒了。':'上下沒有顛倒。')}}},
joint:{side:1,cmp:1,hue:HR,h:220,on(k,s){s.t=0},seg:{k:'r',v:4,o:[[.25,'¼ 倍'],[1,'1 倍'],[4,'4 倍'],[9,'9 倍']]},ctl:[{k:'A',n:'入射波的高度',u:'cm',min:2,max:4,step:.5,v:3,fmt:x=>x.toFixed(1)+' cm'}],
 step(s,dt){s.t=(s.t||0)+dt;if(s.t>4.6)s.t=0},
 draw(s){const q=Math.sqrt(s.r),R=(1-q)/(1+q),P=1+R,v1=80,t=s.t||0,J=180,c=-130+v1*t,w=30,H=s.A*13,y0=112,hw=m=>2+2.4*Math.sqrt(m),f=x=>H*(hump(x-J-c,w)+R*hump(-(x-J)-c,w)),g2=x=>H*P*hump((x-J)*q-c,w);
  let g=seg2(12,y0,350,y0,'gl thin dash')+wv(f,12,J,y0,`stroke:#c98a3c;stroke-width:${hw(1)}`)+wv(g2,J,350,y0,`stroke:#7c5a3a;stroke-width:${hw(s.r)}`)+ball(J,y0-f(J),5,'dkf')+T(90,206,'甲繩（線密度 μ）','sm')+T(268,206,`乙繩（線密度 ${s.r===.25?'¼':s.r===1?'':s.r} μ）`.replace('  ',' '),'sm')+T(J,30,'交界','sm')+seg2(J,38,J,60,'gl thin dash');
  if(c>w){const xr=J-c,xt=J+c/q;if(Math.abs(R)>.01&&xr>34)g+=arr(xr,y0+(R<0?-20:30),xr-34,y0+(R<0?-20:30),'ln v')+T(Math.max(40,xr-10),y0+(R<0?-30:50),'反射波','cv');if(xt<320)g+=arr(xt-10,y0+30,xt-10+34/q,y0+30,'ln v')+T(Math.max(J+34,Math.min(xt,318)),y0+50,'透射波','cv')}else if(c<-w)g+=arr(J+c-10,y0+30,J+c+24,y0+30,'ln v')+T(Math.max(40,J+c),y0+50,'入射波','cv');
  return{svg:g,out:[['乙繩的波速',s.r===1?'和甲繩相同':`甲繩的 ${s.r===.25?'2':s.r===4?'½':'⅓'} 倍`],['反射波的高度',Math.abs(R)<.01?'沒有反射波':sg(s.A*R)+' cm'],['透射波的高度',(s.A*P).toFixed(1)+' cm']],say:s.r===1?'兩條繩子一樣，等於沒有交界，波全部通過。':s.r>1?'由輕繩傳向重繩，反射波顛倒。透射波變慢、變窄。':'由重繩傳向輕繩，反射波不顛倒。透射波變快、變寬。'}}},
sup:{side:1,cmp:1,hue:HR,h:230,ctl:[{k:'a',n:'甲波的高度（向上為正）',u:'cm',min:-4,max:4,step:1,v:3},{k:'b',n:'乙波的高度（向上為正）',u:'cm',min:-4,max:4,step:1,v:2}],
 step(s,dt){s.t=(s.t||0)+dt*(Math.abs(180-(70+60*(s.t||0)))<36?.45:1);if(s.t>3.7)s.t=0},
 draw(s){const t=s.t||0,c1=70+60*t,c2=290-60*t,w=42,k=11,y0=118,f1_=x=>k*s.a*hump(x-c1,w),f2_=x=>k*s.b*hump(x-c2,w),ov=Math.abs(c1-c2)<2*w,m=f1_(180)+f2_(180);
  let g=seg2(14,y0,346,y0,'gl thin dash')+wv(x=>f1_(x)+f2_(x),14,346,y0,'stroke:#c98a3c;stroke-width:6')+wv(f1_,14,346,y0,ls('v',2,'6 4'))+wv(f2_,14,346,y0,ls('f',2,'6 4'));
  g+=arr(c1-16,204,c1+16,204,'ln v')+arr(c2+16,220,c2-16,220,'ln f')+T(c1-24,209,'甲','cv','end')+T(c2+24,225,'乙','cf','start');
  return{svg:g,out:[['繩子中央的位移',sg(m/k)+' cm','y=y_1+y_2'],['完全重疊時的位移',sg(s.a+s.b,0)+' cm']],say:!ov?(t<1.5?'兩個波還沒有相遇，各自前進。':'兩個波分開後，各自恢復原來的形狀，繼續前進。'):s.a*s.b<0?'一個向上、一個向下，位移互相抵銷一部分，是破壞性干涉。':'兩個波同方向，位移相加變大，是建設性干涉。'}}},
stand:{side:1,cmp:1,hue:HR,h:320,ctl:[{k:'t',n:'時間（週期 T 的倍數）',u:'T',min:0,max:2,step:.01,v:.12,live:1,fmt:x=>x.toFixed(2)+' T'}],
 step(s,dt){s.t+=dt*.28;if(s.t>2)s.t=0},
 draw(s){const k=2*PI/150,w=2*PI*s.t,A=20,a=30,b=330,r=x=>A*Math.sin(k*(x-a)-w),l=x=>A*Math.sin(k*(x-a)+w),y=222;
  let g=wv(r,a,b,50,ls('v',2.6))+wv(l,a,b,110,ls('f',2.6))+arr(276,18,320,18,'ln v')+T(268,23,'向右的波','cv','end')+arr(320,80,276,80,'ln f')+T(268,85,'向左的波','cf','end')+seg2(a,50,b,50,'gl thin dash')+seg2(a,110,b,110,'gl thin dash');
  g+=T(a,160,'相加之後','bd','start')+wv(x=>2*A*Math.sin(k*(x-a)),a,b,y,TH)+wv(x=>-2*A*Math.sin(k*(x-a)),a,b,y,TH)+wv(x=>r(x)+l(x),a,b,y,RP);
  for(let i=0;i<=4;i++){const x=a+75*i;g+=ball(x,y,5,'dkf')+T(x,286,'節點','sm');if(i<4)g+=T(x+37.5,y+58,'腹點','sm').replace('286','286')}
  g+=dim(a+75,a+150,304,'');g+=T(a+162,309,'相距半個波長','sm','start');
  const c=Math.cos(w);return{svg:g,out:[['腹點現在的位移',sg(2*c)+' A'],['腹點的振幅','2 A'],['相鄰節點的距離','半個波長','\\frac{\\lambda}{2}']],say:Math.abs(c)<.08?'兩個波剛好處處抵銷，繩子變成直線，但是各點的速率最大。':Math.abs(c)>.98?'兩個波完全重合，每一點都到達自己的最大位移，瞬間靜止。':'兩個波各自前進，相加之後的波形卻留在原地上下振動。'}}},
str2:{side:1,cmp:1,hue:HR,h:220,ctl:[{k:'n',n:'腹點的個數 n',u:'個',min:1,max:5,step:1,v:2},{k:'F',n:'張力 F',u:'N',min:40,max:160,step:10,v:90}],
 step(s,dt){s.p=((s.p||0)+dt*(5+s.n*Math.sqrt(s.F/90)))%(2*PI)},
 draw(s){const v=Math.sqrt(s.F/.001),fr=s.n*v/1.2,a=30,b=330,y=104,f=x=>38*Math.sin(s.n*PI*(x-a)/(b-a)),c=Math.cos(s.p||0);
  let g=wv(f,a,b,y,TH)+wv(x=>-f(x),a,b,y,TH)+wv(x=>c*f(x),a,b,y,RP)+wall(18,y,80)+wall(330,y,80);for(let i=0;i<=s.n;i++)g+=ball(a+(b-a)*i/s.n,y,5,'dkf');
  const q=(b-a)/s.n;g+=dim(a,a+q,170,s.n>4?'':'','')+(s.n>2?T(a+q+8,175,'半個波長','cx','start'):T(a+q/2,163,'半個波長','cx'))+dim(a,b,206,'')+T(180,199,'弦長 0.60 m');
  return{svg:g,out:[['波長 λ',(1.2/s.n).toFixed(2)+' m','\\lambda=\\frac{2L}{n}'],['波速 v',v.toFixed(0)+' m/s','v=\\sqrt{\\frac{F}{\\mu}}'],['頻率 f',fr.toFixed(0)+' Hz','f=\\frac{nv}{2L}']],say:(s.n===1?'這是基音，波長是弦長的兩倍。':`頻率是基音的 ${s.n} 倍。`)+'改變張力時，波長不變，波速和頻率一起改變。'}}},
str1:{side:1,cmp:1,hue:HR,h:226,ctl:[{k:'j',n:'第幾次形成駐波',u:'次',min:1,max:4,step:1,v:1}],
 step(s,dt){s.p=((s.p||0)+dt*(4+s.j))%(2*PI)},
 draw(s){const m=2*s.j-1,a=30,b=322,y=104,f=x=>40*Math.sin(m*PI/2*(x-a)/(b-a)),c=Math.cos(s.p||0);
  let g=wv(f,a,b,y,TH)+wv(x=>-f(x),a,b,y,TH)+wv(x=>c*f(x),a,b,y,RP)+wall(18,y,90)+rod(b,y,110,y-c*f(b))+T(24,40,'固定端','sm','start')+T(b,40,'自由端','sm');for(let i=0;i<=s.j-1;i++)g+=ball(a+(b-a)*2*i/m,y,5,'dkf');
  const q=(b-a)/m;g+=dim(a,a+q,178,'')+(m>1?T(a+q+8,183,'¼ 個波長','cx','start'):T(a+q/2,171,'¼ 個波長','cx'))+dim(a,b,214,'')+T(176,207,'弦長 0.50 m');
  return{svg:g,out:[['¼ 波長的個數 m',m+' 個'],['波長 λ',(2/m).toFixed(2)+' m','\\lambda=\\frac{4L}{m}'],['頻率 f',20*m+' Hz','f=\\frac{mv}{4L}']],say:(m===1?'這是基音，弦長剛好是四分之一個波長。':`頻率是基音的 ${m} 倍。`)+'固定端是節點，自由端是腹點，只有奇數倍。'}}},
mirror:{side:1,cmp:1,still:1,hue:HR,h:240,seg:{k:'m',v:'x',o:[['x','固定端'],['o','自由端']]},ctl:[{k:'t',n:'時間',u:'s',min:0,max:4,step:.05,v:1.8,fmt:x=>x.toFixed(2)+' s'}],
 draw(s){const e=s.m==='x'?-1:1,L=180,a=24,b=64,c=50+65*s.t,H=36,y0=122,i=x=>H*tri(x-c,a,b),r=x=>e*H*tri(2*L-x-c,a,b);
  let g=`<rect x="180" y="24" width="172" height="190" style="fill:var(--mut,#888);opacity:.13"/>`+T(92,20,'真正的繩子','bd')+T(268,20,'假想的繩子','sm')+seg2(10,y0,352,y0,'gl thin dash')+wv(x=>i(x)+r(x),10,L,y0,'stroke:#c98a3c;stroke-width:6')+wv(i,10,352,y0,ls('v',2.2,'6 4'),340)+wv(r,10,352,y0,ls('f',2.2,'6 4'),340)+seg2(L,34,L,210,'gl')+ball(L,y0-i(L)-r(L),6,'dkf');
  g+=T(14,232,'藍虛線：入射波','sm','start').replace('class="tx sm"','class="tx sm cv"')+T(346,232,'紫虛線：假想的波','sm','end').replace('class="tx sm"','class="tx sm cf"');
  const y=(i(L)+r(L))/12;return{svg:g,out:[['端點的位移',sg(y)+' cm'],['假想的波',e<0?'左右相反、上下顛倒':'左右相反、上下不顛倒']],say:c+a<L?'兩個波都還沒有到達端點。':c-b>L?'原來假想的波走到真正的繩子上，成為反射波。':e<0?'兩個波在端點永遠一正一負，剛好抵銷，端點不動。':'兩個波在端點的位移相同，相加變成兩倍。'}}},
cancel:{side:1,cmp:1,still:1,hue:HR,h:290,seg:{k:'m',v:'d',o:[['d','一上一下'],['u','兩個都向上']]},ctl:[{k:'t',n:'時間（完全重疊時是 0）',u:'s',min:-2,max:2,step:.05,v:-.4,fmt:x=>sg(x,2)+' s'}],
 draw(s){const e=s.m==='d'?-1:1,w=56,H=32,y0=96,c1=180+56*s.t,c2=180-56*s.t,f=(x,c)=>H*hump(x-c,w),d=(x,c)=>(f(x+.5,c)-f(x-.5,c)),y=x=>f(x,c1)+e*f(x,c2),u=x=>-d(x,c1)+e*d(x,c2),sl=x=>d(x,c1)+e*d(x,c2);let K=0,U=0,N=0;for(let x=0;x<=360;x+=2){K+=u(x)**2;U+=sl(x)**2;N+=d(x,180)**2}K/=N;U/=N;
  let g=seg2(14,y0,346,y0,'gl thin dash')+wv(y,14,346,y0,RP);for(let x=20;x<=340;x+=16){const q=u(x)*23;if(Math.abs(q)>3)g+=arr(x,y0-y(x),x,y0-y(x)-q,'ln v')}
  g+=T(20,186,'兩個波的總能量','bd','start')+bar(20,196,K*78,26,'v')+bar(20+K*78,196,U*78,26,'x')+`<rect x="20" y="196" width="312" height="26" class="gl thin" style="fill:none"/>`+[0,1,2,3,4].map(i=>T(20+78*i,238,i?i+'E₀':'0','sm')).join('')+bar(60,256,14,14,'v')+T(80,268,'動能','cv','start')+bar(180,256,14,14,'x')+T(200,268,'位能','cx','start');
  return{svg:g,out:[['動能',K.toFixed(1)+' E₀'],['位能',U.toFixed(1)+' E₀'],['總和',(K+U).toFixed(1)+' E₀']],say:Math.abs(s.t)<.03?(e<0?'繩子是直的，但是各點正在快速運動，能量全部是動能。':'繩子最高，各點瞬間靜止，能量全部是位能。'):Math.abs(c1-c2)>=2*w?'兩個波沒有重疊，動能和位能一樣多。':'正在重疊，動能和位能互相轉換，總和不變。'}}},
quake:{side:1,cmp:1,still:1,hue:HR,h:290,ctl:[{k:'d',n:'測站到震源的距離 d',u:'km',min:30,max:300,step:10,v:120}],
 draw(s){const tp=s.d/6,ts=s.d/4,X=t=>30+t*3.8,x2=60+s.d*.86,y=206;
  let g=`<rect x="10" y="70" width="340" height="44" class="road"/>`+seg2(10,70,350,70,'gl')+ball(40,92,9,'b2')+T(56,97,'震源','sm','start')+`<path d="M${x2-10} 70V56L${x2} 46L${x2+10} 56V70z" class="b1"/>`+T(x2,38,'測站','bd')+arr(40+(x2-40)/2,130,40,130,'dkl')+arr(40+(x2-40)/2,130,x2,130,'dkl')+T((40+x2)/2,147,`距離 d＝${s.d} km`,'sm');
  let d='';for(let i=0;i<=700;i++){const t=i/700*80,q=(t>tp?5*Math.exp(-(t-tp)/9)*Math.sin((t-tp)*5.2):0)+(t>ts?26*Math.exp(-(t-ts)/7)*Math.sin((t-ts)*3.6):0);d+=(i?'L':'M')+X(t).toFixed(1)+' '+(y-q).toFixed(1)}
  g+=`<path d="${d}" class="ln dkl" style="stroke-width:1.6"/>`+arr(30,240,350,240,'dkl')+[0,20,40,60,80].map(t=>seg2(X(t),240,X(t),244,'gl thin')+T(X(t),257,t,'sm')).join('')+T(350,280,'地震發生後的時間（s）','sm','end')+seg2(X(tp),176,X(tp),240,'gl dash')+seg2(X(ts),176,X(ts),240,'gl dash')+T(X(tp),171,'P 波','cv')+T(Math.max(X(ts),X(tp)+34),171,'S 波','cf');
  return{svg:g,out:[['P 波到達',f1(tp)+' s'],['S 波到達',f1(ts)+' s'],['到達的時間差',f1(ts-tp)+' s']],say:'距離變成兩倍，時間差也變成兩倍。P 波的搖晃小，S 波的搖晃大。'}}}
});
