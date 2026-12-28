// 碰撞（co）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。動能與速度藍、動量與位能綠、熱能紅、力紫
const HC={K:'v',v:'v',p:'x',U:'x',E:'r',F:"f",g:'a'};
const bar=(x,y,w,h,c,o=.75)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" style="fill:var(--${c});opacity:${o}"/>`;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const cart=(x,y,w,h,c,n='')=>`<rect x="${x.toFixed(1)}" y="${y-h-8}" width="${w.toFixed(1)}" height="${h}" rx="4" class="${c} cargo"/>`+[.24,.76].map(k=>ball((x+w*k).toFixed(1),y-6,6,'dkf')).join('')+(n?`<text x="${(x+w/2).toFixed(1)}" y="${y-h/2-3}" class="tx sm" text-anchor="middle" style="fill:#fff;stroke:none;font-weight:700">${n}</text>`:'');
const plot=(f,a,b,X,Y,c,n=60)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}return`<path d="${d}" class="${c}"/>`};
const clip=(id,x,y,w,h,g)=>`<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${g}</g>`;
const key=(x,y,L,d=90)=>L.map(([n,c,o],i)=>bar(x+i*d,y-9,10,10,c,o)+T(x+i*d+15,y,n,'sm','start')).join('');
const WD=m=>26+9*m; // 車的寬度跟著質量變
// 速度箭頭：從 (x,y) 畫出，旁邊寫數值；接近零時只寫 0
const va=(x,y,v,k=9,n='')=>{const L=v*k;return(Math.abs(v)<.05?T(x,y+5,n+'0','bd'):arr(x-L/2,y,x+L/2,y,'v')+T(x,y-8,n+sg(v),'bd'))};
const rows=(y)=>seg2(0,y,360,y,'gl');
// 一維碰撞：e 是分離速率與接近速率的比值。t＝0 接觸
const hit1=(m1,m2,v1,v2,e)=>{const C=(m1*v1+m2*v2)/(m1+m2),u=e*(v1-v2);return{C,a:C-m2/(m1+m2)*u,b:C+m1/(m1+m2)*u}};
// 兩台車跑一趟：接觸點在 x＝xc，回傳兩車的左緣
const KX=24,span=(...v)=>Math.min(2,122/(KX*Math.max(...v.map(Math.abs),.8)));
const go=(s,dt,q)=>{const A=span(q.v1,q.v2),B=span(q.a,q.b);s.c=(s.c===undefined?-A:s.c)+dt*.9;if(s.c>B+.7||s.c<-A-.01)s.c=-A;s.B=B};
const at=(s,q,w1,xc=180)=>{const t=Math.min(s.c??-.45,s.B??9);return[xc-w1+(t<0?q.v1:q.a)*KX*t,xc+(t<0?q.v2:q.b)*KX*t,t]};
const cm=(x1,w1,m1,x2,w2,m2)=>((x1+w1/2)*m1+(x2+w2/2)*m2)/(m1+m2);
const tri=(x,y)=>`<path d="M${x.toFixed(1)} ${y}l-7 12h14z" class="b2"/>`;
Object.assign(SIMS,{
hit:{side:1,cmp:1,hue:HC,h:236,on(k,s){s.c=undefined},seg:{k:'e',v:'1',o:[['1','彈性'],['.5','非彈性'],['0','合為一體']]},ctl:[{k:'m1',n:'甲的質量',u:'kg',min:1,max:4,step:1,v:2},{k:'v1',n:'甲的速度',u:'m/s',min:1,max:6,step:1,v:5},{k:'m2',n:'乙的質量',u:'kg',min:1,max:4,step:1,v:1},{k:'v2',n:'乙的速度',u:'m/s',min:-4,max:0,step:1,v:-2}],
 q(s){return{v1:s.v1,v2:s.v2,...hit1(s.m1,s.m2,s.v1,s.v2,+s.e)}},step(s,dt){go(s,dt,this.q(s))},
 draw(s){const q=this.q(s),w1=WD(s.m1),w2=WD(s.m2),[x1,x2,t]=at(s,q,w1),f=t<0,a=f?q.v1:q.a,b=f?q.v2:q.b,p1=s.m1*a,p2=s.m2*b,P=p1+p2,Y=82,X0=190,k=4.6;
  let g=clip('chit',0,0,360,112,rows(Y)+cart(x1,Y,w1,28,'b1','甲')+cart(x2,Y,w2,28,'b2','乙')+va(x1+w1/2,30,a,6)+va(x2+w2/2,30,b,6)+tri(cm(x1,w1,s.m1,x2,w2,s.m2),86));
  const B=(y,v,n)=>T(8,y+13,n,'sm','start')+bar(v>0?X0:X0+v*k,y,Math.abs(v)*k,17,'x')+T(v>=0?X0+v*k+6:X0+v*k-6,y+13,sg(v),'bd',v>=0?'start':'end');
  g+=T(8,128,f?'碰撞前的動量（kg·m/s）':'碰撞後的動量（kg·m/s）','sm','start')+seg2(X0,136,X0,230,'gl thin')+B(142,p1,'甲的動量')+B(172,p2,'乙的動量')+B(206,P,'總動量');
  return{svg:g,out:[['質心速度 v<sub>C</sub>',sg(q.C,2)+' m/s','v_C=\\frac{m_1v_1+m_2v_2}{m_1+m_2}'],['總動量',sg(P)+' kg·m/s'],['現在的總動能',f1(.5*s.m1*a*a+.5*s.m2*b*b)+' J']],say:Math.abs(q.C)<.01?'總動量是零，質心一直停在原地。':f?'碰撞前，記住質心移動的快慢和總動量。':+s.e===1?'碰撞後，質心的速度和總動量都不變，總動能也不變。':'碰撞後，質心的速度和總動量都不變，但是總動能變少了。'}}},
types:{side:1,cmp:1,hue:HC,h:256,seg:null,ctl:[],
 step(s,dt){s.c=(s.c??-.55)+dt*.6;if(s.c>1.5)s.c=-.55},
 draw(s){const t=Math.min(s.c??.5,.95),k=22,w1=36,w2=26,xc=112;let g='';
  [['彈性碰撞',1],['非彈性碰撞',.5],['完全非彈性碰撞',0]].forEach(([n,e],i)=>{const q=hit1(2,1,6,0,e),Y=78+i*80,a=t<0?6:q.a,b=t<0?0:q.b,K=a*a+.5*b*b;
   g+=T(4,Y-54,n,'bd','start')+clip('cty'+i,0,Y-50,262,60,seg2(0,Y,262,Y,'gl')+cart(xc-w1+a*k*t,Y,w1,24,'b1','甲')+cart(xc+b*k*t,Y,w2,24,'b2','乙'))+bar(276,Y-26,72*K/36,22,'v')+`<rect x="276" y="${Y-26}" width="72" height="22" class="gl thin"/>`+T(312,Y-34,K.toFixed(0)+' J','bd')});
  return{svg:g+T(312,18,'總動能','sm'),out:[['彈性：碰撞後甲、乙的速度','2.0、8.0 m/s'],['非彈性','3.0、6.0 m/s'],['合為一體','4.0、4.0 m/s'],['三種情形的總動量','12 kg·m/s']],say:'分開得愈慢，剩下的總動能愈少。三種情形的總動量都相同。'}}},
vt:{side:1,cmp:1,still:1,hue:HC,h:290,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:.8,step:.01,v:.3,pm:1,fmt:x=>x.toFixed(2)}],
 draw(s){const t=s.t,F=t=>{const u=(t-.2)/.4;return u<=0?6:u>=1?-6:6*Math.cos(PI*u)},r=F(t),v1=2+2*r/3,v2=2-r/3,u=(t-.2)/.4,z=u<=0?0:u>=1?0:2.4/PI*Math.sin(PI*u),d=u<=0?6*(.2-t):u>=1?6*(t-.6):0;
  const K=.5*v1*v1+v2*v2,cx=112+2*t*42,rest=1.5,gap=(rest+d-z)*42,xa=cx-gap*2/3-34,xb=cx+gap/3,sp=(rest-z)*42,Y=68;
  let g=seg2(0,Y,290,Y,'gl')+cart(xa,Y,34,26,'b1','甲')+cart(xb,Y,44,26,'b2','乙')+spr(xb-sp,xb,Y-22,5)+va(xa+17,26,v1,5)+va(xb+22,26,v2,5);
  const x0=36,X=t=>x0+t*300,y=v=>210-v*15;
  g+=`<rect x="${X(.2)}" y="112" width="120" height="144" style="fill:var(--ink);opacity:.07"/>`+arr(x0,256,x0,92,'dkl')+arr(x0,210,292,210,'dkl')+T(x0+8,97,'速度（m/s）','sm','start')+T(290,228,'t（s）','sm','end')+[-2,2,4,6].map(v=>seg2(x0-4,y(v),x0,y(v),'gl thin')+T(x0-8,y(v)+4,sg(v,0),'sm','end')).join('')+[.2,.4,.6].map(v=>seg2(X(v),206,X(v),214,'gl thin')+T(X(v)+(v===.4?0:v===.2?-13:13),226,v,'sm')).join('')+T(X(.4),272,'接觸中','sm');
  g+=plot(t=>2+2*F(t)/3,0,.8,X,y,'ln',90).replace('class="ln"','class="ln" style="stroke:var(--redbg)"')+plot(t=>2-F(t)/3,0,.8,X,y,'ln',90).replace('class="ln"','class="ln" style="stroke:#e08a00"')+T(X(.06),y(6)+17,'甲','bd')+T(X(.06),y(0)-7,'乙','bd')+seg2(X(t),112,X(t),256,'gl dash')+ball(X(t),y(v1),5,'b1')+ball(X(t),y(v2),5,'b2');
  const H=130,k=H/18;g+=bar(310,256-K*k,32,K*k,'v')+bar(310,256-H,32,H-K*k,'x')+`<rect x="310" y="${256-H}" width="32" height="${H}" class="gl thin"/>`+T(326,118,'能量','sm')+T(326,272,'共 18 J','sm');
  return{svg:g,out:[['甲的速度',sg(v1)+' m/s'],['乙的速度',sg(v2)+' m/s'],['總動能（藍色）',f1(K)+' J'],['彈性位能（綠色）',f1(18-K)+' J']],say:u<=0?'還沒接觸，甲比乙快，兩車愈來愈近。':u>=1?'已經分開。總動能恢復成 18 J，是彈性碰撞。':Math.abs(t-.4)<.012?'兩車速度相同，都是 2.0 m/s，也就是質心速度。這時最接近，總動能最小。':t<.4?'甲還比乙快，緩衝墊愈壓愈緊，總動能減少。':'乙比甲快，兩車開始分開，總動能逐漸恢復。'}}},
elastic:{side:1,cmp:1,hue:HC,h:196,on(k,s){s.c=undefined},ctl:[{k:'m1',n:'甲的質量 m₁',u:'kg',min:1,max:5,step:1,v:2},{k:'v1',n:'甲的速度 v₁',u:'m/s',min:2,max:6,step:1,v:4},{k:'m2',n:'乙的質量 m₂',u:'kg',min:1,max:5,step:1,v:1},{k:'v2',n:'乙的速度 v₂',u:'m/s',min:-5,max:1,step:1,v:-5}],
 q(s){return{v1:s.v1,v2:s.v2,...hit1(s.m1,s.m2,s.v1,s.v2,1)}},step(s,dt){go(s,dt,this.q(s))},
 draw(s){const q=this.q(s),w1=WD(s.m1),w2=WD(s.m2),[x1,x2,t]=at(s,q,w1),Y=74,R=(y,n,a,b)=>T(6,y+5,n,'sm','start')+va(150,y,a,7)+va(270,y,b,7);
  let g=clip('cel',0,30,360,60,rows(Y)+cart(x1,Y,w1,30,'b1','甲')+cart(x2,Y,w2,30,'b2','乙'))+T(6,18,t<0?'碰撞前':'碰撞後','bd','start');
  g+=T(150,108,'甲的速度','sm')+T(270,108,'乙的速度','sm')+R(140,'碰撞前',s.v1,s.v2)+R(180,'碰撞後',q.a,q.b);
  return{svg:g,out:[['質心速度 v<sub>C</sub>',sg(q.C,2)+' m/s'],['碰撞後甲的速度',sg(q.a,2)+' m/s',"v_1'=2v_C-v_1"],['碰撞後乙的速度',sg(q.b,2)+' m/s',"v_2'=2v_C-v_2"],['接近速率＝分離速率',f1(s.v1-s.v2)+' m/s']],say:s.m1===s.m2?'質量相等，兩車的速度互換。':'不管質量和速度怎麼改，接近速率都等於分離速率。'}}},
cradle:{side:1,cmp:1,hue:HC,h:196,on(k,s){s.ph=PI*1.5},ctl:[{k:'n',n:'拉起的球數',u:'顆',min:1,max:4,step:1,v:2}],
 step(s,dt){s.ph+=dt*3.2},
 draw(s){const S=Math.sin(s.ph),q=rad(34)*S,L=118,r=15,x0=180-4*r,y0=26;let g=`<rect x="${x0-24}" y="16" width="${8*r+48}" height="10" rx="3" class="dkf"/>`;
  for(let i=0;i<5;i++){const m=S>0?i>=5-s.n:i<s.n,a=m?q:0,X=x0+i*2*r,x=X+L*Math.sin(a),y=y0+L*Math.cos(a);g+=seg2(X,y0,x,y,'gl thin')+ball(x.toFixed(1),y.toFixed(1),r-.6,m?'b1':'b2')}
  return{svg:g+T(180,186,S>0?'右邊飛起 '+s.n+' 顆':'左邊 '+s.n+' 顆盪下來','bd'),out:[['碰撞前後的總動量',s.n+' 倍 mv'],['碰撞前後的總動能',f1(s.n/2)+' 倍 mv²']],say:s.n===1?'一顆撞進來，另一邊就有一顆飛出去，中間的球幾乎不動。':s.n>2?'撞進來 '+s.n+' 顆，飛出去也是 '+s.n+' 顆，中間有球兩邊都參加。':'撞進來兩顆，飛出去也是兩顆，速率不變。'}}},
ratio:{side:1,cmp:1,still:1,hue:HC,h:252,ctl:[{k:'r',n:'質量比 m₂／m₁',u:'倍',min:.1,max:6,step:.1,v:2,fmt:x=>x.toFixed(1)}],
 draw(s){const r=s.r,a=(1-r)/(1+r),b=2/(1+r),x0=40,X=r=>x0+r*50,Y=v=>184-v*48,w=20+r*9;
  let g=seg2(0,58,360,58,'gl')+cart(118,58,34,24,'b1','甲')+cart(196,58,w,24,'b2',r<.5?'':'乙')+va(135,16,a,34).replace(sg(a)+'<','<').replace('>0<','>停<')+va(196+w/2,16,b,34).replace(sg(b)+'<','<');
  g+=arr(x0,240,x0,74,'dkl')+arr(x0,184,352,184,'dkl')+T(x0+8,80,'碰撞後的速度（v 的倍數）','sm','start')+T(354,203,'m₂／m₁','sm','end')+[-1,1,2].map(v=>seg2(x0-4,Y(v),x0,Y(v),'gl thin')+T(x0-8,Y(v)+4,sg(v,0),'sm','end')).join('')+[1,2,3,4,5].map(v=>seg2(X(v),180,X(v),188,'gl thin')+T(X(v)+(v===1?8:0),201-(v>1?30:0)+(v===1?0:0),v,'sm')).join('');
  g+=plot(r=>(1-r)/(1+r),0,6,X,Y,'ln').replace('class="ln"','class="ln" style="stroke:var(--redbg)"')+plot(r=>2/(1+r),0,6,X,Y,'ln').replace('class="ln"','class="ln" style="stroke:#e08a00"')+T(X(3.5),Y(-.55)+22,'甲','bd')+T(X(3),Y(.5)-12,'乙','bd')+seg2(X(r),92,X(r),236,'gl dash')+ball(X(r),Y(a),5,'b1')+ball(X(r),Y(b),5,'b2');
  return{svg:g,out:[['甲的速度',sg(a,2)+' v',"v_1'=\\frac{m_1-m_2}{m_1+m_2}v"],['乙的速度',f1(b,2)+' v',"v_2'=\\frac{2m_1}{m_1+m_2}v"],['乙得到的動能',(400*r/(1+r)**2).toFixed(0)+'%']],say:Math.abs(r-1)<.04?'質量相等，甲停下來，動能全部給了乙。':r<=.2?'乙很輕，甲幾乎不受影響，乙以接近 2 倍的速率飛出去。':r<1?'甲比較重，碰撞後繼續前進，乙跑得更快。':r>=5?'乙很重，甲反彈，大部分的動能留在甲。':'甲比較輕，碰撞後反彈，速度變成負的。'}}},
buf:{side:1,cmp:1,hue:HC,h:210,on(k,s){s.c=undefined},ctl:[{k:'k',n:'彈性常數 k',u:'N/m',min:200,max:1000,step:100,v:600},{k:'m',n:'B 車的質量',u:'kg',min:1,max:4,step:1,v:1}],
 w(s){const mu=2*s.m/(2+s.m),w=Math.sqrt(s.k/mu);return{mu,w,T:PI/w,C:6/(2+s.m),A:3/w}},
 step(s,dt){const q=this.w(s);s.c=(s.c??-.13)+dt*.075;if(s.c>q.T+.13)s.c=-.13},
 draw(s){const q=this.w(s),t=s.c??q.T/2,Z=180,x0=112,L0=66;let va1,vb,xa,xb,z=0;
  if(t<0){va1=3;vb=0;xa=3*t;xb=0}else{const u=Math.min(t,q.T),S=Math.sin(q.w*u),c=Math.cos(q.w*u);z=q.A*S;xa=q.C*u+q.mu/2*z;xb=q.C*u-q.mu/s.m*z;va1=q.C+q.mu/2*3*c;vb=q.C-q.mu/s.m*3*c;if(t>q.T){z=0;xa+=va1*(t-q.T);xb+=vb*(t-q.T)}}
  const Ka=va1*va1,Kb=.5*s.m*vb*vb,U=.5*s.k*z*z,Y=94,a=x0+xa*Z,b=x0+L0+xb*Z,wb=26+8*s.m,k=36;
  let g=clip('cbu',0,0,360,110,seg2(0,Y,360,Y,'gl')+cart(a-44,Y,44,30,'b1','A')+cart(b,Y,wb,30,'b2','B')+spr(b-L0+z*Z,b,Y-22,7)+va(a-22,34,va1,12)+va(b+wb/2,34,vb,12));
  g+=bar(18,132,Ka*k,30,'v',.8)+bar(18+Ka*k,132,U*k,30,'x')+bar(18+(Ka+U)*k,132,Kb*k,30,'v',.4)+`<rect x="18" y="132" width="${9*k}" height="30" class="gl thin"/>`+key(18,192,[['A 的動能','v',.8],['彈性位能','x'],['B 的動能','v',.4]],108);
  return{svg:g,out:[['共同速度（質心速度）',f1(q.C,2)+' m/s'],['最大的彈性位能',f1(9-.5*(2+s.m)*q.C**2)+' J'],['最大壓縮量 x<sub>m</sub>',f1(100*q.A)+' cm'],['現在的壓縮量',f1(100*z)+' cm']],say:t<0?'A 車還沒碰到彈簧，能量全部是 A 的動能，共 9.0 J。':t>q.T?'彈簧恢復原長，A 離開彈簧，兩車的速度和直接彈性碰撞相同。':Math.abs(va1-vb)<.35?'兩車速度幾乎相同，彈簧最短，彈性位能最大。':va1>vb?'A 比 B 快，彈簧愈壓愈短。':'B 比 A 快，彈簧愈來愈長，把能量還給兩車。'}}},
multi:{side:1,cmp:1,hue:HC,h:154,on(k,s){s.q=null},ctl:[{k:'M',n:'丙的質量',u:'m',min:.5,max:4,step:.5,v:3,fmt:x=>x.toFixed(1)+' m'}],
 step(s,dt){if(!s.q)s.q={x:[14,110,196],v:[6,0,0],n:0,t:0};const q=s.q,w=[28,28,24+10*s.M],m=[1,1,s.M];q.t+=dt;
  for(let j=0;j<6;j++){for(let i=0;i<3;i++)q.x[i]+=q.v[i]*21*dt/6;for(let i=0;i<2;i++)if(q.x[i]+w[i]>=q.x[i+1]&&q.v[i]>q.v[i+1]+1e-9){const h=hit1(m[i],m[i+1],q.v[i],q.v[i+1],1);q.v[i]=Math.abs(h.a)<1e-9?0:h.a;q.v[i+1]=h.b;q.n++;q.t=0}}
  if(q.t>2)s.q=null},
 draw(s){const q=s.q||{x:[14,110,196],v:[6,0,0],n:0},w=[28,28,24+10*s.M],N=s.M>1?3:2,b=6*(1-s.M)/(1+s.M),c=12/(1+s.M);
  let g=clip('cmu',0,0,360,120,seg2(0,96,360,96,'gl')+['甲','乙','丙'].map((n,i)=>cart(q.x[i],96,w[i],i===2?34:26,['b1','b2','b1 pale'][i],n)+T(Math.max(18,Math.min(342,q.x[i]+w[i]/2)),44,sg(q.v[i]),'bd')).join(''))+T(6,18,'速度（m/s）','sm','start')+T(180,138,q.n?'已經碰撞 '+q.n+' 次':'還沒碰撞','bd');
  return{svg:g,out:[['碰撞的總次數',N+' 次'],['甲最後的速度',(s.M>1?sg(b,2):'0')+' m/s'],['乙最後的速度',(s.M<1?f1(b,2):'0')+' m/s'],['丙最後的速度',f1(c,2)+' m/s']],say:s.M>1?'丙比乙重，乙會反彈，回頭再撞一次甲，共三次。':s.M===1?'三個質量相等，速度一路傳給丙，共兩次。':'丙比乙輕，乙撞完還繼續往前，追不上丙，共兩次。'}}},
loss:{side:1,cmp:1,still:1,hue:HC,h:226,ctl:[{k:'u',n:'分離速率',u:'m/s',min:0,max:6,step:.5,v:3}],
 draw(s){const a=4-s.u/3,b=4+2*s.u/3,K=24+s.u*s.u/3,k=9;
  let g=T(6,28,'碰撞前','sm','start')+seg2(60,72,356,72,'gl')+cart(96,72,44,24,'b1','甲')+cart(210,72,30,24,'b2','乙')+va(118,28,6,8)+va(225,28,0)+T(6,112,'碰撞後','sm','start')+seg2(60,150,356,150,'gl');
  const x=s.u?150:166,d=s.u*14;g+=cart(x-20,150,44,24,'b1','甲')+cart(x+24+d,150,30,24,'b2','乙')+va(x+2-(s.u<3?26-s.u*6:0),112,a,8)+va(x+39+d+(s.u<3?20-s.u*5:0),112,b,8);
  g+=bar(18,172,K*k,26,'v')+bar(18+K*k,172,(36-K)*k,26,'a')+`<rect x="18" y="172" width="${36*k}" height="26" class="gl thin"/>`+key(18,220,[['剩下的動能','v'],['損失的動能','a']],130);
  return{svg:g,out:[['分離速率／接近速率',f1(s.u/6,2)],['剩下的總動能',f1(K)+' J'],['損失的動能',f1(36-K)+' J'],['損失的比例',((36-K)/.36).toFixed(0)+'%']],say:s.u===6?'分離速率等於接近速率，沒有損失，是彈性碰撞。':s.u===0?'合為一體，損失最多，但是還剩 24 J，因為質心仍然以 4.0 m/s 前進。':'分離速率小於接近速率，有一部分動能變成熱、聲音或形變。'}}},
stick:{side:1,cmp:1,hue:HC,h:178,on(k,s){s.c=undefined},ctl:[{k:'m1',n:'甲的質量',u:'kg',min:1,max:4,step:1,v:2},{k:'m2',n:'乙的質量',u:'kg',min:1,max:6,step:1,v:3},{k:'v',n:'甲的速度',u:'m/s',min:2,max:6,step:1,v:5}],
 q(s){return{v1:s.v,v2:0,...hit1(s.m1,s.m2,s.v,0,0)}},step(s,dt){go(s,dt,this.q(s))},
 draw(s){const q=this.q(s),w1=WD(s.m1),w2=WD(s.m2),[x1,x2,t]=at(s,q,w1,150),f=t<0,K=.5*s.m1*s.v*s.v,r=s.m1/(s.m1+s.m2),W=324;
  let g=clip('cst',0,0,360,96,rows(82)+cart(x1,82,w1,30,'b1','甲')+cart(x2,82,w2,30,'b2','乙')+(f?va(x1+w1/2,26,s.v,9)+va(x2+w2/2,26,0):va((x1+x2+w2)/2,26,q.C,9)));
  g+=bar(18,112,W*r,26,'v')+(f?bar(18+W*r,112,W*(1-r),26,'v'):bar(18+W*r,112,W*(1-r),26,'a'))+`<rect x="18" y="112" width="${W}" height="26" class="gl thin"/>`+key(18,166,f?[['碰撞前的動能','v']]:[['剩下的動能','v'],['損失的動能','a']],130);
  return{svg:g,out:[["合體的速度 v'",f1(q.C,2)+' m/s',"v'=\\frac{m_1v_1}{m_1+m_2}"],['碰撞前的動能',f1(K)+' J'],['碰撞後的動能',f1(K*r)+' J'],['損失的比例',(100*(1-r)).toFixed(0)+'%','\\frac{m_2}{m_1+m_2}']],say:s.m2>=2*s.m1?'被撞的乙車比較重，大部分的動能都損失了。':s.m1>=2*s.m2?'被撞的乙車比較輕，損失的比例小。':s.m1===s.m2?'質量相等，剛好損失一半的動能。':'只改變甲的速度，損失的比例不會變。'}}},
bullet:{side:1,cmp:1,hue:HC,h:200,on(k,s){s.c=0},ctl:[{k:'v',n:'子彈的速度',u:'m/s',min:200,max:400,step:20,v:300},{k:'M',n:'木塊的質量',u:'kg',min:2,max:5,step:.5,v:2,fmt:x=>x.toFixed(1)}],
 step(s,dt){s.c=(s.c||0)+dt*.7;if(s.c>2.6)s.c=0},
 draw(s){const c=s.c??1.5,V=.02*s.v/(s.M+.02),h=V*V/20,qm=Math.acos(1-h),u=Math.max(0,Math.min(1,(c-.6)/.9)),q=qm*Math.sin(u*PI/2),L=126,ox=150,oy=14,x=ox+L*Math.sin(q),y=oy+L*Math.cos(q),W=20+s.M*8,yb=oy+L+30;
  let g=seg2(ox-34,oy,ox+34,oy,'gl')+(u?`<g opacity=".28">`+seg2(ox,oy,ox,oy+L,'gl thin')+`<rect x="${ox-W/2}" y="${oy+L}" width="${W}" height="30" class="b2"/></g>`:'')+seg2(ox,oy,x,y,'gl')+`<rect x="${(x-W/2).toFixed(1)}" y="${y.toFixed(1)}" width="${W}" height="30" rx="3" class="b2"/>`;
  const bx=c<.6?20+(ox-W/2-20)*c/.6:x-W/2+12;g+=`<path d="M${(bx-12).toFixed(1)} ${(y+11).toFixed(1)}h8q8 0 10 4q-2 4 -10 4h-8z" class="dkf"/>`;
  if(c<.6)g+=T(8,oy+L-14,'子彈 '+s.v+' m/s','bd','start');
  if(u>.98){const yt=y+30;g+=seg2(ox,yb,346,yb,'gl dash')+seg2(x,yt,346,yt,'gl dash')+(yb-yt>16?arr(336,yb,336,yt,'dkl'):'')+T(328,(yb+yt)/2+5-(yb-yt<22?16:0),'h','bd','end')}
  g+=T(180,194,c<.6?'子彈飛來':u<.02?'第一段：嵌入，動量守恆':'第二段：上擺，力學能守恆','sm');
  return{svg:g,out:[["嵌入後的速率 v'",f1(V,2)+' m/s',"v'=\\frac{m}{m+M}v"],['上升的高度 h',f1(100*h)+' cm',"h=\\frac{v'^2}{2g}"],['嵌入時損失的動能',(100*s.M/(s.M+.02)).toFixed(1)+'%']],say:'子彈的速度變成 2 倍，上升的高度變成 4 倍。不管怎麼調，損失的動能都超過 99%。'}}},
bob:{side:1,cmp:1,hue:HC,h:212,on(k,s){s.c=0},seg:{k:'e',v:'1',o:[['1','彈性碰撞'],['0','合為一體']]},ctl:[{k:'m1',n:'甲的質量',u:'kg',min:1,max:4,step:1,v:1},{k:'m2',n:'乙的質量',u:'kg',min:1,max:4,step:1,v:2}],
 step(s,dt){s.c=(s.c||0)+dt*.8;if(s.c>3.2)s.c=0},
 draw(s){const c=s.c??2.2,q0=Math.acos(.8),h=hit1(s.m1,s.m2,2,0,+s.e),ha=h.a*h.a/20,hb=h.b*h.b/20,A=v=>Math.sign(v)*Math.acos(1-v*v/20),L=140,oy=14,r1=9+2.2*s.m1,r2=9+2.2*s.m2,xa=172-r1,xb=172+r2,yb=oy+L;
  const d=c<.5?-q0:c<1.2?-q0*Math.cos((c-.5)/.7*PI/2):null,u=Math.max(0,Math.min(1,(c-1.2)/.7)),qa=d??A(h.a)*Math.sin(u*PI/2),qb=d===null?A(h.b)*Math.sin(u*PI/2):0;
  const P=(x,q,r,cl,n)=>{const X=x+L*Math.sin(q),Y=oy+L*Math.cos(q);return seg2(x,oy,X,Y,'gl thin')+ball(X.toFixed(1),Y.toFixed(1),r,cl)+T(X,Y+5,n,'sm').replace('<text','<text style="fill:#fff;stroke:none;font-weight:700"')};
  let g=seg2(xa-20,oy,xb+20,oy,'gl')+seg2(20,yb,346,yb,'gl thin dash')+T(350,yb+20,'最低點','sm','end')+P(xa,qa,r1,'b1','甲')+P(xb,qb,r2,'b2','乙');
  if(c<.5)g+=T(xa+L*Math.sin(-q0)-r1-3,yb-23,'0.20 m','sm','end');
  if(u>.98){const Y=(hh)=>yb-hh*L;if(+s.e){if(ha>.002)g+=T(xa+L*Math.sin(qa)+(h.a<0?-r1-5:-r1-5),Y(ha)+5,ha.toFixed(3)+' m','bd','end');g+=T(xb+L*Math.sin(qb)+r2+5,Y(hb)+5,hb.toFixed(2)+' m','bd','start')}else g+=T(xb+L*Math.sin(qb)+r2+5,Y(hb)+5,hb.toFixed(3)+' m','bd','start')}
  g+=T(172,206,c<1.2?'盪下來：力學能守恆':u<.05?'碰撞：動量守恆':'盪上去：力學能守恆','sm');
  return{svg:g,out:[['碰撞前甲的速率','2.0 m/s','v=\\sqrt{2gh}'],['碰撞後甲、乙的速度',sg(h.a,2)+'、'+sg(h.b,2)+' m/s'],['甲、乙上升的高度',(100*ha).toFixed(1)+'、'+(100*hb).toFixed(1)+' cm',"h'=\\frac{v'^2}{2g}"]],say:!+s.e?'合為一體後速率變小，上升的高度由速率的平方決定，所以少很多。':s.m1===s.m2?'質量相等，速度互換。甲停下來，乙盪到原來的高度。':s.m1>s.m2?'甲比較重，碰撞後繼續前進。乙的速率比 2.0 m/s 大，盪得比 0.20 m 還高。':'甲比較輕，碰撞後反彈，兩個擺錘往不同的方向盪開。'}}},
obl:{side:1,cmp:1,hue:HC,h:230,on(k,s){s.c=0},ctl:[{k:'b',n:'偏離的距離 b（球半徑的倍數）',u:'r',min:0,max:1.8,step:.1,v:1.2,fmt:x=>x.toFixed(1)+' r'}],
 step(s,dt){s.c=(s.c||0)+dt*.75;if(s.c>2.6)s.c=0},
 draw(s){const r=15,q=Math.asin(s.b/2),O=[165,s.b?112:112],G=[O[0]-2*r*Math.cos(q),O[1]-2*r*Math.sin(q)],c=s.c??1.9,k=112,t=Math.min(1.9,c)-1,V=5,a=V*Math.sin(q),b=V*Math.cos(q);
  const W=t<0?[G[0]+k*t,G[1]]:[G[0]+k*t*a/5*Math.sin(q),G[1]-k*t*a/5*Math.cos(q)],Q=t<0?O:[O[0]+k*t*b/5*Math.cos(q),O[1]+k*t*b/5*Math.sin(q)];
  let g=`<rect x="2" y="2" width="356" height="226" rx="10" style="fill:var(--x);opacity:.13"/>`+seg2(8,G[1],G[0],G[1],'gl thin dash')+seg2(8,O[1],350,O[1],'gl thin dash').replace('/>',' opacity=".5"/>');
  if(t>=0){if(a>.05)g+=seg2(...G,G[0]+175*Math.sin(q)*.8,G[1]-175*Math.cos(q)*.62,'gl thin dash').replace(/x2="[^"]*" y2="[^"]*"/,`x2="${(G[0]+110*Math.sin(q)).toFixed(1)}" y2="${(G[1]-110*Math.cos(q)).toFixed(1)}"`);g+=seg2(...G,O[0]+130*Math.cos(q),O[1]+130*Math.sin(q),'gl thin dash')+`<circle cx="${G[0].toFixed(1)}" cy="${G[1].toFixed(1)}" r="${r}" class="ring"/>`}
  g+=`<circle cx="${W[0].toFixed(1)}" cy="${W[1].toFixed(1)}" r="${r}" style="fill:#fff;stroke:var(--ink);stroke-width:1.6"/>`+ball(Q[0].toFixed(1),Q[1].toFixed(1),r,'b1');
  const z=11;if(t<0)g+=arr(W[0],W[1],W[0]+5*z,W[1],'v');else{g+=arr(...Q,Q[0]+b*z*Math.cos(q),Q[1]+b*z*Math.sin(q),'v');if(a>.05)g+=arr(...W,W[0]+a*z*Math.sin(q),W[1]-a*z*Math.cos(q),'v')}
  const D=x=>(x*180/PI).toFixed(0);
  return{svg:g,out:[['白球的速率',f1(a,2)+' m/s'],['色球的速率',f1(b,2)+' m/s','v\\cos\\theta'],['色球偏離的角度 θ',D(q)+'°','\\sin\\theta=\\frac{b}{2r}'],['兩球方向的夾角',s.b?'90°':'白球停下']],say:!s.b?'正面撞上，速度互換，白球停下來。':s.b>1.5?'擦得很薄，色球只得到一點速率，白球幾乎保持原來的方向。':'色球沿著球心的連線離開，白球的方向和它垂直。'}}},
cannon:{side:1,cmp:1,hue:HC,h:304,on(k,s){s.c=0},ctl:[{k:'n',n:'大球質量是小球的',u:'倍',min:3,max:30,step:1,v:10}],
 step(s,dt){s.c=(s.c||0)+dt*.8;if(s.c>1.2+2*(3*s.n-1)/(s.n+1)*.447)s.c=0},
 draw(s){const c=s.c??1.2,n=s.n,v=Math.sqrt(20),t0=.6,tf=v/10,t=c-t0,vs=(3*n-1)/(n+1)*v,vb=(n-3)/(n+1)*v,k=25,y0=290,R=15,r=6;
  let H,h;if(t<0){H=1-5*Math.max(0,c-t0+tf)**2;H=Math.max(0,Math.min(1,H));h=H}else{h=Math.max(0,vs*t-5*t*t);const p=vb/5||1,u=vb>.01?t%p:0;H=vb>.01?vb*u-5*u*u:0}
  const X=170,hm=vs*vs/20;let g=seg2(40,y0,330,y0,'gl')+[0,1,3,5,7,9].map(m=>{const y=y0-2*R-r-m*k;return seg2(70,y,78,y,'gl thin')+T(64,y+4,m,'sm','end')}).join('')+seg2(78,y0-2*R-r,78,y0-2*R-r-9*k,'gl thin')+T(86,18,'小球的高度（m）','sm','start');
  g+=seg2(78,y0-2*R-r-k,300,y0-2*R-r-k,'gl dash')+T(304,y0-2*R-r-k+4,'放手','sm','start')+seg2(78,y0-2*R-r-hm*k,300,y0-2*R-r-hm*k,'gl dash')+T(304,y0-2*R-r-hm*k+4,'最高','sm','start')+ball(X,(y0-R-H*k).toFixed(1),R,'b2')+ball(X,(y0-2*R-r-h*k).toFixed(1),r,'b1');
  return{svg:g,out:[['小球彈開的速率',f1(vs/v,2)+' 倍 v','\\frac{3M-m}{M+m}v'],['小球上升的高度',f1(hm,1)+' m'],['大球反彈的高度',f1(vb*vb/20,2)+' m']],say:n===3?'大球剛好停在地面，把能量全部給了小球，小球彈到 4 倍高。':n>=20?'大球重很多，小球的速率接近 3 倍，高度接近 9 倍。':'大球愈重，小球彈得愈高，但是不會超過 9 倍。'}}},
bounce:{side:1,cmp:1,hue:HC,h:206,on(k,s){s.c=0},ctl:[{k:'e',n:'恢復係數 e',u:'',min:.5,max:.95,step:.05,v:.8,fmt:x=>x.toFixed(2)}],
 step(s,dt){s.c=(s.c||0)+dt*.8;if(s.c>4.4)s.c=0},
 draw(s){const y0=174,k=140,X=t=>62+t*70,tf=Math.sqrt(.2),pos=t=>{if(t<tf)return 1-5*t*t;t-=tf;let v=Math.sqrt(20)*s.e;for(let i=0;i<60&&v>.05;i++){if(t<v/5)return v*t-5*t*t;t-=v/5;v*=s.e}return 0},c=Math.min(s.c??1.1,4.1);
  let g=arr(62,y0,62,18,'dkl')+arr(62,y0,356,y0,'dkl')+T(70,20,'高度（m）','sm','start')+T(354,y0+28,'時間 t（s）','sm','end')+[.5,1].map(h=>seg2(58,y0-h*k,62,y0-h*k,'gl thin')+T(54,y0-h*k+4,h.toFixed(1),'sm','end')).join('')+[1,2,3,4].map(t=>seg2(X(t),y0,X(t),y0+5,'gl thin')+T(X(t),y0+18-(t===4?0:0),t===4?'':t,'sm')).join('');
  g+=plot(pos,0,c,X,h=>y0-6-h*(k-6),'ln v',Math.max(2,Math.round(c*110)))+ball(20,(y0-8-pos(c)*(k-6)).toFixed(1),8,'b1')+seg2(6,y0,36,y0,'gl')+ball(X(c).toFixed(1),(y0-6-pos(c)*(k-6)).toFixed(1),5,'b1');
  return{svg:g,out:[1,2,3].map(n=>['第 '+n+' 次反彈的高度',(s.e**(2*n)).toFixed(2)+' m',n===1?'h_1=e^2h':'']).map(a=>a[2]?a:a.slice(0,2)).concat([['每次撞地損失的動能',(100*(1-s.e*s.e)).toFixed(0)+'%']]),say:s.e>=.9?'彈性很好，彈了很多次還在跳。':s.e<=.55?'彈性不好，很快就停下來。':'每次的高度都乘以同樣的倍數，間隔的時間也愈來愈短。'}}},
frame:{side:1,cmp:1,hue:HC,h:140,on(k,s){s.c=undefined},seg:{k:'f',v:'0',o:[['0','站在地面'],['4','跟著質心']]},ctl:[],
 step(s,dt){s.c=(s.c??-.55)+dt*.5;if(s.c>1.15)s.c=-.55},
 draw(s){const f=+s.f,t=Math.min(s.c??-.4,.8),K=24,a=(t<0?6:2)-f,b=(t<0?0:8)-f,xc=f?176:130,x1=xc-44+a*K*t,x2=xc+b*K*t,off=-f*K*t;let g='';
  for(let i=-3;i<14;i++){const x=20+i*48+off;g+=seg2(x,94,x-8,104,'gl thin')}
  g=clip('cfr',0,0,360,136,g+rows(94)+cart(x1,94,44,30,'b1','甲')+cart(x2,94,34,30,'b2','乙')+va(x1+22,30,a,9)+va(x2+17,30,b,9)+tri(cm(x1,44,2,x2,34,1),102));
  return{svg:g,out:[['甲的速度',sg(a)+' m/s'],['乙的速度',sg(b)+' m/s'],['總動量',sg(2*a+b,0)+' kg·m/s'],['總動能',(a*a+.5*b*b).toFixed(0)+' J']],say:f?'跟著質心看，質心不動，總動量是零。兩車靠近，再各自以原來的速率反彈。':'站在地面看，質心（三角形）以 4.0 m/s 向右等速前進。'}}}
});
