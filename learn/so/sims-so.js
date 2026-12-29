// 聲波（so）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。位移與波長綠、聲速藍、壓力紫、頻率紅
const HS={lam:1,v:'v',lambda:'x',f:'a',P:'f'};
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const hs=i=>{const z=Math.sin(i*12.9898+4.1)*43758.5453;return z-Math.floor(z)};
const wv=(f,a,b,y0,st,n=200)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+x.toFixed(1)+' '+(y0-f(x)).toFixed(1)}return`<path d="${d}" style="fill:none;stroke-linejoin:round;${st}"/>`};
const ls=(c,w=3,d='')=>`stroke:var(--${c});stroke-width:${w}${d?';stroke-dasharray:'+d:''}`,TH='stroke:var(--mut,#888);stroke-width:1.8;stroke-dasharray:5 4';
const dimh=(x1,x2,y,t,c='')=>arr((x1+x2)/2,y,x1,y,'dkl')+arr((x1+x2)/2,y,x2,y,'dkl')+(t?T((x1+x2)/2,y-7,t,c):'');
const person=(x,y,c='#e2574c')=>`<g><circle cx="${x}" cy="${y-40}" r="8" style="fill:#f0c090"/><path d="M${x-8} ${y-30}h16v18h-16z" style="fill:${c}"/><path d="M${x-4} ${y-12}V${y}M${x+4} ${y-12}V${y}" style="stroke:#2f3e63;stroke-width:5"/></g>`;
// 播放聲音：h 是 [頻率, 強度] 的清單，播 1.6 秒後自動停
let AC=null;const play=h=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,sum=h.reduce((a,b)=>a+b[1],0)||1,g=AC.createGain(),z=Math.min(1,h.vol||1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16*z,t+.04);g.gain.setValueAtTime(.16*z,t+(h.len||1.5));g.gain.linearRampToValueAtTime(0,t+(h.len||1.5)+.1);g.connect(AC.destination);h.forEach(([f,a])=>{const o=AC.createOscillator(),k=AC.createGain();o.frequency.value=f;k.gain.value=a/sum;o.connect(k);k.connect(g);o.start(t);o.stop(t+(h.len||1.5)+.12)})}catch(e){}};
const LISTEN={k:'snd',n:['聽聽看','播放中']},stopSnd=(s,dt,len=1.6)=>{if(s.snd){s.st=(s.st||0)+dt;if(s.st>len){s.snd=false;s.st=0}}};
// 管內的駐波：q 是四分之一波長的個數，shut 為真時左端封閉
const pipe=(s,q,shut,len)=>{const x0=26,w=len,x1=x0+w,y=78,H=30,k=q*PI/2/w,f=x=>H*(shut?Math.sin(k*(x-x0)):Math.cos(k*(x-x0))),c=Math.cos(s.p||0);
 let g=`<path d="M${x0} ${y-42}H${x1}M${x0} ${y+42}H${x1}" class="gl" style="stroke-width:5"/>`+(shut?`<rect x="${x0-8}" y="${y-45}" width="9" height="90" class="dkf"/>`:'')+seg2(x0,y,x1,y,'gl thin dash')+wv(f,x0,x1,y,TH)+wv(x=>-f(x),x0,x1,y,TH)+wv(x=>c*f(x),x0,x1,y,ls('x',3.4));
 for(let i=0;i<=q;i++){const node=shut?i%2===0:i%2===1,x=x0+w*i/q;if(node)g+=ball(x,y,5,'dkf')+(q<8||w>200?T(x,y+60,'節','sm'):'');else if(q<8)g+=T(x,y+60,'腹','sm')}
 const n=Math.round(w/8),am=Math.min(16,.65/k)/H;for(let i=0;i<=n;i++){const x=x0+w*i/n+c*f(x0+w*i/n)*am;if(x>x0-1||!shut)for(const r of[0,1,2])g+=ball(x.toFixed(1),y+82+r*12,2.6,'dkf')}
 return g+(shut?`<rect x="${x0-8}" y="${y+74}" width="7" height="40" class="dkf"/>`:'')};
const WVF=[[[1,1]],[[1,1],[2,.6],[3,.35]],[[1,1],[3,.75],[5,.4]]],wsum=(h,x)=>h.reduce((a,[n,b])=>a+b*Math.sin(2*PI*n*x),0);
const chW=x=>Math.abs(x)<.01?'不動':(x>0?'朝向 ':'背向 ')+Math.abs(x).toFixed(1)+' 倍';
Object.assign(SIMS,{
tube:{side:1,cmp:1,hue:HS,h:200,ctl:[{k:'A',n:'音量（振幅）',u:'',min:1,max:5,step:1,v:4,fmt:x=>x+' 格'},{k:'w',n:'波長',u:'cm',min:60,max:140,step:10,v:100}],
 step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const L=s.w*1.1,k=2*PI/L,w=(s.t||0)*2.6,A=s.A*2.3,u=x=>A*Math.sin(w-k*(x-40)),y0=40,y1=140;let g=`<path d="M40 ${y0}H352M40 ${y1}H352" class="gl"/>`;const m=u(40);
  for(let i=0;i<260;i++){const x=46+300*((i+hs(i))/260),y=y0+8+(y1-y0-16)*hs(i+400);g+=ball((x+u(x)).toFixed(1),y.toFixed(1),2.3,'dkf')}
  g+=`<rect x="8" y="${y0-4}" width="16" height="${y1-y0+8}" rx="3" class="dkf"/><path d="M24 ${y0+18}L${(36+m).toFixed(1)} ${y0+4}V${y1-4}L24 ${y1-18}z" class="b2"/>`+seg2(196,y0+4,196,y1-4,'gl thin dash')+ball((196+u(196)).toFixed(1),90,6.5,'b1');
  for(let j=-1;j<5;j++){const x=40+(w%(2*PI))/k+j*L;if(x>60&&x<340)g+=T(x.toFixed(1),y1+22,'密部','bd');const z=x+L/2;if(z>60&&z<340)g+=T(z.toFixed(1),y1+22,'疏部','sm')}
  return{svg:g+arr(150,20,214,20,'ln v')+T(222,25,'聲波前進的方向','cv','start')+T(196,190,'虛線：橘色分子原來的位置','sm'),out:[['相鄰兩個密部的距離','一個波長'],['橘色分子','在虛線左右來回']],say:'密部一路往右走，橘色的分子卻只在原來的位置附近來回振動。'}}},
medium:{side:1,cmp:1,hue:HS,h:230,on(k,s){s.t=0},ctl:[{k:'c',n:'空氣的溫度 t',u:'°C',min:-10,max:40,step:5,v:15}],
 step(s,dt){s.t=(s.t||0)+dt*.55;if(s.t>1000/(331+.6*s.c)+.35)s.t=0},
 draw(s){const v=331+.6*s.c,t=s.t||0,R=[['空氣',v,'#cfe4f2'],['水',1490,'#7db8dc'],['鐵',5950,'#9aa3ab']];let g='';R.forEach(([n,u,c],i)=>{const y=34+i*62,d=Math.min(1000,u*t),x=24+d*.3;g+=T(24,y-8,n+'　'+u.toFixed(0)+' m/s','sm','start')+`<rect x="24" y="${y}" width="306" height="30" rx="4" style="fill:${c};opacity:.75"/>`+(d<1000?[0,6,12].map((q,j)=>`<rect x="${(x-q).toFixed(1)}" y="${y+2}" width="3.500" height="26" style="fill:var(--v);opacity:${1-j*.3}"/>`).join(''):T(322,y+20,'到達','bd','end'))});
  return{svg:g+T(177,222,'每一種介質都是 1000 m 長','sm'),out:[['空氣中的聲速',v.toFixed(0)+' m/s','v=331+0.6t'],['空氣需要的時間',(1000/v).toFixed(2)+' s'],['水需要的時間','0.67 s'],['鐵需要的時間','0.17 s']],say:'鐵最快，水其次，空氣最慢。氣溫每升高 5 °C，空氣中的聲速增加 3 m/s。'}}},
cliff:{side:1,cmp:1,hue:HS,h:220,on(k,s){s.t=0},ctl:[{k:'d',n:'人和山壁的距離',u:'m',min:17,max:510,step:17,v:340}],
 step(s,dt){const k=s.d>170?.8:s.d/210;s.t=(s.t||0)+dt*k;if(s.t>2*s.d/340*1.35+.02)s.t=0},
 draw(s){const D=60+s.d*.4,X=310,x0=X-D,t=s.t||0,p=340*t,go=p<s.d,q=go?p:Math.max(0,2*s.d-p),x=x0+q*.4,back=p>=2*s.d,y=156;let g=`<path d="M${X} ${y}L${X+4} 40L330 26L352 34V${y}z" style="fill:#8b7a66"/><path d="M8 ${y}H352V172H8z" class="road"/>`+person(x0,y);
  const cx=go?x0:X;if(!back)for(const r of[0,9,18]){const rr=go?Math.max(0,(x-x0)*1+12-r):Math.max(0,X-x+0-r);if(rr>4)g+=go?`<path d="M${(x0+rr*Math.cos(.5)).toFixed(1)} ${(122-rr*Math.sin(.5)*.6).toFixed(1)}Q${(x0+rr*1.12).toFixed(1)} 122 ${(x0+rr*Math.cos(.5)).toFixed(1)} ${(122+rr*Math.sin(.5)*.6).toFixed(1)}" style="fill:none;${ls('v',3)}"/>`:`<path d="M${(X-rr).toFixed(1)} ${122-10-rr*.12}Q${(X-rr-8).toFixed(1)} 122 ${(X-rr).toFixed(1)} ${122+10+rr*.12}" style="fill:none;${ls('f',3)}"/>`}
  if(back)g+=T(x0,96,'聽到了！','bd');
  g+=dimh(x0,X,190,'')+T((x0+X)/2,212,'距離 d','sm');
  return{svg:g+T(20,24,go?'聲音往前走':back?'':'反射回來','cv','start'),out:[['聲音走的距離',2*s.d+' m','2d'],['聽到回聲的時間',(2*s.d/340).toFixed(2)+' s','t=\\frac{2d}{v}']],say:s.d<=17?'只相隔 0.1 秒，剛好是人耳能分辨的極限。':'聲音要走去再走回來，所以是兩倍的距離。'}}},
disp:{side:1,cmp:1,hue:HS,h:330,ctl:[{k:'t',n:'時間（週期 T 的倍數）',u:'T',min:0,max:1,step:.01,v:0,live:1,fmt:x=>x.toFixed(2)+' T'}],
 step(s,dt){s.t+=dt*.12;if(s.t>1)s.t=0},
 draw(s){const L=144,k=2*PI/L,x0=54,A=15,u=x=>A*Math.sin(k*(x-x0)-2*PI*s.t),P=x=>-Math.cos(k*(x-x0)-2*PI*s.t);let g=T(8,24,'原來','sm','start')+T(8,58,'現在','sm','start');
  for(let i=0;i<=24;i++){const x=x0+12*i;g+=ball(x,20,3,'dkf')+ball((x+u(x)).toFixed(1),54,4,'b2');if(i%2&&Math.abs(u(x))>5)g+=arr(x,37,x+u(x),37,'ln x')}
  const ax=(y,t)=>arr(x0,y,357,y,'dkl')+arr(x0,y+44,x0,y-46,'dkl')+T(x0+8,y-40,t,'sm','start');g+=ax(136,'位移（向右為正）')+wv(x=>1.7*u(x),x0,x0+288,136,ls('x',3.4))+ax(250,'壓力的變化')+wv(x=>27*P(x),x0,x0+288,250,ls('f',3.4))+T(350,322,'位置 x','sm','end');
  for(let j=-1;j<4;j++)for(const h of[0,1]){const x=x0+L*(s.t+.5*h+j);if(x>=x0-1&&x<=x0+289){g+=seg2(x,66,x,300,'gl thin dash')+T(Math.max(x0+14,x),76,h?'密部':'疏部',h?'bd':'sm')}}
  return{svg:g,out:[['密部中央','位移零、壓力最大'],['疏部中央','位移零、壓力最小']],say:'位移圖由上往下穿過零的地方，左邊的分子向右擠，右邊的分子向左擠，就是密部中央。'}}},
open:{side:1,cmp:1,hue:HS,h:246,ctl:[{k:'n',n:'節點的個數 n',u:'個',min:1,max:4,step:1,v:1},{k:'L',n:'管長 L',u:'cm',min:25,max:85,step:5,v:85}],
 step(s,dt){s.p=((s.p||0)+dt*4)%(2*PI)},
 draw(s){const w=s.L*3.5;return{svg:pipe(s,2*s.n,0,w)+dimh(26,26+w,222,'')+T(26+w/2,242,'管長 L','sm'),out:[['波長 λ',(2*s.L/s.n).toFixed(1)+' cm','\\lambda=\\frac{2L}{n}'],['頻率 f',(s.n*170/(s.L/100)).toFixed(0)+' Hz','f=\\frac{nv}{2L}']],say:(s.n===1?'這是基音，中央是節點，兩端是腹點。':`頻率是基音的 ${s.n} 倍。`)+'管子愈短，頻率愈高。'}}},
shut:{side:1,cmp:1,hue:HS,h:246,ctl:[{k:'j',n:'第幾次形成駐波',u:'次',min:1,max:4,step:1,v:1},{k:'L',n:'管長 L',u:'cm',min:25,max:85,step:5,v:85}],
 step(s,dt){s.p=((s.p||0)+dt*4)%(2*PI)},
 draw(s){const w=s.L*3.5,m=2*s.j-1;return{svg:pipe(s,m,1,w)+dimh(26,26+w,222,'')+T(26+w/2,242,'管長 L','sm'),out:[['¼ 波長的個數 m',m+' 個'],['波長 λ',(4*s.L/m).toFixed(1)+' cm','\\lambda=\\frac{4L}{m}'],['頻率 f',(m*85/(s.L/100)).toFixed(0)+' Hz','f=\\frac{mv}{4L}']],say:(m===1?'這是基音，管長是四分之一個波長。':`頻率是基音的 ${m} 倍，沒有偶數倍。`)+'封閉端的分子不能左右移動，是節點。'}}},
tone:{side:1,cmp:1,hue:HS,h:210,seg:{k:'m',v:'0',o:[['0','音叉'],['1','樂器甲'],['2','樂器乙']]},btn:LISTEN,on(k,s){if(k==='snd'&&s.snd){s.st=0;const h=WVF[s.m].map(([n,a])=>[n*s.f,a]);h.vol=s.A/10;play(h)}},ctl:[{k:'f',n:'頻率 f',u:'Hz',min:220,max:880,step:110,v:440},{k:'A',n:'振幅',u:'格',min:2,max:10,step:1,v:6}],
 step(s,dt){stopSnd(s,dt)},still:1,
 draw(s){const h=WVF[s.m],M=[1,1.55,1.3][s.m],y0=96,X=t=>36+t*31;return{svg:arr(36,y0,354,y0,'dkl')+arr(36,170,36,20,'dkl')+T(44,24,'空氣的振動','sm','start')+wv(x=>6.6*s.A*wsum(h,(x-36)/31*s.f/1000)/M,36,344,y0,ls('x',3),400)+[2,4,6,8,10].map(t=>seg2(X(t),y0,X(t),y0+5,'gl thin')+T(X(t),184,t,'sm')).join('')+T(350,203,'時間（ms）','sm','end'),out:[['重複一次的時間',(1000/s.f).toFixed(2)+' ms','T=\\frac{1}{f}'],['音調',s.f>=880?'高八度的 La':s.f===440?'中央 La（440 Hz）':s.f===220?'低八度的 La':s.f+' Hz']],say:'頻率決定音調，振幅決定響度，曲線的形狀決定音色。'}}},
spec:{side:1,cmp:1,hue:HS,h:300,still:1,btn:LISTEN,on(k,s){if(k==='snd'&&s.snd){s.st=0;play([[262,s.a+.01],[524,s.b],[786,s.c],[1048,s.d]])}},ctl:[['a','第一諧音',10],['b','第二諧音',5],['c','第三諧音',3],['d','第四諧音',0]].map(([k,n,v])=>({k,n:n+'的強度',u:'',min:k==='a'?1:0,max:10,step:1,v,fmt:x=>x})),
 step(s,dt){stopSnd(s,dt)},
 draw(s){const h=[s.a,s.b,s.c,s.d],M=Math.max(10,h.reduce((a,b)=>a+b,0)*.8),x0=36,W1=300,f=x=>50*h.reduce((q,a,i)=>q+a*Math.sin(2*PI*(i+1)*(x-x0)/150),0)/M;let g=arr(x0,76,354,76,'dkl')+wv(f,x0,x0+W1,76,ls('x',3.4),300)+T(x0,19,'疊加後的波形','bd','start')+dimh(x0,x0+150,146,'')+T(x0+75,164,'基音的一個週期','sm')+arr(x0,270,354,270,'dkl')+arr(x0,270,x0,180,'dkl')+T(x0+8,186,'強度','sm','start')+T(354,296,'頻率','sm','end');
  h.forEach((a,i)=>{const x=x0+56+i*62;g+=`<rect x="${x-9}" y="${270-a*7.2}" width="18" height="${a*7.2}" style="fill:var(--a);opacity:.8"/>`+T(x,288,i?`${i+1}f₁`:'f₁','sm')});
  return{svg:g,out:[['波形重複的頻率','和基音相同']],say:!s.b&&!s.c&&!s.d?'只有第一諧音，就是單純的正弦波，像音叉的聲音。':!s.b&&!s.d?'只有奇數倍的諧音，像閉管樂器的頻譜。':'加上泛音以後形狀變複雜，但是重複一次的時間沒有改變，音調也就不變。'}}},
reson:{side:1,cmp:1,hue:HS,h:222,ctl:[{k:'f',n:'推的頻率',u:'Hz',min:.2,max:.7,step:.02,v:.26,fmt:x=>x.toFixed(2)+' Hz'}],
 step(s,dt){s.p=((s.p||0)+dt*2*PI*s.f*1.6)%(2*PI)},
 draw(s){const R=f=>{const r=f/.4;return 1/Math.hypot(1-r*r,.13*r)},q=Math.min(48,R(s.f)*6.2),a=rad(q)*Math.sin(s.p||0),cx=96,cy=26,L=112,x=cx+L*Math.sin(a),y=cy+L*Math.cos(a);
  let g=`<path d="M36 170L62 20H130L156 170" class="gl" style="stroke-width:6;fill:none"/>`+seg2(cx,cy,cx,cy+L+16,'gl thin dash')+`<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" class="gl"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-a*180/PI).toFixed(1)})"><rect x="-16" y="0" width="32" height="6" class="dkf"/><rect x="-8" y="-24" width="16" height="24" rx="4" class="b1"/><circle cx="0" cy="-32" r="8" style="fill:#f0c090"/></g>`+seg2(20,172,176,172,'gl');
  const X=f=>196+(f-.2)*290,Y=A=>172-Math.min(48,A*6.2)*2.7;g+=arr(196,172,354,172,'dkl')+arr(196,172,196,26,'dkl')+T(204,24,'振幅','sm','start');let d='';for(let f=.2;f<=.701;f+=.005)d+=(d?'L':'M')+X(f).toFixed(1)+' '+Y(R(f)).toFixed(1);
  g+=`<path d="${d}" style="fill:none;${ls('x',3)}"/>`+seg2(X(.4),172,X(.4),36,'gl thin dash')+T(X(.4),190,'0.40','sm')+T(X(.2)+4,190,'0.20','sm')+T(X(.66),190,'0.66','sm')+T(354,210,'推的頻率（Hz）','sm','end')+ball(X(s.f),Y(R(s.f)),6,'b1');
  return{svg:g+T(98,196,'鞦韆','sm'),out:[['自然頻率','0.40 Hz'],['推的頻率',s.f.toFixed(2)+' Hz'],['擺動的角度',q.toFixed(0)+'°']],say:Math.abs(s.f-.4)<.015?'推的頻率等於自然頻率，每一次都推在對的時機，振幅變得很大，這就是共振。':s.f<.4?'推得太慢，有時幫忙、有時阻擋，振幅不大。':'推得太快，跟不上鞦韆的節奏，振幅不大。'}}},
col:{side:1,cmp:1,hue:HS,h:300,ctl:[{k:'L',n:'空氣柱的長度',u:'cm',min:2,max:100,step:.5,v:10,fmt:x=>x.toFixed(1)+' cm'},{k:'f',n:'音叉的頻率 f',u:'Hz',min:425,max:850,step:85,v:510}],
 step(s,dt){s.p=((s.p||0)+dt*9)%(2*PI)},
 draw(s){const lam=34000/s.f,e=1,K=2.2,y0=58,cx=92,z=(s.L+e)/(lam/4),m=2*Math.round((z-1)/2)+1,df=m>=1?Math.abs(s.L+e-m*lam/4):99,loud=1/(1+(df/1.1)**2),ok=df<.8,yw=y0+s.L*K,k=2*PI/lam,A=6+22*loud,f=y=>A*Math.cos(k*((y-y0)/K+e));
  let d1='',d2='',d3='';const c=Math.cos(s.p||0),yy=Math.max(y0,yw);for(let i=0;i<=70;i++){const y=y0+(yy-y0)*i/70,q=A*Math.sin(k*(yw-y)/K);d1+=(i?'L':'M')+(cx+q).toFixed(1)+' '+y.toFixed(1);d2+=(i?'L':'M')+(cx-q).toFixed(1)+' '+y.toFixed(1);d3+=(i?'L':'M')+(cx+c*q).toFixed(1)+' '+y.toFixed(1)}
  let g=`<rect x="${cx-32}" y="${yw}" width="64" height="${y0+102*K-yw}" style="fill:#3f93cf;opacity:.45"/><path d="M${cx-33} ${y0}V${y0+102*K}H${cx+33}V${y0}" class="gl" style="fill:none"/><path d="${d1}" style="fill:none;${TH}"/><path d="${d2}" style="fill:none;${TH}"/><path d="${d3}" style="fill:none;${ls('x',3.2)}"/>`;
  g+=`<path d="M${cx-14+c*2} 14V34Q${cx} 48 ${cx+14-c*2} 34V14M${cx} 42V52" style="fill:none;stroke:#6b7680;stroke-width:5"/>`+T(cx+30,28,'音叉','sm','start');
  for(const t of[0,20,40,60,80,100])g+=seg2(cx+33,y0+t*K,cx+40,y0+t*K,'gl thin')+T(cx+44,y0+t*K+4,t,'sm','start');
  for(let j=1;j<14;j+=2){const L=j*lam/4-e;if(L<=100&&(s.seen||(s.seen={}))[s.f+'-'+j])g+=arr(cx+100,y0+L*K,cx+70,y0+L*K,'ln a')+T(cx+106,y0+L*K+5,L.toFixed(1)+' cm','bd','start')}
  if(ok){(s.seen||(s.seen={}))[s.f+'-'+m]=1}
  g+=T(312,58,'聲音','bd')+`<rect x="298" y="70" width="28" height="180" class="gl thin" style="fill:none"/><rect x="298" y="${(250-180*loud).toFixed(1)}" width="28" height="${(180*loud).toFixed(1)}" style="fill:var(--a);opacity:.8"/>`+T(312,270,loud>.6?'大聲':'小聲','sm');
  return{svg:g,out:[['波長 λ',lam.toFixed(1)+' cm','\\lambda=\\frac{v}{f}'],['半個波長',(lam/2).toFixed(1)+' cm'],['是否共鳴',ok?'共鳴（第 '+(m+1)/2+' 次）':'沒有']],say:ok?'聲音突然變大。管內形成駐波，水面是節點，管口附近是腹點。紅色箭頭記下這個長度。':'長度不符合條件，聲音很小。慢慢移動水面繼續找。'}}},
shell:{side:1,cmp:1,still:1,hue:HS,h:220,ctl:[{k:'r',n:'到聲源的距離',u:'m',min:1,max:4,step:1,v:2}],
 draw(s){const O=[34,120],a=.115;let g=ball(...O,8,'b1')+T(34,150,'聲源','sm');const sq=(r)=>{const x=O[0]+r*68,h=r*17,sk=r*8;return[x,h,sk]};for(const[dx,dy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const[x,h,k]=sq(4);g+=seg2(O[0],O[1],x+dx*k,O[1]+dy*h+dx*-k*.6,'gl thin dash')}
  for(let r=1;r<=4;r++){const[x,h,k]=sq(r),on=r===s.r,p=(u,v)=>`${(x+u*k).toFixed(1)} ${(O[1]+v*h-u*k*.6).toFixed(1)}`;g+=`<path d="M${p(-1,-1)}L${p(1,-1)}L${p(1,1)}L${p(-1,1)}z" style="fill:var(--v);opacity:${on?.5:.12}"/>`;if(on)for(let i=0;i<=r;i++){const q=-1+2*i/r;g+=`<path d="M${p(q,-1)}L${p(q,1)}M${p(-1,q)}L${p(1,q)}" class="gl thin"/>`}g+=T(x,212,r+' m',on?'bd':'sm')}
  return{svg:g,out:[['面積變成',s.r*s.r+' 倍'],['強度變成',s.r===1?'1 倍':'1／'+s.r*s.r,'I\\propto\\frac{1}{r^2}']],say:s.r===1?'把距離 1 m 的地方當作標準。':`同樣的能量攤在 ${s.r*s.r} 格上，每一格只分到 ${s.r*s.r} 分之 1。`}}},
dop:{side:1,cmp:1,hue:HS,h:240,ctl:[{k:'u',n:'聲源的速率（聲速的倍數）',u:'',min:0,max:1.5,step:.05,v:.4,fmt:x=>x.toFixed(2)+' 倍'}],
 step(s,dt){s.t=((s.t??0)+dt*.9)%1},
 draw(s){const L=26,p=s.t??.5,x0=s.u>1?266:180+s.u*20,y=108;let g='';for(let j=0;j<45;j++){const r=(j+p)*L,x=x0-s.u*r;if(r>3)g+=`<circle cx="${x.toFixed(1)}" cy="${y}" r="${r.toFixed(1)}" style="fill:none;${ls('v',2.4)};opacity:${Math.max(.25,1-j*.055)}"/>`}
  g=`<clipPath id="so-dop"><rect x="8" y="8" width="344" height="200"/></clipPath><g clip-path="url(#so-dop)">${g}</g>`;if(s.u>1.01){const a=Math.asin(1/s.u),l=230;for(const d of[1,-1])g+=`<g clip-path="url(#so-dop)">${seg2(x0,y,x0-l*Math.cos(a),y+d*l*Math.sin(a),'ln a')}</g>`}
  g+=(s.u?arr(x0,y,x0+20+40*s.u,y,'dkl'):'')+ball(x0,y,7,'b1')+T(14,230,'後方','sm','start')+T(346,230,'前方','sm','end');
  const F=s.u<1?1/(1-s.u):0;return{svg:g,out:[['前方的波長',s.u<1?(1-s.u).toFixed(2)+' 倍':'波前重疊'],['前方聽到的頻率',s.u<.999?F.toFixed(2)+' 倍':'無法計算','f\'=\\frac{v}{v-v_s}f'],['後方聽到的頻率',(1/(1+s.u)).toFixed(2)+' 倍','f\'=\\frac{v}{v+v_s}f']],say:!s.u?'聲源不動，波前是同心圓，前後聽到的頻率相同。':s.u<.999?'前方的波前擠在一起，波長短，音調高；後方的波前拉開，音調低。':s.u<1.01?'聲源和自己發出的波前一樣快，波前全部擠在正前方。':'聲源比聲音快，波前疊成錐形的震波，用紅線標示。'}}},
chase:{side:1,cmp:1,hue:HS,h:176,ctl:[{k:'a',n:'聲源的速率（聲速的倍數）',u:'',min:-.4,max:.4,step:.1,v:-.2,fmt:chW},{k:'b',n:'觀察者的速率（聲速的倍數）',u:'',min:-.4,max:.4,step:.1,v:.4,fmt:chW}],on(k,s){s.t=0},step(s,dt){s.t=(s.t??1.4)+dt*.8;if(s.t>4.6)s.t=0},
 // 正的是朝向對方移動。觀察者在左、聲源在右；λ₀ 畫成 36，聲速每單位時間 60
 draw(s){const c=60,P=.6,t=Math.min(4,s.t??1.4),y=88,vs=-s.a*c,vo=s.b*c,S0=vs<0?334:334-vs*4,O0=vo>=0?26:26-vo*4,xs=S0+vs*t,xo=O0+vo*t,q=n=>S0+vs*n*P-c*(t-n*P);let g='';
  for(let n=Math.floor(t/P);n>-20;n--){const r=c*(t-n*P);if(r>3)g+=`<circle cx="${(S0+vs*n*P).toFixed(1)}" cy="${y}" r="${r.toFixed(1)}" style="fill:none;${ls('v',2.4)};opacity:.6"/>`}
  g=`<clipPath id="so-chase"><rect x="8" y="42" width="344" height="86"/></clipPath><g clip-path="url(#so-chase)">${g}</g>`;
  const w=(1-s.a)*36,m=(xo+xs)/2;let n=Math.floor(t/P);while(q(n)>m+w/2&&n>-30)n--;const x1=q(n),x2=q(n+1);
  g+=arr((x1+x2)/2,y,x1,y,'x')+arr((x1+x2)/2,y,x2,y,'x')+T((x1+x2)/2,y-9,'λ′','cx');
  g+=person(xo.toFixed(1),y+26,'#0a7a55')+ball(xs.toFixed(1),y,9,'b1');
  const cx=x=>Math.min(326,Math.max(34,x)).toFixed(1);g+=T(cx(xo),16,'觀察者','bd')+T(cx(xs),16,'聲源','bd');
  if(s.b)g+=arr(xo-vo*.8,30,xo+vo*.8,30,'v');if(s.a)g+=arr(xs-vs*.8,30,xs+vs*.8,30,'v');
  g+=arr(m,146,xo,146,'dkl')+arr(m,146,xs,146,'dkl')+T(m,167,s.a+s.b>.01?'距離減少':s.a+s.b<-.01?'距離增加':'距離不變','bd');
  const l=1-s.a,v=1+s.b,f=v/l,W=(x,a,b)=>x.toFixed(2)+' 倍，'+(x>1.001?a:x<.999?b:'不變'),d=s.a+s.b;
  return{svg:g,out:[['視波長 λ′（看聲源）',W(l,'變長','變短'),`\\lambda'=\\frac{v${s.a?(s.a>0?'-v_s':'+v_s'):''}}{f}`],['視波速 v′（看觀察者）',W(v,'變大','變小'),`v'=v${s.b?(s.b>0?'+v_o':'-v_o'):''}`],['視頻率 f′（看兩者相對）',W(f,'變高','變低'),"f'=\\frac{v'}{\\lambda'}"]],
   say:(s.a?`聲源${s.a>0?'朝向觀察者移動，視波長變短':'背向觀察者移動，視波長變長'}。`:'聲源不動，視波長不變。')+(s.b?`觀察者${s.b>0?'朝向聲源移動，視波速變大':'背向聲源移動，視波速變小'}。`:'觀察者不動，視波速不變。')+(d>.01?'距離減少，視頻率變高。':d<-.01?'距離增加，視頻率變低。':'兩者的距離不變，視頻率也不變。')}}},
beat:{side:1,cmp:1,hue:HS,h:290,btn:LISTEN,on(k,s){if(k==='snd'&&s.snd){s.st=0;const h=[[440,1],[440+s.d,1]];h.len=3;play(h)}},still:1,ctl:[{k:'d',n:'頻率差',u:'Hz',min:0,max:5,step:1,v:2}],
 step(s,dt){stopSnd(s,dt,3.1)},
 draw(s){const x0=20,w=320,f=20,a=x=>Math.sin(2*PI*f*(x-x0)/w),b=x=>Math.sin(2*PI*(f+s.d)*(x-x0)/w);let g=T(x0,16,'第一個聲音','sm','start')+wv(x=>17*a(x),x0,x0+w,42,ls('v',2),600)+T(x0,82,'第二個聲音','sm','start')+wv(x=>17*b(x),x0,x0+w,108,ls('f',2),600)+T(x0,150,'疊加以後','bd','start')+wv(x=>19*(a(x)+b(x)),x0,x0+w,206,ls('x',2.4),600);if(s.d)for(const q of[1,-1])g+=wv(x=>q*38*Math.cos(PI*s.d*(x-x0)/w),x0,x0+w,206,TH);
  return{svg:g+arr(x0,256,x0+w+12,256,'dkl')+T(x0,274,'0','sm')+T(x0+w,274,'1 s','sm')+T(180,284,'波形的疏密是示意圖','sm'),out:[['每秒大聲的次數',s.d+' 次','|f_1-f_2|']],say:s.d?`一秒之內，兩個波有 ${s.d} 次步調相同，聲音就大 ${s.d} 次。`:'兩個頻率相同，聲音的大小不會改變。'}}}
});
