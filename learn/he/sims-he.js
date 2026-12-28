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
mano:{side:1,cmp:1,still:1,hue:HG,h:220,ctl:[{k:'p',n:'氣體的壓力 P',u:'cm-Hg',min:40,max:112,step:4,v:100}],
 draw(s){const h=s.p-76,yl=130+h*.9,yr=130-h*.9;
  let g=tube('M108 56H176V176Q176 190 190 190H242Q256 190 256 176V60')+merc(`M176 ${yl}V176Q176 190 190 190H242Q256 190 256 176V${yr}`)+ball(74,84,44,'plate gl')+`<rect x="98" y="48" width="24" height="16" style="fill:var(--card)"/>`+mol(22,0,46,56,56,56,3.4,'dkf')+T(74,150,'氣體','sm')+T(256,46,'大氣 P₀','sm');
  if(h)g+=seg2(150,yl,346,yl,'gl dash')+seg2(230,yr,346,yr,'gl dash')+(Math.abs(yl-yr)>18?arr(318,(yl+yr)/2,318,yl,'dkl')+arr(318,(yl+yr)/2,318,yr,'dkl'):'')+T(326,(yl+yr)/2+5,'h','bd','start');
  return{svg:g,out:[['高度差 h',(h>0?'高 ':h<0?'低 ':'')+Math.abs(h)+' cm','P=P_0+h'],['氣體的壓力 P',s.p+' cm-Hg'],['換算成大氣壓',(s.p/76).toFixed(2)+' atm']],say:h>0?'氣體的壓力比大氣大，把水銀往開口端推，開口端比較高。':h<0?'氣體的壓力比大氣小，大氣把水銀往燒瓶端推，開口端比較低。':'兩側一樣高，氣體的壓力等於大氣壓力。'}}},
boyle:{side:1,cmp:1,hue:HG,h:250,seg:{k:'T',v:'300',o:[['300','300 K'],['450','450 K'],['600','600 K']]},ctl:[{k:'V',n:'體積 V',u:'L',min:1.5,max:6,step:.1,v:3,fmt:x=>x.toFixed(1)}],
 step(s,dt){flow(s,dt,55*Math.sqrt(s.T/300))},
 draw(s){const T0=+s.T,C=T=>T/50,P=C(T0)/s.V,X=v=>172+v*28,Y=p=>206-p*21,w=104;
  let g=cyl(22,w,206,s.V*24,T0,24,s.c||0);
  g+=arr(172,206,172,22,'dkl')+arr(172,206,356,206,'dkl')+T(180,26,'壓力 P（atm）','sm','start')+T(354,243,'體積 V（L）','sm','end')+[2,4,6,8].map(p=>seg2(168,Y(p),172,Y(p),'gl thin')+T(164,Y(p)+4,p,'sm','end')).join('')+[2,4,6].map(v=>seg2(X(v),206,X(v),211,'gl thin')+T(X(v),222,v,'sm')).join('');
  for(const t of[300,450,600])g+=plot(v=>C(t)/v,Math.max(1.5,C(t)/8.2),6.2,X,Y,t===T0?'ln f':'gl thin dash');
  g+=seg2(172,Y(P),X(s.V),Y(P),'gl thin dash')+seg2(X(s.V),Y(P),X(s.V),206,'gl thin dash')+ball(X(s.V),Y(P),6,'b1');
  return{svg:g,out:[['壓力 P',P.toFixed(2)+' atm'],['P 乘以 V',C(T0).toFixed(1)+' atm·L','PV=\\text{定值}'],['絕對溫度 T',T0+' K']],say:s.V<=2?'體積小，分子撞擊器壁的次數多，壓力大。':'體積變成一半，壓力就變成兩倍，乘積不變。溫度愈高，曲線離原點愈遠。'}}},
zero:{side:1,cmp:1,still:1,hue:HG,h:230,seg:{k:'m',v:'P',o:[['P','體積固定'],['V','壓力固定']]},ctl:[{k:'t',n:'攝氏溫度 t',u:'°C',min:-150,max:200,step:10,v:100}],
 draw(s){const X=t=>46+(t+273)*.62,Y=p=>186-p*72,p=(s.t+273)/273,n=s.m==='P'?'壓力 P':'體積 V',c=s.m==='P'?'f':'x';
  let g=arr(20,186,356,186,'dkl')+arr(X(0),186,X(0),20,'dkl')+T(X(0)+12,26,n+'（0 °C 時是 1）','sm','start')+T(354,224,'溫度 t（°C）','sm','end')+[-200,-100,0,100,200].map(t=>seg2(X(t),186,X(t),191,'gl thin')+T(X(t),203,sg(t,0),'sm')).join('')+T(20,172,'−273','bd','start')+seg2(X(0)-4,Y(1),X(0)+4,Y(1),'gl thin')+T(X(0)-8,Y(1)-4,'1','sm','end');
  for(const[k,q]of[[1,c],[.55,'']]){const f=t=>k*(t+273)/273;g+=plot(f,-150,210,X,Y,q?'ln '+q:'gl thin',2)+plot(f,-273,-150,X,Y,'gl dash',2)}
  g+=seg2(X(s.t),186,X(s.t),Y(p),'gl thin dash')+ball(X(-273),186,5,'dkf')+ball(X(s.t),Y(p),6,'b1');
  return{svg:g,out:[['絕對溫度 T',(s.t+273)+' K','T=t+273'],[n,p.toFixed(2)+' 倍'],[n[0]==='壓'?'P 除以 T':'V 除以 T','不變',s.m==='P'?'\\frac{P}{T}=\\text{定值}':'\\frac{V}{T}=\\text{定值}']],say:'兩條直線代表不同的'+(s.m==='P'?'體積':'壓力')+'，往低溫延長後都交在 −273 °C。'+(s.t<0?'真實的氣體在到達這個溫度以前就變成液體了。':'')}}},
cvt:{side:1,cmp:1,still:1,hue:HG,h:270,ctl:[{k:'t',n:'待測的溫度',u:'°C',min:27,max:227,step:10,v:127}],
 draw(s){const T0=s.t+273,h=75*(T0-300)/300,ym=200,yr=ym-h*2.9,top=yr-34;
  let g=`<rect x="14" y="96" width="112" height="112" rx="8" style="fill:${hotc(T0+80)};opacity:.4"/><path d="M14 88V208H126V88" class="gl"/>`+tube('M70 110V60H176V214')+tube(`M262 ${top.toFixed(1)}V214`)+`<path d="M176 214Q176 246 219 246T262 214" style="fill:none;stroke:var(--ink);stroke-width:20"/><path d="M176 212Q176 246 219 246T262 212" style="fill:none;stroke:${HG_};stroke-width:14"/>`+merc(`M176 ${ym}V215`)+merc(`M262 ${yr.toFixed(1)}V215`)+ball(70,148,36,'plate gl')+`<rect x="62" y="106" width="16" height="14" style="fill:var(--card)"/>`+mol(18,0,46,124,48,48,3.2,'dkf');
  g+=`<path d="M150 ${ym}H200" style="stroke:var(--a);stroke-width:2.5;stroke-dasharray:5 4"/>`+T(144,ym+5,'記號','sm','end').replace('text-anchor="end"','text-anchor="end"')+T(262,Math.max(14,top-6),'大氣','sm');
  if(h>1)g+=seg2(200,ym,346,ym,'gl dash')+seg2(276,yr,346,yr,'gl dash')+(h>8?arr(318,(ym+yr)/2,318,ym,'dkl')+arr(318,(ym+yr)/2,318,yr,'dkl'):'')+T(328,(ym+yr)/2+5,'h','bd','start');
  return{svg:g,out:[['高度差 h',f1(h)+' cm'],['氣體的壓力 P',f1(75+h)+' cm-Hg','P=P_0+h'],['絕對溫度 T',T0+' K','T_2=\\frac{P_0+h}{P_0}T_1']],say:h<1?'和開始的溫度相同，兩側水銀面等高。':'右管往上提了以後，左管的水銀面留在記號，氣體的體積和原來一樣。每升高 40 °C，高度差增加 10 cm。'}}},
pvt:{side:1,cmp:1,hue:HG,h:250,ctl:[{k:'n',n:'莫耳數 n',u:'mol',min:.5,max:2,step:.5,v:1,fmt:x=>x.toFixed(1)},{k:'T',n:'絕對溫度 T',u:'K',min:200,max:600,step:50,v:300},{k:'V',n:'體積 V',u:'L',min:10,max:30,step:1,v:20}],
 step(s,dt){flow(s,dt,55*Math.sqrt(s.T/300))},
 draw(s){const C=s.n*.0821*s.T,P=C/s.V,X=v=>172+v*5.6,Y=p=>206-p*17.5;
  let g=cyl(22,104,206,s.V*4.8,s.T,Math.round(s.n*14),s.c||0)+arr(172,206,172,22,'dkl')+arr(172,206,356,206,'dkl')+T(180,26,'壓力 P（atm）','sm','start')+T(354,243,'體積 V（L）','sm','end')+[2,4,6,8].map(p=>seg2(168,Y(p),172,Y(p),'gl thin')+T(164,Y(p)+4,p,'sm','end')).join('')+[10,20,30].map(v=>seg2(X(v),206,X(v),211,'gl thin')+T(X(v),222,v,'sm')).join('');
  g+=plot(v=>C/v,Math.max(4,C/9.8),31,X,Y,'ln f')+seg2(172,Y(P),X(s.V),Y(P),'gl thin dash')+seg2(X(s.V),Y(P),X(s.V),206,'gl thin dash')+ball(X(s.V),Y(P),6,'b1');
  return{svg:g,out:[['壓力 P',P.toFixed(2)+' atm','P=\\frac{nRT}{V}'],['P 乘以 V',f1(C)+' atm·L'],['PV 除以 nT','0.082','\\frac{PV}{nT}=R']],say:'莫耳數或溫度加倍，壓力加倍，曲線往外移。只改變體積時，點沿著同一條曲線移動。'}}},
room:{side:1,cmp:1,hue:HG,h:176,ctl:[{k:'a',n:'左室的莫耳數',u:'mol',min:1,max:4,step:1,v:2},{k:'p',n:'左室的溫度',u:'K',min:200,max:600,step:50,v:300},{k:'b',n:'右室的莫耳數',u:'mol',min:1,max:4,step:1,v:1},{k:'q',n:'右室的溫度',u:'K',min:200,max:600,step:50,v:400}],
 step(s,dt){flow(s,dt,60)},
 draw(s){const A=s.a*s.p,B=s.b*s.q,f=A/(A+B),W=332,x=14+W*f,c=s.c||0;
  let g=room(14,36,W*f,100,s.p)+room(x,36,W*(1-f),100,s.q)+mol(s.a*9,c*Math.sqrt(s.p/300),14,36,W*f-4,100,3.4,'dkf')+mol(s.b*9,c*Math.sqrt(s.q/300),x+4,36,W*(1-f)-4,100,3.4,'b2',300)+`<rect x="14" y="36" width="${W}" height="100" class="gl"/><rect x="${(x-4).toFixed(1)}" y="37" width="8" height="98" class="b1"/>`;
  g+=T(Math.max(40,14+W*f/2),26,f1(10*f)+' L','bd')+T(Math.min(320,x+W*(1-f)/2),26,f1(10-10*f)+' L','bd')+T(14,162,'左室 '+s.a+' mol、'+s.p+' K','sm','start')+T(346,162,'右室 '+s.b+' mol、'+s.q+' K','sm','end');
  return{svg:g,out:[['左右兩室的壓力','相同'],['體積比',f1(10*f)+'：'+f1(10-10*f),'\\frac{V_1}{V_2}=\\frac{n_1T_1}{n_2T_2}']],say:Math.abs(A-B)<1?'兩邊的 nT 相同，隔板停在正中間。':(A>B?'左':'右')+'室的 nT 比較大，隔板被推向'+(A>B?'右':'左')+'邊，直到兩邊壓力相同。'}}},
box:{side:1,cmp:1,hue:HG,h:226,ctl:[{k:'n',n:'分子數 N',u:'個',min:10,max:40,step:10,v:20},{k:'v',n:'速率是原來的',u:'倍',min:.5,max:2,step:.5,v:1,fmt:x=>x.toFixed(1)},{k:'w',n:'盒子的寬度是原來的',u:'倍',min:1,max:2,step:.5,v:1,fmt:x=>x.toFixed(1)}],
 step(s,dt){flow(s,dt,75*s.v)},
 draw(s){const w=150*s.w,P=s.n/20*s.v*s.v/s.w;
  let g=mol(s.n,s.c||0,14,14,w,130,4,'dkf')+`<rect x="14" y="14" width="${w}" height="130" class="gl" style="stroke-width:4"/>`;
  g+=T(14,170,'壓力（原來＝1）','sm','start')+bar(14,180,P*40,22,'f')+T(Math.min(20+P*40,330),197,P.toFixed(2),'bd','start').replace(P>7.6?'text-anchor="start"':'@@','text-anchor="middle"')+[1,2,4,8].map(v=>seg2(14+v*40,180,14+v*40,206,'gl thin')+T(14+v*40,220,v,'sm')).join('');
  return{svg:g,out:[['壓力是原來的',P.toFixed(2)+' 倍','P=\\frac{Nm\\bar{v^2}}{3V}'],['每次撞擊的動量變化',s.v.toFixed(1)+' 倍'],['每個分子撞擊的次數',(s.v/s.w).toFixed(2)+' 倍']],say:s.v===2?'速率加倍，撞得更用力，也撞得更頻繁，兩個因素相乘就是 4 倍。':s.w>1?'盒子變寬，來回一趟的時間變長，撞擊的次數變少，壓力變小。':'分子數加倍，撞擊的次數加倍，壓力也加倍。'}}},
kin:{side:1,cmp:1,hue:HG,h:248,ctl:[{k:'a',n:'氦氣的溫度',u:'K',min:200,max:600,step:50,v:300},{k:'b',n:'氬氣的溫度',u:'K',min:200,max:600,step:50,v:300}],
 step(s,dt){flow(s,dt,95)},
 draw(s){const c=s.c||0,V=(T,M)=>Math.sqrt(3*8.31*T/M),va=V(s.a,.004),vb=V(s.b,.040),K=T=>1.5*1.38*T/100,k=9;
  let g=[[14,'氦',s.a,.004,3.4,'b2'],[190,'氬',s.b,.04,6,'b1']].map(([x,n,t,M,r,q],i)=>room(x,28,156,110,t)+mol(14,c*V(t,M)/1000,x,28,156,110,r,q,i*300)+`<rect x="${x}" y="28" width="156" height="110" class="gl"/>`+T(x+78,18,n+'　'+t+' K','bd')).join('');
  g+=T(14,164,'原子的平均動能（10⁻²¹ J）','sm','start')+[[s.a,'氦',174],[s.b,'氬',206]].map(([t,n,y])=>T(24,y+17,n,'sm')+bar(44,y,K(t)*k*2,24,'v')+T(50+K(t)*k*2,y+17,K(t).toFixed(1),'bd','start')).join('');
  return{svg:g,out:[['氦的方均根速率',va.toFixed(0)+' m/s'],['氬的方均根速率',vb.toFixed(0)+' m/s'],['平均動能的比（氦：氬）',(s.a/s.b).toFixed(2)+'：1','\\bar{K}=\\frac{3}{2}kT']],say:s.a===s.b?'溫度相同，平均動能就相同。氬比較重，所以跑得比較慢。':'溫度比較高的'+(s.a>s.b?'氦':'氬')+'，平均動能比較大。'+(vb<va&&s.b>s.a?'但是氬的質量大，速率還是比氦慢。':'')}}},
mb:{side:1,cmp:1,still:1,hue:HG,h:226,seg:{k:'M',v:'40',o:[['40','氬'],['20','氖（比較輕）']]},ctl:[{k:'T',n:'絕對溫度 T',u:'K',min:200,max:800,step:50,v:600}],
 draw(s){const M=+s.M/1000,X=v=>24+v*.2,F=(T,m)=>{const a=m/(2*8.31*T);return v=>4/Math.sqrt(PI)*a**1.5*v*v*Math.exp(-a*v*v)},Y=f=>186-f*56000,f=F(s.T,M),r=Math.sqrt(3*8.31*s.T/M),r0=Math.sqrt(3*8.31*300/M);
  let g=arr(24,186,24,14,'dkl')+arr(24,186,356,186,'dkl')+T(32,18,'分子的多少','sm','start')+T(354,220,'速率 v（m/s）','sm','end')+[500,1000,1500].map(v=>seg2(X(v),186,X(v),191,'gl thin')+T(X(v),204,v,'sm')).join('')+plot(F(300,M),0,1640,X,Y,'gl thin dash');
  let d=`M${X(0)} 186`;for(let i=0;i<=80;i++)d+=`L${X(i*20.5).toFixed(1)} ${Y(f(i*20.5)).toFixed(1)}`;g+=`<path d="${d}V186z" style="fill:var(--v);opacity:.2"/>`+plot(f,0,1640,X,Y,'ln v',90)+seg2(X(r),186,X(r),Y(f(r))-14,'gl dash')+T((X(r)+4).toFixed(1),(Y(f(r))-12).toFixed(1),'v<tspan font-size="10" dy="3">rms</tspan>','','start');
  g+=seg2(228,40,250,40,'gl thin dash')+T(256,44,'300 K 的分布','sm','start');
  return{svg:g,out:[['方均根速率',r.toFixed(0)+' m/s','v_{\\text{rms}}=\\sqrt{\\frac{3RT}{M}}'],['300 K 時',r0.toFixed(0)+' m/s'],['速率的倍數',(r/r0).toFixed(2)+' 倍']],say:s.T===300?'改變溫度，和虛線比較。':s.T>300?'溫度升高，曲線往右移，變寬也變矮，跑得很快的分子變多了。':'溫度降低，曲線往左移，變窄也變高，分子的速率比較集中。'}}},
mix:{side:1,cmp:1,hue:HG,h:176,seg:{k:'o',v:'0',o:[['0','有隔板'],['1','抽走隔板']]},ctl:[{k:'a',n:'左室的莫耳數',u:'mol',min:1,max:4,step:1,v:1},{k:'p',n:'左室的溫度',u:'K',min:200,max:600,step:50,v:300},{k:'b',n:'右室的莫耳數',u:'mol',min:1,max:4,step:1,v:2},{k:'q',n:'右室的溫度',u:'K',min:200,max:600,step:50,v:450}],
 step(s,dt){flow(s,dt,60)},
 draw(s){const T1=(s.a*s.p+s.b*s.q)/(s.a+s.b),o=+s.o,c=s.c||0,W=332,h=W/2,n1=s.a*9,n2=s.b*9;
  let g=o?room(14,30,W,106,T1)+mol(n1,c*Math.sqrt(T1/300),14,30,W,106,3.6,'dkf')+mol(n2,c*Math.sqrt(T1/300),14,30,W,106,3.6,'b2',300):room(14,30,h,106,s.p)+room(14+h,30,h,106,s.q)+mol(n1,c*Math.sqrt(s.p/300),14,30,h-3,106,3.6,'dkf')+mol(n2,c*Math.sqrt(s.q/300),17+h,30,h-3,106,3.6,'b2',300)+`<rect x="${11+h}" y="30" width="6" height="106" class="b1"/>`;
  g+=`<rect x="14" y="30" width="${W}" height="106" class="gl" style="stroke-width:4"/>`+(o?T(180,20,'平衡後 '+T1.toFixed(0)+' K','bd')+T(180,162,'共 '+(s.a+s.b)+' mol','sm'):T(14+h/2,20,s.p+' K','bd')+T(14+h*1.5,20,s.q+' K','bd')+T(14+h/2,162,s.a+' mol','sm')+T(14+h*1.5,162,s.b+' mol','sm'));
  const U=(n,T)=>1.5*n*8.31*T/1000;
  return{svg:g,out:[['左室的內能',U(s.a,s.p).toFixed(2)+' kJ','U=\\frac{3}{2}nRT'],['右室的內能',U(s.b,s.q).toFixed(2)+' kJ'],['總內能',(U(s.a,s.p)+U(s.b,s.q)).toFixed(2)+' kJ'],['混合後的溫度',T1.toFixed(0)+' K',"T'=\\frac{n_1T_1+n_2T_2}{n_1+n_2}"]],say:s.p===s.q?'兩邊的溫度相同，混合後溫度不變。':o?'總莫耳數和總內能都不變，溫度介於兩者之間，比較接近內部莫耳數多的那一邊。'.replace('內部',''):'兩室各自平衡。按「抽走隔板」看混合的結果。'}}},
brown:{side:1,cmp:1,hue:HG,h:236,on(k,s){s.q=null},ctl:[{k:'r',n:'微粒的半徑',u:'',min:8,max:24,step:4,v:12,fmt:x=>(x/8).toFixed(1)+' 倍'},{k:'T',n:'絕對溫度 T',u:'K',min:200,max:600,step:50,v:300}],
 step(s,dt){flow(s,dt,90*Math.sqrt(s.T/300));if(!s.q)s.q={x:180,y:118,p:[],t:0};const q=s.q;q.t+=dt;if(q.t<.05)return;q.t=0;const k=11*Math.sqrt(s.T/300)*Math.sqrt(12/s.r)*(12/s.r),a=Math.random()*2*PI,d=k*(.4+1.2*Math.random());q.p.push([q.x,q.y]);if(q.p.length>150)q.p.shift();q.x=Math.max(16+s.r,Math.min(344-s.r,q.x+d*Math.cos(a)));q.y=Math.max(16+s.r,Math.min(220-s.r,q.y+d*Math.sin(a)))},
 draw(s){const q=s.q||{x:180,y:118,p:[]};
  let g=room(8,8,344,220,s.T)+mol(70,s.c||0,8,8,344,220,2.2,'dkf').replace(/class="dkf"/g,'class="dkf" opacity=".4"')+(q.p.length?`<path d="M${q.p.concat([[q.x,q.y]]).map(a=>a.map(z=>z.toFixed(1)).join(' ')).join('L')}" style="fill:none;stroke:var(--v);stroke-width:1.6"/>`:'')+ball(q.x.toFixed(1),q.y.toFixed(1),s.r,'b2')+`<rect x="8" y="8" width="344" height="220" class="gl"/>`;
  return{svg:g,out:[['絕對溫度 T',s.T+' K'],['微粒的半徑',(s.r/8).toFixed(1)+' 倍']],say:s.r>=20?'微粒大，各方向的撞擊幾乎互相抵銷，抖動很不明顯。':s.T>=500?'溫度高，分子跑得快，微粒抖動得更厲害。':'微粒每一瞬間受到的撞擊不平均，所以路徑彎彎曲曲，沒有規律。'}}},
one:{side:1,cmp:1,hue:HG,h:204,on(k,s){s.c=0},ctl:[{k:'v',n:'水平方向的速度是原來的',u:'倍',min:1,max:3,step:1,v:1}],
 step(s,dt){s.c=(s.c||0)+dt;if(s.c>12)s.c=0},
 draw(s){const c=s.c||0,L=164,u=.35+c*s.v*.5,x=98+6+fold(u)*(L-12),y=18+6+fold(.2+c*.31)*(L-12),right=(((u%2)+2)%2)<1,n=Math.floor((u+1)/2),near=Math.abs(fold(u)-1)<.07;
  let g=`<rect x="98" y="18" width="${L}" height="${L}" class="gl"/><path d="M${98+L} 18v${L}" style="stroke:var(--f);stroke-width:${near?9:5}"/>`+arr(x,y,x+(right?1:-1)*(16+s.v*13),y,'v')+ball(x.toFixed(1),y.toFixed(1),6,'b1')+T(180,200,'L','bd')+T(98+L+12,96,'撞擊','sm','start')+T(98+L+12,118,n+' 次','bd','start');
  return{svg:g,out:[['每次撞擊的動量變化',s.v+' 倍','\\Delta p=2mv_x'],['兩次撞擊的間隔',s.v===1?'1 倍':'1/'+s.v+' 倍','\\Delta t=\\frac{2L}{v_x}'],['平均力 F',s.v*s.v+' 倍','F=\\frac{mv_x^2}{L}']],say:s.v===1?'分子跑到左邊再回來，才會再撞右壁一次。上下的反彈不會影響水平方向。':'動量變化變成 '+s.v+' 倍，間隔變成 1/'+s.v+'，平均力變成 '+s.v*s.v+' 倍。'}}},
law:{side:1,cmp:1,still:1,hue:HG,h:236,seg:{k:'m',v:'p',o:[['v','等容'],['p','等壓'],['T','等溫'],['q','絕熱']]},ctl:[{k:'r',n:'體積的倍數（等容時是壓力）',u:'倍',min:1,max:3,step:.1,v:2,fmt:x=>x.toFixed(1)}],
 draw(s){const m=s.m,r=s.r,X=v=>30+v*52,Y=p=>200-p*56,f={p:()=>1,T:v=>1/v,q:v=>v**(-5/3)}[m],V=m==='v'?1:r,P=m==='v'?r:f(r),dU=150*(P*V-1),W=m==='v'?0:m==='p'?100*(r-1):m==='T'?100*Math.log(r):-dU,Q=dU+W;
  let g='';if(m!=='v'&&r>1){let d=`M${X(1)} ${Y(0)}`;for(let i=0;i<=30;i++){const v=1+(r-1)*i/30;d+=`L${X(v).toFixed(1)} ${Y(f(v)).toFixed(1)}`}g+=`<path d="${d}V${Y(0)}z" style="fill:var(--f);opacity:.22"/>`+plot(f,1,r,X,Y,'ln f')}else g+=seg2(X(1),Y(1),X(1),Y(P),'ln f');
  g+=plot(v=>1/v,.36,3.2,X,Y,'gl thin dash')+arr(30,200,30,18,'dkl')+arr(30,200,206,200,'dkl')+T(38,20,'P（10⁵ Pa）','sm','start')+T(204,232,'V（L）','sm','end')+[1,2,3].map(p=>seg2(26,Y(p),30,Y(p),'gl thin')+T(22,Y(p)+4,p,'sm','end')+seg2(X(p),200,X(p),205,'gl thin')+T(X(p),217,p,'sm')).join('')+ball(X(1),Y(1),5,'dkf')+ball(X(V),Y(P),6,'b1');
  const y0=170,k=.26,B=(x,v,c,n)=>{const h=Math.abs(v)*k;return bar(x-15,v>=0?y0-h:y0,30,h,c)+T(x,v>=0?y0-h-6:y0+h+15,sg(v,0),'bd')+T(x,224,n,'sm')};
  g+=seg2(222,y0,356,y0,'gl')+B(244,Q,'a','熱量')+B(290,W,'f','功')+B(336,dU,'v','內能');
  return{svg:g,out:[['吸收的熱量 Q',sg(Q,0)+' J','Q=\\Delta U+W'],['氣體作的功 W',sg(W,0)+' J'],['內能的變化 ΔU',sg(dU,0)+' J'],['最後的溫度',(300*P*V).toFixed(0)+' K（原來 300 K）']],say:r===1?'起點。把倍數加大，看三個長條。':{v:'體積不變，氣體沒有作功，吸收的熱量全部變成內能。',p:'壓力不變，吸收的熱量有五分之二用來作功，五分之三變成內能。',T:'溫度不變，內能就不變，吸收的熱量全部用來作功。',q:'沒有吸熱，氣體作功的能量來自內能，所以溫度下降，曲線比等溫的虛線更陡。'}[m]}}}
});
