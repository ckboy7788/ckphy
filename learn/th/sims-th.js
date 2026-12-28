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
eqm:{side:1,cmp:1,h:216,hue:HT,on(k,s){s.c=0},ctl:[{k:'a',n:'甲原來的溫度 t甲',u:'℃',min:0,max:100,step:10,v:90},{k:'b',n:'乙原來的溫度 t乙',u:'℃',min:0,max:100,step:10,v:20}],
 step(s,dt){s.c=(s.c||0)+dt;if(s.c>9)s.c=0},
 draw(s){const d=(s.a-s.b)*Math.exp(-(s.c||0)*.62),m=(s.a+s.b)/2,ta=m+d/2,tb=m-d/2,D=Math.abs(d),cup=(x,t,n)=>rect(x,70,104,106,hot(t),.75)+box(x,70,104,106)+thermo(x+52,26,120,t/100)+T(x+(x<150?22:82),64,n,'bd')+T(x+52,202,f1(t,1)+' ℃','bd ca');
  let g=cup(76,ta,'甲')+cup(180,tb,'乙');
  if(D>1.5){const w=2+D/9,q=d>0?1:-1,y=162,L=30;g+=`<g class="htf"><path d="M${180-q*L} ${y}H${180+q*(L-12)}" class="f" fill="none" stroke-width="${w.toFixed(1)}"/><path d="M${180+q*L} ${y}l${-q*14} ${-5-w/2}v${10+w}z" class="hd f"/></g>`+T(180,148,'熱量 Q','cf')}
  return{svg:g,out:[['兩杯水的溫度差',f1(D,1)+' ℃'],['平衡溫度',f1(m,1)+' ℃']],say:s.a===s.b?'兩杯水的溫度本來就相同，已經是熱平衡，沒有熱量流動。':D<1.5?'兩邊的溫度幾乎相同，達成熱平衡，熱量不再流動。':`熱量從溫度高的${d>0?'甲':'乙'}流到溫度低的${d>0?'乙':'甲'}。溫度差愈小，流得愈慢。`}}},
scl:{side:1,cmp:1,still:1,h:240,hue:HT,ctl:[{k:'t',n:'攝氏溫度 t',u:'℃',min:-40,max:120,step:1,v:25,pm:1,fmt:x=>minus(x)+' ℃'}],
 draw(s){const y=t=>196-(t+40)/160*160,one=(x,n,f,tk)=>thermo(x,36,196,(s.t+40)/160)+tk.map(t=>seg2(x-15,y(t),x-8,y(t),'gl thin')+T(x-18,y(t)+4,f(t),'sm','end')).join('')+T(x,18,n,'bd')+T(x+16,Math.min(200,Math.max(44,y(s.t)+5)),f(s.t),'bd ca','start'),tk=[-40,0,40,100];
  return{svg:one(60,'攝氏 ℃',t=>minus(t),tk)+one(180,'華氏 ℉',t=>minus(1.8*t+32),tk)+one(298,'克氏 K',t=>String(Math.round(t+273.15)),tk),out:[['攝氏溫度 t',minus(s.t)+' ℃'],['華氏溫度',minus(1.8*s.t+32,1)+' ℉','t_F=\\frac{9}{5}t+32'],['絕對溫度 T',f1(s.t+273.15,2)+' K','T=t+273.15']],
   say:s.t===-40?'−40 ℃ 和 −40 ℉ 是同一個溫度，只有這裡兩個溫標的數字相同。':s.t===0?'水的冰點：0 ℃，也就是 32 ℉。':s.t===100?'水在 1 大氣壓下的沸點：100 ℃，也就是 212 ℉。':'液面的高度相同，三個溫標讀出的數字不同。'}}},
cap:{side:1,cmp:1,still:1,h:226,hue:HT,seg:{k:'m1',v:'fe',o:[['alc','酒精'],['al','鋁'],['fe','鐵'],['cu','銅']]},ctl:[{k:'q',n:'吸收的熱量 Q',u:'kJ',min:2,max:20,step:1,v:10},{k:'m',n:'質量 m',u:'kg',min:.5,max:2,step:.5,v:.5}],
 draw(s){const[n,c]=MET[s.m1],a=s.q*1e3/(s.m*WS),b=s.q*1e3/(s.m*c),H=t=>t*1.42,bar=(x,t,l,z)=>rect(x,190-H(t),64,H(t),'var(--a)',.75)+T(x+32,190-H(t)-8,f1(t,1)+' ℃','bd ca')+T(x+32,208,l,'bd')+T(x+32,223,z,'sm');
  let g=[0,50,100].map(t=>seg2(56,190-H(t),350,190-H(t),t?'gl dash':'gl')+T(50,194-H(t),t,'sm','end')).join('')+T(4,18,'升高的溫度 Δt（℃）','sm','start')+bar(100,a,'水',`比熱 s：${WS}`)+bar(240,b,n,`比熱 s：${c}`);
  return{svg:g,out:[['水升高的溫度 Δt',f1(a,1)+' ℃','\\Delta t=\\frac{Q}{ms}'],[n+'升高的溫度 Δt',f1(b,1)+' ℃'],['熱容量的比（水：'+n+'）',f1(WS/c,1)+'：1','C=ms']],say:`質量相同、吸收一樣多的熱量，${n}升高的溫度是水的 ${f1(WS/c,1)} 倍，因為${n}的比熱比較小。`}}},
mix:{side:1,cmp:1,still:1,h:262,hue:HT,seg:{k:'k',v:'cu',o:[['al','鋁'],['fe','鐵'],['cu','銅']]},ctl:[{k:'m',n:'金屬的質量 m₁',u:'kg',min:.2,max:.8,step:.1,v:.5},{k:'t',n:'金屬原來的溫度 t₁',u:'℃',min:50,max:100,step:10,v:100},{k:'w',n:'水的質量 m₂（原來 20 ℃）',u:'kg',min:.1,max:.4,step:.05,v:.2}],
 draw(s){const[n,c]=MET[s.k],C1=s.m*c,C2=s.w*WS,t=(C1*s.t+C2*20)/(C1+C2),Y=a=>226-(a-10)*2.1,k=230/(1676+720),x0=58,w1=C1*k,w2=C2*k,x1=x0+w1,g0=[20,40,60,80,100].map(a=>seg2(x0-5,Y(a),x0,Y(a),'gl thin')+T(x0-8,Y(a)+4,a,'sm','end')).join('')+seg2(x0,14,x0,232,'gl');
  let g=g0+rect(x0,Y(s.t),w1,Y(t)-Y(s.t),'#e8743b',.7)+box(x0,Y(s.t),w1,Y(t)-Y(s.t),'gl thin')+rect(x1,Y(t),w2,Y(20)-Y(t),'#3f8fd8',.7)+box(x1,Y(t),w2,Y(20)-Y(t),'gl thin')+seg2(x0,Y(t),350,Y(t),'gl dash')+T(350,Y(t)-6,'平衡溫度 t','sm ca','end');
  g+=T(x1+8,Y(s.t)+16,n+'放出的熱量','bd','start')+T(Math.max(x0+6,x1+w2/2-44),Y(20)+17,'水吸收的熱量','bd','start')+T(4,16,'溫度（℃）','sm','start')+T(204,257,'寬：熱容量 C＝ms','sm');
  return{svg:g,out:[['平衡溫度 t',f1(t,1)+' ℃','m_1s_1(t_1-t)=m_2s_2(t-t_2)'],['熱量 Q',f1(C2*(t-20)/1e3,1)+' kJ','Q=ms\\Delta t'],['熱容量的比（'+n+'：水）','1：'+f1(C2/C1,1)]],say:Math.abs(C1-C2)<C2*.1?'兩邊的熱容量差不多，平衡溫度也差不多在正中間。':C2>C1?'水的熱容量比較大，溫度變化小，所以平衡溫度比較靠近水原來的 20 ℃。':n+'的熱容量比較大，溫度變化小，所以平衡溫度比較靠近'+n+'原來的溫度。'}}},
rod:{side:1,cmp:1,still:1,h:170,hue:HT,seg:{k:'k',v:'fe',o:[['al','鋁'],['fe','鐵'],['gl','玻璃']]},ctl:[{k:'l',n:'原來的長度 ℓ₀',u:'m',min:10,max:80,step:10,v:40},{k:'t',n:'溫度變化 Δt',u:'℃',min:0,max:60,step:5,v:30}],
 draw(s){const A={al:['鋁',23.1],fe:['鐵',11.8],gl:['玻璃',9]}[s.k],d=A[1]*1e-6*s.l*s.t,k=3.2,x=20,w=s.l*k,e=d*k*200;
  let g=rect(x,38,w,24,'#9fb2bf')+box(x,38,w,24)+T(x,16,'加熱前','sm','start')+rect(x,96,w,24,'#d98f6a')+rect(x+w,96,e,24,'#cf3222')+box(x,96,w+e,24)+T(x,88,'加熱後','sm','start')+seg2(x+w,34,x+w,134)+arr(x+w/2,28,x,28,'dkl')+arr(x+w/2,28,x+w,28,'dkl')+T(x+w+6,33,'ℓ₀','bd','start');
  g+=T(Math.max(104,Math.min(272,x+w+e/2)),152,'伸長量 Δℓ（放大 200 倍）','sm');
  return{svg:g,out:[['伸長量 Δℓ',f1(d*100,2)+' cm','\\Delta \\ell=\\alpha\\ell_0\\Delta t'],['線膨脹係數 α',f1(A[1],1)+'×10⁻⁶ /℃'],['伸長量是原來的',f1(A[1]*s.t/1e4,3)+' %','\\frac{\\Delta \\ell}{\\ell_0}=\\alpha\\Delta t']],say:s.t?`${s.l} m 的${A[0]}棒升高 ${s.t} ℃，只伸長 ${f1(d*100,2)} cm。`:'溫度沒有改變，長度也沒有改變。'}}},
hole:{side:1,cmp:1,still:1,h:226,hue:HT,ctl:[{k:'t',n:'溫度變化 Δt',u:'℃',min:0,max:300,step:20,v:200}],
 draw(s){const a=16.5e-6*s.t,k=1+a*50,c=[180,110],q=(w,cl,f)=>`<rect x="${(c[0]-w/2).toFixed(1)}" y="${(c[1]-w/2).toFixed(1)}" width="${w.toFixed(1)}" height="${w.toFixed(1)}" class="${cl||''}"${f?` style="fill:${f}"`:''}/>`,L=160,h=64;
  let g=q(L*k,'gl','#d9925f')+q(h*k,'gl','var(--sun)')+q(L,'gl dash')+q(h,'gl dash')+T(180,115,'孔')+T(180,54,'銅板','bd');
  return{svg:g,out:[['板的邊長（原 10 cm）',(10*(1+a)).toFixed(3)+' cm','\\ell=\\ell_0(1+\\alpha\\Delta t)'],['孔的邊長（原 4 cm）',(4*(1+a)).toFixed(3)+' cm'],['面積增加',f1(((1+a)**2-1)*100,2)+' %','\\frac{\\Delta A}{A_0}\\approx 2\\alpha\\Delta t']],say:s.t?'孔和板一起變大，增加的比例相同。':'調大溫度變化，看孔的邊界往哪裡移動。'}}},
wat:{side:1,cmp:1,still:1,h:222,hue:HT,ctl:[{k:'t',n:'水溫 t',u:'℃',min:0,max:10,step:.5,v:10,pm:1}],
 draw(s){const X=t=>62+t*28,Y=r=>186-(r-999.68)/.32*148,r=rhoW(s.t);let g=[999.7,999.8,999.9,1000].map(a=>seg2(62,Y(a),344,Y(a),'gl dash pale')+T(56,Y(a)+4,a.toFixed(1),'sm','end')).join('')+seg2(62,186,344,186,'gl')+[0,2,4,6,8,10].map(a=>seg2(X(a),186,X(a),191,'gl thin')+T(X(a),204,a,'sm')).join('')+`<path d="${curve(X(0),280,0,1,u=>-Y(rhoW(u*10)))}" class="ln v"/>`+seg2(X(4),Y(999.975),X(4),186)+seg2(X(s.t),Y(r),X(s.t),186)+ball(X(s.t),Y(r),7,'b1h')+T(4,16,'密度（kg/m³）','sm','start')+T(203,219,'水溫 t（℃）','sm');
  return{svg:g,out:[['水的密度',r.toFixed(2)+' kg/m³'],['1 kg 水的體積',(1e6/r).toFixed(2)+' cm³']],say:s.t===4?'4 ℃ 時密度最大，體積最小。':s.t<4?'低於 4 ℃，溫度愈低，密度愈小，水會留在上面。':'高於 4 ℃，溫度愈低，密度愈大，變冷的水會往下沉。'}}},
part:{side:1,cmp:1,h:216,hue:HT,ctl:[{k:'t',n:'溫度 t',u:'℃',min:-35,max:135,step:10,v:-15,fmt:x=>minus(x)+' ℃'}],
 step(s,dt){s.c=(s.c||0)+dt},
 draw(s){const c=s.c||0,K=s.t<0?0:s.t<100?1:2,x0=80,y0=12,w=200,h=192,N=36,tri=(p,L)=>{p=((p%(2*L))+2*L)%(2*L);return p>L?2*L-p:p},v=Math.sqrt((s.t+273)/273);let g=box(x0,y0,w,h);
  for(let i=0;i<N;i++){const a=i*2.399,b=i*1.71;let x,y;
   if(K===0){const A=1.2+(s.t+35)/35*1.6;x=x0+100-(5-2*(i%6))*11+A*Math.sin(c*17+a);y=y0+h-12-Math.floor(i/6)*22+A*Math.cos(c*19+b)}
   else if(K===1){const q=.5+(s.t/100)*.9;x=x0+12+(i%9)*22+10*Math.sin(c*q*1.3+a)+7*Math.sin(c*q*2.1+b);y=y0+h-12-Math.floor(i/9)*21+6*Math.sin(c*q*1.7+b*2)+3*Math.cos(c*q*2.6+a);x=Math.max(x0+10,Math.min(x0+w-10,x));y=Math.min(y0+h-10,y)}
   else{const sp=90*v*(.6+.8*((i*7)%10)/10);if(i%3)continue;x=x0+10+tri(i*53+c*sp*Math.cos(a),w-20);y=y0+10+tri(i*37+c*sp*Math.sin(a),h-20)}
   g+=ball(x.toFixed(1),y.toFixed(1),9,'mol')}
  return{svg:g,out:[['狀態',['固體（冰）','液體（水）','氣體（水蒸氣）'][K]],['絕對溫度 T',(s.t+273.15).toFixed(0)+' K']],say:['分子在固定的位置附近振動，排列很規則。溫度愈高，振動得愈激烈。','分子還是靠得很近，但是可以互相滑動，所以沒有固定的形狀。','分子離得很遠，幾乎不受彼此的吸引，到處飛，充滿整個容器。'][K]}}},
htc:{side:1,cmp:1,h:236,hue:HT,ctl:[{k:'q',n:'吸收的熱量 Q',u:'kJ',min:0,max:3090,step:10,v:0,live:1}],
 step(s,dt){s.r=(s.r??s.q)+dt*260;if(Math.abs(s.r-s.q)>400)s.r=s.q;if(s.r>3090)s.r=0;s.q=Math.round(s.r/10)*10},on(k,s){s.r=s.q},
 draw(s){const E=[0,42,376,795,3051,3091.2],TT=[-20,0,0,100,100,120],X=q=>54+q/3091*290,Y=t=>182-(t+20)*1.12,q=s.q;let i=0;while(i<4&&q>E[i+1])i++;const t=TT[i]+(TT[i+1]-TT[i])*(q-E[i])/(E[i+1]-E[i]),pt=j=>X(E[j]).toFixed(1)+' '+Y(TT[j]).toFixed(1);
  let g=[-20,0,50,100].map(a=>seg2(54,Y(a),344,Y(a),'gl dash pale')+T(48,Y(a)+4,minus(a),'sm','end')).join('')+seg2(54,182,344,182,'gl')+[0,1000,2000,3000].map(a=>seg2(X(a),182,X(a),187,'gl thin')+T(X(a),200,a,'sm')).join('');
  g+=`<path d="M${[0,1,2,3,4,5].map(pt).join('L')}" class="gl"/><path d="M${pt(1)}L${pt(2)}M${pt(3)}L${pt(4)}" class="ln a" style="stroke-width:5"/>`+T(X(430),Y(0)+16,'熔化','ca bd','start')+T(X(1923),Y(100)-10,'沸騰','ca bd')+ball(X(q),Y(t),7,'b1h')+T(4,16,'溫度 t（℃）','sm','start')+T(200,220,'吸收的熱量 Q（kJ）','sm');
  const mf=(q-E[1])/334,vf=(q-E[3])/2256,st=['冰','冰和水','水','水和水蒸氣','水蒸氣'][i];
  return{svg:g,out:[['溫度 t',minus(t,1).replace('−0.0','0.0')+' ℃'],['狀態',i===1?`水 ${f1(Math.min(1,mf)*100,0)} %`:i===3?`水蒸氣 ${f1(vf*100,0)} %`:st],['這一段的式子',['冰升溫','熔化','水升溫','沸騰','蒸氣升溫'][i],i%2?(i===1?'Q=mL_f':'Q=mL_v'):'Q=ms\\Delta t']],say:i===1?'冰正在熔化，溫度停在 0 ℃，熱量用來讓冰變成水。':i===3?'水正在沸騰，溫度停在 100 ℃，熱量用來讓水變成水蒸氣。':`全部都是${st}，吸收的熱量讓溫度升高。`}}},
phw:phase(PH.w,-40,140,-3,2,[25,0],[-40,0,50,100],[['固體',-20,3],['液體（水）',50,12],['氣體（水蒸氣）',95,.02]]),
phc:phase(PH.c,-120,40,-1,2,[25,0],[-120,-80,-40,0,40],[['固體（乾冰）',-92,12],['液體',-28,38],['氣體',-10,1.6]])
});
