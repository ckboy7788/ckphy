const LS=[];
// 「老師來教你」各單元共用的畫圖工具（make.js 會放在每個單元的課程前面）。每堂課用 LS.push({...}) 加入，sec 是講義的小節代碼，順序照檔名
const pt=(c,r,p)=>[c[0]+r*Math.cos(p),c[1]-r*Math.sin(p)],tan=p=>[-Math.sin(p),-Math.cos(p)],ez=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},mix=(a,b,k)=>a+(b-a)*k;
const auto=(c,r,p,g='',z=1)=>{const [x,y]=pt(c,r,p),d=tan(p);return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(d[1],d[0])*180/PI).toFixed(1)}) scale(${z})" class="${g}"><rect x="-13" y="-7.500" width="26" height="15" rx="4" class="kar"/><rect x="2" y="-5.500" width="5" height="11" rx="1.500" class="kwin"/><rect x="-10" y="-5" width="3" height="10" rx="1" class="kwin"/></g>`};
const ring=(c,r,w=13)=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="rd" style="stroke-width:${2*w}"/><circle cx="${c[0]}" cy="${c[1]}" r="${r+w}" class="c1"/><circle cx="${c[0]}" cy="${c[1]}" r="${r-w}" class="c1"/><circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="c2"/>`;
const ar=(p,d,l,c,lb='',o=13)=>{const e=[p[0]+d[0]*l,p[1]+d[1]*l],n=[e[0]+d[0]*o,e[1]+d[1]*o+5];return arr(...p,...e,c)+(lb?mk(n[0],n[1],lb,'lb '+c,d[0]<-.3?'end':d[0]>.3?'start':'middle',15):'')};
const O=c=>ball(...c,3,'tx')+T(c[0],c[1]+19,'O');
const wedge=(c,r,a,b)=>{const p=pt(c,r,a),q=pt(c,r,b);return`<path d="M${c}L${p}A${r} ${r} 0 0 0 ${q}z" class="wed"/>`};
// 圓上兩個時刻＋右邊把速度的尾端接在一起。Q 是轉過的角度，m 是箭頭搬過去的程度
const two=(Q,m,tri,dir)=>{const c=[130,152],r=88,p1=rad(12),p2=p1+rad(Q),l=78,o=[358,205],a=pt(c,r,p1),b=pt(c,r,p2),d1=tan(p1),d2=tan(p2),sh=(p)=>[mix(p[0],o[0],m),mix(p[1],o[1],m)],A=sh(a),B=sh(b),e1=[A[0]+d1[0]*l,A[1]+d1[1]*l],e2=[B[0]+d2[0]*l,B[1]+d2[1]*l];
 let h=ring(c,r)+O(c)+auto(c,r,p1,'gh')+auto(c,r,p2);
 if(dir){const n=p1+rad(Q)/2,u=[-Math.cos(n),Math.sin(n)];h+=seg2(...a,...c,'c2')+arr(...a,a[0]+u[0]*62,a[1]+u[1]*62,'a')}
 if(m>0)h+=`<g opacity=".4">${arr(...a,a[0]+d1[0]*44,a[1]+d1[1]*44,'v')+arr(...b,b[0]+d2[0]*44,b[1]+d2[1]*44,'v')}</g>`;
 h+=Q>35?ar(A,d1,l,'v','v₁')+ar(B,d2,l,'v','v₂'):ar(A,d1,l,'v')+ar(B,d2,l,'v')+mk(e1[0]+9,e1[1]+8,'v₁','lb v','start',15)+mk(e2[0]-9,e2[1]+8,'v₂','lb v','end',15);
 if(tri){const f=ez(tri);h+=arr(...e1,mix(e1[0],e2[0],f),mix(e1[1],e2[1],f),'a');if(f===1)h+=Q>35?mk((e1[0]+e2[0])/2-10,(e1[1]+e2[1])/2+2,'Δv','lb a','end'):mk((e1[0]+e2[0])/2,e1[1]-12,'Δv','lb a','middle')}
 return h};
const two2=(l,r,z)=>T(l[0],l[1],z[0],'y')+T(r[0],r[1],z[1],'y');
// 直接用講義（sims.js）的圖；vb 是要顯示的範圍，ex 是另外疊上去的東西
const sm=(key,s,vb,ex='')=>({svg:SIMS[key].draw(s).svg+ex,vb:vb||`0 0 360 ${SIMS[key].h}`});
// 把某一種箭頭和它的標籤拿掉：c 例 'v'、'fr'（還沒講到，或會洩漏答案的時候用）
const strip=(g,c)=>g.replace(RegExp(`<text[^>]*class="lb [${c}]"[^]*?</text>(?:<path[^>]*/>)?`,'g'),'').replace(RegExp(`<(?:line|path)[^>]*class="(?:(?:ln|hd) [${c}]${c.includes('r')?'|neth?|par':''})"[^>]*/>`,'g'),'');
const val=(...a)=>a.map(([c,n,v])=>`<span>${c?ink(c,n):n} <b>${v}</b></span>`).join('');
const pie=(c,r,a,b,k='wed')=>{const n=b-a>=2*PI-.001,p=pt(c,r,a),q=pt(c,r,b);return n?`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="${k}"/>`:`<path d="M${c}L${p}A${r} ${r} 0 ${b-a>PI?1:0} 0 ${q}z" class="${k}"/>`};
const arc=(c,r,a,b,k='c1')=>b-a>=2*PI-.001?`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="${k}"/>`:`<path d="M${pt(c,r,a)}A${r} ${r} 0 ${b-a>PI?1:0} 0 ${pt(c,r,b)}" class="${k}"/>`;
// 6-1 一、怎麼描述轉動
const C1=[200,150];
// 帶著一顆球的圓：a0 起點、q 轉過的角度
const orb=(q,o={})=>{const r=o.r||104,a0=o.a0||0,p=pt(C1,r,a0+q);return(o.w?pie(C1,r,a0,a0+Math.min(q,2*PI),'wed2'):'')+`<circle cx="200" cy="150" r="${r}" class="ring"/>`+(o.w?seg2(...C1,...pt(C1,r,a0),'gl thin'):'')+seg2(...C1,...p,'gl thin')+(o.S?arc(C1,r,a0,a0+Math.min(q,2*PI),'trail b2'):'')+O(C1)+(o.w?ball(...pt(C1,r,a0),7,'b1 pale'):'')+ball(...p,9,'b1')};
const hand=(q,r,w)=>`<line x1="200" y1="150" x2="${200+r*Math.sin(q)}" y2="${150-r*Math.cos(q)}" class="hand" style="stroke-width:${w}"/>`;
const clock=t=>ball(...C1,122,'plate')+`<circle cx="200" cy="150" r="122" class="c1"/>`+[...Array(12)].map((_,i)=>{const q=i*PI/6,a=[200+112*Math.sin(q),150-112*Math.cos(q)],b=[200+(i%3?104:98)*Math.sin(q),150-(i%3?104:98)*Math.cos(q)];return seg2(...a,...b,'gl')}).join('')+hand(.9+t*PI/1800,74,5)+`<g style="--ink:var(--redbg)">${hand(t*PI/30,98,2.5)}</g>`+ball(...C1,5,'dk')+T(200,214,'紅色：秒針');
LS.push(
{id:'p1a',sec:'p1',s:'轉得多快',title:'週期、頻率、角位移、角速度',
 guess:{say:'上課前先猜。猜錯沒關係，等一下就知道。',q:'時鐘的秒針和分針一起轉。秒針的角速度是分針的幾倍？',o:['12 倍','60 倍','3600 倍'],a:1},
 cues:[
 {k:'run',d:4,t:'旋轉木馬、電風扇的葉片、時鐘的指針，轉速穩定時速率保持不變，稱為等速圓周運動。',b:'等速圓周運動|H|物體沿著圓周運動，而且**速率**保持不變。'},
 {k:'per',d:6,t:'先量轉一圈要多久。看圖上的計時器，轉完一圈所花的時間，叫做週期。',b:'轉一圈要多久：週期|H|<div class="qty"><div class="sym">$T$</div><div><p class="qn"><b>週期</b><span>單位：秒（s）</span></p><p>轉完一圈所花的時間。週期愈短，轉得愈快。</p></div></div>'},
 {k:'fan',d:6,t:'電風扇一圈不到一秒，這時換個方向問更方便：一秒轉幾圈？這就是頻率。一秒轉 5 圈，每圈就是五分之一秒。',b:'每秒轉的圈數叫**頻率** $f$，單位是赫茲（Hz）。週期和頻率互為倒數：$$f=\\frac{1}{T}$$'},
 {k:'ang',d:5,clr:1,t:'再看轉了多少。物體和圓心連線所掃過的角度，叫做角位移。',b:'轉了多少：角位移|H|<div class="qty"><div class="sym">$\\Delta\\theta$</div><div><p class="qn"><b>角位移</b><span>單位：弧度（rad）</span></p><p>物體從一點轉到另一點，和圓心連線所掃過的角度。</p></div></div>'},
 {k:'rad',d:7,t:'物理上量角度，是看弧長 S 是半徑 R 的幾倍。弧長等於半徑時，角度就是 1 弧度，大約 57 度。',b:'$$\\Delta\\theta=\\frac{S}{R}$$'},
 {k:'full',d:7,t:'一整圈的弧長是圓周長，也就是半徑的 2π 倍。所以一圈 360 度，等於 2π 弧度，比 6 弧度再多一點。',v:'一整圈的弧長是圓周長，也就是半徑的兩拍倍。所以一圈三百六十度，等於兩拍弧度，比六弧度再多一點。',b:'一圈 $360\\deg$ 等於 $2\\pi$ 弧度'},
 {k:'sec',d:6,clr:1,t:'直線運動的速度是位移除以時間。照同樣的想法，把角位移除以時間，就是角速度。圖上的黃色是每一秒轉過的角度。',b:'轉得多快：角速度|H|<div class="qty"><div class="sym">$\\omega$</div><div><p class="qn"><b>角速度</b><span>單位：弧度／秒（rad/s）</span></p><p>每秒轉過多少弧度。$\\omega$ 是希臘字母，念作 omega。</p></div></div>$$\\omega=\\frac{\\Delta\\theta}{\\Delta t}$$'},
 {k:'per',d:5,t:'一個週期剛好轉一圈，也就是 2π 弧度。所以角速度等於 2π 除以週期。',v:'一個週期剛好轉一圈，也就是兩拍弧度。所以角速度，等於兩拍除以週期。',b:'$$\\omega=\\frac{2\\pi}{T}=2\\pi f$$'},
 {k:'clk',d:6,t:'回到時鐘。秒針轉一圈是 1 分鐘，分針是 60 分鐘。秒針的週期是分針的六十分之一，角速度就是 60 倍。',b:'週期愈短，角速度愈大。'}],
 tr:{init:{T:6},ctl:[{k:'T',n:'週期 $T$',min:1,max:12,step:.5,u:' s'}],task:[
  {t:'任務一：現在週期是 6 s。讓角速度變成原來的 2 倍。',say:'先看圖下方現在的角速度，再動手。',ok:s=>s.T===3,r:'週期變成一半，角速度就變成 2 倍。因為 $\\omega=\\frac{2\\pi}{T}$，週期在分母。'},
  {t:'任務二：讓頻率變成 0.10 Hz。',say:'頻率 0.10 赫茲，就是一秒轉 0.1 圈。轉一圈要幾秒？',ok:s=>s.T===10,r:'$f=\\frac{1}{T}$，週期 10 s，每秒轉 0.10 圈。'}]},
 ck:{say:'換一個情境，看你會不會用。',q:'洗衣機脫水時，脫水槽每分鐘轉 600 轉。它的角速度是多少？',o:['$10$ rad/s','$20\\pi$ rad/s','$1200\\pi$ rad/s'],a:1,h:['10 是每秒轉的圈數。一圈是多少弧度？','','$1200\\pi$ 是一分鐘轉過的弧度。角速度要看每秒。'],r:'每分鐘 600 轉，就是每秒 10 轉。一轉是 $2\\pi$ 弧度，所以 $\\omega=10\\times 2\\pi=20\\pi$ rad/s。'},
 draw({st,k,u,t,dt,s}){const w=2*PI/5;
  if(k==='guess'||k==='clk')return clock(t);
  if(k==='run')return orb(t*w);
  if(k==='per'){const e=u===99?3.2:u%5;return orb(e*w,{w:1})+T(330,40,'計時器')+`<text x="330" y="66" class="tx bd" text-anchor="middle" style="font-size:22px">${e.toFixed(1)} s</text>`+T(330,276,'週期 T＝5.0 s','bd')}
  if(k==='fan')return ball(...C1,112,'plate')+`<circle cx="200" cy="150" r="112" class="c1"/>`+[0,1,2].map(i=>`<ellipse cx="200" cy="98" rx="24" ry="50" class="${i?'b2':'b1'}" transform="rotate(${t*200+i*120} 200 150)"/>`).join('')+ball(...C1,14,'dk')+T(330,40,'每秒 5 圈','bd')+T(330,60,'圖已放慢','sm');
  if(k==='ang'||k==='rad'||k==='full'){const full=k==='full',Q=full?mix(1,2*PI,ez(u/5)):k==='rad'?1:rad(mix(0,110,ez(u/3))),m=pt(C1,40,Q/2);
   return orb(Q,{w:1,S:k!=='ang'})+(full?[1,2,3,4,5,6].filter(i=>i<=Q+.01).map(i=>seg2(...C1,...pt(C1,104,i),'gl thin')+T(...(q=>[q[0],q[1]+5])(pt(C1,124,i)),i+' rad','sm')).join('')+(u>5?T(345,142,'2π rad','bd'):''):T(m[0]+(k==='rad'?10:4),m[1]+5,k==='rad'?'1 rad':'Δθ','bd')+(k==='rad'?T(252,170,'半徑 R')+T(...(q=>[q[0]+4,q[1]])(pt(C1,122,.5)),'弧長 S＝R','','start'):T(334,154,'起點','sm','start')))}
  if(k==='sec'||k==='try'){const T1=k==='try'?s.T:6;s.p=(s.p||0)+(dt||0)/T1*2*PI;const q=k==='sec'?(u===99?1.4:t*2*PI/T1):s.p,g=2*PI/T1,n=Math.floor(q/g)*g;
   const pic=(g>=2*PI-.01?pie(C1,104,0,2*PI,'wed2'):pie(C1,104,n,Math.max(n+.001,q),'wed2'))+orb(q)+T(200,284,'黃色：這一秒轉過的角度','sm');
   return{svg:pic,out:k==='try'?val([,'角速度 ω',(2*PI/T1).toFixed(2)+' rad/s'],[,'頻率 f',(1/T1).toFixed(2)+' Hz']):''}}
  const q=t*4;return`<rect x="96" y="40" width="208" height="226" rx="14" class="c1"/>`+ball(200,158,84,'plate')+`<circle cx="200" cy="158" r="84" class="c1"/><g transform="rotate(${q*57.3} 200 158)">${[0,1,2,3,4,5,6,7].map(i=>ball(200+66*Math.cos(i*PI/4),158+66*Math.sin(i*PI/4),4,'dk')).join('')}<path d="M170 116Q214 96 240 128Q226 140 200 128z" class="b2"/></g>`+T(200,64,'600 轉／分','bd')}},
{id:'p1b',sec:'p1',s:'內圈和外圈',title:'角速度和速率有什麼不同',
 guess:{say:'一樣先猜，不用算。',q:'坐旋轉木馬，外圈的馬離轉軸的距離是內圈的 2 倍。哪一匹跑得比較快？',o:['一樣快，因為同時轉完一圈','外圈比較快，速率是 2 倍','內圈比較快，因為那一圈比較短'],a:1},
 cues:[
 {k:'a',d:5,t:'先看兩匹馬之間的連線。它們同時出發，同時轉完一圈，所以角速度相同。',b:'角速度和速率有什麼不同|H|兩匹馬同時轉完一圈，**角速度相同**。'},
 {k:'a',d:5,t:'再看粗線，那是最近 1 秒內走過的路。外圈那一圈比較長，在同樣的時間裡要走更遠。',b:'外圈那一圈比較長，所以外圈的馬**速率比較大**。'},
 {k:'a',d:4,t:'角速度說的是「轉得多快」，速率說的是「跑得多快」。',b:'角速度：轉得多快。速率：跑得多快。'},
 {k:'a',d:5,t:'兩者有什麼關係？一個週期走的路程是圓周長 $2\\pi R$，除以週期，就是速率。',b:'$$v=\\frac{2\\pi R}{T}=R\\omega$$'},
 {k:'a',d:5,t:'角速度相同時，離轉軸愈遠，速率愈大。外圈的半徑是 2 倍，速率也是 2 倍。',b:'$\\omega$ 相同時，$v$ 和 $R$ 成**正比**'},
 {k:'b',d:6,t:'轉動的量乘上半徑，就變成沿著圓周移動的量。角位移乘上半徑是弧長，角速度乘上半徑是速率。',b:'$S=R\\Delta\\theta$　　$v=R\\omega$'}],
 tr:{init:{T:8},ctl:[{k:'T',n:'週期 $T$',min:3,max:12,step:.5,u:' s'}],task:[{t:'內圈、外圈的半徑是 2 m 和 4 m。讓外圈的馬速率超過 6 m/s。',say:'一邊拉，一邊看外圈的速率是不是永遠是內圈的 2 倍。',ok:s=>s.T<=4,r:'週期變短，兩匹馬的角速度一起變大。外圈的速率永遠是內圈的 2 倍，因為半徑是 2 倍。'}]},
 ck:{say:'換一個情境，看你會不會用。',q:'大掛鐘的秒針長 30 cm，手錶的秒針長 1 cm。掛鐘秒針針尖的速率是手錶的幾倍？',o:['一樣','30 倍','900 倍'],a:1,h:['角速度確實一樣。但是針尖離轉軸的距離一樣嗎？','','看看 $v=R\\omega$，半徑有沒有平方？'],r:'兩根秒針都是 60 秒轉一圈，角速度相同。由 $v=R\\omega$，半徑是 30 倍，針尖的速率也是 30 倍。'},
 draw({st,k,u,t,s,dt}){if(k==='guess'||k==='a'){return sm('spin',{T:6,ph:.6+t*2*PI/6},'0 0 360 230')}
  if(k==='try'){s.p=(s.p||0)+dt*2*PI/s.T;const w=2*PI/s.T;return{...sm('spin',{T:s.T,ph:s.p},'0 0 360 230'),out:val(['v','內圈速率',(2*w).toFixed(1)+' m/s'],['v','外圈速率',(4*w).toFixed(1)+' m/s'])}}
  if(k==='b'){const Q=rad(70),e=ez(u/3),q=Q*e;return pie([70,240],230,0,q,'wed2')+arc([70,240],110,0,q,'trail b2')+arc([70,240],230,0,q,'trail b1')+seg2(70,240,300,240,'gl')+seg2(70,240,...pt([70,240],230,q),'gl')+ball(70,240,4,'dk')+T(125,262,'內圈 R')+T(250,262,'外圈 2R')+T(110,232,'Δθ','bd')+(e===1?T(...pt([70,240],136,.95),'S','bd')+T(...pt([70,240],250,.75),'2S','bd'):'')}
  const c=(x,r)=>ball(x,150,r,'plate')+`<circle cx="${x}" cy="150" r="${r}" class="c1"/><g style="--ink:var(--redbg)"><line x1="${x}" y1="150" x2="${x+r*.88*Math.sin(t*PI/30)}" y2="${150-r*.88*Math.cos(t*PI/30)}" class="hand" style="stroke-width:2.500"/></g>`+ball(x,150,3,'dk');
  return c(150,118)+`<path d="M318 104h24v92h-24z" class="b2"/>`+c(330,30)+T(150,292,'掛鐘，30 cm')+T(330,220,'手錶，1 cm')+T(330,238,'手錶已放大','sm')}},
{id:'p1c',sec:'p1',s:'速度的方向',title:'平均速度和瞬時速度',
 guess:{say:'這題和方向有關，先猜一下。',q:'摩天輪等速轉動，座艙剛好轉了半圈。這段時間平均速度的大小，和速率相比呢？',o:['一樣大','比較小','比較大'],a:1},
 cues:[
 {k:'d110',d:5,t:'速率只說了大小，速度還有方向。平均速度是位移除以時間。',b:'平均速度和瞬時速度|H|$$\\vec{v}_{\\text{平均}}=\\frac{\\Delta\\vec{r}}{\\Delta t}$$'},
 {k:'d110',d:5,t:'位移是從起點直直指向終點的線段，不是沿著圓走的弧。所以一定要先畫圖，找出那條線段。',b:'位移 $\\Delta\\vec{r}$：從起點**直直指向**終點'},
 {k:'d180',d:6,t:'轉了半圈，弧長是 $\\pi R$，位移只有 $2R$。弦比弧短，所以平均速度的大小比速率小。',v:'轉了半圈，弧長是拍乘 R，位移只有兩倍的 R。弦比弧短，所以平均速度的大小，比速率小。',b:'弦比弧短，所以**平均速度**的大小比速率小。'},
 {k:'d360',d:6,t:'轉完一整圈時，回到起點，位移是零，平均速度也是零。',b:'轉完一整圈：平均速度是零。'},
 {k:'close',d:7,t:'現在把時間取得愈來愈短。注意藍色箭頭的長度和方向，還有起點的切線。'},
 {k:'near',d:5,t:'角度很小時，位移的長度幾乎等於弧長，方向也貼近圓的切線。',b:'時間愈短，位移愈接近弧長 $R\\Delta\\theta$，方向愈貼近**切線**。'},
 {k:'v',d:5,t:'所以圓周運動的瞬時速度沿著切線方向，和半徑垂直，大小就是 $R\\omega$。',b:'**瞬時速度**沿著切線方向，和半徑垂直，大小是 $R\\omega$。'}],
 tr:{init:{d:150},ctl:[{k:'d',n:'轉過的角度 $\\Delta\\theta$',min:4,max:180,step:2,u:'°'}],task:[{t:'把轉過的角度調到 16° 以下，看位移和弧長、切線差多少。',say:'換你來拉。圖下方有弧長和位移的大小。',ok:s=>s.d<=16,r:'位移的大小幾乎等於弧長，和切線的夾角也不到 10°。取得愈短，兩者就愈接近。'}]},
 ck:{say:'換一個情境，記得先畫圖。',q:'汽車等速率繞半徑 $R$ 的圓環，花時間 $t$ 走了四分之一圈。平均速度的大小是多少？',o:['$\\frac{\\sqrt{2}R}{t}$','$\\frac{\\pi R}{2t}$','$\\frac{2R}{t}$'],a:0,h:['','這是弧長除以時間，也就是速率。平均速度要用位移。','$2R$ 是轉半圈的位移。四分之一圈呢？'],r:'起點和終點到圓心的兩條半徑互相垂直，位移是直角三角形的斜邊 $\\sqrt{2}R$，再除以時間。'},
 draw({st,k,u,t,s}){const cho=(D,o={})=>{const c=C1,r=108,a0=rad(-25),d=rad(D),A=pt(c,r,a0),B=pt(c,r,a0+d),n=tan(a0),m=[mix(A[0],B[0],D>130?.72:.5),mix(A[1],B[1],D>130?.72:.5)],h=a0+d/2;
   return`<circle cx="200" cy="150" r="108" class="ring"/>`+arc(c,r,a0,a0+d,'trail b2')+seg2(...c,...A,'gl thin')+seg2(...c,...B,'gl thin')+(o.tan?seg2(A[0]-n[0]*30,A[1]-n[1]*30,A[0]+n[0]*150,A[1]+n[1]*150)+T(A[0]+n[0]*150+8,A[1]+n[1]*150+18,'切線','sm','start'):'')+arr(...A,...B,'v')+O(c)+(D>32&&D<350?mk(m[0]-Math.cos(h)*16,m[1]+Math.sin(h)*16+5,'{Δr}','lb v','middle',15)+T(c[0]+124*Math.cos(h),c[1]-124*Math.sin(h)+5,'S','bd'):'')+ball(...B,8,'b1')+ball(...A,8,'b1 pale')+T(A[0]+12,A[1]+18,'起點','sm','start')};
  if(k==='guess'){const cs=[...Array(8)].map((_,i)=>pt(C1,104,t*.3+i*PI/4));return`<circle cx="200" cy="150" r="104" class="c1"/>`+cs.map((q,i)=>seg2(...C1,...q,'c2')+`<rect x="${q[0]-11}" y="${q[1]-9}" width="22" height="20" rx="5" class="cab${i?'':' h'}"/>`).join('')+O(C1)}
  if(k==='d110')return cho(mix(10,110,ez(u/2.5)));if(k==='d180')return cho(mix(110,180,ez(u/2)));if(k==='d360')return cho(mix(180,360,ez(u/4)));
  if(k==='close')return cho(mix(150,12,ez((u-1)/5)),{tan:1});if(k==='near')return cho(12,{tan:1});
  if(k==='v'){const p=t*.8,q=pt(C1,108,p);return`<circle cx="200" cy="150" r="108" class="ring"/>`+seg2(...C1,...q,'gl thin')+ar(q,tan(p),62,'v','{v}')+O(C1)+ball(...q,9,'b1')+T(...(m=>[m[0],m[1]+18])(pt(C1,54,p)),'R')}
  if(k==='try')return{svg:cho(s.d,{tan:1}),out:val([,'弧長 S',rad(s.d).toFixed(2)+' R'],['v','位移的大小',(2*Math.sin(rad(s.d)/2)).toFixed(2)+' R'],[,'和切線的夾角',s.d/2+'°'])};
  const a=[304,150],b=[200,46];return ring(C1,104)+seg2(...C1,...a,'c2')+seg2(...C1,...b,'c2')+O(C1)+auto(C1,104,0,'gh')+auto(C1,104,PI/2)+T(252,170,'R')+T(188,104,'R')+(s.ans?arr(...a,...b,'v')+mk(240,112,'√2 R','lb v','end',15):'')}});
LS.push(
{id:'p2a',sec:'p2',s:'指向哪裡',title:'速率不變，為什麼有加速度',
 guess:{say:'上課前先猜。猜錯沒關係，等一下就知道。',q:'汽車用固定的時速 40 公里繞圓環。你覺得它有加速度嗎？',o:['沒有，因為速率沒變','有，朝著汽車前進的方向','有，朝著圓環的中心'],a:2},
 cues:[
 {k:'run',d:3,t:'汽車用固定的時速 40 公里繞圓環，時速表的數字一直沒變。',b:'速率不變，為什麼有加速度|H|'},
 {k:'v',d:5,t:'先不要看時速表，看藍色的速度箭頭。它的長度有變嗎？方向呢？'},
 {k:'v',d:3,t:'長度沒變，方向卻一直在轉。',b:'速率沒變，車頭的**方向**卻一直在轉。'},
 {k:'v',d:4,t:'速度包含大小和方向。方向變了，速度就變了，所以汽車有加速度。',b:'方向變了，速度就變了，所以汽車有**加速度**。'},
 {k:'two',d:4,t:'加速度指向哪裡？先記下前後兩個時刻的速度，$\\vec{v}_1$ 和 $\\vec{v}_2$。',v:'加速度指向哪裡？先記下前後兩個時刻的速度，V 1，和 V 2。',b:'加速度指向哪裡|H|'},
 {k:'move',d:4,t:'把兩個速度的尾端接在一起。',b:'把 $\\vec{v}_1$、$\\vec{v}_2$ 的**尾端接在一起**。'},
 {k:'dv',d:5,t:'從 $\\vec{v}_1$ 的箭頭畫到 $\\vec{v}_2$ 的箭頭，就是速度變化量 $\\Delta\\vec{v}$。',v:'從 V 1 的箭頭，畫到 V 2 的箭頭，就是速度變化量，delta V。',b:'$$\\Delta\\vec{v}=\\vec{v}_2-\\vec{v}_1$$'},
 {k:'close',d:8,t:'加速度的方向，和速度變化量相同。現在把兩個時刻愈拉愈近，看圓上的紅色箭頭轉向哪裡。'},
 {k:'near',d:4,t:'兩個時刻隔得愈近，$\\Delta\\vec{v}$ 就愈對準圓心。',v:'兩個時刻隔得愈近，delta V 就愈對準圓心。',b:'兩個時刻隔得愈近，$\\Delta\\vec{v}$ 就愈對準圓心。'},
 {k:'ac',d:4,t:'所以瞬時加速度剛好沿著半徑指向圓心，稱為向心加速度。',b:'<div class="qty"><div class="sym">$\\vec{a}_c$</div><div><p class="qn"><b>向心加速度</b><span>單位：公尺／秒²（m/s²）</span></p><p>等速圓周運動的加速度。方向永遠指向圓心，和速度垂直，只改變速度的方向，不改變速率。</p></div></div>'}],
 tr:{init:{q:100},ctl:[{k:'q',n:'兩個時刻之間轉過的角度 $\\Delta\\theta$',min:4,max:100,step:2,u:'°'}],task:[{t:'把兩個時刻拉近，拉到 10° 以下。',say:'換你來拉。注意圓上的紅色箭頭和虛線差多少。',ok:s=>s.q<=10,r:'兩個時刻愈近，$\\Delta\\vec{v}$ 和 $\\vec{v}_1$ 的夾角愈接近 90°。和速度垂直，就是沿著半徑指向圓心。'}]},
 ck:{say:'換一個情境，看你會不會用。',q:'摩天輪等速轉動。座艙轉到最高點的瞬間，它的加速度朝哪個方向？',o:['水平，沿著座艙前進的方向','鉛直向上','鉛直向下'],a:2,h:['沿著前進方向的加速度會讓速率改變。摩天輪的速率有變嗎？','加速度要指向圓心。座艙在最高點時，圓心在它的上面還是下面？'],r:'等速圓周運動的加速度永遠指向圓心。座艙在最高點，圓心在正下方，所以加速度鉛直向下。'},
 draw({st,k,u,t,s}){const w=.75,one=(v,a,x=200)=>{const c=[x,152],r=100,p=t*w,q=pt(c,r,p);return ring(c,r)+(a?seg2(...q,...c,'c2')+O(c):T(x,146,'時速表')+`<text x="${x}" y="174" class="tx y" text-anchor="middle" style="font-size:24px">40</text>`)+auto(c,r,p)+(v?ar(q,tan(p),50,'v','{v}'):'')+(a?ar(q,[-Math.cos(p),Math.sin(p)],56,'a','{a|c}'):'')};
  if(k==='guess'||k==='run')return one(0,0);if(k==='v')return one(1,0);if(k==='ac')return one(1,1);
  if(k==='two')return two(100,0,0,0);if(k==='move')return two(100,ez(u/2),0,0);if(k==='dv')return two(100,1,u/1.5,0);
  if(k==='close')return two(mix(100,12,ez((u-2.5)/5)),1,1,1);if(k==='near')return two(12,1,1,1);
  if(k==='try')return{svg:two(s.q,1,1,1),out:`<span>${ink('a','Δv')} 和 ${ink('v','v₁')} 的夾角 <b>${90+s.q/2}°</b></span>`};
  const c=[200,150],r=104,cs=[...Array(8)].map((_,i)=>pt(c,r,PI/2+i*PI/4));return`<circle cx="200" cy="150" r="104" class="c1"/>`+cs.map(q=>seg2(...c,...q,'c2')).join('')+cs.map((q,i)=>`<rect x="${q[0]-11}" y="${q[1]-9}" width="22" height="20" rx="5" class="cab${i?'':' h'}"/>`).join('')+O(c).replace('y="169"','y="176"')+`<path d="M322 92A134 134 0 0 0 290 50" class="gl"/><path d="M290 50l11 2l-7 8z" class="tx"/>`+T(338,76,'轉動方向','','start').replace('x="338"','x="322"')+(s.ans?ar([200,48],[0,1],58,'a','',0)+mk(212,96,'{a|c}','lb a'):'')}},
{id:'p2b',sec:'p2',s:'有多大',title:'向心加速度有多大',
 guess:{say:'一樣先猜，不用算。',q:'同一座圓環，第一次用時速 20 公里繞，第二次用時速 40 公里。向心加速度變成幾倍？',o:['一樣大','2 倍','4 倍'],a:2},
 cues:[
 {k:'t1',d:5,t:'看右邊的三角形。$\\vec{v}_1$ 和 $\\vec{v}_2$ 一樣長，大小都是 $v$，夾角就是物體轉過的角度 $\\Delta\\theta$。',v:'看右邊的三角形。V 1 和 V 2 一樣長，大小都是 V，夾角就是物體轉過的角度，delta theta。',b:'向心加速度有多大|H|'},
 {k:'t2',d:6,t:'角度很小時，$\\Delta\\vec{v}$ 的長度，幾乎等於半徑 $v$、角度 $\\Delta\\theta$ 的一小段弧。',v:'角度很小時，delta V 的長度，幾乎等於半徑是 V、角度是 delta theta 的一小段弧。',b:'$$|\\Delta\\vec{v}|\\approx v\\Delta\\theta$$'},
 {k:'t2',d:6,t:'兩邊除以時間 $\\Delta t$。左邊是加速度的大小，右邊的 $\\frac{\\Delta\\theta}{\\Delta t}$ 正是角速度 $\\omega$。',v:'兩邊除以時間 delta T。左邊是加速度的大小，右邊的 delta theta 除以 delta T，正是角速度 omega。',b:'兩邊除以 $\\Delta t$：$a_c=v\\omega$'},
 {k:'t2',d:5,t:'再用 $v=R\\omega$ 把其中一個量換掉，就得到最常用的寫法。',v:'再用 V 等於 R omega，把其中一個量換掉，就得到最常用的寫法。',b:'$$a_c=\\frac{v^2}{R}=R\\omega^2$$'},
 {k:'pa',d:6,t:'拿公式來比較。圓環一樣大，速率變成 2 倍，$v$ 有平方，向心加速度就變成 4 倍。',v:'拿公式來比較。圓環一樣大，速率變成兩倍，V 有平方，向心加速度就變成四倍。',b:'$R$ 相同，速率 2 倍：$a_c$ 變成 **4 倍**'},
 {k:'biga',d:6,t:'速率相同，半徑變成 2 倍。$R$ 在分母，向心加速度只剩一半。',v:'速率相同，半徑變成兩倍。R 在分母，向心加速度只剩一半。',b:'$v$ 相同時，$a_c$ 和 $R$ 成**反比**'},
 {k:'bigw',d:6,t:'如果改成角速度相同，要看 $R\\omega^2$。半徑 2 倍，向心加速度也變成 2 倍。',v:'如果改成角速度相同，要看 R omega 平方。半徑兩倍，向心加速度也變成兩倍。',b:'$\\omega$ 相同時，$a_c$ 和 $R$ 成**正比**'}],
 tr:{init:{v:5,R:10},ctl:[{k:'v',n:'速率 $v$',min:5,max:10,step:1,u:' m/s'},{k:'R',n:'半徑 $R$',min:10,max:20,step:1,u:' m'}],task:[
  {t:'任務一：半徑維持 10 m，把速率加倍。',say:'先看圖下方現在的加速度是多少，再動手。',ok:s=>s.v===10&&s.R===10,r:'速率變 2 倍，$\\frac{v^2}{R}$ 從 2.5 變成 10 m/s²，剛好 4 倍。'},
  {t:'任務二：速率維持 10 m/s，把半徑加倍。',say:'這次換半徑。先猜一下，加速度會變大還是變小？',ok:s=>s.v===10&&s.R===20,r:'$v$ 相同時，$a_c$ 和 $R$ 成反比。半徑變 2 倍，向心加速度從 10 變成 5 m/s²。'}]},
 ck:{say:'最後一題，數字換了，想法一樣。',q:'汽車用相同的速率，先過半徑 60 m 的彎道，再過半徑 20 m 的彎道。向心加速度變成幾倍？',o:['$\\frac{1}{3}$ 倍','3 倍','9 倍'],a:1,h:['半徑在分母。彎道變急，加速度應該變大還是變小？','','有平方的是速率，不是半徑。這一題的速率有變嗎？'],r:'由 $a_c=\\frac{v^2}{R}$，速率不變時，向心加速度和半徑成反比。半徑變成 $\\frac{1}{3}$，加速度變成 3 倍。彎愈急，加速度愈大。'},
 draw({k,u,t,dt,s}){const A=[100,150],B=[300,150],r=66;
  const car=(c,r,p,v,a)=>{const q=pt(c,r,p);return ring(c,r,10)+(a?O(c):'')+auto(c,r,p,'',.8)+(v?ar(q,tan(p),v,'v'):'')+(a?ar(q,[-Math.cos(p),Math.sin(p)],a,'a'):'')};
  if(k==='guess'){const c=[200,152];return ring(c,100)+auto(c,100,t*.6)+T(200,158,'20 或 40 km/h','y')}
  if(k==='pa')return car(A,r,t*.7,24,13)+car(B,r,t*1.4,48,52)+two2([100,284],[300,284],['速率 v','速率 2v，4 倍']);
  if(k==='t1'||k==='t2'){const Q=k==='t1'?rad(40):rad(mix(40,18,ez(u/3))),l=150,o=[330,255],c=[100,150],p=rad(12),t1=rad(100),e=x=>[o[0]+l*Math.cos(x),o[1]-l*Math.sin(x)],e1=e(t1),e2=e(t1+Q),m=e(t1+Q/2),q1=pt(c,72,p),q2=pt(c,72,p+Q);
   return ring(c,72,10)+seg2(...c,...q1,'c2')+seg2(...c,...q2,'c2')+auto(c,72,p,'gh',.8)+auto(c,72,p+Q,'',.8)+ar(q1,tan(p),48,'v','v₁')+ar(q2,tan(p+Q),48,'v','v₂')+O(c)+T(c[0]+34*Math.cos(p+Q/2)+8,c[1]-34*Math.sin(p+Q/2)+5,'Δθ')
   +arr(...o,...e1,'v')+arr(...o,...e2,'v')+(k==='t2'?`<path d="M${e1}A${l} ${l} 0 0 0 ${e2}" class="ln cdash"/>`:'')+arr(...e1,...e2,'a')+`<path d="M${o[0]+36*Math.cos(t1)} ${o[1]-36*Math.sin(t1)}A36 36 0 0 0 ${o[0]+36*Math.cos(t1+Q)} ${o[1]-36*Math.sin(t1+Q)}" class="c1"/>`+T(o[0],o[1]+19,'Δθ')+mk(e1[0]+10,(e1[1]+o[1])/2,'v₁','lb v','start',15)+mk((e2[0]+o[0])/2-14,(e2[1]+o[1])/2,'v₂','lb v','end',15)+mk(m[0],m[1]-16,'Δv','lb a','middle',15)}
  if(k==='biga')return car([80,150],44,t*.6,26,30)+car([275,150],96,t*.3,26,15)+two2([80,284],[275,284],['半徑 R','半徑 2R，剩一半']);
  if(k==='bigw')return car([80,150],44,t*.6,20,16)+car([275,150],96,t*.6,40,32)+two2([80,284],[275,284],['半徑 R','半徑 2R，2 倍']);
  if(k==='try'){s.p=(s.p||0)+dt*s.v/s.R;const c=[200,150],r=s.R*6.4,a=s.v*s.v/s.R,q=pt(c,r,s.p);return{svg:ring(c,r,10)+O(c)+auto(c,r,s.p,'',.9)+ar(q,tan(s.p),s.v*6,'v','{v}')+ar(q,[-Math.cos(s.p),Math.sin(s.p)],a*5.6,'a',a>4?'{a|c}':''),out:`<span>${ink('a','向心加速度')} <b>${+a.toFixed(2)} m/s²</b></span>`}}
  const bend=(c,r,n)=>`<path d="M${c[0]+r} ${c[1]+20}V${c[1]}A${r} ${r} 0 0 0 ${c[0]} ${c[1]-r}h-20" class="c1" style="stroke-width:20;opacity:.35"/>`+seg2(...c,...pt(c,r,PI/4),'c2')+ball(...c,3,'tx')+T(c[0]-4,c[1]+24,n,'y');
  return bend([50,220],138,'半徑 60 m')+bend([290,220],46,'半徑 20 m')+auto([50,220],138,PI/4)+auto([290,220],46,PI/4)+(s.ans?ar(pt([50,220],138,PI/4),[-.707,.707],24,'a')+ar(pt([290,220],46,PI/4),[-.707,.707],40,'a'):'')}});
// 6-1 三、向心合力
LS.push(
{id:'p3a',sec:'p3',s:'誰提供',title:'向心合力由誰提供',
 guess:{say:'上課前先猜。這題很多人會猜錯。',q:'從正上方看，光滑桌面上用繩子拉著一顆球繞圈。繩子突然剪斷，球會往哪裡走？',o:['沿著半徑往外飛','沿著切線直直離開','繼續繞圈，愈繞愈大圈'],a:1},
 cues:[
 {k:'f',d:5,t:'球一直在轉彎，所以有向心加速度。由力等於質量乘加速度，它一定受到指向圓心的合力。',b:'從加速度到力|H|$$\\vec{F}_c=m\\vec{a}_c$$'},
 {k:'f',d:6,t:'這個合力叫向心力。它不是另外一種新的力，而是真正的力合起來的結果，所以後面一律稱它為向心合力。',b:'<div class="qty"><div class="sym">$\\vec{F}_c$</div><div><p class="qn"><b>向心力</b><span>單位：牛頓（N）</span></p><p>讓物體轉彎、指向圓心的**合力**。它不是另外一種新的力，而是真正的力合起來的結果。為了提醒自己這一點，後面一律稱它為**向心合力**。</p></div></div>'},
 {k:'f',d:5,t:'把向心加速度代進去，就得到向心合力的大小。質量愈大、速率愈快、圓愈小，需要的向心合力就愈大。',b:'$$F_c=\\frac{mv^2}{R}=mR\\omega^2$$'},
 {k:'f',d:6,clr:1,t:'由誰提供呢？水平方向只有繩子給球的張力，所以張力就是向心合力。圖上兩個箭頭一樣長。',b:'向心合力由誰提供|H|畫力圖時，只畫真正存在的力。**不要再多畫一個「向心合力」**。'},
 {k:'two',d:7,t:'找力時，練習說完整的一句話：誰，給誰，什麼力。地球給月球重力。水平路面給輪胎靜摩擦力。說不出是誰給的，那個力就不存在。',b:'說完整的一句話：「誰」給「誰」的「什麼力」。<br>月球：**地球**給月球的重力<br>轉彎的車：**路面**給輪胎的靜摩擦力'},
 {k:'v',d:5,t:'再看速度。速度永遠沿著切線方向，和指向圓心的力互相垂直。'},
 {k:'cut',d:6,t:'現在剪斷繩子。張力消失，沒有向心合力，球就不再轉彎，沿著當時的切線方向直直離開。',b:'向心合力消失，物體沿著**切線方向**離開，不是沿著半徑往外飛。'}],
 tr:{init:{R:1.2,v:4,m:'f'},on(k,s){if(k==='cut'){s.d=0;s.p0=s.ph}},ctl:[{k:'v',n:'速率 $v$',min:3.5,max:5,step:.1,u:' m/s'},{k:'R',n:'半徑 $R$',min:1.2,max:1.6,step:.1,u:' m'},{btn:1,k:'cut',n:'剪斷繩子',n2:'重新接上繩子'}],task:[
  {t:'任務一：調速率和半徑，讓需要的向心合力最大。',say:'先想一想，速率要快還是慢？圓要大還是小？',ok:s=>s.v===5&&s.R===1.2,r:'$F_c=\\frac{mv^2}{R}$，速率愈快、半徑愈小，需要的向心合力愈大。'},
  {t:'任務二：按「剪斷繩子」，看球往哪個方向離開。',set:{m:'v'},say:'注意剪斷的那一瞬間，藍色箭頭指向哪裡。',ok:s=>s.cut&&s.d>110,r:'球沿著剪斷瞬間的速度方向，也就是切線方向，等速直線離開。'}]},
 ck:{say:'換一個情境，記得說完整的一句話。',q:'公車向左轉彎，靠右側車壁的乘客跟著轉彎。提供向心合力的是哪一個力？',o:['乘客往外甩的力','車壁給乘客的正向力','引擎給乘客的力'],a:1,h:['「往外甩的力」說得出是誰給乘客的嗎？說不出來，那個力就不存在。','','引擎沒有碰到乘客，不會直接給乘客力。'],r:'圓心在左邊，乘客需要向左的合力。車壁在乘客的右側，把乘客往左推，這個正向力就提供了向心合力。'},
 draw({st,k,u,t,dt,s}){const ph=2.2+t*4/1.2*.25,S={R:1.2,v:4,m:'f',ph};
  if(k==='guess')return{svg:strip(SIMS.table.draw({...S,m:'v'}).svg,'v'),vb:'0 0 360 296'};
  if(k==='f')return sm('table',S);if(k==='v')return sm('table',{...S,m:'v'});
  if(k==='cut')return sm('table',{...S,m:'v',cut:1,p0:rad(200),d:Math.max(0,u-1.2)*60});
  if(k==='two'){const c=[95,140],q=pt(c,66,t*.5),d=[320,214],a=1.05+Math.sin(t*.5)*.3,m=pt(d,96,a);return ball(...c,26,'ea')+`<circle cx="95" cy="140" r="66" class="ring"/>`+arr(...q,mix(q[0],c[0],.55),mix(q[1],c[1],.55),'f')+ball(...q,9,'mo')+T(95,236,'地球給月球的','')+mk(95,256,'重力','lb f','middle',15)
   +`<path d="M416 214A96 96 0 0 0 224 214" class="rd" style="stroke-width:34"/><path d="M416 214A96 96 0 0 0 224 214" class="c2"/>`+arr(...m,mix(m[0],d[0],.6),mix(m[1],d[1],.6),'f')+auto(d,96,a)+T(320,236,'路面給輪胎的')+mk(320,256,'靜摩擦力','lb f','middle',15)}
  if(k==='try'){if(!s.cut)s.ph=(s.ph??1)+dt*s.v/s.R*.25;else s.d=(s.d||0)+s.v*26*dt;return{...sm('table',s),out:s.cut?val(['r','向心合力','0 N']):val(['r','向心合力 F<sub>c</sub>',(.5*s.v*s.v/s.R).toFixed(1)+' N'])}}
  const c=[60,300],r=205,p=.88+Math.sin(t*.35)*.12,q=pt(c,r,p),g=-90-p*180/PI,out=(o)=>[q[0]+o*Math.cos(p),q[1]-o*Math.sin(p)];
  return`<g>${`<path d="M${60+r} 300A${r} ${r} 0 0 0 60 ${300-r}" class="rd" style="stroke-width:84"/><path d="M${60+r+42} 300A${r+42} ${r+42} 0 0 0 60 ${300-r-42}" class="c1"/><path d="M${60+r-42} 300A${r-42} ${r-42} 0 0 0 60 ${300-r+42}" class="c1"/>`}</g><g transform="translate(${q}) rotate(${(-p*180/PI).toFixed(1)})"><rect x="-26" y="-62" width="52" height="124" rx="8" class="kar"/><rect x="-20" y="-54" width="40" height="108" rx="4" class="plate"/><rect x="-22" y="-60" width="44" height="7" rx="2" class="kwin"/></g>`+(s.ans?arr(...out(12),...out(-38),'f')+mk(...(o=>[o[0]-4,o[1]+24])(out(-46)),'正向力 {N}','lb f','end',15):'')+ball(...out(13),7,'b1')+T(...(o=>[o[0]+8,o[1]])(out(46)),'乘客','','start')+seg2(...out(20),...out(44),'gl thin')+T(16,290,'圓心在這一側','sm','start')}},
{id:'p3b',sec:'p3',s:'飛椅',title:'用三個步驟分析飛椅',
 guess:{say:'先猜，等一下用三個步驟找答案。',q:'遊樂園的飛椅，大人和小孩坐在同一圈。轉起來之後，誰的椅子張得比較開？',o:['大人，因為比較重','小孩，因為比較輕','一樣開'],a:2},
 cues:[
 {k:'a0',d:5,t:'飛椅轉起來，鏈條會張開一個角度。把它簡化成一條長 $\\ell$ 的繩子，掛著質量 $m$ 的物體，這種裝置稱為錐動擺。',b:'用三個步驟分析飛椅|H|'},
 {k:'R',d:6,t:'第一步，找圓。圓是水平的，圓心在懸掛點的正下方。所以半徑是這條水平的線，不是繩長。',b:'**找圓**：$R=\\ell\\sin\\theta$'},
 {k:'a',d:5,t:'第二步，畫力。只有兩個力，向下的重力，和沿著繩子的張力。',b:'**畫力**：重力 $mg$、張力 $T$'},
 {k:'a',d:5,t:'第三步，分方向列式。椅子沒有上下移動，所以鉛直方向合力為零。',b:'**分方向列式**$$T\\cos\\theta=mg$$'},
 {k:'a',d:5,t:'水平方向的合力，就是向心合力。',b:'$$T\\sin\\theta=\\frac{mv^2}{R}$$'},
 {k:'a',d:5,t:'兩式相除，張力和質量同時消掉。',b:'$$\\tan\\theta=\\frac{v^2}{gR}$$'},
 {k:'fast',d:7,t:'轉得愈快，$\\theta$ 愈大，椅子張得愈開。而且式子裡沒有質量，所以在同一圈，大人和小孩的椅子張開一樣的角度。',b:'式子裡沒有質量：大人和小孩張開**一樣的角度**。'}],
 tr:{init:{w:1},ctl:[{k:'w',n:'角速度 $\\omega$',min:1,max:2.8,step:.05,u:' rad/s'}],task:[
  {t:'任務一：慢慢加大角速度，找出椅子從什麼時候開始張開。',say:'慢慢拉，注意看鏈條。',ok:s=>s.w>=1.6,r:'轉太慢時，椅子直直垂著，張力和重力抵銷。超過大約 1.6 rad/s，椅子才開始張開。'},
  {t:'任務二：繼續加快，讓張力變成重量的 2 倍左右。',say:'看圖下方張力的倍數，拉到 2 倍附近。',ok:s=>Math.abs(.4*s.w*s.w-2)<.1,r:'由 $T\\cos\\theta=mg$，張力是重量的 2 倍時，$\\cos\\theta=\\frac{1}{2}$，$\\theta$ 大約是 60°。'}]},
 ck:{say:'這題用剛剛最後一個式子。',q:'飛椅的鏈條和鉛直線夾 45°，繞圈的半徑是 10 m，取 $g=10$ m/s²。椅子的速率是多少？',o:['1 m/s','10 m/s','100 m/s'],a:1,h:['1 是 $\\tan 45\\deg$ 的值，還要代進 $\\tan\\theta=\\frac{v^2}{gR}$。','','100 是 $v^2$，還要開根號。'],r:'$\\tan 45\\deg=1$，所以 $v^2=gR=100$，$v=10$ m/s。'},
 draw({st,k,u,t,dt,s}){const f=(w,p,ex)=>{const c=Math.min(1,10/(4*w*w)),S=Math.sin(Math.acos(c)),x=180+150*S,y=26+150*c;return sm('cone',{w,ph:p},'0 0 360 260',ex?seg2(180,y,x,y,'ln dkl')+ball(180,y,4,'dk')+mk(172,y+5,'圓心','tx','end',15)+mk((180+x)/2,y+20,'半徑 R','tx bd','middle',15)+mk((180+x)/2+14,(26+y)/2-12,'ℓ','tx bd','start',15):'')};
  if(k==='guess'){const w=2.05,c=10/(4*w*w),S=Math.sqrt(1-c*c),y=26+150*c,h=(p,z)=>{const X=180+150*S*Math.cos(p),Y=y+24*Math.sin(p);return seg2(180,26,X,Y,'gl')+`<g transform="translate(${X} ${Y}) scale(${z})"><rect x="-13" y="12" width="26" height="5" rx="2" class="b2"/><rect x="-7" y="-6" width="14" height="19" rx="5" class="b1"/>${ball(0,-13,7,'dk')}</g>`},p=t*w*.6;const A=h(p,1.5),B=h(p+PI,.95),P=`<rect x="174" y="26" width="12" height="222" class="pole"/>`,fr=Math.sin(p)>0;return{vb:'0 0 360 260',svg:`<rect x="20" y="248" width="320" height="4" class="dkf"/><ellipse cx="180" cy="${y}" rx="${150*S}" ry="24" class="ring"/>`+(fr?B+P+A:A+P+B)+'<path d="M120 26Q180 -6 240 26z" class="roof"/>'}}
  if(k==='a')return f(2.05,t*2.05);if(k==='R'||k==='a0'){const r=f(2.05,t*2.05,k==='R');return{...r,svg:strip(r.svg,'fr')}}if(k==='fast'){const w=mix(1.7,2.6,ez(u/6));return f(w,t*2.2)}
  if(k==='try'){s.p=(s.p||0)+dt*s.w;const c=Math.min(1,10/(4*s.w*s.w));return{...f(s.w,s.p),out:val([,'張開的角度 θ',Math.round(Math.acos(c)*180/PI)+'°'],['f','張力','重量的 '+(1/c).toFixed(1)+' 倍'])}}
  return{vb:'0 0 360 260',svg:`<rect x="20" y="248" width="320" height="4" class="dkf"/><path d="M100 26h160" class="gl"/>`+seg2(180,26,180,180)+seg2(180,26,310,156,'gl')+`<path d="M180 72A46 46 0 0 0 ${180+46*.707} ${26+46*.707}" class="gl thin"/>`+T(206,94,'45°','bd')+seg2(180,156,310,156,'ln dkl')+T(245,176,'R＝10 m')+ball(310,156,9,'b1')+(s.ans?ar([310,156],[-1,0],48,'r','')+net(310,156,250,156)+mk(306,200,'v＝10 m/s','lb v','middle',15):'')}}});
// 6-1 四、曲線運動的加速度
// 彎道：車子在位置 p，at 是切向加速度（正的是加速）、an 是法向加速度，單位都是像素
const curv=(p,o)=>{const c=[150,235],r=o.r||150,q=pt(c,r,p),T0=tan(p),d=T0.map(x=>-x),n=[-Math.cos(p),Math.sin(p)];// 順著圖由左往右走
 const at=[d[0]*(o.at||0),d[1]*(o.at||0)],an=[n[0]*(o.an||0),n[1]*(o.an||0)],e=[q[0]+at[0]+an[0],q[1]+at[1]+an[1]],P=x=>[q[0]+x[0],q[1]+x[1]];
 let g=`<path d="M${pt(c,r,PI*.93)}A${r} ${r} 0 0 1 ${pt(c,r,PI*.03)}" class="rd" style="stroke-width:34"/><path d="M${pt(c,r,PI*.93)}A${r} ${r} 0 0 1 ${pt(c,r,PI*.03)}" class="c2"/>`+ball(...c,3,'tx')+T(c[0],c[1]+20,'曲率圓的圓心','sm')+`<g transform="translate(${q}) rotate(${(Math.atan2(d[1],d[0])*180/PI).toFixed(1)})"><rect x="-17" y="-9" width="34" height="18" rx="5" class="kar"/><rect x="3" y="-7" width="6" height="14" rx="1.500" class="kwin"/><rect x="-13" y="-6" width="4" height="12" rx="1" class="kwin"/></g>`;
 if(o.at&&o.an)g+=seg2(...P(at),...e,'par')+seg2(...P(an),...e,'par');
 if(o.v)g+=arr(...q,q[0]+d[0]*o.v,q[1]+d[1]*o.v,'v')+mk(q[0]+d[0]*(o.v+14),q[1]+d[1]*(o.v+14)+5,'{v}','lb v','middle',15);
 const lb=(x,s,z=16)=>{const L=Math.hypot(...x)||1;return mk(q[0]+x[0]*(1+z/L),q[1]+x[1]*(1+z/L)+5,s,'lb a','middle',15)};
 if(o.at)g+=arr(...q,...P(at),'a')+(Math.abs(o.at)>20?lb(at,'{a|t}'):'');if(o.an)g+=arr(...q,...P(an),'a')+(o.an>20?lb(an,'{a|n}'):'');
 if(o.sum&&o.at&&o.an)g+=`<g style="stroke-width:5">${arr(...q,...e,'a')}</g>`+(o.an>20&&Math.abs(o.at)>10?lb([e[0]-q[0],e[1]-q[1]],'{a}'):'');
 return g};
LS.push({id:'p4a',sec:'p4',s:'轉彎又加速',title:'把加速度分成兩個方向',
 guess:{say:'這次車子同時做兩件事，先猜一下。',q:'汽車一邊轉彎、一邊踩油門加速。這時它的加速度朝哪個方向？',o:['指向彎道內側','朝正前方','介於前方和彎道內側之間'],a:2},
 cues:[
 {k:'road',d:5,t:'真實的路不會是完整的圓。但只要軌跡是曲線，速度的方向就在改變，所以一定有加速度。',b:'只要軌跡是曲線，就一定有加速度|H|'},
 {k:'fit',d:7,t:'把曲線切成很短的小段，每一小段都可以看成某個圓的一部分。最貼合的那個圓，它的半徑就叫曲率半徑。',b:'每一小段曲線，都像圓的一部分|H|<div class="qty"><div class="sym">$r$</div><div><p class="qn"><b>曲率半徑</b><span>單位：公尺（m）</span></p><p>曲線上某一點附近，最貼合的那個圓的半徑。彎得愈急，曲率半徑愈小。</p></div></div>'},
 {k:'fit',d:4,t:'急彎貼合的圓比較小，緩彎貼合的圓比較大。'},
 {k:'t',d:6,clr:1,t:'速度可以改變的只有兩件事，大小和方向。沿著切線的切向加速度管速率，和速度同方向就變快，反方向就變慢。',b:'把加速度分成兩個方向|H|<div class="qty"><div class="sym">$\\vec{a}_t$</div><div><p class="qn"><b>切向加速度</b><span>單位：公尺／秒²（m/s²）</span></p><p>沿著切線的加速度，也寫成 $a_{\\text{切}}$，管**速率**。和速度同方向就變快，反方向就變慢。</p></div></div>'},
 {k:'n',d:6,t:'垂直切線、指向彎道內側的法向加速度管方向。大小就是向心加速度的公式，只是半徑換成曲率半徑。',b:'<div class="qty"><div class="sym">$\\vec{a}_n$</div><div><p class="qn"><b>法向加速度</b><span>單位：公尺／秒²（m/s²）</span></p><p>垂直切線、指向彎道內側的加速度，也寫成 $a_{\\text{法}}$，管**方向**。大小就是向心加速度的公式，只是半徑換成曲率半徑。</p></div></div>$$a_n=\\frac{v^2}{r}$$'},
 {k:'sum',d:6,t:'兩個分量合起來才是總加速度。它們互相垂直，所以大小用畢氏定理求。',b:'$$a=\\sqrt{a_t^2+a_n^2}$$'},
 {k:'vary',d:6,clr:1,t:'軌跡是圓，但愈轉愈快，稱為變速率圓周運動。多了切向加速度，總加速度就偏向前方，不再指向圓心。',b:'變速率圓周運動|H|<div class="qty"><div class="sym">$\\alpha$</div><div><p class="qn"><b>角加速度</b><span>單位：弧度／秒²（rad/s²）</span></p><p>每秒角速度改變多少，$\\alpha=\\frac{\\Delta\\omega}{\\Delta t}$。等速圓周運動的 $\\omega$ 固定，所以 $\\alpha=0$。</p></div></div>'},
 {k:'vary',d:5,t:'速率等於 $R\\omega$，半徑不變，所以切向加速度等於半徑乘上角加速度。',b:'$$a_t=R\\alpha$$'}],
 tr:{init:{at:2,v:7},ctl:[{k:'at',n:'切向加速度 $a_t$',min:-6,max:6,step:1,u:' m/s²'},{k:'v',n:'這個瞬間的速率 $v$',min:0,max:12,step:1,u:' m/s'}],task:[
  {t:'任務一：讓車子一邊轉彎、一邊減速。',say:'減速時，切向加速度要和速度同方向還是反方向？',ok:s=>s.at<0&&s.v>0,r:'切向加速度和速度反方向，車子變慢。法向加速度還是指向彎道內側。'},
  {t:'任務二：曲率半徑是 16 m。讓法向加速度是 4 m/s²，總加速度的大小是 5 m/s²。',say:'先用速率調出法向加速度，再調切向加速度。',ok:s=>s.v===8&&Math.abs(s.at)===3,r:'$a_n=\\frac{8^2}{16}=4$，$a_t=3$，所以 $a=\\sqrt{3^2+4^2}=5$ m/s²。往前或往後 3，大小都一樣。'}]},
 ck:{say:'換成踩煞車，看你會不會用。',q:'汽車在圓環上踩煞車，愈走愈慢。它的加速度朝哪個方向？',o:['指向圓心','朝正後方','偏向後方，又偏向圓心'],a:2,h:['只指向圓心的話，速率不會改變。','只朝正後方的話，車子不會轉彎。'],r:'減速要有往後的切向加速度，轉彎要有指向圓心的法向加速度。兩個合起來，偏向後方，又偏向圓心。'},
 draw({st,k,u,t,dt,s}){const run=PI*.8-(t*.32%(PI*.62));
  if(k==='guess')return curv(run,{});
  if(k==='road'||k==='fit'){const vb='0 0 360 200',R='M12 24C40 40 50 60 50 98A42 42 0 0 0 134 98C134 84 142 74 154 90Q180 155.500 246 156Q308 156 348 112';
   if(k==='road')return{vb,svg:`<path d="${R}" class="rd" style="stroke-width:26"/><path d="${R}" class="c2"/>`+T(180,34,'俯視圖','sm')+(()=>{const A=t*.55%5;return A<5?road(A,R):''})()};
   const a=ez(u/2),b=ez((u-1.5)/2);return{vb,svg:`<path d="${R}" class="gl" style="stroke-width:4"/><g opacity="${a}"><circle cx="92" cy="98" r="42" class="ring"/>${seg2(92,98,62,127)+ball(92,98,3,'dk')+T(96,92,'r','bd','start')+T(92,168,'急彎：r 小')}</g><g opacity="${b}"><circle cx="246" cy="60" r="96" class="ring"/>${seg2(246,60,246,156)+ball(246,60,3,'dk')+T(254,110,'r','bd','start')+T(246,184,'緩彎：r 大')}</g>`}}
  if(k==='t')return curv(PI*.72-(u===99?.5:Math.min(u,6)/6*.9),{v:mix(50,96,u===99?.5:Math.min(1,u/6)),at:34})+T(385,24,'愈走愈快','bd','end');
  if(k==='n')return curv(run,{an:62,v:60});if(k==='sum')return curv(PI*.6,{at:52,an:62,sum:1});
  if(k==='vary'){const one=(x,f)=>{const c=[x,140],r=72;return`<circle cx="${x}" cy="140" r="72" class="ring"/>`+ball(...c,3,'dk')+[30,150,270].map((d,i)=>{const p=rad(d)+t*.0,q=pt(c,r,p),v=f?[26,36,48][i]:36,an=f?[15,25,38][i]:26,T0=tan(p),n=[-Math.cos(p),Math.sin(p)],a=f?18:0;return arr(...q,q[0]+T0[0]*v,q[1]+T0[1]*v,'v')+arr(...q,q[0]+n[0]*an+T0[0]*a,q[1]+n[1]*an+T0[1]*a,'a')+ball(...q,6,'b1')}).join('')};return one(105,0)+one(300,1)+T(105,254,'等速率')+T(300,254,'愈轉愈快')+mk(105,284,'藍色：速度 {v}','lb v','middle',15)+mk(300,284,'紅色：加速度 {a}','lb a','middle',15)}
  if(k==='try'){const an=s.v*s.v/16;return{svg:curv(PI*.6,{at:s.at*15,an:an*15,sum:1,v:0}),out:val(['a','法向加速度',+an.toFixed(2)+' m/s²'],['a','總加速度',+Math.hypot(an,s.at).toFixed(2)+' m/s²'])}}
  const c=[200,150],p=.9,q=pt(c,100,p),B=tan(p).map(x=>-x),n=[-Math.cos(p),Math.sin(p)];return ring(c,100)+O(c)+auto(c,100,p)+ar(q,tan(p),40,'v','{v}')+(s.ans?arr(...q,q[0]+B[0]*36,q[1]+B[1]*36,'a')+arr(...q,q[0]+n[0]*50,q[1]+n[1]*50,'a')+seg2(q[0]+B[0]*36,q[1]+B[1]*36,q[0]+B[0]*36+n[0]*50,q[1]+B[1]*36+n[1]*50,'par')+seg2(q[0]+n[0]*50,q[1]+n[1]*50,q[0]+B[0]*36+n[0]*50,q[1]+B[1]*36+n[1]*50,'par')+arr(...q,q[0]+B[0]*36+n[0]*50,q[1]+B[1]*36+n[1]*50,'a')+mk(q[0]+B[0]*36+n[0]*50-6,q[1]+B[1]*36+n[1]*50+18,'{a}','lb a','middle',15):'')}});
// 沿著一條路走的車：用瀏覽器算出路上的點
let rdEl;const road=(a,R)=>{if(!rdEl){rdEl=document.createElementNS('http://www.w3.org/2000/svg','path');rdEl.setAttribute('d',R)}const L=rdEl.getTotalLength(),x=a/5*L,p=rdEl.getPointAtLength(x),q=rdEl.getPointAtLength(Math.min(L,x+2)),z=rdEl.getPointAtLength(Math.max(0,x-2)),g=Math.atan2(q.y-z.y,q.x-z.x),d=[Math.cos(g),Math.sin(g)];return`<g transform="translate(${p.x} ${p.y}) rotate(${g*180/PI}) scale(.85)"><rect x="-13" y="-7.500" width="26" height="15" rx="4" class="kar"/><rect x="2" y="-5.500" width="5" height="11" rx="1.500" class="kwin"/></g>`+arr(p.x,p.y,p.x+d[0]*34,p.y+d[1]*34,'v')};
// 6-1 五、車輛轉彎。兩張圖都直接用講義的 bank、lean
const V0=Math.sqrt(600*Math.tan(rad(20))),bk=(q,v,m)=>{const g=SIMS.bank.draw({q,v,m}).svg,h=g.replace(/^(<text[^>]*>[^<]*<\/text>){2}/,'').replace(/<text[^>]*>太短的箭頭[^<]*<\/text>/,'');return{svg:h,vb:'0 62 360 300',out:/太短的箭頭/.test(g)?'<span>太短的箭頭已放大畫出，實際大小看數值</span>':''}},fsb=(q,v)=>{const a=v*v/60;return Math.round(100*(a*Math.cos(rad(q))-10*Math.sin(rad(q))))*10};
// 機車倒下的過程要一格一格算，換句或重播時從頭開始
const lw={};const mo=(id,q,v,u,dt,m='fa')=>{const S=SIMS.lean;if(lw.id!==id||u<lw.u||u===99){Object.assign(lw,{id,q,v,m,go:u!==99,ph:rad(q),w:0,t:0})}lw.u=u;lw.go=u>1.6&&u!==99;if(lw.go)S.step(lw,dt);const r=S.draw(lw);return{svg:r.svg,vb:'0 0 360 300'}};
LS.push(
{id:'p5a',sec:'p5',s:'汽車過彎',title:'水平路面和有傾斜角的斜面',
 guess:{say:'先猜。這題考你向心合力從哪裡來。',q:'彎道結了冰，完全沒有摩擦力。汽車有可能順利過彎嗎？',o:['不可能，一定會滑出去','有可能，只要路面有傾斜角，車速也剛好','有可能，只要車子夠重'],a:1},
 cues:[
 {k:'flat',d:6,t:'先看水平路面。重力和正向力都是鉛直的，互相抵銷。能指向圓心的，只有路面給輪胎的靜摩擦力。',b:'水平路面：靜摩擦力提供向心合力|H|'},
 {k:'flat2',d:6,t:'車速愈快，需要的靜摩擦力愈大。但靜摩擦力有上限，所以車速也有上限，超過就會往外側打滑。',b:'$$v\\le\\sqrt{\\mu_sgR}$$'},
 {k:'tilt',d:6,clr:1,t:'如果把彎道外側墊高，正向力就斜向內側，它的水平分量可以提供向心合力。先假設完全沒有摩擦力。',b:'有傾斜角的斜面：正向力提供向心合力|H|'},
 {k:'N',d:5,t:'車子沒有上下移動，所以鉛直方向，正向力的分量等於重力。',b:'鉛直方向：$N\\cos\\theta=mg$'},
 {k:'NF',d:5,t:'水平方向，正向力的分量就是向心合力，水平指向圓心。',b:'水平方向：$N\\sin\\theta=\\frac{mv^2}{R}$'},
 {k:'NF',d:6,t:'兩式相除。只要車速剛好符合這個式子，就算路面結冰也能過彎。這和飛椅的式子完全一樣。',b:'$$\\tan\\theta=\\frac{v^2}{gR}$$'},
 {k:'fast',d:6,clr:1,t:'真實的路面有摩擦力，車速不必剛好。比較快的時候，車子有往外側滑的傾向，靜摩擦力沿著路面往內側。',b:'車速太快或太慢|H|**比較快**：靜摩擦力沿著路面往**內側**，幫忙提供向心合力。'},
 {k:'slow',d:6,t:'比較慢的時候，車子有往內側滑的傾向，靜摩擦力沿著路面往外側，把車子撐住。',b:'**比較慢**：靜摩擦力沿著路面往**外側**，把車子撐住。'}],
 tr:{init:{q:20,v:22,m:'f'},ctl:[{k:'v',n:'車速 $v$',min:3,max:25,step:.2,u:' m/s',f:x=>x.toFixed(1)},{k:'q',n:'斜面的傾斜角 $\\theta$',min:0,max:30,step:1,u:'°'}],task:[
  {t:'任務一：傾斜角維持 20°。調車速，讓車子完全不需要靜摩擦力。',say:'看圖下方的靜摩擦力。往內側時太快，往外側時太慢。',ok:s=>s.q===20&&Math.abs(s.v-V0)<.12,r:'$v=\\sqrt{gR\\tan\\theta}$，大約 14.8 m/s。這時只靠正向力和重力，就剛好提供向心合力。'},
  {t:'任務二：把路面改成水平，看靜摩擦力要出多少力。',say:'把傾斜角拉到 0 度。',ok:s=>s.q===0,r:'水平路面上，正向力沒有指向圓心的分量，向心合力全部要由靜摩擦力提供。'}]},
 ck:{say:'換一輛車，看你會不會用。',q:'一條傾斜的彎道，小客車以 15 m/s 過彎時剛好不需要摩擦力。載滿貨的大卡車要用多少車速，才不需要摩擦力？',o:['比 15 m/s 慢','15 m/s','比 15 m/s 快'],a:1,h:['看看 $\\tan\\theta=\\frac{v^2}{gR}$，裡面有質量嗎？','','看看 $\\tan\\theta=\\frac{v^2}{gR}$，裡面有質量嗎？'],r:'質量在兩式相除時消掉了。傾斜角和半徑相同，不需要摩擦力的車速就相同。'},
 draw({st,k,u,t,s}){if(k==='guess')return bk(20,V0,'');if(k==='flat')return bk(0,15,'f');if(k==='flat2')return bk(0,mix(10,24,ez(u/5)),'f');
  if(k==='tilt'){const q=Math.round(20*ez((u-.5)/3.5)*4)/4;return bk(q,q?Math.sqrt(600*Math.tan(rad(q))):5,q>2?'f':'')}
  if(k==='N')return bk(20,V0,'f');if(k==='NF')return bk(20,V0,'fa');if(k==='fast')return bk(20,mix(V0,22,ez(u/3)),'f');if(k==='slow')return bk(20,mix(V0,8,ez(u/3)),'f');
  if(k==='try'){const f=fsb(s.q,s.v),z=s.q===20&&Math.abs(s.v-V0)<.12;return{...bk(s.q,z?V0:s.v,'f'),out:val(['f','靜摩擦力',z?'0 N':Math.abs(f)+' N，往'+(f>0?'內側':'外側')])}}
  return bk(20,V0,s.ans?'fa':'')}},
{id:'p5b',sec:'p5',s:'機車壓車',title:'機車為什麼要壓車',
 guess:{say:'看過機車過彎嗎？先猜原因。',q:'機車過彎時，騎士會把車身往內側傾斜。這是為什麼？',o:['讓車子變輕，比較好轉','讓路面給車子的力通過重心，車子才不會翻倒','讓輪胎不需要摩擦力'],a:1},
 cues:[
 {k:'f0',d:6,t:'從正前方看一輛正在過彎的機車。路面給輪胎兩個力，正向力和靜摩擦力，都作用在輪胎接觸路面的地方。',b:'機車為什麼要壓車|H|'},
 {k:'a0',d:6,t:'橘色的粗虛線是這兩個力的合力，黑點是人車整體的重心。車身直立時，合力從重心的內側通過。'},
 {k:'fall0',d:6,t:'合力沒有通過重心，車身就會開始轉動。看，往外側翻倒了。',b:'**傾斜角太小**，合力從重心的內側通過，車身往外側翻倒。'},
 {k:'fall1',d:6,t:'傾斜角太大也不行。合力從重心的外側通過，車身會往內側傾倒。',b:'**傾斜角太大**，合力從重心的外側通過，車身往內側傾倒。'},
 {k:'ok',d:6,t:'傾斜角剛好時，合力通過重心，車身不會轉動。這個角度的正切，等於靜摩擦力除以正向力。',b:'$$\\tan\\theta=\\frac{f_s}{N}=\\frac{v^2}{gR}$$'},
 {k:'fast',d:6,t:'車速愈快，需要的傾斜角愈大。不過靜摩擦力有上限，所以傾斜角也有上限，超過這個上限，輪胎會先打滑。',b:'傾斜角的上限：$\\tan\\theta\\le\\mu_s$'}],
 tr:{init:{q:5,v:12,m:'fa',ph:rad(5)},on(k,s){if(k!=='go')s.go=false;s.ph=rad(s.q);s.w=s.t=0},ctl:[{k:'q',n:'車身的傾斜角 $\\theta$',min:0,max:45,step:1,u:'°'},{k:'v',n:'車速 $v$',min:8,max:16,step:1,u:' m/s'},{btn:1,k:'go',n:'看看會不會傾倒',n2:'再試一次'}],task:[
  {t:'任務一：車速 12 m/s。找出不會傾倒的傾斜角，再按按鈕確認。',say:'讓橘色的合力剛好通過重心。',ok:s=>s.v===12&&s.go&&s.t>1&&Math.abs(s.q-Math.atan(s.v*s.v/300)*180/PI)<.6,r:'傾斜角大約 26°，兩力的合力通過重心，車身就不會轉動。'},
  {t:'任務二：把車速提高到 16 m/s，再找一次。',say:'車速變快，傾斜角要變大還是變小？',ok:s=>s.v===16&&s.go&&s.t>1&&Math.abs(s.q-Math.atan(s.v*s.v/300)*180/PI)<.6,r:'車速愈快，需要的傾斜角愈大。這次大約是 40°。'}]},
 ck:{say:'最後一題，想一想式子裡的平方。',q:'同一個彎道，機車的車速變成 2 倍。不會翻倒的傾斜角，它的 $\\tan\\theta$ 要變成幾倍？',o:['一樣','2 倍','4 倍'],a:2,h:['車速變快，需要的向心合力變大，傾斜角會一樣嗎？','看看 $\\tan\\theta=\\frac{v^2}{gR}$，速率有沒有平方？'],r:'$\\tan\\theta=\\frac{v^2}{gR}$，速率有平方，所以變成 4 倍。車速太快時需要的傾斜角很大，靜摩擦力可能不夠，所以進彎道前要先減速。'},
 draw({st,k,u,t,dt,s}){const P={guess:[26,12,''],f0:[0,12,'f'],a0:[0,12,'fa']}[k];if(P)return mo(k,...P.slice(0,2),99,0,P[2]);
  if(k==='fall0')return mo(k,0,12,u,dt);if(k==='fall1')return mo(k,45,12,u,dt);if(k==='ok')return mo(k,26,12,99,0);
  if(k==='fast'){const v=mix(12,16,ez(u/4)),q=Math.atan(v*v/300)*180/PI;return mo('fast'+v,q,v,99,0)}
  if(k==='try'){if(s.go)SIMS.lean.step(s,dt);return{svg:SIMS.lean.draw(s).svg,vb:'0 0 360 300'}}
  return mo('ck'+(s.ans||0),s.ans?40:26,s.ans?16:12,99,0,s.ans?'fa':'')}});
// 6-2 一、什麼是簡諧運動。式子和箭頭的顏色：位移綠、速度藍、加速度紅、力紫
// 水平彈簧：x 是位移（像素），v、a、f、R 要不要畫
const hsp=(x,o={})=>{const O=215,b=190,X=O+x,ph=o.ph||0,A=o.A||105,dn=[-A,0,A].map(d=>seg2(O+d,100,O+d,204)).join('');
 return`<rect x="14" y="${b-62}" width="12" height="62" class="dkf"/><rect x="14" y="${b}" width="372" height="5" class="dkf"/>`+(o.ends?dn:seg2(O,100,O,204))+spr(26,X-23,b-23)+`<rect x="${X-23}" y="${b-46}" width="46" height="46" rx="4" class="b1"/>`+T(O,224,'平衡點 O')+(o.ends?T(O-A,224,'端點')+T(O+A,224,'端點'):'')
 +(o.x&&Math.abs(x)>4?arr(O,246,X,246,'x')+seg2(X,200,X,250)+lab(X+(x>0?8:-8),251,'位移 {x}','x',x>0?'start':'end'):'')
 +(o.f&&Math.abs(x)>4?arr(X,120,X-x*.8,120,'f')+lab(X-x*.8-(x>0?8:-8),125,o.f,'f',x>0?'end':'start'):'')
 +(o.v!=null&&Math.abs(o.v)>3?arr(X,86,X+o.v,86,'v')+lab(X+o.v+(o.v>0?8:-8),91,'{v}','v',o.v>0?'start':'end'):'')
 +(o.a&&Math.abs(x)>4?arr(X,120,X-x*.75,120,'a')+lab(X-x*.75-(x>0?8:-8),125,'{a}','a',x>0?'end':'start'):'')};
LS.push({id:'q1a',sec:'q1',s:'拉回中間的力',title:'簡諧運動的條件',
 guess:{say:'上課前先猜。這題很多人會和速度搞混。',q:'彈簧拉著物體，在光滑的水平面上來回。物體經過正中間時速度最快，這時它受到的合力呢？',o:['最大','剛好是零','和兩端一樣大'],a:1},
 cues:[
 {k:'rest',d:5,t:'彈簧保持原長時，物體不受水平力，可以靜止不動。這個位置稱為平衡點。',b:'從彈簧開始|H|'},
 {k:'pull',d:5,t:'把物體往右拉開。從平衡點指向物體的箭頭，就是位移。',b:'<div class="qty"><div class="sym">$\\vec{x}$</div><div><p class="qn"><b>位移</b><span>單位：公尺（m）</span></p><p>物體相對於**平衡點**的位置，從平衡點指向物體。在直線上用 $x$ 的正負表示方向，通常取向右為正。</p></div></div>'},
 {k:'osc',d:6,t:'放手之後，物體來回不停。最遠的兩個位置稱為端點，離平衡點最遠的距離叫振幅。',b:'<div class="qty"><div class="sym">$R$</div><div><p class="qn"><b>振幅</b><span>單位：公尺（m）</span></p><p>離平衡點最遠的距離，也就是位移的最大量值。這裡用和圓半徑相同的符號，下一小節就會知道原因。</p></div></div>'},
 {k:'F',d:7,clr:1,t:'看彈力的方向。物體在右邊，彈力向左。物體在左邊，彈力向右。大小和位移成正比，方向永遠和位移相反。',b:'簡諧運動的條件|H|$$\\vec{F}=-k\\vec{x}$$'},
 {k:'F',d:6,t:'這種總是把物體拉回平衡點的力，稱為回復力。合力能寫成這個形式，它的運動就是簡諧運動。',b:'總是把物體拉回平衡點的力，稱為**回復力**。合力能寫成 $\\vec{F}=-k\\vec{x}$，就是**簡諧運動**。'},
 {k:'a',d:6,clr:1,t:'除以質量，就是加速度。加速度也和位移成正比、方向相反，離平衡點愈遠，加速度愈大。',b:'哪裡最快，哪裡加速度最大|H|$$\\vec{a}=-\\frac{k}{m}\\vec{x}$$'},
 {k:'end',d:5,t:'在端點，速率是零，但是受力最大，加速度也最大。',b:'**端點**：速率是零，加速度最大'},
 {k:'mid',d:6,t:'愈靠近平衡點，速率愈快。到了平衡點，力剛好是零，加速度是零，速率達到最大。',b:'**平衡點**：速率最大，加速度是零'}],
 tr:{init:{x:6,k:100},ctl:[{k:'x',n:'位移 $x$',min:-10,max:10,step:.5,u:' cm'},{k:'k',n:'彈性常數 $k$',min:50,max:200,step:10,u:' N/m'}],task:[
  {t:'任務一：彈性常數維持 100 N/m。讓彈力向右，大小是 8 N。',say:'彈力要向右，物體應該在平衡點的哪一邊？',ok:s=>s.k===100&&s.x===-8,r:'物體在左邊 8 cm，彈力就向右。$F=kx=100\\times 0.08=8$ N。'},
  {t:'任務二：物體留在原地，把彈性常數加倍，看下面的直線怎麼變。',say:'只動彈性常數就好。',ok:s=>s.k===200&&s.x===-8,r:'直線變陡，同樣的位移，彈力變成 2 倍。彈簧愈硬，拉回平衡點的力愈大。'}]},
 ck:{say:'換一個情境，抓住簡諧運動的條件。',q:'物體在直線上運動，$\\vec{x}$ 是它相對於平衡點的位移。下面哪一種合力，會讓它作簡諧運動？',o:['$\\vec{F}=5\\vec{x}$','$\\vec{F}=-5\\vec{x}$','大小固定 5 N，永遠指向平衡點'],a:1,h:['少了負號，力和位移同方向，會把物體愈推愈遠。','','方向對了。但是離平衡點愈遠，力有沒有愈大？'],r:'簡諧運動的合力要和位移成正比、方向相反。常數不一定要是彈性常數，只要是正的就可以。'},
 draw({st,k,u,t,s}){const p=t*1.7,x=105*Math.cos(p);
  if(k==='guess')return hsp(x);if(k==='rest')return hsp(0);if(k==='pull')return hsp(105*ez(u/2.5),{x:1});if(k==='osc')return hsp(105*Math.cos(u===99?.8:Math.max(0,u-.8)*1.7),{ends:1,x:1})+arr(270,274,215,274,'dkl')+arr(265,274,320,274,'dkl')+T(267,294,'振幅 R','bd');
  if(k==='F')return hsp(x,{x:1,f:'彈力 {F}'});if(k==='a')return hsp(x,{x:1,a:1});if(k==='end')return hsp(105,{ends:1,a:1,v:0})+lab(322,91,'速率是零','v','middle');
  if(k==='mid'){const q=u===99?PI/2:Math.min(PI/2,.25+u*.42);return hsp(105*Math.cos(q),{ends:1,a:1,v:-78*Math.sin(q)})+(q===PI/2?T(215,125,'加速度是零','ca'):'')}
  if(k==='try'){const F=-s.k*s.x/100;return{...sm('fkx',s),out:val(['x','位移',(s.x<0?'向左 ':s.x>0?'向右 ':'')+Math.abs(s.x)+' cm'],['f','彈力',(F<0?'向左 ':F>0?'向右 ':'')+Math.abs(F).toFixed(1)+' N'])}}
  const X=s.ans?90*Math.cos(t*1.7):90;return seg2(40,170,360,170,'gl')+seg2(200,130,200,196)+T(200,218,'平衡點 O')+ball(200+X,170,13,'b1')+(Math.abs(X)>4?arr(200,240,200+X,240,'x')+lab(200+X+(X>0?8:-8),245,'{x}','x',X>0?'start':'end'):'')+(s.ans&&Math.abs(X)>4?arr(200+X,130,200+X*.2,130,'f')+lab(200+X*.2-(X>0?8:-8),135,'{F}','f',X>0?'end':'start'):'')}});
// 6-2 二、用參考圓看簡諧運動
const rf=(m,p)=>sm('ref',{m,ph:p,deg:0}),sh=(m,p)=>sm('shm',{m,ph:p,deg:0});
// 參考圓和影子：從 a 轉到 b（度），wed 塗出轉過的角度
const half=(a,b,o={})=>{const c=[200,130],R=108,q=rad(b),p=pt(c,R,q),X=v=>200+R*v,y=262,m=rad((a+b)/2),W=(i,s)=>seg2(X(i),y-7,X(i),y+7,'gl')+T(X(i),y+26,s);
 return`<circle cx="200" cy="130" r="108" class="ring"/>`+(b>a?pie(c,R,rad(a),q,'wed2')+arc(c,R,rad(a),q,'trail b1'):'')+seg2(X(-1)-16,y,X(1)+16,y,'gl')+W(-1,'−R')+W(-.5,'−R/2')+W(0,'平衡點')+W(.5,'R/2')+W(1,'+R')+(o.g||[]).map(d=>seg2(...pt(c,R,rad(d)),X(Math.cos(rad(d))),y)+seg2(...c,...pt(c,R,rad(d)),'gl thin')).join('')+seg2(...c,...p,'gl thin')+seg2(...p,p[0],y)+(b>a+8?T(c[0]+50*Math.cos(m),c[1]-50*Math.sin(m)+5,Math.round(b-a)+'°','bd'):'')+(b>a?`<line x1="${X(Math.cos(rad(a)))}" y1="${y}" x2="${p[0]}" y2="${y}" class="ln x" style="stroke-width:7;opacity:.6"/>`:'')+ball(...c,3.5,'dk')+ball(...p,9,'b1')+ball(p[0],y,8,'b1')};
LS.push(
{id:'q2a',sec:'q2',s:'圓周運動的影子',title:'簡諧運動是等速圓周運動的影子',
 guess:{say:'先在腦中想像影子怎麼動。',q:'小球沿著直立的圓等速率轉動，陽光從正上方照下來。地上的影子怎麼移動？',o:['繞著圓轉','來回移動，而且一直一樣快','來回移動，中間快、兩端慢'],a:2},
 cues:[
 {k:'x',d:6,t:'小球一直繞圈，影子在一條直線上來回。注意影子，中間走得快，兩端走得慢。',b:'圓周運動的影子|H|'},
 {k:'x',d:6,t:'這個用來幫忙的圓，稱為參考圓。它的半徑就是影子的振幅。小球轉一圈，影子剛好來回一次，週期也相同。',b:'**參考圓**的半徑，就是影子的振幅 $R$。小球轉一圈，影子來回一次。'},
 {k:'x',d:5,t:'小球的角速度，在簡諧運動裡換個名字，叫角頻率。',b:'<div class="qty"><div class="sym">$\\omega$</div><div><p class="qn"><b>角頻率</b><span>單位：弧度／秒（rad/s）</span></p><p>參考圓上小球的角速度。影子沒有在轉，所以在簡諧運動裡換個名字，叫角頻率。一樣有 $\\omega=\\frac{2\\pi}{T}=2\\pi f$。</p></div></div>'},
 {k:'x',d:6,clr:1,t:'設小球從最右端出發，經過時間 $t$，轉過的角度是 $\\omega t$。半徑的水平分量，就是影子的位移。',v:'設小球從最右端出發，經過時間 T，轉過的角度是 omega T。半徑的水平分量，就是影子的位移。',b:'位置、速度、加速度|H|$$\\vec{x}=R\\cos\\omega t$$'},
 {k:'v',d:6,t:'小球的速度沿著切線，大小是 $R\\omega$。把它投影到水平方向，就是影子的速度。剛出發時往左，所以有負號。',b:'$$\\vec{v}_x=-R\\omega\\sin\\omega t$$'},
 {k:'a',d:6,t:'小球的向心加速度指向圓心，大小是 $R\\omega^2$。它的水平分量，就是影子的加速度。',b:'$$\\vec{a}_x=-R\\omega^2\\cos\\omega t=-\\omega^2\\vec{x}$$'},
 {k:'xa',d:6,t:'看綠色和紅色的箭頭，加速度和位移成正比、方向相反，正好符合簡諧運動的條件。所以影子確實是簡諧運動。',b:'$\\vec{a}=-\\omega^2\\vec{x}$，符合簡諧運動的條件。'},
 {k:'xv',d:5,clr:1,t:'正弦和餘弦最大是 1。所以速率在平衡點最大，加速度在端點最大。',b:'最大值和任意位置的速率|H|$$v_{\\text{max}}=R\\omega\\qquad a_{\\text{max}}=R\\omega^2$$'}],
 tr:{init:{m:'xv',deg:40},on(k,s){s.ph=rad(s.deg)},ctl:[{k:'deg',n:'轉過的角度 $\\omega t$',min:0,max:360,step:5,u:'°'}],task:[
  {t:'任務一：轉動小球，讓下面的物體速度向左，而且最大。',say:'看藍色箭頭。物體在哪裡最快？',ok:s=>s.deg===90,r:'小球轉到最上面時，速度完全是水平的。這時物體在平衡點，速率是 $R\\omega$。'},
  {t:'任務二：換看加速度。讓物體的加速度向右，而且最大。',set:{m:'xa'},say:'加速度和位移方向相反。加速度要向右，物體在哪一邊？',ok:s=>s.deg===180,r:'物體在左端點，位移向左，加速度向右，大小是 $R\\omega^2$。'}]},
 ck:{say:'最後一題，看清楚哪一個量有平方。',q:'兩個物體作簡諧運動，振幅相同，乙的角頻率是甲的 2 倍。乙的最大加速度是甲的幾倍？',o:['1 倍','2 倍','4 倍'],a:2,h:['看看 $a_{\\text{max}}=R\\omega^2$，角頻率變大，加速度會不變嗎？','2 倍的是最大速率。加速度的式子裡，$\\omega$ 有沒有平方？'],r:'$a_{\\text{max}}=R\\omega^2$，振幅相同，角頻率 2 倍，最大加速度就是 4 倍。'},
 draw({st,k,u,t,s}){const p=.3+t*1.15;if(k==='guess'){const c=[200,130],q=pt(c,96,t*1.15);return`<circle cx="200" cy="130" r="96" class="ring"/>`+[...Array(9)].map((_,i)=>arr(96+i*26,6,96+i*26,28,'dkl')).join('')+T(330,24,'平行光','sm','start')+seg2(60,262,340,262,'gl')+ball(...c,3,'dk')+ball(...q,10,'b1')+T(200,286,'地面（影子在哪裡？）')}
  if(k==='x'||k==='v'||k==='a')return rf(k,p);if(k==='xa'||k==='xv')return sh(k,p);
  if(k==='try'){if(s.ph==null)s.ph=rad(s.deg);const q=s.ph,z=x=>(Math.abs(x)<.005?0:x).toFixed(2).replace('-','−');return{...sh(s.m,q),out:val(['x','位移 x',z(Math.cos(q))+' R'],s.m==='xv'?['v','速度 v<sub>x</sub>',z(-Math.sin(q))+' Rω']:['a','加速度 a<sub>x</sub>',z(-Math.cos(q))+' Rω²'])}}
  const one=(y,w,n)=>seg2(80,y,320,y,'gl')+[80,200,320].map(x=>seg2(x,y-12,x,y+12)).join('')+ball(200+120*Math.cos(t*w),y,13,'b1')+T(36,y+5,n,'bd');return one(90,1.1,'甲')+one(210,2.2,'乙')+T(80,128,'−R','sm')+T(320,128,'+R','sm')+T(80,248,'−R','sm')+T(320,248,'+R','sm')}},
{id:'q2b',sec:'q2',s:'算時間',title:'算時間：把距離換成角度',
 guess:{say:'兩段距離一樣長，時間呢？',q:'物體作簡諧運動，從端點走到一半（$\\frac{R}{2}$），再從 $\\frac{R}{2}$ 走到平衡點。哪一段花的時間比較久？',o:['一樣久，因為距離相同','靠近端點那一段','靠近平衡點那一段'],a:1},
 cues:[
 {k:'run',d:5,t:'影子時快時慢，不能直接用距離除以速率。',b:'算時間：把距離換成角度|H|'},
 {k:'run',d:6,t:'但是圓上的小球是等速率的。所以只要看小球轉了幾度，就知道花了多少時間。',b:'$$t=\\frac{\\Delta\\theta}{360\\deg}\\times T$$'},
 {k:'s1',d:7,t:'從端點走到 $\\frac{R}{2}$。因為 60 度的餘弦是二分之一，小球轉了 60 度，是六分之一圈，要花六分之一個週期。',v:'從端點走到二分之 R。因為六十度的餘弦是二分之一，小球轉了六十度，是六分之一圈，要花六分之一個週期。',b:'端點到 $\\frac{R}{2}$：轉 $60\\deg$，花 $\\frac{T}{6}$'},
 {k:'s2',d:6,t:'再從 $\\frac{R}{2}$ 走到平衡點，小球只轉 30 度，只要十二分之一個週期。',v:'再從二分之 R 走到平衡點，小球只轉三十度，只要十二分之一個週期。',b:'$\\frac{R}{2}$ 到平衡點：轉 $30\\deg$，花 $\\frac{T}{12}$'},
 {k:'cmp',d:6,t:'同樣的距離，靠近端點那一段，花了兩倍的時間。因為物體在端點附近走得慢。',b:'同樣的距離，靠近端點那一段花了**兩倍**的時間。'}],
 tr:{init:{d:0},ctl:[{k:'d',n:'小球轉過的角度 $\\Delta\\theta$',min:0,max:360,step:5,u:'°'}],task:[
  {t:'任務一：從右端點出發，讓物體第一次到達平衡點。花了多少時間？',say:'拉動角度，看圖下方的時間。',ok:s=>s.d===90,r:'小球轉 90°，是四分之一圈，花了 $\\frac{T}{4}$。'},
  {t:'任務二：繼續走，讓物體第一次到達 $-\\frac{R}{2}$。',say:'從平衡點再走一小段，小球要再轉幾度？',ok:s=>s.d===120,r:'小球一共轉 120°，花了 $\\frac{T}{3}$。比剛才多 30°，也就是多 $\\frac{T}{12}$。'}]},
 ck:{say:'換一個情境，記得先畫參考圓。',q:'物體作簡諧運動，週期 6.0 s。它從平衡點走到 $\\frac{R}{2}$，最短要多少時間？',o:['0.50 s','0.75 s','1.0 s'],a:0,h:['','0.75 s 是把四分之一個週期直接對半分。但是物體不是等速率。','1.0 s 是六分之一個週期，那是從端點走到 $\\frac{R}{2}$ 的時間。'],r:'從平衡點走到 $\\frac{R}{2}$，小球轉 30°，花 $\\frac{T}{12}=0.50$ s。'},
 draw({st,k,u,t,s}){if(k==='guess')return seg2(60,150,340,150,'gl')+[[80,'端點'],[140,'−R/2'],[200,'平衡點'],[260,'R/2'],[320,'端點']].map(([x,n])=>seg2(x,136,x,164)+T(x,190,n)).join('')+ball(200+120*Math.cos(t*1.2),150,13,'b1')+arr(318,105,264,105,'dkl')+arr(258,105,204,105,'dkl')+T(291,92,'第一段')+T(231,92,'第二段');
  if(k==='run')return half(0,t*50%360,{});if(k==='s1')return half(0,60*Math.min(1,u/3),{});if(k==='s2')return half(60,60+30*Math.min(1,u/1.5),{});
  if(k==='cmp'){const x=u===99?90:Math.min(90,u*20);return half(0,x,{g:[60]})+(x>=60?T(338,90,'60°，T/6','bd'):'')+(x>=90?T(262,18,'30°，T/12','bd','start'):'')}
  if(k==='try')return{svg:half(0,s.d,{}),out:val(['x','位移 x',(Math.abs(Math.cos(rad(s.d)))<.005?0:Math.cos(rad(s.d))).toFixed(2).replace('-','−')+' R'],[,'經過的時間',(s.d/360).toFixed(3)+' T'])};
  return half(s.ans?60:0,s.ans?90:0,s.ans?{g:[60]}:{}).replace(/$/,'')+T(385,24,'週期 6.0 s','bd','end')}});
// 6-2 三、彈簧的週期：上下兩組彈簧同時放手，比較快慢
const pair=(A,B,t,la,lb)=>{const g=(o,y,n)=>`<g transform="translate(0 ${y})">${SIMS.spring.draw({...o,ph:Math.sqrt(o.k/o.m)*t}).svg}${T(352,18,n,'bd','end')}${T(352,36,'週期 '+(2*PI*Math.sqrt(o.m/o.k)).toFixed(2)+' s','','end')}</g>`;return{svg:g(A,0,la)+g(B,138,lb),vb:'0 0 360 272'}};
LS.push({id:'q3a',sec:'q3',s:'誰會改變週期',title:'彈簧的週期',
 guess:{say:'先猜，等一下看動畫就知道。',q:'同一條彈簧、同一個物體，把振幅拉開成 2 倍再放手。來回一次的時間會怎麼變？',o:['變成 2 倍，因為路程比較長','不變','變成一半，因為跑得比較快'],a:1},
 cues:[
 {k:'one',d:6,t:'同一個合力有兩種寫法。由彈簧來看，合力等於負 $kx$。由簡諧運動來看，合力等於負 $m\\omega^2x$。',v:'同一個合力有兩種寫法。由彈簧來看，合力等於負 K X。由簡諧運動來看，合力等於負 M，omega 平方，X。',b:'推導|H|$\\vec{F}=-k\\vec{x}$，而且 $\\vec{F}=m\\vec{a}=-m\\omega^2\\vec{x}$'},
 {k:'one',d:5,t:'兩者相等，就得到角頻率。',b:'$$k=m\\omega^2$$$$\\omega=\\sqrt{\\frac{k}{m}}$$'},
 {k:'one',d:5,t:'週期等於 2π 除以角頻率，所以彈簧來回一次的時間是這樣。',v:'週期等於兩拍除以角頻率，所以彈簧來回一次的時間，是兩拍，乘上根號 K 分之 M。',b:'$$T=2\\pi\\sqrt{\\frac{m}{k}}$$'},
 {k:'R',d:8,clr:1,t:'看上下兩組。振幅 2 倍，但是同時到達。拉得愈開，路程愈長，但力也愈大、跑得愈快，剛好抵銷。',b:'這個式子在說什麼|H|**週期和振幅無關**：式子裡沒有 $R$。'},
 {k:'m',d:7,t:'質量變成 4 倍，週期變成 2 倍。東西愈重，愈不容易加速。',b:'**質量愈大，週期愈長**：東西愈重，愈不容易加速。'},
 {k:'k',d:7,t:'彈性常數變成 4 倍，週期只剩一半。彈簧愈硬，拉得愈急，來回愈快。',b:'**彈簧愈硬（$k$ 愈大），週期愈短**：拉得愈急，來回愈快。'},
 {k:'g',d:6,t:'式子裡也沒有重力加速度。把整組裝置搬到月球，週期也不變。',b:'**週期和重力無關**：搬到月球，週期也不變。'}],
 tr:{init:{m:1,k:25,R:15},ctl:[{k:'m',n:'物體質量 $m$',min:.5,max:4,step:.5,u:' kg'},{k:'k',n:'彈性常數 $k$',min:10,max:100,step:5,u:' N/m'},{k:'R',n:'振幅 $R$',min:5,max:20,step:1,u:' cm'}],task:[
  {t:'任務一：彈性常數維持 25 N/m，讓週期變成原來的 2 倍。',say:'現在的週期是 1.26 秒。先試振幅，再試質量。',ok:s=>s.k===25&&s.m===4,r:'質量在根號裡，要變成 4 倍，週期才會變成 2 倍。改振幅，週期完全不變。'},
  {t:'任務二：質量維持 4 kg，再讓週期回到 1.26 s。',say:'這次只剩彈性常數可以用了。',ok:s=>s.k===100&&s.m===4,r:'彈性常數也變成 4 倍，$\\frac{m}{k}$ 就和原來一樣，週期也就一樣。'}]},
 ck:{say:'換到太空站，想想週期和什麼有關。',q:'太空站裡不能用體重計，太空人改坐在接著彈簧的椅子上，量椅子來回一次的時間。如果太空人的質量增加了，週期會怎麼變？',o:['變長','不變，因為在太空站裡感覺不到重量','變短'],a:0,h:['','週期的式子裡沒有重力，但是有質量。質量在太空站裡會消失嗎？','質量愈大，愈容易加速還是愈不容易加速？'],r:'$T=2\\pi\\sqrt{\\frac{m}{k}}$，質量愈大，週期愈長。和重力無關，所以在太空站裡也能用週期算出質量。'},
 draw({st,k,u,t,dt,s}){const S=(m,k,R)=>({m,k,R}),z=t*.75;
  if(k==='guess')return{svg:SIMS.spring.draw({m:1,k:25,R:15,ph:t*3}).svg,vb:'0 -40 360 230'};
  if(k==='one')return{svg:SIMS.spring.draw({m:1,k:25,R:15,ph:t*3}).svg,vb:'0 -40 360 230'};
  if(k==='R')return pair(S(1,25,12),S(1,25,24),z,'振幅 12 cm','振幅 24 cm');if(k==='m')return pair(S(1,25,15),S(4,25,15),z,'質量 1 kg','質量 4 kg');if(k==='k')return pair(S(1,25,15),S(1,100,15),z,'k＝25 N/m','k＝100 N/m');if(k==='g')return pair(S(1,25,15),S(1,25,15),z,'地球','月球');
  if(k==='try'){s.ph=(s.ph||0)+dt*Math.sqrt(s.k/s.m);return{svg:SIMS.spring.draw(s).svg,vb:'0 -20 360 190',out:val([,'週期 T',(2*PI*Math.sqrt(s.m/s.k)).toFixed(2)+' s'])}}
  const x=190+50*Math.cos(t*(s.ans?1.3:1.8));return`<rect x="14" y="80" width="12" height="150" class="dkf"/>`+spr(26,x-34,206)+`<rect x="${x-34}" y="190" width="78" height="12" rx="4" class="dkf"/><rect x="${x-34}" y="120" width="10" height="76" rx="4" class="dkf"/><rect x="${x-20}" y="128" width="34" height="60" rx="12" class="plate"/><rect x="${x-14}" y="172" width="62" height="18" rx="9" class="plate"/>`+`<circle cx="${x-2}" cy="106" r="24" class="plate"/><rect x="${x-10}" y="94" width="28" height="22" rx="9" class="dkf"/>`+T(200,40,'太空站裡','bd')+T(200,262,'椅子只能左右來回','sm')}});
// 6-2 四、小角度單擺的週期
// 單擺的力圖：q 是擺角，o.f 真正的力、o.c 重力的分量、o.t 標出回復力
const bob=(q,o={})=>{const p=[200,18],L=o.L||158,W=o.W||88,S=Math.sin(q),C=Math.cos(q),b=[200+L*S,18+L*C],sd=q<0?-1:1,h=[b[0]-S*C*W,b[1]+S*S*W],c=[b[0]+S*C*W,b[1]+C*C*W],w=[b[0],b[1]+W],an=q<0?'end':'start',na=q<0?'start':'end',big=Math.abs(q)>.1;
 return`<rect x="150" y="10" width="100" height="8" class="roof"/>`+`<path d="M${200-L*Math.sin(.75)} ${18+L*Math.cos(.75)}A${L} ${L} 0 0 0 ${200+L*Math.sin(.75)} ${18+L*Math.cos(.75)}" class="ring"/>`+seg2(200,18,200,18+L)+seg2(...p,...b,'gl')+(big?`<path d="M200 66A48 48 0 0 ${q>0?0:1} ${200+48*S} ${18+48*C}" class="gl thin"/>`+T(200+66*Math.sin(q/2),18+66*Math.cos(q/2)+5,'θ'):'')+(o.l?mk(b[0]*.45+110+16*sd,b[1]*.45+4,'擺長 ℓ','tx bd',an,15):'')
 +(o.c?(big?seg2(...h,...w,'par')+seg2(...c,...w,'par'):'')+arr(...b,...c,'fc')+T(c[0]+8*sd,c[1]-2,'mg cosθ','cfc',an)+(big?arr(...b,...h,'fc')+T(h[0]-6*sd,h[1]+16,'mg sinθ','cfc'+(o.t?' bd':''),na):''):'')
 +(o.t&&big?T(h[0]-6*sd,h[1]+34,'（回復力）','cfc bd',na):'')
 +(o.f?arr(...b,...w,'f')+lab(w[0]-(big?6*sd:0),w[1]+18,'重力 {mg}','f','middle')+arr(...b,b[0]-S*C*W,b[1]-C*C*W,'f')+lab(b[0]-S*C*W+9*sd,b[1]-C*C*W+14,'張力 {T}','f',an):'')+ball(...b,11,'b1')+ball(...p,4,'dk')};
const pen=(x,y,L,q,r,c='b1')=>seg2(x-22,y,x+22,y,'gl')+seg2(x,y,x,y+L)+seg2(x,y,x+L*Math.sin(q),y+L*Math.cos(q),'gl')+ball(x+L*Math.sin(q),y+L*Math.cos(q),r,c);
LS.push(
{id:'q4a',sec:'q4',s:'單擺的回復力',title:'小角度單擺為什麼是簡諧運動',
 guess:{say:'先猜，再用力圖來對答案。',q:'單擺的擺錘偏到旁邊，放手後會盪回最低點。真正把它拉回來的是什麼？',o:['繩子的張力','重力沿著切線方向的分量','整個重力'],a:1},
 cues:[
 {k:'run',d:5,t:'一條輕繩掛著一個小擺錘，就是單擺。懸掛點到擺錘重心的距離，稱為擺長。',b:'<div class="qty"><div class="sym">$\\ell$</div><div><p class="qn"><b>擺長</b><span>單位：公尺（m）</span></p><p>懸掛點到擺錘重心的距離，不是只有繩子的長度。</p></div></div>'},
 {k:'big',d:7,t:'單擺是不是簡諧運動，要看擺錘受到的合力。先看大角度。擺錘受到的力只有兩個，重力和繩子的張力。',b:'單擺的回復力|H|**① 大角度**：擺錘只受到重力 $mg$ 和張力 $T$。'},
 {k:'cut',d:8,t:'把重力拆成兩個分量，一個沿著繩子，一個沿著切線。虛線箭頭用來代替重力。這時 mg sin θ 是斜的。',v:'把重力拆成兩個分量，一個沿著繩子，一個沿著切線。虛線箭頭用來代替重力。這時沿著切線的分量，M G sine theta，是斜的。',b:'沿著繩子 $mg\\cos\\theta$，沿著切線 $mg\\sin\\theta$（斜的）'},
 {k:'small',d:8,t:'現在讓角度慢慢變小。切線愈來愈接近水平，張力和 mg cos θ 也幾乎抵銷了。',v:'現在讓角度慢慢變小。切線愈來愈接近水平，張力和 M G cosine theta，也幾乎抵銷了。',b:'**② 小角度**：切線幾乎水平，$T$ 和 $mg\\cos\\theta$ 幾乎抵銷。'},
 {k:'zoom',d:8,t:'箭頭太短，看不清楚，所以把擺錘附近放大。看出來了，合力就是 mg sin θ，而且方向和位移相反。',v:'箭頭太短，看不清楚，所以把擺錘附近放大。看出來了，合力就是 M G sine theta，而且方向和位移相反。',b:'**③ 放大圖**：合力就是 $mg\\sin\\theta$，方向和位移 $\\vec{x}$ 相反。'},
 {k:'tri',d:7,clr:1,t:'再看這個直角三角形。斜邊是擺長，對邊是位移，所以 $\\sin\\theta$ 等於位移除以擺長。',v:'再看這個直角三角形。斜邊是擺長，對邊是位移，所以 sine theta 等於位移除以擺長。',b:'為什麼要小角度|H|$\\sin\\theta=\\frac{x}{\\ell}$，所以$$\\vec{F}\\approx-\\frac{mg}{\\ell}\\vec{x}$$'},
 {k:'tri',d:7,t:'和簡諧運動的形式對照，位移前面的係數就是 k 值。所以只有小角度單擺，可以當作簡諧運動。',v:'和簡諧運動的形式對照，位移前面的係數就是 K 值。所以只有小角度單擺，可以當作簡諧運動。',b:'和 $\\vec{F}=-k\\vec{x}$ 對照，$k=\\frac{mg}{\\ell}$。只有**小角度單擺**可以當作簡諧運動。'}],
 tr:{init:{q:35},ctl:[{k:'q',n:'擺角 $\\theta$',min:5,max:40,step:1,u:'°'}],task:[{t:'把擺角調到最小，讓合力和位移幾乎在同一條水平線上。',say:'一邊調，一邊看 mg sin θ 的箭頭有多斜。',ok:s=>s.q<=5,r:'擺角 5° 時，合力和水平方向只差 5°，幾乎正對著平衡點，方向和位移相反。'}]},
 ck:{say:'最後一題，看看擺錘在最低點的時候。',q:'擺錘通過最低點的瞬間，$mg\\sin\\theta$ 是多少？',o:['最大，因為速率最大','零','等於 $mg$'],a:1,h:['速率最大，不代表回復力最大。最低點的 $\\theta$ 是幾度？','','等於 $mg$ 的話，繩子要變成水平的。最低點的 $\\theta$ 是幾度？'],r:'最低點的 $\\theta=0$，$\\sin 0\\deg=0$，回復力是零。這就是平衡點，速率最大。'},
 draw({st,k,u,t,s}){const q=.42*Math.cos(t*1.5),Z=(o,n=35)=>({svg:pzS(mk,[238-122*(n<20?Math.min(1,(20-n)/10):0),22],rad(n),182,112,o).svg,vb:'0 0 360 320'}),D=n=>sm('pz',{q:n,e:n});if(k==='guess')return bob(q);if(k==='run')return bob(q,{l:1});
  if(k==='big')return Z({f:1});if(k==='cut')return D(35);if(k==='small')return D(mix(35,11,ez(u/6)));if(k==='zoom')return D(mix(11,5,ez(u/3.5)));
  if(k==='tri'){const p=[250,20],a=rad(14),L=235,b=[250-L*Math.sin(a),20+L*Math.cos(a)];return`<path d="M${p}L${b}H250z" class="plate"/>`+seg2(216,20,284,20,'gl')+seg2(...p,250,b[1]+24)+seg2(...p,...b,'gl')+arr(250,b[1],...b,'x')+mk((250+b[0])/2,b[1]+24,'位移 {x}','lb x','middle')+T((p[0]+b[0])/2-12,(p[1]+b[1])/2,'擺長 ℓ','bd','end')+T(238,96,'θ','bd')+seg2(238,b[1]-12,238,b[1],'gl thin')+seg2(238,b[1]-12,250,b[1]-12,'gl thin')+ball(...b,9,'b1')+T(60,60,'角度畫大一點，','sm','start')+T(60,78,'才看得清楚','sm','start')}
  if(k==='try')return{...D(s.q),out:val(['f','mg sinθ 和水平方向的夾角',s.q+'°'])};
  return bob(s.ans?0:.3*Math.cos(t*1.5),s.ans?{f:1}:{})}},
{id:'q4b',sec:'q4',s:'單擺的週期',title:'小角度單擺的週期和什麼有關',
 guess:{say:'剛剛學過彈簧，單擺會一樣嗎？',q:'小角度單擺的擺長不變，把擺錘換成 2 倍重。擺動的週期會怎麼變？',o:['變長，和彈簧一樣','不變','變短，因為重力變大'],a:1},
 cues:[
 {k:'mass',d:6,t:'把 $\\frac{mg}{\\ell}$ 當作 $k$，代入彈簧的週期。質量剛好消掉。',v:'把 L 分之 M G 當作 K，代入彈簧的週期。質量剛好消掉。',b:'小角度單擺的週期|H|$$T=2\\pi\\sqrt{\\frac{\\ell}{g}}$$'},
 {k:'mass',d:6,t:'所以擺錘重的和輕的，擺動的幅度大一點或小一點，都一起到達。',b:'和擺錘的質量、擺動的幅度**無關**。'},
 {k:'len',d:7,t:'週期只看擺長和重力加速度。擺長變成 4 倍，週期變成 2 倍。',b:'只看**擺長**和**重力加速度**。擺長 4 倍，週期 2 倍。'},
 {k:'g',d:8,t:'再換星球。擺長都是 1 公尺，月球的重力加速度比較小，擺得最慢。木星最大，擺得最快。',b:'重力加速度愈小，週期**愈長**。'},
 {k:'g',d:7,clr:1,t:'和彈簧比較。物體的質量變大，彈簧的週期變長，小角度單擺不變。搬到月球，彈簧不變，小角度單擺變長。',b:'彈簧和小角度單擺的比較|H|質量變大：彈簧**變長**，小角度單擺**不變**<br>搬到月球：彈簧**不變**，小角度單擺**變長**'},
 {k:'lift',d:7,t:'電梯加速上升時，等效的重力加速度變成 $g+a$，單擺擺得比較快。加速下降時是 $g-a$，擺得比較慢。',v:'電梯加速上升時，等效的重力加速度變成 G 加 A，單擺擺得比較快。加速下降時是 G 減 A，擺得比較慢。',b:'電梯加速上升：$g+a$，擺得比較快<br>電梯加速下降：$g-a$，擺得比較慢'}],
 tr:{init:{l:.5,g:9.8},ctl:[{k:'l',n:'擺長 $\\ell$',min:.1,max:2,step:.02,u:' m',f:x=>x.toFixed(2)}],task:[
  {t:'任務一：在地球上調擺長，讓週期是 2.0 s。',say:'週期要變長，擺長要加長還是縮短？',ok:s=>s.g===9.8&&Math.abs(2*PI*Math.sqrt(s.l/s.g)-2)<.025,r:'擺長大約 1.0 m 時，小角度單擺來回一次剛好 2.0 s。'},
  {t:'任務二：同一個單擺搬到月球（$g=1.6$ m/s²），週期變長了。再調擺長，讓週期回到 2.0 s。',set:{g:1.6},say:'重力加速度變小，擺長也要跟著變小。',ok:s=>s.g===1.6&&Math.abs(2*PI*Math.sqrt(s.l/s.g)-2)<.06,r:'月球的 $g$ 大約是地球的 $\\frac{1}{6}$，擺長也要縮短成大約 $\\frac{1}{6}$，只要 0.16 m。'}]},
 ck:{say:'最後一題，想想等效的重力加速度。',q:'電梯裡掛著一個小角度單擺。電梯加速下降時，單擺的週期和電梯靜止時相比呢？',o:['變長','不變','變短'],a:0,h:['','電梯有加速度時，等效的重力加速度會改變。','加速下降時，人會覺得變輕，等效的重力加速度是變大還是變小？'],r:'加速下降時，等效的重力加速度是 $g-a$，變小了。由 $T=2\\pi\\sqrt{\\frac{\\ell}{g}}$，週期變長。'},
 draw({st,k,u,t,dt,s}){const osc=(l,g,A=rad(10))=>A*Math.cos(2*PI*t/(2*PI*Math.sqrt(l/g)));
  if(k==='guess')return pen(120,40,180,osc(1,9.8),10)+pen(280,40,180,osc(1,9.8),14)+T(120,262,'質量 m')+T(280,262,'質量 2m');
  if(k==='mass')return pen(80,40,175,osc(1,9.8),9)+pen(200,40,175,osc(1,9.8),14)+pen(320,40,175,osc(1,9.8,rad(5)),9)+T(80,256,'質量 m')+T(200,256,'質量 2m')+T(320,256,'幅度較小')+T(200,284,'擺長都相同','bd');
  if(k==='len')return pen(120,30,55,osc(.25,9.8),9)+pen(270,30,220,osc(1,9.8),9)+T(120,116,'擺長 0.25 m')+T(120,138,'週期 1.0 s','bd')+T(270,276,'擺長 1.0 m')+T(270,296,'週期 2.0 s','bd');
  if(k==='g')return sm('pend',{t:t%60});
  const box=(x,up,g,n)=>{const y=6*Math.sin(0);return`<rect x="${x-62}" y="${40+y}" width="124" height="196" rx="8" class="plate"/><rect x="${x-62}" y="${40+y}" width="124" height="196" rx="8" class="c1"/>`+pen(x,54,130,osc(1,g),9)+(up?arr(x+82,up>0?170:110,x+82,up>0?110:170,'a')+mk(x+82,up>0?98:192,'{a}','lb a','middle',15):'')+T(x,262,n)};
  if(k==='lift')return box(90,1,14,'加速上升')+box(290,-1,5,'加速下降')+T(90,284,'等效 g＋a，較快','bd')+T(290,284,'等效 g−a，較慢','bd');
  if(k==='try'){const T1=2*PI*Math.sqrt(s.l/s.g);s.p=(s.p||0)+dt*2*PI/T1;return{svg:pen(200,24,20+s.l*110,rad(10)*Math.cos(s.p),10)+T(385,28,s.g===9.8?'地球':'月球','bd','end'),out:val([,'週期 T',T1.toFixed(2)+' s'],['a','重力加速度 g',s.g+' m/s²'])}}
  return box(200,s.ans?-1:0,s.ans?5:9.8,s.ans?'加速下降，等效 g−a':'加速下降')}});
const GO={"p1a":[[[0,3]],[[0,10]]],"p1b":[[[0,4]]],"p1c":[[[0,16]]],"p2a":[[[0,8]]],"p2b":[[[0,10]],[[1,20]]],"p3a":[[[0,5]],[["btn",2500]]],"p3b":[[[0,1.6]],[[0,2.25]]],"p4a":[[[0,-3]],[[1,8]]],"p5a":[[[0,14.8]],[[1,0]]],"p5b":[[[0,26],["btn",1700]],[[0,40],[1,16],["btn",1700]]],"q1a":[[[0,-8]],[[1,200]]],"q2a":[[[0,90]],[[0,180]]],"q2b":[[[0,90]],[[0,120]]],"q3a":[[[0,4]],[[1,100]]],"q4a":[[[0,5]]],"q4b":[[[0,1]],[[0,0.16]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'pd',book:'index.html',secs:{"p1":{"no":"一","t":"怎麼描述轉動","p":"6-1 等速圓周運動","hue":0},"p2":{"no":"二","t":"向心加速度","p":"6-1 等速圓周運動","hue":0},"p3":{"no":"三","t":"向心合力","p":"6-1 等速圓周運動","hue":0},"p4":{"no":"四","t":"曲線運動的加速度","p":"6-1 等速圓周運動","hue":0},"p5":{"no":"五","t":"車輛轉彎","p":"6-1 等速圓周運動","hue":0},"q1":{"no":"一","t":"什麼是簡諧運動","p":"6-2 簡諧運動","hue":1},"q2":{"no":"二","t":"用參考圓看簡諧運動","p":"6-2 簡諧運動","hue":1},"q3":{"no":"三","t":"彈簧的週期","p":"6-2 簡諧運動","hue":1},"q4":{"no":"四","t":"小角度單擺的週期","p":"6-2 簡諧運動","hue":1}},lessons:LS});
