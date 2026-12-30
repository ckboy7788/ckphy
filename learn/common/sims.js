// 可以動手調的圖。每個 sim：ctl 是滑桿、step 推進時間、draw 回傳 {svg, out:[[名稱,數值,公式]…], say}
// ctl 可加：pre(s) 滑桿下方的一行小字、cls 說明與滑桿的顏色、live 播放時滑桿跟著動；on(鍵,s) 是拉動後要連動的事；btn 是切換按鈕；seg 是擇一的按鈕，加 multi 就是各自開關、可以同時打開
// 力的畫法（老師 2026-12-26）：真正的力同一種顏色 f；合力用 net() 畫淡色的粗虛線，並用 para() 畫出平行四邊形
const W=360,PI=Math.PI,rad=d=>d*PI/180,f1=(x,n=1)=>x.toFixed(n);
// 物理量代號：文字裡寫 {T}、{F|c}（下標）、{m g}，最後一個字母上會畫向量箭頭
const CW={T:.6,F:.56,N:.75,f:.36,m:.9,g:.59,v:.55,a:.58,x:.54},EM=ch=>CW[ch]||(ch===' '?.24:ch.charCodeAt(0)>0x2e80?1:.55);
const mk=(x,y,t,cls,an='start',z=14)=>{const m=t.match(/^(.*)\{(.*?)(?:\|(.))?\}(.*)$/);if(!m)return`<text x="${x}" y="${y}" class="${cls}" text-anchor="${an}">${t}</text>`;
 const w=q=>[...q].reduce((p,c)=>p+EM(c),0)*z,[,a,b,sub='',d]=m,s=sub?.55*z*.72:0,W0=w(a)+w(b)+s+w(d),x0=+x-(an==='end'?W0:an==='middle'?W0/2:0),l=b.slice(-1),X=x0+w(a)+w(b)-EM(l)*z/2,h=y-(/[TFNfJL]/.test(l)?z*.96:l==='p'?z*.88:z*.8),col=(cls.match(/\b(?:c)?([vafxr])$/)||[,'dkl'])[1];
 return`<text x="${x0.toFixed(1)}" y="${y}" class="${cls}">${a}${b}${sub?`<tspan font-size="10" dy="3">${sub}</tspan>${d?`<tspan dy="-3">${d}</tspan>`:''}`:d}</text><path d="M${(X-4.5).toFixed(1)} ${h.toFixed(1)}h9m-3 -2.500l3 2.500l-3 2.500" class="ln ${col}" style="stroke-width:1.400"/>`};
const arr=(x1,y1,x2,y2,c,lb='',dx=6,dy=4)=>{const L=Math.hypot(x2-x1,y2-y1);if(L<3)return'';const u=(x2-x1)/L,w=(y2-y1)/L,h=Math.min(10,L*.6),bx=x2-u*h,by=y2-w*h;
 return`<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" class="ln ${c}"/><path d="M${x2} ${y2}L${bx-w*5} ${by+u*5}L${bx+w*5} ${by-u*5}z" class="hd ${c}"/>${lb?mk(x2+dx,y2+dy,lb,"lb "+c)+vecOn(x2+dx,y2+dy,lb,c):''}`};
// 標籤是 v₁、v₂、Δv 時，在 v 上面畫向量箭頭
const vecOn=(x,y,lb,c)=>{const m=lb.match(/^(Δ?)[vr]/);if(!m)return'';const a=x+(m[1]?9:0),h=y-11.5;return`<path d="M${a} ${h}h8m-3 -2.500l3 2.500l-3 2.500" class="ln ${c}" style="stroke-width:1.300"/>`};
const net=(x1,y1,x2,y2,lb='',dx=0,dy=0,an='middle')=>{const L=Math.hypot(x2-x1,y2-y1);if(L<5)return'';const u=(x2-x1)/L,w=(y2-y1)/L,h=Math.min(14,L*.45),e=h*.64,bx=x2-u*h,by=y2-w*h;
 return`<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" class="net"/><path d="M${x2} ${y2}L${bx-w*e} ${by+u*e}L${bx+w*e} ${by-u*e}z" class="neth"/>${lb?mk(x2+dx,y2+dy,lb,"lb r",an):''}`};
const seg2=(x1,y1,x2,y2,c='gl dash')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
// 由力的作用點 p、兩個力的尖端 a 和 b，畫出平行四邊形的另外兩邊
const para=(p,a,b)=>{const c=[a[0]+b[0]-p[0],a[1]+b[1]-p[1]];return seg2(...a,...c,'par')+seg2(...b,...c,'par')};
const lab=(x,y,t,c='f',an='start')=>mk(x,y,t,'lb '+c,an);
const sprV=(x,y0,y1,n=11)=>{let d=`M${x} ${y0}v8`;const k=(y1-y0-16)/(2*n);for(let i=0;i<2*n;i++)d+=`L${x+(i%2?9:-9)} ${y0+8+k*(i+.5)}`;return`<path d="${d}L${x} ${y1-8}V${y1}" class="gl"/>`};
const mg=(x,n=2)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const spr=(x0,x1,y,n=12)=>{let d=`M${x0} ${y}h8`;const s=(x1-x0-16)/(2*n);for(let i=0;i<2*n;i++)d+=`L${x0+8+s*(i+.5)} ${y+(i%2?9:-9)}`;return`<path d="${d}L${x1-8} ${y}H${x1}" class="gl"/>`};
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" class="tx ${c}" text-anchor="${a}">${s}</text>`;
const ball=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const curve=(x0,w,y,h,f)=>{let d='';for(let i=0;i<=80;i++)d+=(i?'L':'M')+(x0+w*i/80).toFixed(1)+' '+(y-h*f(i/80)).toFixed(1);return d};
// 文字的顏色和圖上的箭頭一致：合力 a、真正的力 f、速度 v（老師 2026-12-26）
const ink=(c,h)=>`<span class="k${c}">${h}</span>`,FW=/(?:向心)?合力(?: ΣF| F(?:<sub>.*?<\/sub>)?)?|(?:重力(?!加速度)|正向力|靜摩擦力|張力|彈力|回復力)(?: (?:mg|[NTF]))?/,KW=/(?<!重力)加速度(?: a(?:<sub>.*?<\/sub>)?)?|(?<![角加])速度(?: v(?:<sub>.*?<\/sub>)?)?|速率(?: v(?:<sub>.*?<\/sub>)?)?|位移(?: x)?|位置 x/,
 GW=/重力(?:加速度|場強度|場)(?: g)?|(?:引力|重量)(?: [FW](?![a-z]))?/, // 有重力場的單元（hue.g）才用
 HW=/(?:平衡溫度|末溫|溫度|升高的溫度)(?: Δ?[tT](?![a-z]))?|熱量(?: Q)?/g, // 熱學的單元（hue.Q）：溫度紅、熱量紫
 MW=/角動量(?: L)?|(?:總)?動量(?!變化)(?: p[₁₂]?)?|衝量(?: J)?|速率(?: v[₁₂]?)?|(?<![角加])速度(?: v)?|張力(?: T)?|力矩(?: τ)?|平均作用力(?: F)?/g, // 動量與角動量的單元（hue.p）：動量綠、衝量和力紫
 EW=/動能(?: K)?|(?:重力|彈性)?位能(?: U)?|力學能(?: E)?|熱能|(?:總)?動量(?!變化)|(?:質心|接近|分離|共同)?(?<!角)速率(?: v[₁₂₀]?)?|(?:質心|共同)?(?<![角加])速度(?: v)?|張力(?: T)?|正向力(?: N)?|(?<!作)功(?![率能])(?: W)?/g, // 功與能量的單元（hue.K）：動能藍、位能綠、力學能橘、熱能紅、力和功紫
 NW=/壓力(?!計|的倍)(?: P)?|體積(?: V)?|(?:絕對|平衡|混合後的)?溫度(?!計)(?: T)?|(?:平均|總)?動能|內能(?: U)?|(?:方均根)?速率|熱量(?: Q)?|(?<![合動運])作的功/g, // 氣體的單元（hue.gas）：壓力與功紫、體積綠、溫度與熱量紅、動能與速率藍
 RW=/波長(?: λ)?|(?<!側)位移|[波聲光]速(?: v)?|(?<![角加])速[度率](?: v)?|張力(?: F)?|壓力|(?<!自然)頻率(?: f)?/g, // 波動的單元（hue.lam）：波長與位移綠、波速與速度藍、張力紫、頻率紅
 LW=/物距(?: p)?|像距(?: q)?|焦距(?: f)?/g, // 透鏡的單元（hue.lens）：物距藍、像距綠、焦距紅
 SW=/靜電力(?: F)?|合力|合?電場(?!中|裡|力)(?: E(?!₀))?|電位能(?: U)?|電位(?!差)(?: V)?|(?:(?<!加)速[度率]|初速|末速)(?: v₀?)?/g, // 靜電學的單元（hue.el）：靜電力紫、電場紅、電位與電位能綠、速度藍
 CWR=/(?:端)?電壓(?!計)(?: V)?|電動勢(?: ε)?|電位差?(?!能)|電流(?!天平)(?: I(?![₁₂′]))?|電功率(?: P)?|電能/g, // 電路學（hue.ci）：電流紅、電壓和電動勢綠、電功率紫
 QWR=/光子(?:的)?能量(?: E)?|功函數(?: W)?|最大動能|截止電壓|電場(?!中|裡)(?: E)?|磁場(?!中|裡)(?: B)?|電力|磁力|(?<!加)速[度率](?: v)?/g, // 量子現象（hue.qu）：光子能量和電場紅、截止電壓和磁場綠、最大動能和速率藍、功函數和力紫
 TQW=/合力(?!矩)|(?:重力|重量|正向力|張力|(?:最大)?靜?摩擦力|動摩擦力|彈力|拉力|推力|分力)(?: (?:mg|[NTFWf][₁₂₀]?))?|(?:合)?力矩(?: τ)?|伸長量(?: x)?|力臂(?: r⊥| d)?/g, // 靜力平衡（hue.tq）：力和力矩紫，力臂、伸長量綠，合力橘
 NFW=/(?:重力)?加速度(?: [ag](?![a-z]))?|合力(?: F)?|(?:重力|重量|實重|視重|正向力|張力|(?:最大)?靜摩擦力|動?摩擦力|阻力|拉力|推力)(?!是|的分)(?: (?:mg|[NTFWf][₁₂]?))?|速率(?: v)?|速度(?: v)?/g, // 牛頓運動定律（hue.nf）：力紫、合力橘、加速度紅、速度藍
 XWR=/加速度(?:時間圖| [ag](?![a-z]))?|(?:速[度率]|初速(?!度)|末速(?!度))(?: v₀?)?|位移(?: Δx)?|高度 y/g, // 直線運動（hue.x1）：位移綠、速度藍、加速度紅
 MEW=/A 類不確定度|B 類不確定度|組合不確定度/g, // 測量（hue.me）：A 類藍、B 類綠、組合紅
 ATW=/光子(?:的)?能量|總能量(?: E)?|(?:總)?動能(?: K)?|位能(?: U)?|靜電力|排斥力|速率(?: v)?(?!比)/g, // 原子結構（hue.at）：總能量、光子能量紅，動能、速率藍，位能綠，力紫
 MGW=/磁通量(?: φ)?|(?:感應)?電動勢(?: ε)?|端電壓(?: V)?|合?磁場(?!中|裡)(?: B(?![₀₁₂]))?|磁力(?!線|矩)(?: F)?|合力|靜電力|電場(?!中|裡)(?: E)?|(?<!加)速[度率](?: v)?|電流(?!天平)(?: I(?![₁₂′]))?/g, // 電流的磁效應、電磁感應（hue.ma）：磁場與磁通量綠、電流、電動勢和電場紅、力紫、速度藍
 // 「初速度 v₀」「電流 I₁」整個詞同一色；下標數字改用 <sub>，大小和高低才和式子一致
 sb=t=>t.replace(/[₀-₉]/g,c=>'<sub class="sb">'+(c.charCodeAt(0)-0x2080)+'</sub>'),
 tint=(t,hue)=>sb(tin0(t,hue).replace(/((?:(?<!最)初|末|視)?)(<span class="k[a-z]">)([^<]*)<\/span>((?:(?<=[A-Za-z]<\/span>)|(?<=[^A-Za-z]<\/span>) [A-Za-zεφ](?=[₀-₉]))[₀-₉′]| ½v₀| 0$|<sub>[^<]*<\/sub>|)/g,(_,a,s,m,b)=>s+a+m+b+'</span>')),
 tin0=(t,hue)=>hue?.nf?t.replace(NFW,m=>ink(/加速度/.test(m)?'a':/^合/.test(m)?'r':/^速/.test(m)?'v':'f',m)):hue?.tq?t.replace(TQW,m=>ink(/^合力$/.test(m)?'r':/^[伸力]/.test(m)&&!/矩/.test(m)?'x':'f',m)):hue?.x1?t.replace(XWR,m=>ink(m[0]==='加'?'a':/速/.test(m)?'v':'x',m)):hue?.me?t.replace(MEW,m=>ink({A:'v',B:'x'}[m[0]]||'a',m)):hue?.at?t.replace(ATW,m=>ink(/^[光]|總能/.test(m)?'a':/力/.test(m)?'f':/位能/.test(m)?'x':'v',m)):hue?.qu?t.replace(QWR,m=>ink(/^[光]|電場/.test(m)?'a':/功|力/.test(m)?'f':/截止|磁場/.test(m)?'x':'v',m)):hue?.ci?t.replace(CWR,m=>ink(/流/.test(m)?'a':/功率|能/.test(m)?'f':'x',m)):hue?.ma?t.replace(MGW,m=>ink(/磁[場通]/.test(m)?'x':/合力/.test(m)?'r':/力/.test(m)?'f':/速/.test(m)?'v':'a',m)):hue?.el?t.replace(SW,m=>/^加/.test(m)?m:ink(/合力/.test(m)?'r':/力/.test(m)?'f':/場/.test(m)?'a':/位/.test(m)?'x':'v',m)):hue?.lens?t.replace(LW,m=>ink(m[0]==='物'?'v':m[0]==='像'?'x':'a',m)):hue?.lam?t.replace(RW,m=>ink(/^[波位][長移]/.test(m)?'x':/^[張壓]/.test(m)?'f':/^頻/.test(m)?'a':'v',m)):hue?.gas?t.replace(NW,m=>ink(/壓力|功/.test(m)?'f':/體積/.test(m)?'x':/溫度|熱量/.test(m)?'a':'v',m)):hue?.K?t.replace(EW,m=>ink(/動能|速[率度]/.test(m)?'v':/位能|動量/.test(m)?'x':/^力學/.test(m)?'r':/^熱/.test(m)?'a':'f',m)):hue?.p?t.replace(MW,m=>ink(/動量/.test(m)?'x':/^速/.test(m)?'v':'f',m)):hue?.Q?t.replace(HW,m=>ink(m[0]==='熱'?'f':'a',m)):t.replace(hue?RegExp((hue.g?GW.source+'|':'')+KW.source+'|'+FW.source,'g'):RegExp(FW.source,'g'),m=>ink(/^重力[加場]/.test(m)?'a':/合力/.test(m)?'r':/^加/.test(m)?'a':/^速/.test(m)?'v':/^位/.test(m)?'x':'f',m));
// 簡諧運動的圖：位移 x、速度 v、加速度 a、力 F 各一種顏色，式子也照著上色
const HUE={x:'x',v:'v',a:'a',F:'f'};
const carOn=(x,y,q)=>`<g transform="translate(${x} ${y}) rotate(${-q}) scale(1.15)" class="cargo"><rect x="-34" y="-10" width="16" height="11" rx="3" class="dkf"/><rect x="18" y="-10" width="16" height="11" rx="3" class="dkf"/><path d="M-40 -8V-24Q-40 -30 -33 -30H-28L-22 -48H22L28 -30H33Q40 -30 40 -24V-8z" class="car"/><path d="M-22 -31L-17 -44H17L22 -31z" class="win"/><rect x="-36" y="-24" width="10" height="6" class="lamp"/><rect x="26" y="-24" width="10" height="6" class="lamp"/></g>`;
// 傾斜角 θ：標在斜面與地面的交界
const slopeQ=(x,y,q)=>q?`<path d="M${x+38} ${y}A38 38 0 0 0 ${x+38*Math.cos(q)} ${y-38*Math.sin(q)}" class="ln dkl" style="stroke-width:2"/>`+(q<.245?T(x+36,y+22,'θ'):T(x+51*Math.cos(q/2),y-51*Math.sin(q/2)+5,'θ')):'';
// 機車圖的背景：從車子正前方看，車後的道路往內側（左）彎向遠方，路邊有小樹；d 讓路中央的虛線往前移動
const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="4" cy="0" rx="15" ry="3" class="tsh"/><path d="M-2.500 0V-16h5V0z" class="trk"/><circle cx="0" cy="-30" r="14" class="leaf"/><circle cx="-9" cy="-21" r="9" class="leaf"/><circle cx="10" cy="-20" r="9" class="leaf"/></g>`;
const bend=d=>`<clipPath id="lean-clip"><rect x="0" y="30" width="360" height="270" rx="10"/></clipPath><g clip-path="url(#lean-clip)"><rect x="0" y="30" width="360" height="130" class="sky"/><path d="M0 160V140Q50 112 105 138Q160 104 230 136Q290 112 360 134V160z" class="hill"/><rect x="0" y="156" width="360" height="144" class="grass"/><path d="M366 300C372 215 268 166 0 162V168C150 172 150 212 -30 268V300z" class="tar"/><path d="M366 300C372 215 268 166 0 162M0 168C150 172 150 212 -30 268" class="edge"/><path d="M0 164.500C200 169 262 200 172 300" class="mid" stroke-dashoffset="${(-d*46%30).toFixed(1)}"/>${[[96,160,.36],[150,162,.44],[206,167,.54],[262,176,.68],[312,192,.88],[346,218,1.15],[28,184,.5],[72,190,.55],[20,222,.8]].map(a=>tree(...a)).join('')}</g>`;
// 成功：右上角的牌子、由下往上一顆顆點燃的鞭炮、飄落的紅紙屑
const cheer=t=>{const n=9,left=Math.max(0,n-Math.floor(t/.3)),X=334,Y=i=>112+i*10;let g='';
 if(left)g+=seg2(X,104,X,Y(left-1)+8,'gl thin')+[...Array(left)].map((_,i)=>`<rect x="${X+(i%2?1:-8)}" y="${Y(i)}" width="7" height="12" rx="1.500" transform="rotate(${i%2?-28:28} ${X} ${Y(i)})" class="fire"/>`).join('');
 if(left){const y=Y(left-1)+10,b=7+8*((t/.3)%1);g+=`<g class="spark">${[...Array(8)].map((_,i)=>{const a=i*PI/4+left;return`<path d="M${(X+4*Math.cos(a)).toFixed(1)} ${(y+4*Math.sin(a)).toFixed(1)}L${(X+b*Math.cos(a)).toFixed(1)} ${(y+b*Math.sin(a)).toFixed(1)}"/>`}).join('')}</g>`}
 g+=[...Array(26)].map((_,i)=>{const b=i*.1,u=t-b;if(u<0)return'';const x=X-6+((i*37)%60-42)*Math.min(1,u*1.2),y=Math.min(244+(i*13)%22,186-i*3+u*(38+(i*17)%22));return`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="5" height="3" transform="rotate(${(i*47+(y<244?u*160:0)).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" class="${i%4?'fire':'gold'}"/>`}).join('');
 return g+`<rect x="212" y="42" width="140" height="58" rx="10" class="fire"/><rect x="216" y="46" width="132" height="50" rx="7" class="frame"/><text x="282" y="69" class="win1">成功！</text><text x="282" y="89" class="win2">不會傾倒～</text>`};
const KF=[{k:'k1',n:'第一條的彈性常數 k₁',u:'N/m',min:50,max:200,step:10,v:100},{k:'k2',n:'第二條的彈性常數 k₂',u:'N/m',min:50,max:200,step:10,v:60},{k:'F',n:'拉力 F',u:'N',min:2,max:10,step:1,v:8}];
// 每一等份畫一圈的彈簧，剪開後圈數不變
const spring12=(x0,x1,y,n=12)=>{const u=(x1-x0)/n;let d=`M${x0} ${y}`;for(let i=0;i<n;i++)d+=`L${x0+u*(i+.25)} ${y-11}L${x0+u*(i+.75)} ${y+11}L${x0+u*(i+1)} ${y}`;return`<path d="${d}" class="gl"/>`};
const SIMS={
// ── 進階頁：車速的上下限 ──
limit:{h:378,still:1,ctl:[{k:'q',n:'斜面的傾斜角 θ',u:'°',min:0,max:30,step:1,v:20,cls:'g1'},{k:'u',n:'靜摩擦係數 μ<sub>s</sub>',u:'',min:0,max:.6,step:.05,v:.2},{k:'v',n:'車速 v',u:'m/s',min:0,max:35,step:.1,v:12,cls:'g2'}],
 draw(s){const q=rad(s.q),t=Math.tan(q),G=10,ar=s.v*s.v/60,N=G*Math.cos(q)+ar*Math.sin(q),f=ar*Math.cos(q)-G*Math.sin(q),M=s.u*N,hi=Math.sqrt(600*(t+s.u)/(1-s.u*t)),lo=t>s.u?Math.sqrt(600*(t-s.u)/(1+s.u*t)):0,ok=Math.abs(f)<=M+.02,k=6.5,px=70,gy=262,ex=344,cx=190,cy=gy-(cx-px)*t,b=[cx-Math.sin(q)*28,cy-Math.cos(q)*28],P=(x,y)=>[b[0]+x*k,b[1]+y*k];
  let g=T(8,20,'R＝60 m，m＝1000 kg，g＝10 m/s²','sm','start')+`<rect x="58" y="${gy}" width="298" height="8" class="road"/><path d="M${px} ${gy}L${ex} ${gy-(ex-px)*t}V${gy}z" class="road"/>`+seg2(58,gy,356,gy,'gl')+seg2(px,gy,ex,gy-(ex-px)*t,'gl')+seg2(12,b[1],52,b[1],'gl thin')+`<path d="M4 ${b[1]}l11 -5v10z" class="dkf"/>`+T(4,b[1]+18,'往圓心 O','sm','start')+slopeQ(px,gy,q)+carOn(cx,cy,s.q);
  const w=P(0,G),n=P(-Math.sin(q)*N,-Math.cos(q)*N),r=P(-Math.cos(q)*f,Math.sin(q)*f);
  g+=arr(...b,...w,'f','重力 {mg}',6,w[1]>gy-8?gy+24-w[1]:2)+arr(...b,...n,'f','正向力 {N}',15,9);
  const z=Math.max(1,18/(Math.abs(f)*k||1));r[0]=b[0]+(r[0]-b[0])*z;r[1]=b[1]+(r[1]-b[1])*z; // 太短時至少畫 18
  if(ok&&Math.abs(f)>.03)g+=arr(...b,...r,'f')+lab(...(f>0?[Math.max(r[0]-4,120),r[1]+20]:[Math.min(r[0]+6,274),r[1]-8]),'靜摩擦力 {f|s}','f',f>0?'end':'start');
  // 車速範圍尺
  const X=v=>24+v*8.9,y=326;g+=`<rect x="${X(0)}" y="${y}" width="${8.9*35}" height="14" rx="3" class="nobar"/><rect x="${X(lo)}" y="${y}" width="${Math.max(2,X(hi)-X(lo))}" height="14" class="okbar"/>`+T(24,y-19,'不會打滑的車速範圍','sm','start')+`<path d="M${X(s.v)} ${y-1}l-7 -11h14z" class="hd v"/><line x1="${X(s.v)}" y1="${y}" x2="${X(s.v)}" y2="${y+14}" class="ln v"/>`+(hi-lo>5&&lo?T(X(lo)+20,y+30,'下限 '+f1(lo),'sm','end')+T(Math.min(X(hi)-20,272),y+30,'上限 '+f1(hi)+' m/s','sm','start'):T(Math.max(lo?78:48,X(hi)),y+30,(lo?'下限 '+f1(lo)+'，':'')+'上限 '+f1(hi)+' m/s','sm'));
  const F=x=>Math.round(x*100)*10+' N';
  return{svg:g,out:[['正向力 N',F(N)],['需要的靜摩擦力 f<sub>s</sub>',F(Math.abs(f))],['最大靜摩擦力 f<sub>s,max</sub>',F(M)]],say:ok?(Math.abs(f)<.03?'這個車速不需要靜摩擦力。':'需要的靜摩擦力沒有超過最大靜摩擦力，車子可以維持同樣的半徑，靜摩擦力沿'+(s.q?'斜面':'路面')+'往'+(f>0?'內側。':'外側。')):f>0?'需要的靜摩擦力超過最大靜摩擦力，車子會往外側打滑。':'車速太慢，需要的靜摩擦力超過最大靜摩擦力，車子會沿斜面往內側滑下去。'}}},
// ── 進階頁：摩擦角與自鎖 ──
lock:{h:332,still:1,ctl:[{k:'q',n:'斜面的傾斜角 θ',u:'°',min:0,max:45,step:1,v:20,cls:'g1'},{k:'u',n:'靜摩擦係數 μ<sub>s</sub>',u:'',min:.1,max:1,step:.05,v:.6,pre:s=>`（${tex('\\tan\\phi=\\mu_s')}，摩擦角 ${tex('\\phi')} ＝ <b>${f1(Math.atan(s.u)*180/PI)}°</b>）`},{k:'m',n:'物體的質量 m',u:'kg',min:1.5,max:3,step:.5,v:2}],
 draw(s){const q=rad(s.q),p=Math.atan(s.u),ok=q<=p+1e-6,px=40,gy=262,S=Math.sin(q),C=Math.cos(q),D=185,x=px+D*C,y=gy-D*S,b=[x-S*20,y-C*20],L=28*s.m,N=L*C,f=Math.min(L*S,s.u*N),n=[b[0]-S*N,b[1]-C*N],r=[b[0]+C*f,b[1]-S*f],e=[n[0]+C*f,n[1]-S*f],dir=a=>[b[0]+104*Math.sin(a-q),b[1]-104*Math.cos(a-q)],c1=dir(-p),c2=dir(p),c0=dir(0);
  let g=`<path d="M${b}L${c1}A104 104 0 0 1 ${c2}z" class="cone"/>`+seg2(...b,...c0)+`<path d="M${px} ${gy}L${px+300*C} ${gy-300*S}V${gy}z" class="road"/>`+seg2(20,gy,350,gy,'gl')+seg2(px,gy,px+300*C,gy-300*S,'gl')+slopeQ(px,gy,q)+`<g transform="translate(${x} ${y}) rotate(${-s.q})"><rect x="-26" y="-40" width="52" height="40" rx="4" class="b2 cargo"/></g>`;
  const m=(a,z)=>[b[0]+z*Math.sin(a-q),b[1]-z*Math.cos(a-q)];const zf=N>56?44:92;g+=T(...m(p*.55,zf),'φ')+T(...m(-p*.55,zf),'φ');
  if(f>4)g+=para(b,n,r)+net(...b,...e);
  g+=arr(...b,b[0],b[1]+L,'f','重力 {mg}',7,2)+arr(...b,...n,'f')+lab(n[0]-8,n[1]+8,'正向力 {N}','f','end')+(f>4?arr(...b,...r,'f')+lab(r[0]+6,r[1]+(S<.3?-6:6),(ok?'靜':'')+'摩擦力 '+(ok?'{f|s}':'{f}'),'f')+lab(e[0]+9,e[1]-2,'兩力的合力','r'):'');
  return{svg:g+ball(...b,3.5,'dk'),out:[],say:ok?(f>4?`傾斜角 θ 沒有超過摩擦角 φ，正向力和靜摩擦力的合力落在綠色範圍內，剛好可以抵銷重力，物體不會滑動。改變質量，結果也一樣。`:'路面幾乎水平，物體不需要靠摩擦力就能靜止。'):'傾斜角 θ 超過摩擦角 φ，用到最大靜摩擦力也抵銷不了重力，物體會沿斜面滑下。改變質量，結果也一樣。'}}},
spin:{h:230,ctl:[{k:'T',n:'轉一圈的時間（週期 T）',u:'秒',min:3,max:12,step:.5,v:6}],
 step(s,dt){s.ph+=2*PI/s.T*dt},
 draw(s){const w=2*PI/s.T,cx=180,cy=115;let g=ball(cx,cy,104,'plate')+ball(cx,cy,50,'ring')+ball(cx,cy,95,'ring')+ball(cx,cy,4,'dk');
  g+=`<line x1="${cx}" y1="${cy}" x2="${cx+95*Math.cos(s.ph)}" y2="${cy-95*Math.sin(s.ph)}" class="gl thin"/>`;
  for(const [r,c,n] of [[50,'b2','內圈'],[95,'b1','外圈']]){const x=cx+r*Math.cos(s.ph),y=cy-r*Math.sin(s.ph),b=s.ph-Math.min(w,PI*.98),L=r*w*.35;
   g+=`<path d="M${cx+r*Math.cos(b)} ${cy-r*Math.sin(b)}A${r} ${r} 0 0 0 ${x} ${y}" class="trail ${c}"/>`+arr(x,y,x-L*Math.sin(s.ph),y-L*Math.cos(s.ph),'v')+(r>60?lab(...(k=>[x-L*k*Math.sin(s.ph)+15*Math.cos(s.ph),y-L*k*Math.cos(s.ph)-15*Math.sin(s.ph)+5])(.5),'{v}','v','middle'):'')+ball(x,y,8,c)}
  g+=T(6,20,'粗線是','sm','start')+T(6,36,'1 秒內','sm','start')+T(6,52,'走過的路','sm','start');
  return{svg:g,out:[['角速度 ω（兩匹都一樣）',f1(w,2)+' rad/s','\\omega=\\frac{2\\pi}{T}'],['內圈速率 v（R＝2 m）',f1(2*w)+' m/s','v=R\\omega'],['外圈速率 v（R＝4 m）',f1(4*w)+' m/s','v=R\\omega']]}}},
turn:{h:244,still:1,ctl:[{k:'d',n:'兩個時刻之間轉過的角度 Δθ',u:'°',min:10,max:120,step:2,v:90}],
 draw(s){const d=rad(s.d),cx=105,cy=135,R=78,V=62,x2=cx+R*Math.cos(d),y2=cy-R*Math.sin(d);
  let g=ball(cx,cy,R,'ring')+ball(cx,cy,3.5,'dk')+T(cx,cy+18,'圓心')+`<line x1="${cx}" y1="${cy}" x2="${cx+R}" y2="${cy}" class="gl thin"/><line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" class="gl thin"/>`;
  g+=arr(cx+R,cy,cx+R,cy-V,'v','v₁')+arr(x2,y2,x2-V*Math.sin(d),y2-V*Math.cos(d),'v','v₂',-8,-6);
  g+=ball(cx+R,cy,7,'b1')+ball(x2,y2,7,'b1 pale');
  const ox=290,oy=165,k=1.25,ax=ox,ay=oy-V*k,bx=ox-V*k*Math.sin(d),by=oy-V*k*Math.cos(d);
  g+=arr(ox,oy,ax,ay,'v','v₁')+arr(ox,oy,bx,by,'v','v₂',-20,by>oy-12?17:0)+arr(ax,ay,bx,by,'a','Δv',(ax-bx)/2-16,(ay-by)/2-8)+T(276,238,'把兩個速度搬到一起比','sm');
  return{svg:g,out:[['速度變化 Δv 的方向和圓心方向的夾角',f1(s.d/2,0)+'°'],['速度變化 Δv 的大小，和 vΔθ 相比',f1(2*Math.sin(d/2)/d,3)+' 倍','|\\Delta\\vec{v}|\\approx v\\Delta\\theta']],say:s.d>60?'角度還很大，速度變化 Δv 和 v₁ 不垂直，沒有對準圓心。把角度拉小看看。':s.d>14?'速度變化 Δv 愈來愈接近和 v₁ 垂直，也就是愈來愈對準圓心。再拉小一點。':'角度很小時，速度變化 Δv 幾乎和 v₁ 垂直，也就是指向圓心。'}}},
cone:{h:260,ctl:[{k:'w',n:'轉動的角速度 ω',u:'rad/s',min:1,max:2.8,step:.05,v:2.05}],
 step(s,dt){s.ph+=s.w*dt},
 draw(s){const l=4,G=10,c=Math.min(1,G/(l*s.w*s.w)),th=Math.acos(c),S=Math.sin(th),L=150,px=180,py=26,x=L*S,y=py+L*c,m=50,ry=x*.16,X=180+x,n=m*Math.tan(th);
  // 先畫後半圈的軌跡和椅子，再畫中柱，最後畫前半圈，中柱才會擋住後面的東西
  const half=f=>x>4?`<path d="M${180-x} ${y}A${x} ${ry} 0 0 ${f?0:1} ${180+x} ${y}" class="ring"/>`:'',ch=f=>x>8?[0,PI].map(p=>{const a=s.ph+p;if(Math.sin(a)>=0!==f)return'';const u=180+x*Math.cos(a),v=y+ry*Math.sin(a);return seg2(180,py,u,v,'gl thin pale')+ball(u,v,6,'b2')}).join(''):'';
  let g=`<rect x="20" y="248" width="320" height="4" class="dkf"/>`+half(false)+ch(false)+`<rect x="174" y="${py}" width="12" height="222" class="pole"/>`+half(true)+ch(true)+`<path d="M120 ${py}Q180 -6 240 ${py}z" class="roof"/>`;
  g+=seg2(180,py,X,y,'gl')+(x>30?`<path d="M180 ${py+34}A34 34 0 0 0 ${180+34*S} ${py+34*c}" class="gl thin"/>`+T(180+46*Math.sin(th/2)+2,py+46*Math.cos(th/2)+5,'θ','sm'):'');
  const t=[X-n,y-m],w=[X,y+m];
  if(x>4)g+=para([X,y],t,w)+net(X,y,X-n,y,'向心合力 {F|c}',0,24);
  g+=arr(X,y,...w,'f')+lab(X,y+m+16,'重力 {mg}','f','middle')+arr(X,y,...t,'f')+(x>4?lab(Math.min(X-n*.5+10,300),y-m*.5-4,'張力 {T}'):lab(190,y-m,'張力 {T}'))+ball(X,y,9,'b1');
  return{svg:g,out:[['鏈條張開的角度 θ',f1(th*180/PI,0)+'°','\\tan\\theta=\\frac{v^2}{gR}'],['張力 T 是重量 mg 的',f1(1/c,2)+' 倍','T\\cos\\theta=mg'],['向心加速度 a<sub>c</sub>',f1(G*Math.tan(th))+' m/s²','a_c=g\\tan\\theta']],say:th<.02?'轉太慢，椅子張不開，直直垂著。張力和重力抵銷，合力是零。':'張力和重力合起來，剛好水平指向轉軸，這就是向心合力。'}}},
bank:{h:364,still:1,seg:{k:'m',v:'f',multi:1,o:[['f','真正的力'],['a','向心合力']]},on(k,s){if(k==='q')s.v=s.q?+Math.sqrt(600*Math.tan(rad(s.q))).toFixed(1):15},
 ctl:[{k:'q',n:'斜面的傾斜角 θ',u:'°',min:0,max:30,step:1,v:20,cls:'g1',pre:s=>s.q?`（此角度下，如果向心合力的來源沒有摩擦力，則車速 ${tex('v=\\sqrt{gR\\tan\\theta}')}）`:'（正向力沒有向心方向分量，此時必有摩擦力）'},
  {k:'v',n:'車速 v',u:'m/s',min:3,max:25,step:.1,v:14.8,cls:'g2',pre(s){const a=s.v*s.v/60,q=rad(s.q),f=1000*(a*Math.cos(q)-10*Math.sin(q)),z=s.q&&Math.abs(s.v-Math.sqrt(600*Math.tan(q)))<.06,A=ink('r',tex(`F_c=\\frac{mv^2}{R}`)+` ＝ <b>${Math.round(a*100)*10} N</b>`);
   return z?`（${A}，剛好不需要靜摩擦力）`:`（${A}，至少需要${ink('f',`靜摩擦力 ${tex('f_s')} ＝ <b>${Math.round(Math.abs(f)/10)*10} N</b>`)}，沿${s.q?'斜面':'路面'}往${f>0?'內側，來補足向心合力':'外側，讓合力剛好等於 '+ink('r',tex('F_c'))}）`}}],
 draw(s){const G=10,q=rad(s.q),ar=s.v*s.v/60,N=G*Math.cos(q)+ar*Math.sin(q),f=ar*Math.cos(q)-G*Math.sin(q),k=10,t=Math.tan(q),px=70,gy=274,ex=344,cx=190,cy=gy-(cx-px)*t,u=[Math.cos(q),-Math.sin(q)],n=[-Math.sin(q),-Math.cos(q)],b=[cx+n[0]*28,cy+n[1]*28],ox=-120,oy=b[1],rx=b[0]-ox,ry=44,P=(x,y)=>[b[0]+x*k,b[1]+y*k];
  const half=f=>`<path d="M${ox-rx} ${oy}A${rx} ${ry} 0 0 ${f?0:1} ${b[0]} ${oy}" class="ring pale"/>`;
  let g=T(8,20,'若要使車輛轉彎的彎道半徑固定','bd','start')+T(8,39,'R＝60 m，m＝1000 kg，g＝10 m/s²','sm','start')+half(false);
  g+=`<rect x="58" y="${gy}" width="298" height="8" class="road"/><path d="M${px} ${gy}L${ex} ${gy-(ex-px)*t}V${gy}z" class="road"/>`+seg2(58,gy,356,gy,'gl')+seg2(px,gy,ex,gy-(ex-px)*t,'gl')+half(true)+seg2(12,oy-48,52,oy-48,'gl thin')+`<path d="M4 ${oy-48}l11 -5v10z" class="dkf"/>`+T(4,oy-58,'往圓心 O','sm','start');
  g+=slopeQ(px,gy,q);
  g+=carOn(cx,cy,s.q);
  // 老師 2026-12-26：從車子畫出來的箭頭太多會搞混，所以真正的力和向心合力各有開關，一開始只開真正的力；三個力的合成線也不畫
  const n2=P(n[0]*N,n[1]*N),fr=[-u[0]*f,-u[1]*f].map(x=>x*(Math.abs(f)<1.8&&f?1.8/Math.abs(f):1)),w=P(0,G),F=s.m.includes('f'),A=s.m.includes('a'),Y=!s.q&&F?-14:0,H=!s.q||Math.abs(s.v-Math.sqrt(600*t))>=.06;
  // 車速慢時向心合力變小但不是零：箭頭平順地縮到約 20 為止（仍會隨車速變短），靜摩擦力至少畫 18，並註明；數值寫在名稱下面
  const Lc=Math.hypot(20,ar*k),xl=b[0]-Lc+Math.max(-6,78-b[0]+Lc);
  if(A&&ar*k<20||F&&H&&Math.abs(f)<1.7)g+=T(8,58,'太短的箭頭已放大畫出，實際大小看數值','sm','start');
  if(A)g+=net(b[0],b[1]+Y,b[0]-Lc,b[1]+Y,'向心合力 {F|c}',xl-b[0]+Lc,-25,'end')+lab(xl,b[1]+Y-9,Math.round(ar*100)*10+' N','r','end');
  if(F){g+=arr(...b,...w,'f','重力 {mg}',6,w[1]>gy-8&&w[1]<gy+20?gy+24-w[1]:2)+arr(...b,...n2,'f','正向力 {N}',15,9);
   if(H)g+=arr(...b,...P(...fr),'f','',0,0)+lab(...(f>0?[Math.max(P(...fr)[0]-4,150),P(...fr)[1]+20]:[Math.min(P(...fr)[0]+6,274),P(...fr)[1]-10]),'靜摩擦力 {f|s}'+(f>0?'　'+Math.round(f*100)*10+' N':''),'f',f>0?'end':'start')+(f>0?'':lab(Math.min(P(...fr)[0]+6,274),P(...fr)[1]+7,Math.round(-f*100)*10+' N'))}
  return{svg:g+ball(...b,3.5,'dk'),out:[],say:!F&&!A?'按下面的按鈕，把力畫出來。':A&&(s.q||!F)&&!(s.q&&H&&f<0)?'向心合力是'+(s.q?H?'正向力、重力和靜摩擦力三個力':'正向力和重力':'正向力、重力和靜摩擦力')+'合起來的結果，水平指向圓心，不是另外多出來的力。':!s.q?'水平路面上，正向力 N 和重力 mg 大小相等、方向相反，互相抵銷。剩下的靜摩擦力就是向心合力。':H&&f<0?'車速較慢，需要的向心合力變小，但不會消失。靜摩擦力改往斜面外側，讓三個力合起來剛好等於這個較小的向心合力，車子仍繞同一個圓。':H?'車子受到三個力：正向力、重力和靜摩擦力。車速不同，需要的靜摩擦力就不同。':'這個車速不需要靜摩擦力，車子只受到兩個力：正向力和重力。'}}},
// 機車過彎：什麼時候會傾倒。路面的合力（N 和 f_s）若不通過重心，車身就會轉動；ph 是車身和鉛直線的夾角，往內側（左）為正
lean:{h:300,still:1,seg:{k:'m',v:'fa',multi:1,o:[['f','真正的力'],['a','兩力的合力']]},btn:{k:'go',n:['看看會不會傾倒','再試一次']},on(k,s){if(k!=='go')s.go=false;s.ph=rad(s.q);s.w=s.t=0},
 ctl:[{k:'q',n:'車身的傾斜角 θ',u:'°',min:0,max:45,step:1,v:0,cls:'g1',pre:s=>`（這個車速下，不會傾倒的傾斜角是 <b>${f1(Math.atan(s.v*s.v/300)*180/PI,0)}°</b>，由 ${tex('\\tan\\theta=\\frac{v^2}{gR}')} 算出）`},{k:'v',n:'車速 v',u:'m/s',min:5,max:17,step:.5,v:12,cls:'g2'}],
 step(s,dt){if(!s.go)return;if(Math.abs(s.ph)<rad(66))s.t+=dt;const a=s.v*s.v/30,al=Math.atan(a/10),M=rad(66);if(Math.abs(rad(s.q)-al)<rad(.6)||Math.abs(s.ph)>=M)return;for(let i=0;i<4;i++){s.w+=(10*Math.sin(s.ph)-a*Math.cos(s.ph))/1.3*.4*dt/4;s.ph+=s.w*dt/4}s.ph=Math.max(-M,Math.min(M,s.ph))},
 draw(s){if(!s.go)s.ph=rad(s.q);const a=s.v*s.v/30,al=Math.atan(a/10),th=rad(s.q),df=th-al,ok=Math.abs(df)<rad(.6),p=s.ph,cx=178,gy=250,H=99,U=66,at=(r,q)=>[cx-r*Math.sin(q),gy-r*Math.cos(q)],c=at(H,p),show=Math.abs(p-th)<rad(14),down=Math.abs(p)>rad(64),F=s.m.includes('f')&&show,A=s.m.includes('a')&&show,n=[cx,gy-U],r=[cx-U*Math.tan(al),gy],e=[r[0],n[1]];
  let g=T(8,20,'R＝30 m，g＝10 m/s²，假設輪胎沒有打滑','sm','start')+bend((s.t||0)*s.v/12)+`<ellipse cx="${cx-60*Math.sin(p)}" cy="${gy+1}" rx="${26+40*Math.abs(Math.sin(p))}" ry="4" class="tsh"/>`+T(24,gy+43,'內側（往圓心 O）','bd','start')+T(352,gy+43,'外側','bd','end')+`<path d="M6 ${gy+38}l12 -6v12z" class="dkf"/>`;
  g+=seg2(cx,gy,...at(204,0));
  g+=`<g transform="translate(${cx} ${gy}) rotate(${(-p*180/PI).toFixed(2)}) scale(1.15)"><g class="moto"><path d="M-33 -100Q-32 -132 0 -134Q32 -132 33 -100L22 -84H-22z" class="rider"/><path d="M-27 -120L-39 -98M27 -120L39 -98" class="arm"/><rect x="-9" y="-46" width="18" height="46" rx="8" class="dkf"/><path d="M-6 -8h12M-6 -16h12M-6 -24h12" class="tread"/><path d="M-13 -34L-25 -72Q-22 -96 0 -98Q22 -96 25 -72L13 -34Q0 -42 -13 -34z" class="fair"/><path d="M-15 -96Q-11 -113 0 -114Q11 -113 15 -96z" class="win"/><path d="M-44 -98H-17M17 -98H44" class="bar"/><circle cx="0" cy="-60" r="9" class="lamp"/><circle cx="0" cy="-149" r="15" class="helm"/><path d="M-11 -152Q0 -157 11 -152V-145Q0 -141 -11 -145z" class="win"/></g></g>`;
  g+=seg2(...at(0,p),...at(200,p));
  if(Math.abs(p)>.05&&show)g+=`<path d="M${at(196,0)}A196 196 0 0 ${p>0?0:1} ${at(196,p)}" class="ln dkl" style="stroke-width:2"/>`+T(...at(204,A&&p>.6&&p-al>.5?p*.84:Math.abs(p/2-al)<.2&&A?p*.22:p/2),'θ');
  if(A)g+=seg2(...at(0,al),...at(196,al),'ln r thin dash')+(F?para([cx,gy],n,r):'')+net(cx,gy,...e)+lab(Math.max(78,at(200,al)[0]-4),at(200,al)[1]-1,'兩力的合力','r','end');
  // 重力和正向力幾乎在同一直線上時，把重力往外側移開並排
  if(F){const m=Math.abs(c[0]-cx)<12?cx+13:c[0],L=m<cx;g+=arr(m,c[1],m,c[1]+U,'f')+lab(m+(L?-7:7),c[1]+U-12,'重力 {mg}','f',L?'end':'start')+arr(cx,gy,...n,'f')+lab(cx+(c[0]>=cx-12?20:8),n[1]-2,'正向力 {N}','f')+arr(cx,gy,...r,'f')+lab(Math.min(r[0]+8,cx-10),gy+24,'靜摩擦力 {f|s}','f','middle')}
  g+=ball(...c,5,'dk')+T(c[0]+(p>.35?-9:9),c[1]-8,'重心','bd',p>.35?'end':'start');
  if(s.go&&ok&&s.t>1)g+=cheer(Math.min(s.t-1,9));
  if(down)g+=`<rect x="${p<0?6:220}" y="46" width="134" height="34" rx="9" class="lose"/><text x="${p<0?73:287}" y="69" class="win2">往${p<0?'外側翻倒':'內側傾倒'}了</text>`;
  return{svg:g,out:[],say:ok?(s.go&&s.t>1?'成功！':'')+'兩力的合力剛好通過重心，不會讓車身轉動，車子可以維持這個傾斜角過彎。':df<0?(down?'車身往外側翻倒了。':'')+`${s.q?'傾斜角太小':'車身直立過彎'}，兩力的合力從重心的內側通過，會讓車身往外側翻倒。`+(down?'把傾斜角加大，或把車速降低，再試一次。':''):(down?'車身往內側傾倒了。':'')+'傾斜角太大，兩力的合力從重心的外側通過，會讓車身往內側傾倒。'+(down?'把傾斜角減小，或把車速提高，再試一次。':'')}}},
fkx:{hue:HUE,h:235,wait:1,on(k,s){if(k==='x')s.A=s.mv=0},
 // 播放：從目前的位置放開，慢動作來回；彈性常數愈大，來回愈快
 step(s,dt){if(!s.A){s.A=Math.abs(s.x)||6;s.ph=s.x?(s.x>0?0:PI):-PI/2;s.mv=1}s.ph+=2.2*Math.sqrt(s.k/100)*dt;s.x=+(s.A*Math.cos(s.ph)).toFixed(1)||0},
 ctl:[{k:'x',n:'位移 x（把物體拉到）',u:'cm',min:-10,max:10,step:.1,v:6,live:1},{k:'k',n:'彈性常數 k',u:'N/m',min:50,max:200,step:10,v:100}],
 draw(s){const F=-s.k*s.x/100,ex=185,x=ex+s.x*7;
  let g=`<rect x="10" y="26" width="10" height="56" class="dkf"/><rect x="10" y="82" width="340" height="4" class="dkf"/><line x1="${ex}" y1="14" x2="${ex}" y2="96" class="gl dash"/>`+T(ex,110,'平衡點 O','sm')+spr(20,x-20,62)+`<rect x="${x-20}" y="44" width="40" height="38" rx="4" class="b1"/>`;
  g+=arr(x,36,x+F*6,36,'f',Math.abs(F)>=.6?'彈力 {F}':'',F<0?-52:5,4);
  g+=arr(ex,95,x,95,'x')+(Math.abs(s.x)>1?lab(x+(s.x>0?7:-7),100,'位移 {x}','x',s.x>0?'start':'end'):'');
  const gx=185,gy=172;g+=`<line x1="80" y1="${gy}" x2="292" y2="${gy}" class="gl thin"/><line x1="${gx}" y1="120" x2="${gx}" y2="226" class="gl thin"/>`+T(300,gy+5,'x','cx','start')+T(gx+8,130,'F','cf','start')+`<line x1="${gx-90}" y1="${gy-s.k*.1*2.4}" x2="${gx+90}" y2="${gy+s.k*.1*2.4}" class="ln f"/>`+ball(gx+s.x*9,gy-F*2.4,6,'b1');
  return{svg:g,out:[['位移 x',f1(s.x)+' cm'],['彈力 F',(F>0?'+':F<0?'−':'')+f1(Math.abs(F))+' N','\\vec{F}=-k\\vec{x}']],say:s.mv?'物體在平衡點兩側來回運動。不管在哪一邊，彈力都指向平衡點；離平衡點愈遠，彈力愈大。':s.x===0?'在平衡點，彈力是零。':'拉到'+(s.x>0?'右':'左')+'邊，力就往'+(s.x>0?'左':'右')+'。離平衡點愈遠，力愈大。'}}},
ref:{hue:HUE,zero:'歸零',h:250,seg:{k:'m',v:'x',o:[['x','位置 x'],['v','速度 v'],['a','加速度 a']]},ctl:[{k:'deg',n:'轉過的角度 ωt',u:'°',min:0,max:1080,step:1,v:40,ph:1,pre:s=>{const n=Math.floor(s.deg/360);return n?`（轉了 ${n} 圈又 ${s.deg%360}°，位置和 ${s.deg%360}° 時相同）`:'（超過 360° 就是第 2 圈，角度會繼續累加）'}}],
 step(s,dt){s.ph+=1.15*dt},
 draw(s){const cx=92,cy=92,R=66,p=s.ph,x=cx+R*Math.cos(p),y=cy-R*Math.sin(p),gy=196,m=s.m,F={x:t=>Math.cos(t),v:t=>-Math.sin(t),a:t=>-Math.cos(t)}[m],c={x:'x',v:'v',a:'a'}[m];
  // 光從正上方照下來：照得到的地方淡黃色，被球擋住的那一條是陰影，光線碰到球就停住
  const yb=gy+6,beam=[...Array(8)].map((_,i)=>{const X=22+i*20,hit=Math.abs(X-x)<9,e=hit?y-Math.sqrt(81-(X-x)**2)-1:yb-1;return`<path d="M${X} 4V${e-5}" class="ray"/><path d="M${X} ${e}l-4.500 -8h9z" class="rayh"/>`+(e>60?`<path d="M${X} 27l-4.500 -8h9z" class="rayh"/>`:'')}).join('');
  let g=`<rect x="12" y="2" width="160" height="${yb-2}" class="lit"/><rect x="${x-8}" y="${y}" width="16" height="${yb-y}" class="umb"/>`+beam+T(178,17,'平行光','sm','start')+ball(cx,cy,R,'ring')+`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="gl thin"/><line x1="${x}" y1="${y}" x2="${x}" y2="${gy}" class="gl dash"/><rect x="12" y="${yb}" width="160" height="5" class="dkf"/><rect x="12" y="${yb}" width="160" height="3" class="glow"/><rect x="${x-8}" y="${yb}" width="16" height="3" class="dkf"/><line x1="${cx}" y1="${gy-8}" x2="${cx}" y2="${gy+16}" class="gl thin"/>`+T(cx-R,gy+28,'−R','sm')+T(cx,gy+28,'平衡點','sm')+T(cx+R,gy+28,'+R','sm');
  if(m==='v')g+=arr(x,y,x-44*Math.sin(p),y-44*Math.cos(p),'v')+arr(x,gy,x-44*Math.sin(p),gy,'v')+lab(x-24*Math.sin(p)+15*Math.cos(p),y-24*Math.cos(p)-15*Math.sin(p)+7,'{v}','v','middle');
  if(m==='a')g+=arr(x,y,x-44*Math.cos(p),y+44*Math.sin(p),'a')+arr(x,gy,x-44*Math.cos(p),gy,'a')+lab(x-26*Math.cos(p)+13*Math.sin(p),y+26*Math.sin(p)+13*Math.cos(p)+5,'{a}','a','middle');
  if(m==='x')g+=arr(cx,gy,x,gy,'x')+(Math.abs(x-cx)>24?lab((cx+x)/2,gy-8,'{x}','x','middle'):'');
  if(m!=='x'){const u=44*(m==='v'?-Math.sin(p):-Math.cos(p));if(Math.abs(u)>16)g+=lab(x+u+(u>0?5:-5),gy-6,`{${m}|x}`,m,u>0?'start':'end')}
  g+=ball(x,y,8,'b1')+`<ellipse cx="${x}" cy="${gy+3}" rx="9" ry="5" class="shade"/>`;
  const X=196,w=146,Y=104,h=56;g+=`<line x1="${X}" y1="${Y-70}" x2="${X}" y2="${Y+70}" class="gl thin"/><line x1="${X}" y1="${Y}" x2="${X+w+6}" y2="${Y}" class="gl thin"/><path d="${curve(X,w,Y,h,t=>F(2*PI*t))}" class="ln ${c}"/>`+T(X+6,Y-60,{x:'位置 x',v:'速度 v',a:'加速度 a'}[m],'c'+m,'start')+T(X+w,Y+18,'T','sm')+T(X+w/2,Y+18,'T/2','sm')+T(X+w/2,250-16,'影子的'+{x:'位置',v:'速度',a:'加速度'}[m]+'隨時間變化','sm')+ball(X+w*(p/(2*PI)%1),Y-h*F(p),6,'b1');
  const k=Math.abs(F(p));
  return{svg:g,out:[['轉過的角度 ωt',f1(p*180/PI,0)+'°'],[{x:'位移 x',v:'速度 v',a:'加速度 a'}[m],(F(p)<-.005?'−':'')+f1(k,2)+{x:' R',v:' Rω',a:' Rω²'}[m],{x:'\\vec{x}=R\\cos\\omega t',v:'\\vec{v}_x=-R\\omega\\sin\\omega t',a:'\\vec{a}_x=-R\\omega^2\\cos\\omega t'}[m]]],say:{x:'影子走得時快時慢，畫成圖就是餘弦曲線。',v:'影子在平衡點最快，在兩端瞬間停住。',a:'影子的加速度永遠指向平衡點，在兩端最大。'}[m]}}},
spring:{hue:HUE,h:150,ctl:[{k:'m',n:'物體質量 m',u:'kg',min:.5,max:4,step:.5,v:1},{k:'k',n:'彈性常數 k',u:'N/m',min:10,max:100,step:5,v:25},{k:'R',n:'振幅 R',u:'cm',min:5,max:20,step:1,v:15}],
 step(s,dt){s.ph+=Math.sqrt(s.k/s.m)*dt},
 draw(s){const w=Math.sqrt(s.k/s.m),r=s.R/100,ex=215,x=ex+s.R*4.6*Math.cos(s.ph),a=24+s.m*4,b=100;
  const g=`<rect x="8" y="42" width="10" height="${b-42}" class="dkf"/><rect x="8" y="${b}" width="344" height="4" class="dkf"/>`+spr(18,x-a/2,b-a/2)+`<rect x="${x-a/2}" y="${b-a}" width="${a}" height="${a}" rx="4" class="b1"/>`+[-1,0,1].map(i=>`<line x1="${ex+i*s.R*4.6}" y1="${b-52}" x2="${ex+i*s.R*4.6}" y2="${b+10}" class="gl dash"/>`+T(ex+i*s.R*4.6,b+(i||s.R>10?26:43),['左端 −R','平衡點','右端 +R'][i+1],'sm')).join('');
  return{svg:g,out:[['週期 T',f1(2*PI/w,2)+' s','T=2\\pi\\sqrt{\\frac{m}{k}}'],['最大速率 v<sub>max</sub>',f1(r*w,2)+' m/s','v_{\\text{max}}=R\\omega'],['最大加速度 a<sub>max</sub>',f1(r*w*w,2)+' m/s²','a_{\\text{max}}=R\\omega^2']]}}},
// 三個星球並排，擺長相同、同時放手，快慢依實際週期。沒有控制項，點一下圖可以暫停
pend:{h:332,bare:1,al:'三個星球上的小角度單擺，',ctl:[],
 step(s,dt){s.t=(s.t||0)+dt;if(s.t>=60)s.t=0},
 draw(s){const P=[['地球',9.8,'ea'],['月球',1.6,'mo'],['木星',24.8,'ju']],L=140,y0=24,X=i=>151+84*i,t=s.t||0;let g='';
  P.forEach(([n,gr,c],i)=>{const x=X(i),w=2*PI*Math.sqrt(1/gr),q=rad(10)*Math.cos(2*PI*t/w),bx=x+L*Math.sin(q),by=y0+L*Math.cos(q),id='pl'+i;
   const D={ea:'<ellipse cx="-30" cy="262" rx="26" ry="16" class="land"/><ellipse cx="24" cy="250" rx="20" ry="7" class="land"/>',mo:'<ellipse cx="-22" cy="222" rx="8" ry="3.5" class="crat"/><ellipse cx="15" cy="216" rx="5" ry="2" class="crat"/><ellipse cx="27" cy="226" rx="7" ry="3" class="crat"/>',ju:'<path d="M-45 217Q0 205 45 217V221Q0 210 -45 221z" class="band"/><path d="M-45 227Q0 217 45 227V232Q0 222 -45 232z" class="band"/><ellipse cx="18" cy="219" rx="8" ry="3" class="spot"/>'}[c].replace(/cy="262"/,'cy="222"').replace(/cy="250"/,'cy="213"');
   g+=`<clipPath id="${id}"><rect x="${x-40}" y="6" width="80" height="222" rx="8"/></clipPath><g clip-path="url(#${id})"><rect x="${x-40}" y="6" width="80" height="222" class="nsky"/>`+[[-31,44],[27,34],[-22,112],[33,96],[-33,172],[30,160],[10,190]].map(([a,b],k)=>`<circle cx="${x+a}" cy="${b}" r="${k%3?.8:1.3}" class="star"/>`).join('')+`<g transform="translate(${x} 0)"><circle cx="0" cy="${c==='mo'?284:c==='ea'?310:360}" r="${c==='mo'?80:c==='ea'?106:154}" class="${c}"/>${D}</g><rect x="${x-24}" y="16" width="48" height="8" rx="2" class="beam"/><line x1="${x}" y1="${y0}" x2="${x}" y2="${y0+L+20}" class="star dash2"/><line x1="${x}" y1="${y0}" x2="${bx}" y2="${by}" class="cord"/>${ball(bx,by,9,'pb')}</g>`+T(x,251,n,'bd')+T(x,277,gr.toFixed(1)+' m/s²')+T(x,302,w.toFixed(2)+' s','bd')+T(x,326,Math.floor(t/w+1e-6)+' 次')});
  g+=arr(74,y0+L/2-16,74,y0,'dkl')+arr(74,y0+L/2+22,74,y0+L,'dkl')+seg2(64,y0,84,y0,'gl thin')+seg2(64,y0+L,84,y0+L,'gl thin')+T(6,y0+L/2,'擺長 ℓ','','start')+T(6,y0+L/2+19,'都是 1.00 m','','start')+T(4,277,'重力加速度 g','','start')+T(4,302,'週期 T','','start')+T(4,326,'已來回擺動','','start')+[232,259,284,309].map(y=>seg2(2,y,358,y,'gl thin')).join('').replace('y1="232"','y1="234"').replace('y2="232"','y2="234"');
  return{svg:g,out:[]}}},
chord:{h:236,still:1,ctl:[{k:'d',n:'轉過的角度 Δθ',u:'°',min:6,max:180,step:2,v:110}],
 draw(s){const d=rad(s.d),cx=170,cy=122,R=92,a0=rad(-25),p=a=>[cx+R*Math.cos(a),cy-R*Math.sin(a)],A=p(a0),B=p(a0+d),t=[-Math.sin(a0),-Math.cos(a0)];
  const g=ball(cx,cy,R,'ring')+seg2(cx,cy,...A,'gl thin')+seg2(cx,cy,...B,'gl thin')+`<path d="M${A[0]} ${A[1]}A${R} ${R} 0 0 0 ${B[0]} ${B[1]}" class="trail b2"/>`+seg2(A[0]-t[0]*26,A[1]-t[1]*26,A[0]+t[0]*130,A[1]+t[1]*130)+arr(...A,...B,'v')+ball(cx,cy,3.5,'dk')+T(cx-6,cy+20,'圓心')+T(cx+46*Math.cos(a0)-5,cy-46*Math.sin(a0)+16,'R')+T(cx+(R+13)*Math.cos(a0+d*.62),cy-(R+13)*Math.sin(a0+d*.62)+5,s.d>30?'S':'')+ball(...A,7,'b1')+ball(...B,7,'b1 pale')+T(A[0]+12,A[1]+16,'起點','sm','start')+T(A[0]+t[0]*130+8,A[1]+t[1]*130+16,'切線','sm','start')+(s.d>36?lab((A[0]+B[0])/2-34,(A[1]+B[1])/2+4,'Δr','v')+vecOn((A[0]+B[0])/2-34,(A[1]+B[1])/2+4,'Δr','v'):'');
  return{svg:g,out:[['弧長 S',f1(d,2)+' R','S=R\\Delta\\theta'],['位移 Δr 的大小',f1(2*Math.sin(d/2),2)+' R','|\\Delta\\vec{r}|'],['位移 Δr 和切線的夾角',f1(s.d/2,0)+'°']],say:s.d>60?'角度很大：位移比弧長短，方向也偏離切線。':s.d>16?'兩者愈來愈接近了，再把角度調小。':'角度很小時，位移的大小幾乎等於弧長，方向幾乎就是切線。'}}},
table:{h:296,seg:{k:'m',v:'f',o:[['f','看力'],['v','看速度']]},btn:{k:'cut',n:['剪斷繩子','重新接上繩子']},on(k,s){if(k==='cut'){s.d=0;s.p0=s.ph}},ctl:[{k:'R',n:'半徑 R',u:'m',min:1.2,max:1.6,step:.1,v:1.2},{k:'v',n:'速率 v',u:'m/s',min:3.5,max:5,step:.1,v:4}],
 step(s,dt){if(s.cut)s.d=(s.d||0)+s.v*26*dt;else s.ph+=s.v/s.R*.25*dt},
 draw(s){const cx=180,cy=148,r=s.R*84,F=.5*s.v*s.v/s.R,k=9.4,a=s.cut?s.p0:s.ph,c=Math.cos(a),n=Math.sin(a),x0=cx+r*c,y0=cy-r*n,d=s.cut?Math.min(s.d||0,260):0,x=x0-n*d,y=y0-c*d,f=s.m==='f',L=F*k;
  // 沿著半徑往內 u 像素、往旁邊 w 像素的點
  const p=(u,w)=>[x-c*u+n*w,y+n*u+c*w];
  let g=ball(cx,cy,r,'ring');
  if(s.cut)g+=seg2(cx,cy,cx+r*.5*c,cy-r*.5*n,'gl')+seg2(x0,y0,x,y)+ball(x0,y0,7,'b1 pale');else g+=seg2(cx,cy,x,y,'gl');
  if(f&&!s.cut){const t=p(L/2,-34),q=p(L/2,52);g+=net(...p(0,15),...p(L,15))+arr(x,y,...p(L,0),'f')+lab(t[0],t[1]+5,'張力 {T}','f','middle')+lab(q[0],q[1]+5,'向心合力 {F|c}','r','middle')}
  if(!f){const V=s.v*17,e=[x-n*V,y-c*V];g+=arr(x,y,...e,'v')+lab(e[0]-n*16,e[1]-c*16+5,'速度 {v}','v','middle')+(s.cut?'':T(...(o=>[o[0],o[1]+5])(p(r/2,16)),'R'))}
  g+=ball(cx,cy,5,'dk')+ball(x,y,11,'b1')+T(4,16,'俯視圖','sm','start')+T(4,34,'m＝0.50 kg','sm','start');
  return{svg:g,out:f?(s.cut?[['水平方向的合力 F<sub>c</sub>','0 N']]:[['張力 T＝向心合力 F<sub>c</sub>',f1(F)+' N','T=F_c=\\frac{mv^2}{R}'],['向心加速度 a<sub>c</sub>',f1(s.v*s.v/s.R)+' m/s²','a_c=\\frac{v^2}{R}']]):[['速率 v',f1(s.v)+' m/s','v=R\\omega']],say:s.cut?'沒有張力，就沒有向心合力。球沿著剪斷瞬間的切線方向，等速直線離開。':f?'只有張力一個力，所以張力就是向心合力，兩者一樣長、都指向圓心。沒有任何力把球往外拉。':'速度永遠沿著切線方向，和指向圓心的力互相垂直。'}}},
shm:{hue:HUE,zero:'歸零',h:308,seg:{k:'m',v:'xv',multi:1,o:[['x','位移 x'],['v','速度 v'],['a','加速度 a']]},ctl:[{k:'deg',n:'轉過的角度 ωt',u:'°',min:0,max:1080,step:1,v:50,ph:1,pre:s=>{const n=Math.floor(s.deg/360);return n?`（轉了 ${n} 圈又 ${s.deg%360}°，位置和 ${s.deg%360}° 時相同）`:'（超過 360° 就是第 2 圈，角度會繼續累加）'}}],
 step(s,dt){s.ph+=1.1*dt},
 draw(s){const cx=205,cy=102,R=70,p=s.ph,x=cx+R*Math.cos(p),y=cy-R*Math.sin(p),b=262,L=58,on=k=>s.m.includes(k),V={v:[-Math.sin(p),-Math.cos(p),b-46],a:[-Math.cos(p),Math.sin(p),b-63]};
  let g=ball(cx,cy,R,'ring')+seg2(cx,cy,x,y,'gl thin')+ball(cx,cy,3.5,'dk')+seg2(x,y,x,b-36)+`<rect x="10" y="${b-50}" width="10" height="50" class="dkf"/><rect x="10" y="${b}" width="340" height="4" class="dkf"/>`+spr(20,x-18,b-18)+`<rect x="${x-18}" y="${b-36}" width="36" height="36" rx="4" class="b1"/>`;
  // 小球的箭頭投影到水平方向，就是物體的箭頭；物體的三個向量都在同一條直線上，用正負號表示方向
  for(const k of ['a','v'])if(on(k)){const [vx,vy,h]=V[k],ex=x+L*vx,ey=y+L*vy,w=k==='v'?[15*Math.cos(p),-15*Math.sin(p)]:[14*Math.sin(p),14*Math.cos(p)];
   g+=seg2(ex,ey,ex,h)+arr(x,y,ex,ey,k)+lab(x+30*vx+w[0],y+30*vy+w[1]+6,`{${k}}`,k,'middle')+arr(x,h,ex,h,k)+(Math.abs(vx)>.12?lab(ex+(vx>0?6:-6),h+5,`{${k}|x}`,k,vx>0?'start':'end'):'')}
  if(on('x'))g+=seg2(cx,b-36,cx,b+22)+seg2(x,b,x,b+22)+arr(cx,b+15,x,b+15,'x')+(Math.abs(x-cx)>6?lab(x+(x>cx?7:-7),b+20,'{x}','x',x>cx?'start':'end'):'');
  g+=ball(x,y,9,'b1')+[-1,0,1].map(i=>seg2(cx+i*R,b+4,cx+i*R,b+10,'gl thin')+T(cx+i*R,b+40,['−R','平衡點','+R'][i+1],'sm')).join('');
  const O=[];if(on('x'))O.push(['位移 x',mg(Math.cos(p))+' R','\\vec{x}=R\\cos\\omega t']);if(on('v'))O.push(['速度 v<sub>x</sub>',mg(V.v[0])+' Rω','\\vec{v}_x=-R\\omega\\sin\\omega t']);if(on('a'))O.push(['加速度 a<sub>x</sub>',mg(V.a[0])+' Rω²','\\vec{a}_x=-R\\omega^2\\cos\\omega t']);
  return{svg:g,out:O,say:(O.length?'向右為正、向左為負。':'按下面的按鈕，把向量畫出來。')+(on('a')?'加速度的方向永遠和位移相反，在兩端最長。':on('v')?'速度在平衡點最長，在兩端是零。':'')}}},
wave:{hue:HUE,h:322,ctl:[{k:'t',n:'時間 t（一個週期 T 分成 12 格）',u:'格',min:0,max:12,step:.1,v:12,live:1}],
 step(s,dt){s.t=s.t>=12?(s.w=(s.w||0)+dt)>1.5?(s.w=0):12:Math.min(12,s.t+dt*2.2)},
 draw(s){const ex=200,A=92,y=i=>24+i*22,X=i=>ex+A*Math.cos(i*PI/6);let g=[-1,0,1].map(i=>seg2(ex+i*A,14,ex+i*A,300)+T(ex+i*A,314,['−R','平衡點','+R'][i+1],'sm')).join('')+`<rect x="34" y="12" width="6" height="288" class="dkf"/>`,d='';
  for(let i=0;i<=12&&i<=s.t+.001;i++)g+=`<g class="snap">${spr(40,X(i)-8,y(i),9).replace(/9(?=[L"])/g,'9')}</g><rect x="${X(i)-8}" y="${y(i)-8}" width="16" height="16" rx="3" class="b2"/>`+(i%3?'':T(30,y(i)+5,['0','T/4','T/2','3T/4','T'][i/3],'sm','end'));
  for(let i=0;i<=s.t+.001;i+=.1)d+=(i?'L':'M')+X(i).toFixed(1)+' '+y(i).toFixed(1);
  g+=`<path d="${d}" class="ln x"/>`+ball(X(s.t),y(s.t),6,'b1');
  return{svg:g,out:[['經過的時間 t',f1(s.t/12,2)+' T'],['位移 x',mg(Math.cos(s.t*PI/6))+' R','\\vec{x}=R\\cos\\omega t'],['這一格移動',s.t<.05?'0.00 R':f1(Math.abs(X(Math.ceil(s.t-.001))-X(Math.ceil(s.t-.001)-1))/A,2)+' R']],say:'每張照片間隔一樣久。端點附近一格只移動 0.13 R，平衡點附近一格移動 0.50 R。'}}},
// 位移、速度、加速度三張圖共用時間軸；底色較亮的是離平衡點不到 R/2 的時段
xva:{hue:HUE,h:372,ctl:[{k:'t',n:'時間 t（一個週期 T 分成 12 格）',u:'格',min:0,max:12,step:.1,v:2,live:1}],
 step(s,dt){s.t=(s.t+dt*1.6)%12},
 draw(s){const x0=70,w=276,X=t=>x0+t*w/12,p=s.t*PI/6,A=32,cx=200,R=74,ox=cx+R*Math.cos(p),oy=48,G=[['x',134,Math.cos,'R'],['v',222,q=>-Math.sin(q),'Rω'],['a',310,q=>-Math.cos(q),'Rω²']];
  let g=[[2,4],[8,10]].map(b=>`<rect x="${X(b[0])}" y="92" width="${X(b[1])-X(b[0])}" height="256" class="sun2"/>`).join('')+`<rect x="${cx-R/2}" y="${oy-20}" width="${R}" height="40" class="sun2"/>`
   +`<rect x="22" y="${oy-20}" width="8" height="40" class="dkf"/>`+spr(30,ox-13,oy)+[-1,0,1].map(i=>seg2(cx+i*R,oy-22,cx+i*R,oy+20)+T(cx+i*R,oy+36,['−R','平衡點','+R'][i+1],'sm')).join('')+`<rect x="${ox-13}" y="${oy-13}" width="26" height="26" rx="4" class="b1"/>`+arr(ox,oy-26,ox-46*Math.sin(p),oy-26,'v')+(Math.abs(Math.sin(p))>.2?lab(ox-46*Math.sin(p)+(Math.sin(p)>0?-6:6),oy-21,'{v|x}','v',Math.sin(p)>0?'end':'start'):'');
  for(const[k,y,f,u]of G){let d='';for(let i=0;i<=120;i++)d+=(i?'L':'M')+X(i/10).toFixed(1)+' '+(y-A*f(i*PI/60)).toFixed(1);
   g+=seg2(x0,y,x0+w,y,'gl thin')+seg2(x0,y-A-6,x0,y+A+6,'gl thin')+T(x0-6,y-A+5,'+'+u,'sm','end')+T(x0-6,y+A+5,'−'+u,'sm','end')+lab(14,y+5,k==='x'?'{x}':`{${k}|x}`,k)+`<path d="${d}" class="ln ${k}"/>`}
  // 位移圖的切線：斜率就是速度
  {const m=A*Math.sin(p)*PI/6/(w/12),L=26/Math.hypot(1,m),y=134-A*Math.cos(p);g+=`<line x1="${Math.max(x0,X(s.t)-L)}" y1="${y-Math.min(L,X(s.t)-x0)*m}" x2="${X(s.t)+L}" y2="${y+L*m}" class="ln v"/>`}
  g+=seg2(X(s.t),92,X(s.t),348)+G.map(([k,y,f])=>ball(X(s.t),y-A*f(p),5.5,'dk')).join('')+['0','T/4','T/2','3T/4','T'].map((t,i)=>T(X(i*3),365,t,'sm')).join('');
  const c=Math.abs(Math.cos(p)),n=Math.abs(Math.sin(p));
  return{svg:g,out:[['位移 x',mg(Math.cos(p))+' R','\\vec{x}=R\\cos\\omega t'],['速度 v<sub>x</sub>',mg(-Math.sin(p))+' Rω','\\vec{v}_x=-R\\omega\\sin\\omega t'],['加速度 a<sub>x</sub>',mg(-Math.cos(p))+' Rω²','\\vec{a}_x=-R\\omega^2\\cos\\omega t']],say:c<.06?'在平衡點：速度最大，加速度是零。位移圖的切線最陡。':n<.06?'在端點：速度是零，加速度最大。位移圖的切線是水平的。':c<.5?'在平衡點附近，移動得快。':'在端點附近，移動得比較慢。'}}},
vspring:{hue:HUE,h:326,ctl:[{k:'m',n:'物體質量 m',u:'kg',min:.2,max:.8,step:.1,v:.5},{k:'R',n:'振幅 R',u:'cm',min:2,max:10,step:1,v:7}],
 step(s,dt){s.ph+=Math.sqrt(40/s.m)*dt},
 draw(s){const k=40,G=10,w=Math.sqrt(k/s.m),c=5,y0=74,e=s.m*G/k*100,ye=y0+e*c,x=-s.R*Math.cos(s.ph),y=ye+x*c,X=120,h=34,Fs=k*(e+x)/100,W=s.m*G,q=14;
  const cy=y+h/2,nt=W-Fs;
  const g=`<rect x="70" y="6" width="100" height="10" class="roof"/>`+sprV(X,16,y)+seg2(40,y0,330,y0)+T(332,y0-6,'彈簧原長的位置','sm','end')+seg2(40,ye,330,ye)+T(332,ye-6,'平衡點','sm','end')+`<rect x="${X-19}" y="${y}" width="38" height="${h}" rx="4" class="b1"/>`+arr(X,cy,X,cy+W*q,'f','重力 {mg}',8,Math.max(0,18-(W+Fs)*q))+arr(X,cy,X,cy-Fs*q,'f','彈力 {F|s}',Fs>0?10:8,2)+(Math.abs(x)>.6?arr(62,ye,62,y,'x')+lab(54,(ye+y)/2+5,'{x}','x','end'):'')+net(X+66,cy,X+66,cy+nt*q,'合力 {F}',16,nt>0?-4:12,'start')+ball(X,cy,3,'dk');
  return{svg:g,out:[['週期 T',f1(2*PI/w,2)+' s','T=2\\pi\\sqrt{\\frac{m}{k}}'],['平衡時彈簧伸長 x<sub>0</sub>',f1(e)+' cm','x_0=\\frac{mg}{k}'],['合力 F（向下為正）',mg(nt)+' N','\\res{\\vec{F}}=-k\\vec{x}']],say:Math.abs(nt)<.35?'在平衡點附近，彈力和重力幾乎抵銷，合力接近零。':nt>0?'物體在平衡點上方，合力向下。':'物體在平衡點下方，合力向上。'}}},
// 串聯、並聯（內容依老師的補充講義 4-1，圖重新繪製）。k 的單位 N/m，伸長量的單位 cm
ser:{hue:HUE,h:252,still:1,ctl:KF,
 draw(s){const a=18,n=76,p=2.9,x1=s.F/s.k1*100,x2=s.F/s.k2*100,X=x1+x2,j=a+n+x1*p,e=a+2*n+X*p,o=a+2*n;
  const wall=y=>`<rect x="8" y="${y-20}" width="10" height="40" class="dkf"/>`;
  let g=wall(34)+spr(a,a+n,34,7)+spr(a+n,o,34,7)+ball(a+n,34,3,'dk')+ball(o,34,3,'dk')+T(a+n/2,20,'k₁','bd')+T(a+n*1.5,20,'k₂','bd')+T(352,38,'原長','sm','end');
  g+=wall(112)+spr(a,j,112,7)+spr(j,e,112,7)+ball(j,112,3,'dk')+ball(e,112,3,'dk')+arr(e,112,e+16+s.F*2.6,112,'f')+T(e+10+s.F*1.3,99,'F','cf');
  g+=seg2(a+n,40,a+n,146)+seg2(o,40,o,58)+seg2(o,186,o,242)+seg2(o+x1*p,120,o+x1*p,146)+seg2(e,120,e,242)+seg2(j,120,j,146);
  g+=arr(a+n,142,j,142,'x')+T((a+n+j)/2,161,'x₁','cx')+arr(o+x1*p,142,e,142,'x')+T((o+x1*p+e)/2,161,'x₂','cx');
  g+=wall(204)+spr(a,e,204,14)+ball(e,204,3,'dk')+arr(e,204,e+16+s.F*2.6,204,'f')+T(e+10+s.F*1.3,191,'F','cf')+T(a+n,184,'等效彈簧 kₛ','bd')+arr(o,236,e,236,'x')+T(o-8,241,'x＝x₁＋x₂','cx','end');
  return{svg:g,out:[['k₁ 的伸長量 x₁',f1(x1)+' cm','x_1=\\frac{F}{k_1}'],['k₂ 的伸長量 x₂',f1(x2)+' cm','x_2=\\frac{F}{k_2}'],['總伸長量 x',f1(X)+' cm','x=x_1+x_2'],['等效彈性常數 kₛ',f1(s.F/X*100)+' N/m','\\frac{1}{k_s}=\\frac{1}{k_1}+\\frac{1}{k_2}']],say:(s.k1===s.k2?'兩條一樣硬，伸長量也一樣。':'兩條受到的力一樣大，較軟的那一條伸長得比較多。')+'等效彈簧比任何一條都軟。'}}},
par:{hue:HUE,h:290,still:1,ctl:KF,
 draw(s){const a=18,n=150,p=7,x=s.F/(s.k1+s.k2)*100,o=a+n,e=o+x*p,F1=s.k1*x/100,F2=s.F-F1,wall=(y,h)=>`<rect x="8" y="${y-h}" width="10" height="${2*h}" class="dkf"/>`,bar=(X,y)=>`<rect x="${X-3}" y="${y-24}" width="6" height="48" rx="2" class="dkf"/>`;
  let g=wall(50,34)+spr(a,o,32,11)+spr(a,o,68,11)+bar(o,50)+T(a+n/2,19.5,'k₁','bd')+T(a+n/2,94,'k₂','bd')+T(352,54,'原長','sm','end');
  g+=wall(140,34)+spr(a,e,122,11)+spr(a,e,158,11)+bar(e,140)+arr(e+3,140,e+20+s.F*3.4,140,'f')+T(e+12+s.F*1.7,127,'F','cf');
  g+=seg2(o,76,o,206)+seg2(o,262,o,280)+seg2(e,166,e,280)+arr(o,192,e,192,'x')+T(o-8,197,'x₁＝x₂＝x','cx','end');
  g+=wall(240,20)+spr(a,e,240,11)+ball(e,240,3,'dk')+arr(e,240,e+20+s.F*3.4,240,'f')+T(e+12+s.F*1.7,227,'F','cf')+T(a+n/2,222,'等效彈簧 kₚ','bd')+arr(o,274,e,274,'x')+T(o-8,279,'x','cx','end');
  return{svg:g,out:[['k₁ 出的力 F₁',f1(F1)+' N','F_1=k_1x'],['k₂ 出的力 F₂',f1(F2)+' N','F_2=k_2x'],['伸長量 x',f1(x)+' cm','x=\\frac{F}{k_1+k_2}'],['等效彈性常數 kₚ',(s.k1+s.k2)+' N/m','k_p=k_1+k_2']],say:(s.k1===s.k2?'兩條一樣硬，各出一半的力。':'兩條伸長一樣多，較硬的那一條出比較多力。')+'等效彈簧比任何一條都硬。'}}},
fxk:{hue:HUE,h:298,still:1,ctl:KF.slice(0,2),
 draw(s){const x0=48,y0=252,w=230,h=206,U=20,V=20,L=[['k₁',s.k1,0],['k₂',s.k2,0],['kₛ',s.k1*s.k2/(s.k1+s.k2),1],['kₚ',s.k1+s.k2,1]].sort((a,b)=>a[1]-b[1]);
  let g=arr(x0,y0,x0+w+36,y0,'dkl')+arr(x0,y0,x0,y0-h-34,'dkl')+T(x0+w+40,y0+5,'x','cx','start')+T(x0-10,y0-h-24,'F','cf','end')+T(x0-8,y0+16,'0','sm','end')+[5,10,15,20].map(i=>seg2(x0+w*i/U,y0,x0+w*i/U,y0+5,'gl thin')+T(x0+w*i/U,y0+20,i,'sm')+seg2(x0-5,y0-h*i/V,x0,y0-h*i/V,'gl thin')+T(x0-9,y0-h*i/V+5,i,'sm','end')).join('')+T(x0+w+22,y0+36,'伸長量（cm）','sm','end')+T(x0+10,y0-h-24,'力（N）','sm','start');
  // 標籤沿著圖框排開，太近時往前推，才不會疊在一起
  let last=-99;for(const[t,k,b]of L){const f=k/100*U,r=f<=V,X=r?x0+w:x0+w*V/f*1,Y=r?y0-h*f/V:y0-h,u=Math.max(last+(last<h&&last>h-20?30:21),r?h*f/V:h+(x0+w-X));last=u;g+=`<line x1="${x0}" y1="${y0}" x2="${X}" y2="${Y}" class="gl" style="stroke-width:${b?4.5:1.8}"/>`+(u<=h?T(x0+w+8,y0-u+5,t,b?'bd':'','start'):T(x0+w-(u-h),y0-h-8,t,b?'bd':''))}
  return{svg:g,out:[['串聯 kₛ',f1(s.k1*s.k2/(s.k1+s.k2))+' N/m','\\frac{1}{k_s}=\\frac{1}{k_1}+\\frac{1}{k_2}'],['並聯 kₚ',(s.k1+s.k2)+' N/m','k_p=k_1+k_2']],say:'由陡到平：並聯 kₚ、較硬的彈簧、較軟的彈簧、串聯 kₛ。'}}},
cut:{h:180,still:1,ctl:[{k:'a',n:'左段的長度（全長 12 等份）',u:'份',min:1,max:11,step:1,v:4}],
 draw(s){const a=30,w=300,u=w/12,c=a+u*s.a,b=12-s.a,gp=12;
  const br=(x1,x2,y,t)=>seg2(x1+2,y,x2-2,y,'gl thin')+seg2(x1+2,y-5,x1+2,y+5,'gl thin')+seg2(x2-2,y-5,x2-2,y+5,'gl thin')+T((x1+x2)/2,y+20,t,'bd');
  let g=T(180,18,'k＝60 N/m','bd')+spring12(a,a+w,46)+seg2(c,26,c,92);
  g+=spring12(a-gp/2,c-gp/2,112,s.a)+spring12(c+gp/2,a+w+gp/2,112,b)+br(a-gp/2,c-gp/2,140,'a＝'+s.a)+br(c+gp/2,a+w+gp/2,140,'b＝'+b);
  return{svg:g,out:[['左段 kₐ',f1(720/s.a)+' N/m','k_a=\\frac{a+b}{a}k'],['右段 k<sub>b</sub>',f1(720/b)+' N/m','k_b=\\frac{a+b}{b}k']],say:s.a===6?'剪成一樣長的兩段，每一段的彈性常數都是原本的 2 倍。':'兩段都比原本硬，'+(s.a<6?'左':'右')+'段比較短，所以比較硬。'}}},
two:{hue:HUE,h:170,wait:1,on(k,s){if(k==='x')s.A=0},ctl:[{k:'x',n:'物體的位移 x',u:'cm',min:-8,max:8,step:.5,v:6,live:1}],
 step(s,dt){if(!s.A){s.A=Math.abs(s.x)>=1?Math.abs(s.x):6;s.p=Math.acos(Math.max(-1,Math.min(1,s.x/s.A)))}s.p+=2.4*dt;s.x=Math.round(s.A*Math.cos(s.p)*10)/10},
 draw(s){const c=180,x=c+s.x*8,b=100,y=b-20,F1=s.x,F2=s.x*.5,d=s.x>0?-1:1,q=8.5;
  let g=`<rect x="8" y="44" width="10" height="${b-44}" class="dkf"/><rect x="342" y="44" width="10" height="${b-44}" class="dkf"/><rect x="8" y="${b}" width="344" height="4" class="dkf"/>`+spr(18,x-20,y,11)+spr(x+20,342,y,11)+`<rect x="${x-20}" y="${b-40}" width="40" height="40" rx="4" class="b1"/>`+seg2(c,34,c,b+14)+T(c,b+28,'平衡點','sm')+T(52,b+28,'k₁＝100 N/m','sm')+T(308,b+28,'k₂＝50 N/m','sm');
  if(s.x)g+=arr(x,48,x+d*Math.max(12,Math.abs(F1)*q),48,'f')+T(x+d*(Math.max(12,Math.abs(F1)*q)+8),53,'F₁','cf',d<0?'end':'start')+arr(x,24,x+d*Math.max(12,Math.abs(F2)*q),24,'f')+T(x+d*(Math.max(12,Math.abs(F2)*q)+8),29,'F₂','cf',d<0?'end':'start')+arr(c,b+46,x,b+46,'x')+T(x+(s.x>0?8:-8),b+51,'x','cx',s.x>0?'start':'end');
  const z=v=>f1(Math.abs(v))+' N'+(v?v>0?'，向左':'，向右':'');
  return{svg:g,out:[['左邊彈簧的力 F₁',z(F1),'F_1=k_1x'],['右邊彈簧的力 F₂',z(F2),'F_2=k_2x'],['合力 F',z(F1+F2),'\\res{F}=(k_1+k_2)x']],say:!s.x?'在平衡點，兩條彈簧都是原長，不出力。':s.x>0?'左邊的彈簧伸長，往左拉；右邊的彈簧壓縮，往左推。兩個力同方向。':'左邊的彈簧壓縮，往右推；右邊的彈簧伸長，往右拉。兩個力同方向。'}}},
// 單擺：磚牆與燈光的畫法參考老師指定的動畫，重新繪製。質量 1.0 kg、g＝9.8 m/s²。
// 老師 2026-12-26：軌跡、張力、重力、分量直接畫出，不放開關；不畫合力；擺角固定 10°；擺長畫長、擺錘畫小；電腦版控制項在左、圖在右（side）
pendr:{hue:HUE,side:1,h:496,seg:{k:'m',v:'',multi:1,o:[['v','速度 v']]},
 on(k,s){if(k==='u')s.q=rad(10)*s.u/100},
 ctl:[{k:'l',n:'擺長 ℓ',u:'m',min:.6,max:1.5,step:.1,v:1.5},{k:'u',n:'位置（端點是 ±100）',u:'',min:-100,max:100,step:1,v:100,live:1}],
 step(s,dt){const M=rad(10);if(s.p===undefined)s.p=Math.acos(s.u/100);s.p+=Math.sqrt(9.8/s.l)*dt*.6;s.dir=Math.sin(s.p)>0?-1:1;s.q=M*Math.cos(s.p);s.u=Math.round(100*Math.cos(s.p))},
 draw(s){const M=rad(10);if(s.q===undefined)s.q=M;if(Math.abs(s.q/M-Math.cos(s.p||0))>.02)s.p=Math.acos(Math.max(-1,Math.min(1,s.q/M)))*(s.dir>0?-1:1);
  const q=s.q,L=180+s.l*68,px=180,py=26,S=Math.sin(q),C=Math.cos(q),x=px+L*S,y=py+L*C,W=150,e=Math.abs(s.u)>=99,bot=Math.abs(s.u)<5,v=e?0:Math.sqrt(Math.max(0,19.6*s.l*(C-Math.cos(M)))),d=s.dir||-1,tn=C+v*v/9.8/s.l,sd=q<0?-1:1,an=q<0?'end':'start',na=q<0?'start':'end';
  const t=[x-S*tn*W,y-C*tn*W],w=[x,y+W],c=[x+S*C*W,y+C*C*W],h=[x-S*C*W,y+S*S*W],X=a=>px+L*Math.sin(a),Y=a=>py+L*Math.cos(a);
  let g=`<defs><pattern id="pdw" width="44" height="24" patternUnits="userSpaceOnUse"><rect width="44" height="24" class="mor"/><rect x="1" y="1" width="42" height="10" class="brk"/><rect x="-21" y="13" width="42" height="10" class="brk"/><rect x="23" y="13" width="42" height="10" class="brk"/></pattern><linearGradient id="pdl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="lt1"/><stop offset="1" class="lt2"/></linearGradient><radialGradient id="pdb" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#c3ccd3"/><stop offset="1" stop-color="#56646f"/></radialGradient></defs><rect width="360" height="496" rx="10" fill="url(#pdw)"/><path d="M166 8H194L308 496H52z" fill="url(#pdl)"/>`;
  g+=`<g class="shd"><line x1="${px+4}" y1="${py+6}" x2="${x+6}" y2="${y+8}"/><circle cx="${x+6}" cy="${y+8}" r="7"/></g>`;
  g+=`<path d="M${X(-M)} ${Y(-M)}A${L} ${L} 0 0 0 ${X(M)} ${Y(M)}" class="ring"/>`+[-M,0,M].map(a=>ball(X(a),Y(a),2.5,'dk')).join('')+seg2(px,py,px,py+L)+seg2(px,py,x,y,'gl')+ball(px,py,4.5,'dk');
  if(Math.abs(q)>.07)g+=`<path d="M${px} ${py+58}A58 58 0 0 ${q>0?0:1} ${px+58*S} ${py+58*C}" class="gl thin"/>`+T(px+S*50+13*sd,py+57,'θ');
  g+=T(px+24*S+14*sd,py+28,'ℓ');
  g+=(bot?'':seg2(...h,...w,'par')+seg2(...c,...w,'par'))+arr(x,y,...c,'fc')+arr(x,y,...h,'fc')
   +T(bot?x+14:c[0]+9*sd,c[1]-(bot?22:4),'mg cosθ','cfc',bot?'start':an)+(Math.abs(S)>.03?T(h[0]-5*sd,h[1]+14,'mg sinθ','cfc',na)+T(h[0]-5*sd,h[1]+31,'（回復力）','cfc',na):'')
   +(Math.abs(q)>.12?`<path d="M${x} ${y+62}A62 62 0 0 ${q>0?0:1} ${x+62*S} ${y+62*C}" class="gl thin"/>`+T(x+84*Math.sin(q/2),y+84,'θ','sm'):'');
  g+=arr(x,y,...w,'f')+lab(x-(bot?0:8*sd),y+W+19,'重力 {mg}','f','middle')+arr(x,y,...t,'f')+lab(t[0]+12*sd,t[1]+12,'張力 {T}','f',an);
  // 速度和 mg sinθ 在同一條切線上，所以把速度往擺繩的方向移開一點，才不會疊在一起
  if(s.m.includes('v')&&v>.03){const k=80*v*d,x1=x-14*S,y1=y-14*C,a=x1+C*k,b=y1-S*k;g+=arr(x1,y1,a,b,'v')+lab(a+(k>0?7:-7),b-3,'{v}','v',k>0?'start':'end')}
  g+=`<circle cx="${x}" cy="${y}" r="7" fill="url(#pdb)" class="bob"/>`;
  const O=[['張力 T',f1(9.8*tn,2)+' N'],['mg cosθ',f1(9.8*C,2)+' N'],['mg sinθ',f1(9.8*Math.abs(S),2)+' N'],['速率 v',f1(v,2)+' m/s']];
  return{svg:g,out:O,say:e?'在端點：速率是零，張力 T 和 mg cosθ 剛好抵銷，只剩下 mg sinθ 把擺錘拉回最低點。':bot?'在最低點：mg sinθ 是零，速率最大。張力 T 比重力 mg 大，多出來的部分讓擺錘轉彎。':'mg sinθ 沿著切線指向最低點，改變速率。張力 T 比 mg cosθ 大，多出來的部分讓擺錘轉彎。'}}}
};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function mountSim(el,key){const S=SIMS[key],s={ph:.7},id=k=>key+'-'+k;let run=!S.still&&!S.wait&&!calm,seen=true,last=0,raf=0;
 if(S.side)el.classList.add('side');if(S.cmp)el.classList.add('cmp');S.ctl.forEach(c=>{s[c.k]=c.v;if(c.ph)s.ph=rad(c.v)});if(S.seg)s[S.seg.k]=S.seg.v;
 el.innerHTML=`<svg viewBox="0 0 ${W} ${S.h}" role="img" aria-label="可以操作的示意圖"></svg><p class="say" aria-live="polite"></p><dl class="out rows"></dl><div class="ctl">${S.seg?`<div class="seg${S.seg.multi?' multi':''}" role="group">${S.seg.o.map(o=>`<button type="button" data-g="${o[0]}">${o[1]}</button>`).join('')}</div>`:''}${S.ctl.map(c=>`<div class="${c.cls||''}"><label for="${id(c.k)}"><span>${S.hue?tint(c.n,1):sb(c.n)}</span><b id="${id(c.k)}-n"></b><input type="range" id="${id(c.k)}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}"></label>${c.pm?`<div class="pm"><button type="button" data-k="${c.k}" data-d="-1" aria-label="減少 ${c.step}">− ${c.step}</button><button type="button" data-k="${c.k}" data-d="1" aria-label="增加 ${c.step}">＋ ${c.step}</button></div>`:''}${c.pre?`<p class="pre" id="${id(c.k)}-p" aria-live="polite"></p>`:''}</div>`).join('')}<div class="bts">${S.still||S.bare?'':'<button type="button" class="play"></button>'}${S.btn?'<button type="button" class="play alt"></button>':''}${S.zero?`<button type="button" class="play zero">${S.zero}</button>`:''}</div></div>`;
 const q=x=>el.querySelector(x),svg=q('svg'),say=q('.say'),out=q('.out'),pb=S.still||S.bare?null:q('.play'),bt=S.btn&&q('.alt');let ot='',st='',pt={};
 const paint=()=>{const r=S.draw(s);svg.innerHTML=r.svg;const o=r.out.map(a=>`<div><dt><b>${tint(a[0],S.hue)}</b>${a[2]?`<span>${tex(a[2],0,S.hue)}</span>`:''}</dt><dd>${a[1]}</dd></div>`).join('');if(o!==ot)out.innerHTML=ot=o;out.hidden=!o;if(st!==(r.say||''))say.innerHTML=tint(st=r.say||'',S.hue);say.hidden=!r.say;
  S.ctl.forEach(c=>{if(c.ph)s[c.k]=Math.round(s.ph*180/PI);const i=q('#'+id(c.k));if(+i.value!==s[c.k])i.value=s[c.k];q('#'+id(c.k)+'-n').textContent=c.fmt?c.fmt(s[c.k]):(Number.isInteger(c.step)?s[c.k]:+(+s[c.k]).toFixed(2))+' '+c.u;if(c.pre){const h=c.pre(s);if(h!==pt[c.k])q('#'+id(c.k)+'-p').innerHTML=pt[c.k]=h}});
  el.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',S.seg.multi?s[S.seg.k].includes(b.dataset.g):b.dataset.g==s[S.seg.k]));if(pb)pb.textContent=run?'暫停':'播放';if(bt)bt.textContent=S.btn.n[s[S.btn.k]?1:0]};
 const tick=t=>{raf=0;if(!run||!el.isConnected)return;const dt=Math.min(.05,(t-last)/1000);last=t;S.step(s,dt);paint();go()};
 const go=()=>{if(run&&seen&&!raf)raf=requestAnimationFrame(tick)};
 S.ctl.forEach(c=>q('#'+id(c.k)).addEventListener('input',e=>{s[c.k]=+e.target.value;if(c.ph)s.ph=rad(s[c.k]);if(c.ph||c.live)run=false;if(S.on)S.on(c.k,s);paint()}));
 // 一次加減一格的按鈕（控制項加 pm:1）
 el.querySelectorAll('.pm button').forEach(b=>b.onclick=()=>{const i=q('#'+id(b.dataset.k));+b.dataset.d>0?i.stepUp():i.stepDown();i.dispatchEvent(new Event('input'))});
 el.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{const v=s[S.seg.k],g=b.dataset.g;s[S.seg.k]=S.seg.multi?(v.includes(g)?v.replace(g,''):v+g):typeof S.seg.v==='number'?+b.dataset.g:b.dataset.g;paint()});
 if(S.bare){q('.ctl').hidden=true;const f=()=>{run=!run;last=performance.now();go()};svg.setAttribute('role','button');svg.setAttribute('tabindex','0');svg.setAttribute('aria-label',(S.al||'')+'按一下暫停或繼續');svg.style.cursor='pointer';svg.onclick=f;svg.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}}
 if(pb)pb.onclick=()=>{run=!run;last=performance.now();paint();go()};
 // 歸零：回到 0° 並停住，再按播放就從頭開始
 if(S.zero)q('.zero').onclick=()=>{s.ph=0;run=false;paint()};
 if(bt)bt.onclick=()=>{s[S.btn.k]=!s[S.btn.k];S.on(S.btn.k,s);run=true;last=performance.now();paint();go()};
 const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=performance.now();go()});io.observe(el);paint()}
