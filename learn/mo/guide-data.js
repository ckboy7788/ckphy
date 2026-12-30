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
// 選修 II 第 2 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-mo.js）
// 下面這一段和 sims-tq.js 開頭相同（sims-nt.js 裡的沒有放到外面）
const HT={tq:1,F:"f",N:"f",T:"f",W:"f",f:"f","τ":"f",x:"x",r:"x",d:"x"},POS='#e8590c',D2=PI/180;
const f1_=v=>(+v).toFixed(1);
const ln_=(x1,y1,x2,y2,st)=>`<line x1="${f1_(x1)}" y1="${f1_(y1)}" x2="${f1_(x2)}" y2="${f1_(y2)}" style="${st}"/>`;
const rc_=(x,y,w,h,st)=>`<rect x="${f1_(x)}" y="${f1_(y)}" width="${f1_(w)}" height="${f1_(h)}" style="${st}"/>`;
const pa_=(d,st)=>`<path d="${d}" style="fill:none;${st}"/>`;
const A_=(x1,y1,x2,y2,c,lb,dx,dy)=>arr(...[x1,y1,x2,y2].map(v=>+f1_(v)),c,lb,dx,dy);
const B_=(x,y,r,c)=>ball(f1_(x),f1_(y),r,c);
const hd=(x,y,u,v,c,k=5.5)=>`<path d="M${f1_(x+u*k)} ${f1_(y+v*k)}L${f1_(x-u*k-v*k*.9)} ${f1_(y-v*k+u*k*.9)}L${f1_(x-u*k+v*k*.9)} ${f1_(y-v*k-u*k*.9)}z" style="fill:${c}"/>`;
const plot=(x0,y0,k,h,n,f,st)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f1_(x0+k*i/n)+' '+f1_(y0-h*f(i/n));return pa_(d,st)};
const RED='stroke:var(--a);stroke-width:3',GRN='stroke:var(--x);stroke-width:3',DSH='stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.2;opacity:.7',WIR='stroke:currentColor;stroke-width:2.2';
const go_=(s,dt,v)=>{s.p=((s.p||0)+dt*v)%1e5};
const BLK='stroke:currentColor;stroke-width:2.2',BG='light-dark(#fff,#10202e)';
const lbW=(x,y,t,c='bd',a)=>`<g style="paint-order:stroke;stroke:${BG};stroke-width:6px">${T(x,y,t,c,a)}</g>`;
const WH='light-dark(#fff,#132331)',WOOD='light-dark(#f3cf8d,#8a6a33)';
const sp=(v,n=1)=>(+v.toFixed(n)>0?'+':'')+sg(v,n),BLU='stroke:var(--v);stroke-width:3',FX='fill:var(--x);opacity:.3';
const RC='#d9604a',BC='#2f6fe4',sn=d=>Math.sin(d*D2),cn=d=>Math.cos(d*D2),dash=(a,b,c,d)=>ln_(a,b,c,d,DSH);
const dot=(x,y,c=POS,r=7,op=1)=>`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:${c};opacity:${op}${op===1?';stroke:#fff;stroke-width:1.5':''}"/>`;
const gd=(y,x=0,w=360)=>rc_(x,y,w,7,'fill:#8b949e')+ln_(x,y,x+w,y,'stroke:#4c5866;stroke-width:1.6');
const poly=(p,st)=>`<path d="M${p.map(q=>f1_(q[0])+' '+f1_(q[1])).join('L')}z" style="${st}"/>`;
const vn=(x,y,t,c,an='middle')=>{const n=t.replace(/[−＋]/g,'').length,w=t.length*10,x0=an==='middle'?x-w/2:an==='end'?x-w:x;let g=`<text x="${f1_(x)}" y="${f1_(y)}" class="lb ${c}" text-anchor="${an}" style="font-weight:700;font-size:15px">${t}</text>`;[...t].forEach((q,i)=>{if(/[A-Z]/.test(q))g+=`<path d="M${f1_(x0+i*10-1)} ${f1_(y-15)}h11m-3.500 -2.700l3.500 2.700l-3.500 2.700" class="ln ${c}" style="stroke-width:1.5"/>`});return g};
const arcA=(x,y,r,a,b,st='stroke:currentColor;stroke-width:1.5')=>`<path d="M${f1_(x+r*cn(a))} ${f1_(y-r*sn(a))}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?0:1} ${f1_(x+r*cn(b))} ${f1_(y-r*sn(b))}" style="fill:none;${st}"/>`;
const trk=(X,Y,f,T,st,n=60)=>{let d='';for(let i=0;i<=n;i++){const[a,b]=f(T*i/n);d+=(i?'L':'M')+f1_(X(a))+' '+f1_(Y(b))}return pa_(d,st)};
const PTH='stroke:currentColor;stroke-width:2.2;opacity:.75',PTD='stroke:currentColor;stroke-width:1.8;stroke-dasharray:5 5;opacity:.6';
const man=(x,y,k=1)=>`<g transform="translate(${f1_(x)} ${f1_(y)}) scale(${k})" style="stroke:currentColor;stroke-width:3;stroke-linecap:round;fill:none"><circle cx="0" cy="-46" r="7" style="fill:#f3c9a0"/><path d="M0 -39V-18M0 -18L-7 0M0 -18L8 0M0 -33L12 -40"/></g>`;
const loop=(s,dt,T,w=1)=>{s.t=(s.t??T*.45)+dt;if(s.t>T+w)s.t=0};
const HB={p:'x',v:'v',a:'a',F:'f',J:'f',L:'x',T:'f',m:'',x:'x'};
let CP=0;const clp=(g,vb)=>{if(!vb)return g;const [x,y,w,h]=vb.split(' '),id='gc'+(CP=(CP+1)%4000);return`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`};
const so=(key,s,pk=[],vb)=>{const r=SIMS[key].draw(s);return{svg:clp(r.svg,vb),vb:vb||`0 0 360 ${SIMS[key].h}`,out:pk.filter(i=>r.out[i]).map(i=>`<span>${tint(r.out[i][0].replace('<sub>g</sub>',''),HB)} <b>${String(r.out[i][1]).replace(/<svg[^]*?<\/svg>/g,'').trim()}</b></span>`).join(' ')}};
// 會自己動的圖：同一句話裡接著跑，換一句（tag 不同）就從頭開始
let LV={};const lv=(key,tag,init,dt,pk,vb)=>{if(LV.k!==key+tag){LV={k:key+tag,s:{...init}};if(init.go)SIMS[key].on('go',LV.s)}if(SIMS[key].step)SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
// 拿掉某一種箭頭和它的標籤（還沒講到，或會洩漏答案的時候用）
const hid=(r,c)=>({...r,svg:strip(r.svg,c).replace(RegExp(`<text[^>]*class="tx c${c}"[^]*?</text>`,'g'),'')});
const fr=(h,svg,out='')=>({svg,vb:`0 0 360 ${h}`,out});
const ln1=(a,b,c,d,w=2)=>`<line x1="${(+a).toFixed(1)}" y1="${(+b).toFixed(1)}" x2="${(+c).toFixed(1)}" y2="${(+d).toFixed(1)}" style="stroke:var(--ink);stroke-width:${w}"/>`;
const gnd=(y,a=0,b=360)=>`<rect x="${a}" y="${y}" width="${b-a}" height="7" style="fill:#8b949e"/>`+ln1(a,y,b,y,1.6);
const box=(x,y,w,h,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" style="fill:#d9a45b;stroke:#7a4f1c;stroke-width:1.6"/>`+(t?`<text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" style="fill:#2b1a08;font-weight:700;font-size:15px">${t}</text>`:'');
const crv=(p,c,w=3)=>`<path d="M${p.map(q=>(+q[0]).toFixed(1)+' '+(+q[1]).toFixed(1)).join('L')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linejoin:round"/>`;
const P2=(n,f)=>[...Array(n+1)].map((_,i)=>f(i/n));
// 天上的底圖、地球、軌道（和講義 sims-gr.js 相同的畫法）
// 會自己動、又有滑桿的圖：ov 是滑桿目前的值，每一格都帶進去
const lw=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0}};Object.assign(LV.s,ov);SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
const EL='#2f6fe4',PR='#e8590c';
const ch=(x,y,q,r=9)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${q>0?PR:EL};stroke:#fff;stroke-width:1.2"/><path d="M${(x-r*.5).toFixed(1)} ${(+y).toFixed(1)}h${r}${q>0?`M${(+x).toFixed(1)} ${(y-r*.5).toFixed(1)}v${r}`:''}" style="stroke:#fff;stroke-width:1.8"/>`;
// 沒有自己會動的圖：直接給滑桿的值
const mv=(key,tag,ov,dt,pk,vb)=>SIMS[key].step?lw(key,tag,ov,dt,pk,vb):so(key,ov,pk,vb);
const big=(x,y,t,z=26,c='')=>`<text x="${x}" y="${y}" text-anchor="middle" class="tx bd ${c}" style="font-size:${z}px">${t}</text>`;
const wvp=(x0,x1,y,A,L,c='currentColor',w=3,ph=0)=>{let d='';for(let x=x0;x<=x1;x+=2)d+=(d?'L':'M')+x+' '+(y-A*Math.sin(2*PI*(x-x0)/L+ph)).toFixed(1);return`<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w}"/>`};
// 橫的長條
const hb=(x,y,w,h,c,o=.85)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w).toFixed(1)}" height="${h}" style="fill:${c.length<3?`var(--${c})`:c};opacity:${o}"/>`;
const sgn=x=>(x<0?'−':'')+Math.abs(x);
const step5=(u,a,b,st,d=5)=>u===99?b:a+st*Math.round((b-a)/st*ez((u-1)/d));
const vs=v=>(v>0?'+':'')+sgn(v),SC=t=>v=>t[v];
const spn=(...a)=>a.map(([n,v])=>`<span>${n.startsWith('合力矩')?n:tint(n,HB)} <b>${v}</b></span>`).join(' ');
// 真正的力（紫）；l 是 lab 的寫法，例如 {N|1}
const FF=(x1,y1,x2,y2,l='',lx=8,ly=4,an='start')=>arr(x1,y1,x2,y2,'f')+(l?lab(x2+lx,y2+ly,l,'f',an):'');
const WLL='fill:light-dark(#c9d2dc,#46556a);stroke:#6b7686;stroke-width:1.2',ROPE='stroke:light-dark(#8a5a2b,#c9a06a);stroke-width:3',GRS='fill:light-dark(#d9c7a5,#5b4a30);stroke:#7a6137;stroke-width:1.5';
const wal=(x,y,w,h)=>rc_(x,y,w,h,WLL),rope=(a,b,c,d)=>ln_(a,b,c,d,ROPE),gln=(a,b,c,d)=>ln_(a,b,c,d,GRN);
// 斜面：左下角 (x,y)、長 l、角度 q；木箱放在 p 處
const inc=(x,y,l,q,p=.5,w=50,h=36)=>poly([[x,y],[x+l*cn(q),y-l*sn(q)],[x+l*cn(q),y]],GRS)+`<rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" rx="2" transform="translate(${(x+p*l*cn(q)).toFixed(1)} ${(y-p*l*sn(q)).toFixed(1)}) rotate(${-q})" style="fill:#d9a45b;stroke:#7a4f1c;stroke-width:1.6"/>`;
// 木箱（中間寫字）、加速度箭頭、合力箭頭
const bxx=(x,y,w,h,t='')=>box(x,y,w,h,t);
const AA=(x1,y1,x2,y2,l='{a}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'a')+(l?lab(x2+lx,y2+ly,l,'a',an):'');
const RR=(x1,y1,x2,y2,l='',lx=8,ly=5,an='start')=>arr(x1,y1,x2,y2,'r')+(l?T(x2+lx,y2+ly,l,'cr',an):'');
const puy=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:light-dark(#aab6c4,#7c8a9c);stroke:#4c5866;stroke-width:1.5"/><circle cx="${x}" cy="${y}" r="3" style="fill:#4c5866"/>`;
const bus=(x,y,e='')=>`<rect x="${x}" y="${y}" width="230" height="96" rx="12" style="fill:light-dark(#fff3cf,#3a3420);stroke:currentColor;stroke-width:2"/><path d="M${x} ${y+80}h230" style="stroke:currentColor;stroke-width:1.5"/>${[50,180].map(d=>`<circle cx="${x+d}" cy="${y+100}" r="15" style="fill:#4c5866;stroke:currentColor"/>`).join('')}${e}`;
// 只留裝置，力、分量和加速度都拿掉
const bare=r=>{const q=hid(hid(r,'f'),'a');return{...q,svg:q.svg.replace(/<(?:line|path)[^>]*class="[^"]*\bfc\b[^"]*"[^>]*\/>/g,'').replace(/<text[^>]*>平行分量<\/text>/g,'')}};

// 第 2 章：動量（綠）、速度（藍）的箭頭；會自己動的圖從頭開始
const PP=(x1,y1,x2,y2,l='{p}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'x')+(l?lab(x2+lx,y2+ly,l,'x',an):'');
const VV=(x1,y1,x2,y2,l='{v}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'v')+(l?lab(x2+lx,y2+ly,l,'v',an):'');
const la=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0,c:0,d:0,ph:0}};Object.assign(LV.s,ov);if(SIMS[key].step)SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
const bl=(x,y,r=11,c='#d9604a',t='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${c};stroke:currentColor;stroke-width:1.3"/>`+(t?`<text x="${(+x).toFixed(1)}" y="${(+y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:13px">${t}</text>`:'');
const ice=(y,h=30)=>`<rect x="0" y="${y}" width="360" height="${h}" class="sky"/>`+ln1(0,y,360,y,1.4);
const NS=' N·s',KG=' kg·m/s';
// 2-1 動量與衝量
LS.push(
{id:'i1a',sec:'i1',s:'運動的份量',title:'哪一個比較難停下來？',
 guess:{say:'卡車和腳踏車用相同的速度前進。',q:'哪一個比較難停下來？',o:['卡車','腳踏車','一樣難'],a:0},
 cues:[
 {k:'2,4',d:10,t:'一個物體多難停下來，和質量、速度都有關係。把兩者相乘，稱為動量。',b:'運動的份量|H|$$\\vec{p}=m\\vec{v}$$'},
 {k:'2,4',d:9,t:'動量是向量，方向和速度相同。單位是公斤公尺每秒。',b:'<div class="qty"><div class="sym">$\\vec{p}$</div><div><p class="qn"><b>動量</b><span>單位：kg·m/s（也就是 N·s）</span></p><p>質量和速度的乘積。動量是向量，方向和速度相同。</p></div></div>'},
 {k:'4,4',d:8,t:'速度不變，質量變成 2 倍，動量也變成 2 倍。',b:'質量 2 倍，動量 **2 倍**'},
 {k:'4,-4',d:9,clr:1,t:'在直線上，先選一個方向當正。往反方向走，速度和動量都是負的。',b:'向右為正，向左的動量是**負的**。'}],
 tr:{init:{m:2,v:2},ctl:[{k:'m',n:'質量 $m$',min:1,max:10,step:1,u:' kg'},{k:'v',n:'速度 $v$',min:-6,max:6,step:.5,u:'',f:x=>sg(x)+' m/s'}],task:[
  {t:'任務一：質量 4 kg，讓動量是 +12 kg·m/s。',say:'動量除以質量，就是速度。',ok:s=>s.m===4&&s.v===3,r:'$4×3.0=12$ kg·m/s。'},
  {t:'任務二：質量不變，讓動量變成 −12 kg·m/s。',say:'方向要相反。',ok:s=>s.m===4&&s.v===-3,r:'大小相同，方向**相反**，就是不同的動量。'}]},
 ck:{say:'質量和速度都要算進去。',q:'下面哪一個的動量最大？',o:['50 kg 的人，以 4 m/s 跑步','0.15 kg 的棒球，以 40 m/s 飛行','1000 kg 的車，以 0.1 m/s 移動'],a:0,h:['','$0.15×40=6$，速度快，但是質量很小。','$1000×0.1=100$，質量大，但是很慢。'],r:'$50×4=200$ kg·m/s，比 100 和 6 都大。'},
 draw({k,s}){const S=(m,v,o=[0])=>so('mom',{m,v},o);if(k==='try')return S(s.m,s.v);if(k==='guess')return fr(170,gnd(140)+cart(40,140,120,60,'b1')+cart(250,140,46,20,'b2')+VV(100,46,150,46,'')+VV(272,46,322,46,'')+T(180,30,'速度相同','cv'));if(k==='check')return fr(170,gnd(140)+man(60,140,1.4)+T(60,60,'50 kg','bd')+bl(170,130,8,'#f3efe6')+T(170,60,'0.15 kg','bd')+cart(240,140,96,36,'b1')+T(288,60,'1000 kg','bd'));return S(...k.split(',').map(Number))}},
{id:'i1b',sec:'i1',s:'動量的變化',title:'反彈和停下來，哪個變化大？',
 guess:{say:'同一顆球用相同的速度撞牆，一次停在牆上，一次反彈回來。',q:'哪一次動量的變化比較大？',o:['停下來','反彈','一樣大'],a:1},
 cues:[
 {k:'6,4,1',d:9,t:'動量的變化量，是後來的減掉原來的。',b:'動量的變化|H|$$Δ\\vec{p}=\\vec{p}_2-\\vec{p}_1$$'},
 {k:'6,4,1',d:9,t:'0.2 公斤的球，用每秒 6 公尺向右撞牆。原來的動量是正 1.2。',b:'$p_1=0.20×6.0=1.2$'},
 {k:'6,4,2',d:9,t:'用每秒 4 公尺彈回來，速度要寫成負的，所以後來的動量是負 0.8。',b:'$p_2=0.20×(-4.0)=-0.80$'},
 {k:'6,4,3',d:9,t:'相減得到負 2。大小是 2，方向向左。',b:'$Δp=-0.80-1.2=$ **−2.0**'+KG},
 {k:'6,4,3',d:9,clr:1,t:'如果只是停下來，變化量只有 1.2。反彈的時候，變化更大。',b:'停下來：1.2<br>反彈：**2.0**，變化比較大'}],
 tr:{init:{a:5,b:3},ctl:[{k:'a',n:'撞牆前的速率（向右）',min:2,max:8,step:1,u:' m/s'},{k:'b',n:'反彈後的速率（向左）',min:0,max:8,step:1,u:' m/s'}],task:[
  {t:'任務一：撞牆前 6 m/s，讓動量變化量的大小是 1.2 kg·m/s。',say:'球停在牆上，變化量是多少？',ok:s=>s.a===6&&s.b===0,r:'球**停在牆上**，變化量剛好等於原來的動量。'},
  {t:'任務二：撞牆前還是 6 m/s，讓變化量變成 2 倍。',say:'要變成 2.4。',ok:s=>s.a===6&&s.b===6,r:'用**相同的速率反彈**，變化量是停下來的 2 倍。'}]},
 ck:{say:'記得把方向寫成正負號。',q:'0.50 kg 的球以 4.0 m/s 向右，再以 4.0 m/s 向左彈回。動量變化量是多少？',o:['0','2.0 kg·m/s，向左','4.0 kg·m/s，向左'],a:2,h:['速率相同，但是方向相反，動量不同。','這是停下來時的變化量。',''],r:'$0.50×(-4.0)-0.50×4.0=-4.0$，方向向左。'},
 draw({k,s}){const D=(a,b,n)=>{const p=.2*a,q=.2*b,K=70;let g=wal(300,20,16,160)+T(22,36,'撞牆前','sm','start')+bl(120,60,9)+PP(120,34,120+p*K,34,'{p|1}');if(n>1)g+=T(22,92,'撞牆後','sm','start')+(b?bl(286,116,9)+PP(286,90,286-q*K,90,'{p|2}',-8,5,'end'):bl(288,104,9)+T(270,108,'停在牆上','sm','end'));if(n>2)g+=PP(286,154,286-(p+q)*K,154,'Δ{p}',-8,5,'end');return g};const O=(a,b)=>spn(['原來的動量','+'+(.2*a).toFixed(1)],['後來的動量',b?'−'+(.2*b).toFixed(1):'0'],['變化量','−'+(.2*(a+b)).toFixed(1)+KG]);if(k==='try')return fr(186,D(s.a,s.b,3),O(s.a,s.b));if(k==='guess')return fr(186,wal(170,20,14,70)+bl(159,54,9)+T(70,58,'停在牆上','bd')+wal(170,104,14,70)+bl(120,138,9)+VV(108,138,64,138,'')+T(270,142,'反彈','bd'));if(k==='check')return fr(150,wal(290,16,16,110)+bl(80,44,10)+VV(96,44,170,44,'')+T(133,28,'4.0 m/s','cv')+bl(270,98,10)+VV(254,98,180,98,'')+T(217,84,'4.0 m/s','cv'));const[a,b,n]=k.split(',').map(Number);return fr(186,D(a,b,n))}},
{id:'i2a',sec:'i2',s:'衝量與動量',title:'力作用愈久，效果愈大嗎？',
 guess:{say:'用固定的力推一輛靜止的車，推的時間變成 2 倍。',q:'車子的動量變成幾倍？',o:['不變','2 倍','4 倍'],a:1},
 cues:[
 {k:'2,3',d:10,t:'從牛頓第二運動定律出發，把時間移到左邊。左邊是力乘時間，右邊是動量的變化量。',b:'從牛頓第二運動定律出發|H|$$Σ\\vec{F}Δt=mΔ\\vec{v}=Δ\\vec{p}$$'},
 {k:'2,3',d:9,t:'力和作用時間的乘積，稱為衝量。',b:'<div class="qty"><div class="sym">$\\vec{J}$</div><div><p class="qn"><b>衝量</b><span>單位：N·s（也就是 kg·m/s）</span></p><p>力和作用時間的乘積，$\\vec{J}=\\vec{F}\\Delta t$。衝量是向量，固定的力造成的衝量，方向和力相同。</p></div></div>'},
 {k:'2,6',d:9,t:'力不變，時間變成 2 倍，衝量就變成 2 倍，動量的變化也是 2 倍。',b:'合力的衝量，等於**動量的變化量**。'},
 {k:'2,6',d:10,clr:1,t:'換一個方向看，合力等於動量隨時間的變化率。這是牛頓第二運動定律原來的樣子。',b:'牛頓第二運動定律原來的樣子|H|$$Σ\\vec{F}=\\frac{Δ\\vec{p}}{Δt}$$'}],
 tr:{init:{F:1,t:2},ctl:[{k:'F',n:'合力 $F$',min:1,max:6,step:1,u:' N'},{k:'t',n:'作用時間 $Δt$',min:1,max:6,step:1,u:' s'}],task:[
  {t:'任務一：力是 2 N，讓衝量是 12 N·s。',say:'12 除以 2，要推多久？',ok:s=>s.F===2&&s.t===6,r:'$2×6=12$ N·s。'},
  {t:'任務二：只推 3 秒，衝量還是 12 N·s。',say:'時間減半，力要怎麼變？',ok:s=>s.F===4&&s.t===3,r:'時間減半，力要 **2 倍**，動量的變化才會一樣。'}]},
 ck:{say:'用動量的變化率來想。',q:'物體的動量在 2.0 秒內，由 4.0 增加到 10 kg·m/s。平均合力是多少？',o:['3.0 N','5.0 N','12 N'],a:0,h:['','要先求動量的變化量。','是除以時間，不是乘以時間。'],r:'$\\frac{10-4.0}{2.0}=3.0$ N。'},
 draw({k,s}){const D=(F,t,n)=>gnd(96)+cart(120,96,70,30,'b1')+FF(190,70,190+F*18,70,'{F}')+(n?T(20,140,'時間','sm','start')+hb(70,128,t*24,16,'#8b949e',.7)+T(78+t*24,141,t+' s','bd','start')+T(20,172,'衝量','sm','start')+hb(70,160,F*t*7,16,'f',.6)+T(78+F*t*7,173,F*t+NS,'bd','start'):'');if(k==='try')return fr(186,D(s.F,s.t,1),spn(['衝量 J',s.F*s.t+NS],['動量增加',s.F*s.t+KG]));if(k==='guess')return fr(130,D(2,3,0));if(k==='check')return fr(150,T(90,30,'原來','sm')+PP(50,54,98,54,'4.0')+T(90,96,'2.0 秒後','sm')+PP(50,122,170,122,'10'));const[F,t]=k.split(',').map(Number);return fr(186,D(F,t,1))}},
{id:'i2b',sec:'i2',s:'用向量相減',title:'球轉了彎，衝量朝哪裡？',
 guess:{say:'向右飛的球被打中以後，用相同的速率向上飛。',q:'球受到的衝量朝哪個方向？',o:['向上','向右','左上方'],a:2},
 cues:[
 {k:'90,30',d:10,t:'球轉彎時，把兩個動量的尾端畫在同一點。',b:'方向改變時，用向量相減|H|兩個動量的**尾端接在一起**。'},
 {k:'90,30',d:9,t:'從原來動量的尖端，畫到後來動量的尖端，就是動量的變化量，也就是衝量。',b:'$$\\vec{J}=\\vec{p}_2-\\vec{p}_1$$'},
 {k:'90,30',d:8,t:'所以向右的球要改成向上，衝量朝左上方。',b:'向右變成向上：衝量朝**左上方**'},
 {k:'180,30',d:9,clr:1,t:'速率不變時，沿原路飛回需要的衝量最大。',b:'速率相同，**沿原路飛回**時衝量最大。'}],
 tr:{init:{q:60,v:30},ctl:[{k:'q',n:'飛出方向改變的角度',min:0,max:180,step:5,u:'°'},{k:'v',n:'飛出的速率 $v_2$',min:20,max:40,step:5,u:' m/s'}],task:[
  {t:'任務一：球原來的速率是 30 m/s。用相同的速率飛出，讓衝量最大。',say:'角度要多大？',ok:s=>s.v===30&&s.q===180,r:'沿**原路**飛回，衝量是 9.0 N·s，是原來動量的 2 倍。'},
  {t:'任務二：飛出的速率 40 m/s，讓衝量是 7.5 N·s。',say:'想想 3、4、5 的直角三角形。',ok:s=>s.v===40&&s.q===90,r:'兩個動量互相**垂直**，$\\sqrt{4.5^2+6.0^2}=7.5$。'}]},
 ck:{say:'兩個速度互相垂直。',q:'0.10 kg 的球以 3.0 m/s 向東，被踢後以 4.0 m/s 向北。衝量的大小是多少？',o:['0.10 N·s','0.50 N·s','0.70 N·s'],a:1,h:['不能直接用 4 減 3，方向不同。','','不能直接相加，方向不同。'],r:'速度變化是 $\\sqrt{3.0^2+4.0^2}=5.0$ m/s，再乘以 0.10 kg。'},
 draw({k,s}){const S=(q,v,o=[0,1,2])=>so('tri',{q,v},o);if(k==='try')return S(s.q,s.v);if(k==='guess')return fr(190,bl(180,150,11)+PP(60,150,164,150,'')+T(110,134,'原來','cx')+PP(180,134,180,34,'')+T(192,60,'後來','cx','start'));if(k==='check')return fr(180,bl(150,150,10)+VV(36,150,132,150,'')+T(80,136,'3.0 m/s','cv')+VV(150,136,150,20,'')+T(162,50,'4.0 m/s','cv','start')+T(300,60,'北','sm')+arr(300,110,300,70,'dkl')+(s.ans?T(300,150,'5.0 m/s','bd'):''));return S(...k.split(',').map(Number),[])}},
{id:'i3a',sec:'i3',s:'面積就是衝量',title:'力一直改變，怎麼算衝量？',
 guess:{say:'物體受到向前的力，力愈來愈小，但是還沒有變成零。',q:'這時候物體的速度怎麼變？',o:['愈來愈快','愈來愈慢','不變'],a:0},
 cues:[
 {k:'8,0',d:10,t:'縱軸是力，橫軸是時間。力固定時，圖形是長方形，面積就是力乘時間，也就是衝量。',b:'面積就是衝量|H|$8×4=32$ N·s'},
 {k:'8,4',d:10,t:'力改變時，把每一段的面積加起來，就是全部的衝量。',b:'F-t 圖和時間軸圍出的**面積**，等於衝量。'},
 {k:'8,4',d:9,t:'力變小了，但是還是向前。面積繼續增加，物體就繼續加速。',b:'力變小，還是**繼續加速**。'},
 {k:'8,-8',d:10,clr:1,t:'力變成負的，面積在時間軸下方，要算負的。速度這時候才會減小。',b:'下方的面積是**負的**。<br>$32+(-32)=0$，最後靜止。'}],
 tr:{init:{a:6,b:3},ctl:[{k:'a',n:'0 到 4 秒的力 $F_1$',min:2,max:12,step:1,u:' N'},{k:'b',n:'4 到 8 秒的力 $F_2$',min:-12,max:12,step:1,u:'',f:x=>sg(x,0)+' N'}],task:[
  {t:'任務一：$F_1$ 是 8 N，讓物體最後靜止。',say:'上下的面積要一樣大。',ok:s=>s.a===8&&s.b===-8,r:'正、負面積剛好**抵消**，總衝量是零。'},
  {t:'任務二：$F_1$ 還是 8 N，$F_2$ 是負的，8 秒末的速度是 +4.0 m/s。',say:'4 公斤的物體，總衝量要是 16。',ok:s=>s.a===8&&s.b===-4,r:'$32-16=16$ N·s，$\\frac{16}{4.0}=4.0$ m/s。'}]},
 ck:{say:'三角形的面積怎麼算？',q:'力在 4.0 秒內，由 10 N 均勻減到零。衝量是多少？',o:['2.5 N·s','20 N·s','40 N·s'],a:1,h:['是面積，不是斜率。','','這是長方形的面積。'],r:'$\\frac{1}{2}×4.0×10=20$ N·s。'},
 draw({k,s}){const S=(a,b,o=[0,1,2])=>so('ftg',{a,b},o);if(k==='try')return S(s.a,s.b);const tr=(f)=>fr(180,(f?`<path d="M70 40L290 150H70z" style="fill:var(--f);opacity:.3"/>`:'')+arr(70,160,70,16,'dkl')+arr(60,150,336,150,'dkl')+crv([[70,40],[290,k==='check'?150:100]],'var(--f)')+T(80,22,'F','bd','start')+T(338,142,'t','bd'));if(k==='guess')return tr(0);if(k==='check'){const g=tr(1);g.svg+=T(60,46,'10','sm','end')+T(290,168,'4.0','sm');return g}return S(...k.split(',').map(Number),[2])}},
{id:'i4a',sec:'i4',s:'平均力與緩衝',title:'軟墊為什麼可以保護雞蛋？',
 guess:{say:'同一顆雞蛋從同樣的高度落下，一次落在地板，一次落在軟墊。',q:'哪一個量，兩次是一樣的？',o:['動量的變化量','受到的力','停下來的時間'],a:0},
 cues:[
 {k:'10',d:10,t:'碰撞時的力變化很快。用一個固定的力代表，讓衝量一樣大，就稱為平均作用力。',b:'用一個固定的力代表|H|$$F_{\\text{平均}}=\\frac{Δp}{Δt}$$'},
 {k:'40',d:9,t:'雞蛋要停下來，動量的變化量是固定的，所以兩條曲線下的面積一樣大。',b:'延長時間，減小力|H|$Δp$ 固定，**面積相同**。'},
 {k:'80',d:9,t:'時間變成 8 倍，平均作用力就變成 8 分之 1。',b:'時間愈長，力愈**小**。'},
 {k:'80',d:9,clr:1,t:'安全氣囊、安全帽的襯墊、體操的軟墊，都是把停下來的時間變長。',b:'氣囊、襯墊、軟墊：**延長時間**'}],
 tr:{init:{t:20},ctl:[{k:'t',n:'停下來的時間 $Δt$',min:10,max:80,step:5,u:' 毫秒'}],task:[
  {t:'任務一：讓平均作用力是 6.0 N。',say:'0.24 除以時間。',ok:s=>s.t===40,r:'$\\frac{0.24}{0.040}=6.0$ N。'},
  {t:'任務二：讓平均作用力再減一半。',say:'動量的變化量不能改，只能改時間。',ok:s=>s.t===80,r:'時間變成 **2 倍**，力就減半。'}]},
 ck:{say:'哪個量可以改，哪個量不能改？',q:'接棒球時，手套順著球往後退。這樣做是為了什麼？',o:['減少球的動量變化量','延長球停下來的時間','減少球受到的衝量'],a:1,h:['球都要停下來，變化量一樣。','','衝量等於動量變化量，一樣大。'],r:'時間變長，手受到的**平均作用力**就變小。'},
 draw({k,s}){const S=(t,o=[0,1])=>so('cush',{t},o);if(k==='try')return S(s.t);const egg=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="13" ry="17" style="fill:#f6e3c5;stroke:#8a5a2b;stroke-width:1.5"/>`;if(k==='guess')return fr(180,egg(90,60)+egg(270,60)+arr(90,86,90,122,'dkl')+arr(270,86,270,106,'dkl')+gnd(150)+rc_(205,120,130,30,'fill:light-dark(#8fb7dd,#3f6f9c);stroke:#28517a')+T(90,174,'地板','bd')+T(270,174,'軟墊','bd'));if(k==='check')return fr(150,bl(110,75,11,'#f3efe6')+VV(40,75,92,75,'')+`<path d="M172 44q34 -12 44 14q6 26 -12 44q-26 8 -36 -8q14 -24 4 -50z" style="fill:#a8652f;stroke:#5a3213;stroke-width:2"/>`+arr(228,75,300,75,'dkl')+T(264,60,'手套往後退','sm'));return S(+k,[1])}}
);
// 2-2 動量守恆
LS.push(
{id:'n1a',sec:'n1',s:'內力與外力',title:'同一個力，可以是內力也可以是外力？',
 guess:{say:'甲、乙互推，旁邊有一隻手推甲。把甲和乙合在一起當系統。',q:'哪一個力是外力？',o:['甲推乙','乙推甲','手推甲'],a:2},
 cues:[
 {k:'1,0',d:9,t:'把要研究的幾個物體合在一起，稱為系統。',b:'先選系統|H|虛線框起來的是**系統**。'},
 {k:'1,1',d:9,t:'系統裡面的物體互相施的力，是內力。甲和乙互推，就是內力。',b:'裡面互相施的力：**內力**'},
 {k:'1,2',d:9,t:'系統以外的物體施的力，是外力。手不在框裡，所以手推甲是外力。',b:'外面的物體施的力：**外力**'},
 {k:'0,1',d:10,clr:1,t:'如果系統只有甲，乙就在外面，乙推甲就變成外力。所以要先說清楚系統是誰。',b:'系統只有甲：乙推甲是**外力**<br>要先說清楚**系統是誰**'}],
 tr:{init:{y:0,f:0},ctl:[{k:'y',n:'系統是誰',min:0,max:1,step:1,u:'',f:SC(['只有甲','甲和乙'])},{k:'f',n:'看哪一個力',min:0,max:2,step:1,u:'',f:SC(['甲推乙','乙推甲','手推甲'])}],task:[
  {t:'任務一：系統是甲和乙，找出外力。',say:'施力的物體在框外。',ok:s=>s.y===1&&s.f===2,r:'**手**在系統外，手推甲是外力。'},
  {t:'任務二：換一個系統，讓「乙推甲」變成外力。',say:'要讓乙在框外。',ok:s=>s.y===0&&s.f===1,r:'系統**只有甲**時，乙在外面，乙推甲就是外力。'}]},
 ck:{say:'施力的物體在不在系統裡面？',q:'把一輛車和裡面的乘客當作系統，下面哪一個是外力？',o:['乘客推前座椅背','安全帶拉乘客','地面給輪胎的摩擦力'],a:2,h:['椅背是車的一部分，在系統裡面。','安全帶也是車的一部分。',''],r:'**地面**在系統外，給輪胎的力是外力。'},
 draw({k,s}){const D=(y,f)=>{const a=150,b=236;let g=gnd(140)+bxx(a-30,90,56,50,'甲')+bxx(b-18,90,56,50,'乙')+`<rect x="${a-44}" y="74" width="${y?180:78}" height="82" rx="8" style="fill:none;stroke:currentColor;stroke-width:2;stroke-dasharray:7 5"/>`+T(y?196:a-4,172,y?'系統：甲和乙':'系統：只有甲','bd')+`<path d="M20 108h38q10 0 10 7t-10 7h-38z" style="fill:#f3c9a0;stroke:#8a5a2b;stroke-width:1.5"/>`+T(40,144,'手','sm');if(f===0)g+=FF(b+38,62,b+88,62)+T(b+62,48,'甲推乙','cf');if(f===1)g+=FF(a+6,62,a-44,62)+T(a-18,48,'乙推甲','cf');if(f===2)g+=FF(72,62,122,62)+T(92,48,'手推甲','cf');return g};const O=(y,f)=>spn(['這個力是',f===2||(!y&&f===1)?'外力':!y&&f===0?'作用在系統外':'內力']);if(k==='try')return fr(184,D(s.y,s.f),O(s.y,s.f));if(k==='guess')return fr(184,D(1,9));if(k==='check')return fr(160,gnd(130)+`<path d="M60 118v-30h40l30 -36h90l34 36h46v30z" style="fill:#7fa6d9;stroke:#28517a;stroke-width:1.6"/>`+[110,250].map(x=>bl(x,118,14,'#4c5866')).join('')+`<rect x="44" y="38" width="272" height="100" rx="10" style="fill:none;stroke:currentColor;stroke-width:2;stroke-dasharray:7 5"/>`+T(180,156,'系統：車和乘客','bd'));const[y,f]=k.split(',').map(Number);return fr(184,D(y,f||9),f?O(y,f):'')}},
{id:'n1b',sec:'n1',s:'動量守恆定律',title:'互相推開以後，誰比較快？',
 guess:{say:'80 公斤和 40 公斤的兩個人，靜止在光滑的冰面上，互相推開。',q:'推開以後，兩個人的動量加起來是多少？',o:['0','不一定，看推的力多大'],a:0},
 cues:[
 {k:'60,60',d:10,t:'甲推乙和乙推甲，力一樣大、方向相反，作用時間也相同。所以兩個人受到的衝量，大小相等、方向相反。',b:'內力會互相抵消|H|$$Δ\\vec{p}_{\\text{甲}}=-Δ\\vec{p}_{\\text{乙}}$$'},
 {k:'60,60',d:9,t:'甲增加多少，乙就減少多少，總動量不變。能改變總動量的，只有外力。',b:'內力**不能**改變總動量。'},
 {k:'80,40',d:10,t:'系統受到的外力和是零時，總動量保持不變。這就是動量守恆定律。',b:'動量守恆定律|H|$$m_1\\vec{v}_1+m_2\\vec{v}_2=m_1\\vec{v}_1\'+m_2\\vec{v}_2\'$$'},
 {k:'80,40',d:9,clr:1,t:'原來靜止，總動量是零。推開後兩個人的動量一樣大、方向相反，質量小的人比較快。',b:'動量一樣大，**質量小的比較快**。'}],
 tr:{init:{a:60,b:60},ctl:[{k:'a',n:'甲的質量 $m_{\\text{甲}}$',min:40,max:80,step:5,u:' kg'},{k:'b',n:'乙的質量 $m_{\\text{乙}}$',min:40,max:80,step:5,u:' kg'}],task:[
  {t:'任務一：讓乙的速率是甲的 2 倍。',say:'動量一樣大，質量要怎麼配？',ok:s=>s.a===2*s.b,r:'乙的質量是甲的**一半**，速率就是 2 倍。'},
  {t:'任務二：乙是 80 kg，讓甲的速率是乙的 2 倍。',say:'反過來想。',ok:s=>s.b===80&&s.a===40,r:'不管怎麼改，兩人的動量都是 **−120 和 +120**，加起來是零。'}]},
 ck:{say:'原來靜止，總動量是零。',q:'靜止的物體炸成 2.0 kg 和 1.0 kg 兩塊。2.0 kg 的以 3.0 m/s 向左，另一塊的速度是多少？',o:['3.0 m/s，向右','6.0 m/s，向右','1.5 m/s，向右'],a:1,h:['動量要一樣大，不是速率一樣大。','','質量小的要比較快。'],r:'$2.0×3.0=1.0×v$，$v=6.0$ m/s，方向相反。'},
 draw({k,s,dt}){const S=(a,b,o=[0,1,3])=>la('push',k+a+','+b,{a,b},dt,o);if(k==='try')return S(s.a,s.b);if(k==='guess')return fr(170,ice(140)+man(150,140,1.7)+`<g transform="translate(212 140) scale(-1.3 1.3)">${man(0,0,1)}</g>`+T(110,60,'80 kg','bd')+T(252,76,'40 kg','bd'));if(k==='check')return fr(150,bl(150,70,20,'#d9604a')+bl(214,70,13,'#2f6fe4')+VV(126,70,70,70,'')+T(96,52,'3.0 m/s','cv')+T(150,112,'2.0 kg','bd')+T(214,112,'1.0 kg','bd')+(s.ans?VV(232,70,344,70,'')+T(288,52,'6.0 m/s','cv'):T(260,76,'？','bd')));return S(...k.split(',').map(Number),[2])}},
{id:'n2a',sec:'n2',s:'原來在一起',title:'太空人怎麼讓自己移動？',
 guess:{say:'太空人靜止飄在太空中，手上有一個工具。他把工具往右丟。',q:'太空人會怎麼樣？',o:['留在原地','往右移動','往左移動'],a:2},
 cues:[
 {k:'2,10,0',d:9,t:'先選系統，太空人和工具。太空中沒有外力，總動量守恆。',b:'解題的步驟|H|1. 選系統，確認**外力和是零**'},
 {k:'2,10,1',d:9,t:'選向右是正。原來都靜止，總動量是零。',b:'2. 選正方向<br>3. 作用前：$0$'},
 {k:'2,10,1',d:11,t:'後來的總動量也是零。2 乘 10，加上 100 乘 v，等於零。得到負 0.2，也就是向左。',b:'4. $0=2.0×10+100v$<br>$v=-0.20$ m/s'},
 {k:'5,10,1',d:9,clr:1,t:'丟出去的動量愈大，自己得到的動量也愈大，方向相反。槍的後座力也是同樣的道理。',b:'原來在一起，後來分開|H|兩者的動量**大小相等、方向相反**。'}],
 tr:{init:{m:1,u:4},ctl:[{k:'m',n:'工具的質量',min:1,max:5,step:1,u:' kg'},{k:'u',n:'工具的速率（向右）',min:2,max:10,step:1,u:' m/s'}],task:[
  {t:'任務一：讓 100 kg 的太空人以 0.20 m/s 向左。',say:'太空人的動量是 20，工具也要是 20。',ok:s=>s.m*s.u===20,r:'工具的動量也是 **20 kg·m/s**，方向相反。'},
  {t:'任務二：讓太空人的速率最大。',say:'工具帶走的動量愈大愈好。',ok:s=>s.m===5&&s.u===10,r:'$5×10=50$，太空人的速率是 0.50 m/s。'}]},
 ck:{say:'原來一起靜止。',q:'60 kg 的人站在 120 kg 的車上，都靜止，地面光滑。人以相對於地面 2.0 m/s 向前跳出，車子怎麼動？',o:['1.0 m/s，向後','2.0 m/s，向後','1.0 m/s，向前'],a:0,h:['','車的質量是 2 倍，速率要減半。','總動量是零，車要往反方向。'],r:'$60×2.0=120×v$，$v=1.0$ m/s，向後。'},
 draw({k,s,t,dt}){const D=(m,u,go,tt)=>{const v=m*u/100,d=go?Math.min(tt||0,1.6)/1.6:0,x=170-d*v*70,y=90;return night(180,`<g transform="translate(${x.toFixed(1)} ${y+36}) scale(1.6)"><rect x="-11" y="-40" width="22" height="26" rx="6" style="fill:#e8ecf2;stroke:#8b949e"/><circle cx="0" cy="-47" r="10" style="fill:#e8ecf2;stroke:#8b949e"/><path d="M-4 -49h11v5h-11z" style="fill:#e9b04a"/><path d="M-6 -14v12M6 -14v12M10 -34l12 0" style="stroke:#e8ecf2;stroke-width:6;stroke-linecap:round"/></g>`+rc_(208+d*u*10,66,8+m*2,8+m*2,'fill:#f2b84b;stroke:#8a5a2b')+(go?VV(x-22,30,x-22-v*110,30,'')+T(x-22,18,'太空人 '+v.toFixed(2)+' m/s','cv')+VV(250,130,250+u*8,130,'')+T(284,152,'工具 '+u+' m/s','cv'):''))};const an=(tag,m,u,go)=>{if(LV.k!==tag)LV={k:tag,s:{t:0}};LV.s.t+=dt||0;if(LV.s.t>3)LV.s.t=0;return D(m,u,go,LV.s.t)};if(k==='try')return fr(180,an('as'+s.m+','+s.u,s.m,s.u,1),spn(['工具的動量','+'+s.m*s.u],['太空人的動量','−'+s.m*s.u],['總動量','0'+KG]));if(k==='guess')return fr(180,D(2,10,0));if(k==='check')return fr(170,gnd(144)+cart(110,144,130,26,'b1')+man(210,110,1.1)+T(210,40,'60 kg','bd')+T(150,102,'120 kg','bd')+(s.ans?VV(232,76,300,76,'')+T(310,62,'2.0 m/s','cv')+VV(104,128,70,128,'')+T(62,112,'1.0 m/s','cv'):''));const[m,u,g]=k.split(',').map(Number);return fr(180,an('ac'+k,m,u,g))}},
{id:'n2b',sec:'n2',s:'後來黏在一起',title:'撞上靜止的車，會變多慢？',
 guess:{say:'甲車撞上靜止的乙車，兩車連在一起前進。兩車的質量相同。',q:'撞後的速率變成原來的幾倍？',o:['不變','一半','四分之一'],a:1},
 cues:[
 {k:'4,2',d:10,t:'撞在一起以後，兩輛車的速度相同。撞前和撞後的總動量相等。',b:'原來分開，後來黏在一起|H|$$m_1v_1+m_2v_2=(m_1+m_2)v$$'},
 {k:'4,2',d:10,t:'2 公斤的甲車，每秒 4 公尺，動量是 8。撞後總質量 4 公斤，所以速率是 2。',b:'$2×4+0=(2+2)v$<br>$v=2.0$ m/s'},
 {k:'4,6',d:9,t:'乙車愈重，撞後就愈慢。但是兩條長條的總長度沒有變，總動量不變。',b:'乙車愈重，撞後**愈慢**<br>總動量**不變**'}],
 tr:{init:{v:4,m:1},ctl:[{k:'v',n:'甲車撞前的速率 $v_1$',min:1,max:6,step:.5,u:' m/s'},{k:'m',n:'乙車的質量 $m_2$',min:1,max:6,step:.5,u:' kg'}],task:[
  {t:'任務一：甲車 2 kg，讓撞後的速率剛好是撞前的一半。',say:'總質量要變成 2 倍。',ok:s=>s.m===2,r:'乙車和甲車**一樣重**，總質量 2 倍，速率減半。'},
  {t:'任務二：乙車 6 kg，讓撞後的速率是 1.5 m/s。',say:'總質量 8 公斤，總動量要多少？',ok:s=>s.m===6&&s.v===6,r:'總動量 $8×1.5=12$，甲車要 $\\frac{12}{2}=6$ m/s。'}]},
 ck:{say:'先寫撞前的總動量。',q:'3.0 kg 的滑車以 4.0 m/s 撞上靜止的 1.0 kg 滑車，黏在一起。撞後的速率是多少？',o:['3.0 m/s','2.0 m/s','4.0 m/s'],a:0,h:['','兩車質量不同，不是剛好一半。','質量變大了，會變慢。'],r:'$3.0×4.0=4.0×v$，$v=3.0$ m/s。'},
 draw({k,s,dt}){const S=(v,m,o=[0,1,2])=>la('stick',k+v+','+m,{v,m},dt,o);if(k==='try')return S(s.v,s.m);const C=(a,b,A,B)=>fr(140,gnd(110)+cart(60,110,a,34,'b1')+cart(220,110,b,34,'b2')+VV(60+a+6,66,60+a+60,66,'')+T(60+a/2,60,A,'bd')+T(220+b/2,60,B,'bd'));if(k==='guess')return C(60,60,'甲','乙');if(k==='check')return C(80,44,'3.0 kg','1.0 kg');return S(...k.split(',').map(Number),[0,1])}},
{id:'n3a',sec:'n3',s:'只看一個方向',title:'沙落進車裡，車會變慢嗎？',
 guess:{say:'裝沙的車在光滑軌道上等速前進，沙從車底漏出來。',q:'車速會怎麼變？',o:['變快','變慢','不變'],a:2},
 cues:[
 {k:'i,2',d:10,t:'動量可以分方向來看。哪個方向的外力和是零，那個方向的動量就守恆。',b:'哪個方向沒有外力，哪個方向就守恆|H|車和沙：**水平方向**守恆'},
 {k:'i,2',d:10,t:'沙從上面鉛直落下，原來沒有水平速度，要由車子帶著走，所以車變慢。',b:'$4.0×3.0=(4.0+2.0)v$<br>$v=2.0$ m/s，變慢'},
 {k:'l,2',d:10,clr:1,t:'沙漏出去的時候，水平速度和車子一樣。它沒有多帶走動量，所以車速不變。',b:'漏出的沙：水平速度和車**一樣**<br>車速**不變**'}],
 tr:{init:{o:0,m:0},ctl:[{k:'o',n:'情形',min:0,max:1,step:1,u:'',f:SC(['沙落進車裡','沙從車底漏出'])},{k:'m',n:'落入或漏出的沙',min:0,max:4,step:.5,u:' kg'}],task:[
  {t:'任務一：讓沙落進車裡，車速變成一半。',say:'車原來 4 公斤，總質量要變成幾公斤？',ok:s=>s.o===0&&s.m===4,r:'質量變成 **2 倍**，車速由 3.0 變成 1.5 m/s。'},
  {t:'任務二：改成漏出 4 kg 的沙，看車速。',say:'車上的質量變少了，速度呢？',ok:s=>s.o===1&&s.m===4,r:'質量減半，車速還是 **3.0 m/s**。'}]},
 ck:{say:'雨滴原來有水平速度嗎？',q:'沒有頂的貨車在光滑軌道上滑行，雨鉛直落進車裡積水。車速會怎麼變？',o:['變快','變慢','不變'],a:1,h:['雨沒有給車向前的動量。','','積水要由車子帶著前進。'],r:'水平方向的總動量不變，質量變大，車就**變慢**。'},
 draw({k,s,dt}){const S=(o,m,p=[0,1,2])=>{if(LV.k!=='drop'+k+o)LV={k:'drop'+k+o,s:{c:0,d:0}};Object.assign(LV.s,{o,m});SIMS.drop.step(LV.s,dt||0);return so('drop',LV.s,p)};if(k==='try')return S('il'[s.o],s.m);if(k==='guess')return S('l',2,[]);if(k==='check')return fr(170,gnd(144)+cart(110,144,130,40,'b1')+[...Array(18)].map((_,i)=>ln_(30+i*18,14+i*37%60,30+i*18,30+i*37%60,'stroke:var(--v);stroke-width:2;opacity:.7')).join('')+VV(246,116,300,116,''));const[o,m]=k.split(',');return S(o,+m)}},
{id:'n3b',sec:'n3',s:'爆炸前後瞬間',title:'空中爆炸，動量還守恆嗎？',
 guess:{say:'砲彈飛到最高點，水平速度是每秒 20 公尺，這時炸成兩塊。小塊爆炸後瞬間靜止。',q:'大塊的速率怎麼變？',o:['變大','變小','不變'],a:0},
 cues:[
 {k:'x',d:11,t:'砲彈受到重力，外力不是零。但是爆炸的時間非常短，重力的衝量幾乎是零，所以前後瞬間的總動量相等。',b:'爆炸前後的瞬間|H|時間很短，**重力的衝量可以忽略**。'},
 {k:'0,0',d:11,t:'大塊 A 是 2 份，小塊 B 是 1 份。B 靜止，全部的動量都由 A 帶走，所以 A 是每秒 30 公尺。',b:'$3m×20=2m×v_A+0$<br>$v_A=30$ m/s'},
 {k:'0,-60',d:12,t:'如果 B 是鉛直向下 60，就分兩個方向算。水平還是 30。鉛直方向原來沒有動量，所以 A 要向上 30。',b:'水平：$v_x=30$ m/s<br>鉛直：$0=2m×v_y-m×60$，$v_y=30$ m/s'}],
 tr:{init:{x:20,y:0},ctl:[{k:'x',n:'B 的水平速度（向右為正）',min:-20,max:60,step:10,u:'',f:v=>sgn(v)+' m/s'},{k:'y',n:'B 向下的速率',min:0,max:60,step:10,u:' m/s'}],task:[
  {t:'任務一：讓 A 水平向右 40 m/s，沒有鉛直速度。',say:'總動量是 60 份，A 帶走 80 份，B 呢？',ok:s=>s.x===-20&&s.y===0,r:'B 要**往回飛** 20 m/s，$2×40-20=60$。'},
  {t:'任務二：讓 A 向上的速度是 20 m/s，水平速度是 20 m/s。',say:'兩個方向分開想。',ok:s=>s.x===20&&s.y===40,r:'鉛直方向：$2×20=1×40$。水平方向：兩塊都還是 20 m/s。'}]},
 ck:{say:'砲彈一直受到重力。',q:'空中爆炸時，為什麼可以說前後瞬間的總動量相等？',o:['砲彈沒有受到外力','爆炸力很小','時間很短，重力的衝量可以忽略'],a:2,h:['還是有重力。','爆炸力很大，但它是內力，不影響總動量。',''],r:'重力的衝量是 $mgΔt$，$Δt$ 幾乎是零，就可以**忽略**。'},
 draw({k,s}){const K=1.7,D=(bx,by)=>{const ax=(60-bx)/2,ay=by/2,c=[150,104];return bl(c[0]+8,c[1]-8,15,'#d9604a','A')+bl(c[0]-14,c[1]+12,11,'#2f6fe4','B')+VV(c[0]+22,c[1]-12,c[0]+22+ax*K,c[1]-12-ay*K,'{v|A}')+(bx||by?VV(c[0]-14,c[1]+24,c[0]-14+bx*K,c[1]+24+by*K*.95,'{v|B}',bx<0?-8:8,5,bx<0?'end':'start'):T(c[0]-32,c[1]+34,'B 靜止','sm','end'))},O=(bx,by)=>spn(['A 的水平速度',(60-bx)/2+' m/s'],['A 向上的速度',by/2+' m/s']);if(k==='try')return fr(244,D(s.x,s.y),O(s.x,s.y));if(k==='x'||k==='guess')return fr(200,crv(P2(30,u=>[30+300*u,170-460*u*(1-u)]),'currentColor',1.5)+bl(180,55,16,'#d9604a')+VV(200,55,260,55,'20 m/s'));if(k==='check')return fr(200,crv(P2(30,u=>[30+300*u,170-460*u*(1-u)]),'currentColor',1.5)+`<path d="M180 20l10 22l24 -8l-10 22l22 12l-24 6l4 24l-22 -14l-18 18l-2 -24l-26 -2l18 -16l-16 -18l24 0z" style="fill:#f2b84b;stroke:#d9604a;stroke-width:2"/>`);const[x,y]=k.split(',').map(Number);return fr(244,D(x,-y),O(x,-y))}}
);
// 2-3 質心
LS.push(
{id:'m1a',sec:'m1',s:'平均的位置',title:'一大一小兩個球，要從哪裡撐住？',
 guess:{say:'輕桿的兩端各有一個球，左邊的質量是右邊的 2 倍。',q:'從哪裡撐，才不會倒？',o:['正中央','靠近大球','靠近小球'],a:1},
 cues:[
 {k:'4,4',d:9,t:'兩個球質量相同時，代表整體的位置在正中央。這個點稱為質心。',b:'平均的位置|H|質量相同：**正中央**'},
 {k:'4,2',d:10,t:'質量不同時，用質量當作比重來平均，質心會偏向質量大的那一邊。',b:'<div class="qty"><div class="sym">$x_C$</div><div><p class="qn"><b>質心位置</b><span>單位：m</span></p><p>以質量當作比重，算出來的平均位置。物體更多時，分子、分母都繼續加下去。</p></div></div>$$x_C=\\frac{m_1x_1+m_2x_2}{m_1+m_2}$$'},
 {k:'4,2',d:9,t:'質心到兩個球的距離，和質量成反比。質量 2 比 1，距離就是 1 比 2。',b:'$$m_1d_1=m_2d_2$$'},
 {k:'4,2',d:10,clr:1,t:'質心只和質量的分布有關，不一定在物體上。甜甜圈的質心，就在中間的空洞。',b:'質心和重心|H|質心**不一定在物體上**。'}],
 tr:{init:{a:4,b:4},ctl:[{k:'a',n:'左邊的質量 $m_1$',min:1,max:8,step:1,u:' kg'},{k:'b',n:'右邊的質量 $m_2$',min:1,max:8,step:1,u:' kg'}],task:[
  {t:'任務一：兩球相距 6.0 m，讓質心離左邊的球 2.0 m。',say:'兩段是 2 和 4，質量比要反過來。',ok:s=>s.a===2*s.b,r:'距離 1：2，質量就是 **2：1**。'},
  {t:'任務二：讓質心離左邊的球 4.5 m。',say:'兩段是 4.5 和 1.5。',ok:s=>s.b===3*s.a,r:'距離 3：1，質量就是 **1：3**。'}]},
 ck:{say:'質心會偏向哪一邊？',q:'4.0 kg 的球在 $x=0$，1.0 kg 的球在 $x=5.0$ m。質心在哪裡？',o:['1.0 m','2.5 m','4.0 m'],a:0,h:['','這是正中央，兩球質量要相同。','質心要靠近質量大的球。'],r:'$\\frac{4.0×0+1.0×5.0}{5.0}=1.0$ m。'},
 draw({k,s}){const S=(a,b,o=[0,1])=>so('cm2',{a,b},o);if(k==='try')return S(s.a,s.b);const D=(a,b,A,B)=>fr(130,ln1(60,60,300,60,3)+bl(60,60,a)+bl(300,60,b,'#2f6fe4')+T(60,24,A,'bd')+T(300,24,B,'bd'));if(k==='guess')return D(24,17,'大球','小球');if(k==='check')return fr(130,ln1(60,60,300,60,3)+bl(60,60,22)+bl(300,60,12,'#2f6fe4')+T(60,24,'4.0 kg','bd')+T(300,24,'1.0 kg','bd')+T(60,110,'0','bd')+T(300,110,'5.0 m','bd'));return S(...k.split(',').map(Number))}},
{id:'m2a',sec:'m2',s:'質心的運動',title:'炸開以後，質心往哪裡走？',
 guess:{say:'砲彈在最高點炸成兩塊，一塊往前，一塊往後。',q:'質心會怎麼走？',o:['停在爆炸的地方','繼續走原來的拋物線','鉛直往下掉'],a:1},
 cues:[
 {k:'30,0',d:10,t:'系統的總動量，等於把全部的質量集中在質心時的動量。',b:'質心的速度就是總動量|H|$$\\vec{p}_{\\text{總}}=M\\vec{v}_C$$'},
 {k:'30,6',d:10,t:'爆炸力是內力，會互相抵消。質心的加速度，只由外力決定。',b:'質心只聽外力的話|H|$$Σ\\vec{F}_{\\text{外}}=M\\vec{a}_C$$'},
 {k:'30,6',d:10,t:'爆炸以後，外力還是只有重力，所以質心繼續沿著原來的拋物線前進。',b:'爆炸後，質心還是走**原來的拋物線**。'}],
 tr:{init:{a:30,u:3},ctl:[{k:'a',n:'A 占全部質量的比例',min:30,max:70,step:10,u:'%'},{k:'u',n:'爆炸後 A、B 的相對速率',min:0,max:8,step:1,u:' m/s'}],task:[
  {t:'任務一：A 和 B 的質量相同，讓 A 落在 92 m。',say:'質心落在 80 m，A 要多飛 12 m。',ok:s=>s.a===50&&s.u===8,r:'A 落在 92 m、B 落在 68 m，**中點還是 80 m**。'},
  {t:'任務二：讓 B 的落點離 80 m 最遠。',say:'B 要輕，爆炸要強。',ok:s=>s.a===70&&s.u===8,r:'B 只占 30%，飛得最遠。但是質心的落點**還是 80 m**。'}]},
 ck:{say:'離開跳板以後，外力有哪些？',q:'跳水選手離開跳板後，在空中縮身翻轉。質心的路徑是什麼？',o:['跟著身體一起翻轉','拋物線','鉛直線'],a:1,h:['縮身、伸展都是內力，不影響質心。','','離開跳板時還有水平速度。'],r:'空中只受重力，質心走的是**拋物線**。'},
 draw({k,s,dt}){const S=(a,u,o=[0,1,2])=>la('boom',k+a+','+u,{a,u},dt,o);if(k==='try')return S(s.a,s.u);if(k==='guess')return fr(200,crv(P2(20,u=>[24+156*u,180-140*(1-(1-u)**2)]),'currentColor',1.8)+ln1(0,182,360,182)+bl(204,40,10,'#d9604a','A')+bl(152,40,12,'#2f6fe4','B')+VV(218,40,262,40,'')+VV(138,40,104,40,''));if(k==='check')return fr(200,rc_(0,160,360,40,'fill:light-dark(#bfe0ef,#1f4a5e)')+rc_(20,70,90,8,WLL)+rc_(30,78,10,82,WLL)+`<g transform="translate(180 60) rotate(40)" style="stroke:currentColor;stroke-width:4;stroke-linecap:round;fill:none"><circle cx="-14" cy="-6" r="8" style="fill:#f3c9a0;stroke-width:2"/><path d="M-6 0Q10 -14 18 2L4 14L20 20M-4 4L8 12"/></g>`);return S(...k.split(',').map(Number),[2])}},
{id:'m2b',sec:'m2',s:'找出另一塊',title:'一塊落在這裡，另一塊在哪裡？',
 guess:{say:'砲彈原來會落在 120 公尺處。在最高點炸成一樣重的兩塊，同時落地，一塊落在 90 公尺。',q:'另一塊落在哪裡？',o:['120 m','150 m','180 m'],a:1},
 cues:[
 {k:'1,90,0',d:10,t:'兩塊同時落地，這時候質心剛好到達原來的落點，120 公尺。',b:'同時落地時，質心在**原來的落點**。'},
 {k:'1,90,1',d:10,t:'兩塊一樣重，質心在正中央。左邊差 30，右邊也差 30，所以是 150 公尺。',b:'$120=\\frac{m×90+m×x}{2m}$<br>$x=150$ m'},
 {k:'2,90,1',d:10,t:'如果 A 的質量是 B 的 2 倍，A 差 30，B 就要差 60，落在 180 公尺。',b:'A 是 B 的 2 倍：<br>$2×30=1×60$，$x=180$ m'}],
 tr:{init:{r:1,a:110},ctl:[{k:'r',n:'A 的質量是 B 的幾倍',min:1,max:3,step:1,u:' 倍'},{k:'a',n:'A 的落點',min:90,max:120,step:5,u:' m'}],task:[
  {t:'任務一：A、B 一樣重，讓 B 落在 140 m。',say:'B 多 20，A 就要少 20。',ok:s=>s.r===1&&s.a===100,r:'A 在 100 m、B 在 140 m，**中點是 120 m**。'},
  {t:'任務二：A 的質量是 B 的 3 倍，讓 B 落在 180 m。',say:'B 多 60，A 要少多少？',ok:s=>s.r===3&&s.a===100,r:'$3×20=1×60$，A 要落在 **100 m**。'}]},
 ck:{say:'先找質心的落點。',q:'砲彈原來會落在 60 m。炸成一樣重的兩塊，同時落地，一塊落在 40 m。另一塊落在哪裡？',o:['60 m','80 m','100 m'],a:1,h:['質心才會在 60 m。','','兩塊到質心的距離要一樣。'],r:'$60-40=20$，另一塊在 $60+20=80$ m。'},
 draw({k,s}){const X=v=>24+v*1.42,D=(r,a,B)=>{const b=120+r*(120-a),y=150;return ln1(10,y,352,y)+[0,60,120,180].map(v=>ln1(X(v),y,X(v),y+6)+T(X(v),y+22,v+(v===180?' m':''),'sm')).join('')+crv(P2(30,u=>[X(120*u),y-440*u*(1-u)]),'var(--r)',1.8).replace('fill:none','fill:none;stroke-dasharray:6 5')+crv(P2(15,u=>[X(60+(a-60)*u),y-110*(1-u*u)]),'#d9604a',2)+(B?crv(P2(15,u=>[X(60+(b-60)*u),y-110*(1-u*u)]),'#2f6fe4',2):'')+bl(X(a),y-10,7+r*1.6,'#d9604a')+T(X(a)-14,y-22,'A','bd','end')+(B?bl(X(b),y-10,8.6,'#2f6fe4')+T(X(b)+4,y-28,'B','bd'):'')+dot(X(120),y,'var(--r)',5)+T(X(120),y+42,'質心','cr')};if(k==='try')return fr(200,D(s.r,s.a,1),spn(['B 的落點',120+s.r*(120-s.a)+' m'],['質心的落點','120 m']));if(k==='guess')return fr(200,D(1,90,0));if(k==='check')return fr(130,ln1(20,70,340,70)+[0,40,60].map(v=>ln1(30+v*3,70,30+v*3,78)+T(30+v*3,96,v+(v===60?' m':''),'bd')).join('')+bl(150,58,10)+dot(210,70,'var(--r)',5)+T(210,50,'原來的落點','sm')+(s.ans?bl(270,58,10,'#2f6fe4')+T(270,96,'80','bd'):''));const[r,a,b]=k.split(',').map(Number);return fr(200,D(r,a,b))}},
{id:'m3a',sec:'m3',s:'人走，船也走',title:'在船上往前走，船會怎麼動？',
 guess:{say:'人和小船都靜止在平靜的水面上。人從船的左端走到右端。',q:'船會怎麼樣？',o:['留在原地','往左退','往右前進'],a:1},
 cues:[
 {k:'0,150',d:9,t:'系統是人和船。水平方向沒有外力，原來又靜止，所以質心的位置一直不變。',b:'人走，船也走|H|原來靜止、沒有外力：**質心不動**'},
 {k:'4,150',d:10,t:'人往右走，船就往左退。船退了 d，人相對於岸邊只前進了船長減 d。',b:'人相對於岸邊：$ℓ-d$'},
 {k:'4,150',d:10,t:'兩者的質量乘以位移，大小相等。50 乘以 4 減 d，等於 150 乘 d，所以船退 1 公尺。',b:'$$m(ℓ-d)=Md$$$50×(4.0-d)=150×d$<br>$d=1.0$ m'},
 {k:'4,300',d:8,clr:1,t:'船愈重，退得愈少。和人走得快或慢沒有關係。',b:'船愈重，退得**愈少**。'}],
 tr:{init:{s:0,M:100},ctl:[{k:'s',n:'人在船上走的距離',min:0,max:4,step:.1,u:'',f:v=>v.toFixed(1)+' m'},{k:'M',n:'船的質量 $M$',min:50,max:300,step:25,u:' kg'}],task:[
  {t:'任務一：人 50 kg，從左端走到右端 4.0 m，讓船退 1.0 m。',say:'人相對於岸邊走了 3 公尺，船退 1 公尺。',ok:s=>s.s>3.95&&s.M===150,r:'位移比是 3：1，質量比就是 **1：3**。'},
  {t:'任務二：一樣走到右端，讓船退 2.0 m。',say:'兩者的位移要一樣大。',ok:s=>s.s>3.95&&s.M===50,r:'人和船**一樣重**，各移動 2.0 m。'}]},
 ck:{say:'位移要相對於岸邊。',q:'60 kg 的人在 120 kg、長 3.0 m 的船上，從一端走到另一端。船移動多少？',o:['0.5 m','1.0 m','1.5 m'],a:1,h:['算算看 $60×2.5$ 和 $120×0.5$。','','這是人和船一樣重的時候。'],r:'$60×(3.0-d)=120×d$，$d=1.0$ m。'},
 draw({k,s}){const S=(a,M,o=[0,1])=>so('walk',{s:a,M},o);if(k==='try')return S(s.s,s.M);if(k==='guess')return S(0,150,[]);if(k==='check')return fr(170,rc_(0,120,360,50,'fill:light-dark(#bfe0ef,#1f4a5e)')+`<path d="M60 104h240l-26 32h-188z" style="fill:#d9a45b;stroke:#7a4f1c;stroke-width:1.6"/>`+man(84,104,1.3)+arr(108,70,190,70,'dkl')+T(84,30,'60 kg','bd')+T(180,126,'120 kg','bd')+T(286,92,'長 3.0 m','sm'));return S(...k.split(',').map(Number))}}
);
// 2-4 角動量
LS.push(
{id:'w1a',sec:'w1',s:'用垂直距離算',title:'走直線，也有角動量嗎？',
 guess:{say:'質點沿著直線等速前進，O 是直線外的一點。',q:'對 O 點來說，質點的角動量是多少？',o:['零，因為走直線','不是零，而且保持不變','不是零，一直改變'],a:1},
 cues:[
 {k:'3',d:10,t:'質點繞著一點運動時，用角動量表示它轉動的份量。',b:'轉動的份量|H|$$L=rmv\\sinθ$$'},
 {k:'3',d:10,t:'距離 r 乘以正弦，就是參考點到運動直線的垂直距離。所以角動量等於 m v 乘以垂直距離。',b:'用垂直距離來算|H|$$L=mvr_⊥$$'},
 {k:'3',d:10,t:'看圖，r 和角度一直改變，但是垂直距離不變，所以角動量不變。',b:'$r_⊥$ 不變，$L$ 就**不變**。'},
 {k:'3',d:9,clr:1,t:'說角動量的時候，一定要說清楚是對哪一點。',b:'<div class="qty"><div class="sym">$\\vec{L}$</div><div><p class="qn"><b>角動量</b><span>單位：kg·m²/s</span></p><p>描述質點對某個參考點的轉動。要先說清楚**對哪一點**，參考點不同，角動量就不同。</p></div></div>'}],
 tr:{init:{x:4,d:3},ctl:[{k:'x',n:'質點的位置',min:-6,max:6,step:.5,u:'',f:x=>sg(x)+' m'},{k:'d',n:'O 到直線的垂直距離 $r_⊥$',min:1,max:5,step:.5,u:' m'}],task:[
  {t:'任務一：質量 2.0 kg、速率 3.0 m/s。讓質點離 O 最近，角動量有沒有變？',say:'把質點移到 O 的正上方。',ok:s=>Math.abs(s.x)<.1&&s.d===3,r:'$r$ 變短了，$L$ 還是 **18**，因為 $r_⊥$ 沒變。'},
  {t:'任務二：讓角動量變成 12 kg·m²/s。',say:'$mv$ 是 6，垂直距離要多少？'.replace(/\$/g,''),ok:s=>s.d===2,r:'$6×2.0=12$，要改的是**垂直距離**。'}]},
 ck:{say:'垂直距離是多少？',q:'質點沿直線運動，O 點剛好在這條直線上。對 O 的角動量是多少？',o:['零','$mv$','愈靠近 O 愈大'],a:0,h:['','角動量還要乘以垂直距離。','垂直距離一直是零。'],r:'$r_⊥=0$，所以角動量是**零**。'},
 draw({k,s,dt}){if(k==='try')return so('lin',{x:s.x,d:s.d},[0,1,2]);if(k==='guess')return fr(180,dash(20,60,340,60)+bl(110,60,10)+VV(124,60,184,60,'')+T(150,44,'速度','cv')+dot(180,146,'currentColor',4)+T(198,152,'O','bd'));if(k==='check')return fr(130,dash(20,70,340,70)+bl(90,70,10)+VV(104,70,164,70,'')+T(134,54,'速度','cv')+dot(240,70,'currentColor',4)+T(240,100,'O','bd'));return lv('lin',k,{x:-6,d:+k},dt,[1,2])}},
{id:'w1b',sec:'w1',s:'圓周運動',title:'半徑 2 倍，角動量幾倍？',
 guess:{say:'小球作等速圓周運動。角速度不變，半徑變成 2 倍。',q:'角動量變成幾倍？',o:['2 倍','4 倍','不變'],a:1},
 cues:[
 {k:'1,2',d:9,t:'作圓周運動時，速度和半徑垂直，垂直距離就是半徑。',b:'圓周運動的角動量|H|$$L=mvr$$'},
 {k:'1,2',d:9,t:'再把 v 換成 r 乘以角速度，就得到 m r 平方乘以角速度。',b:'$$L=mr^2ω$$'},
 {k:'2,2',d:9,t:'角速度不變，半徑 2 倍，速率也是 2 倍。所以角動量是 4 倍。',b:'半徑 2 倍，角動量 **4 倍**'},
 {k:'1,-2',d:9,clr:1,t:'角動量有方向。習慣把逆時針當正，順時針當負。',b:'方向|H|逆時針：**正**<br>順時針：**負**'}],
 tr:{init:{r:1,w:1},ctl:[{k:'r',n:'半徑 $r$',min:.5,max:2,step:.5,u:'',f:v=>v.toFixed(1)+' m'},{k:'w',n:'角速度 $ω$（逆時針為正）',min:-4,max:4,step:1,u:'',f:v=>sgn(v)+' rad/s'}],task:[
  {t:'任務一：質量 1.0 kg，角速度 2 rad/s，讓角動量是 +8.0 kg·m²/s。',say:'半徑的平方要是 4。',ok:s=>s.r===2&&s.w===2,r:'$1.0×2.0^2×2=8.0$。'},
  {t:'任務二：半徑 1.0 m，讓角動量是 −4.0 kg·m²/s。',say:'負的表示什麼方向？',ok:s=>s.r===1&&s.w===-4,r:'**順時針**轉，$1.0×1.0^2×(-4)=-4.0$。'}]},
 ck:{say:'速率不變和角速度不變，結果不一樣。',q:'速率不變，圓周運動的半徑變成 2 倍。角動量變成幾倍？',o:['2 倍','4 倍','不變'],a:0,h:['','這是角速度不變的時候。','垂直距離變大了。'],r:'用 $L=mvr$ 來看，$v$ 不變、$r$ 是 2 倍，角動量是 **2 倍**。'},
 draw({k,s,dt}){const D=(tag,r,w,V=1)=>{if(LV.k!=='cir'+tag)LV={k:'cir'+tag,s:{p:.7}};LV.s.p+=w*(dt||0)*.7;const p=LV.s.p,R=r*48,c=[180,110],x=c[0]+R*Math.cos(p),y=c[1]-R*Math.sin(p),q=w<0?-1:1,l=Math.abs(w)*r*13+12;return `<circle cx="180" cy="110" r="${R}" style="fill:none;stroke:currentColor;stroke-width:1.5;stroke-dasharray:5 5"/>`+gln(...c,x,y)+T((c[0]+x)/2+12*Math.sin(p),(c[1]+y)/2+12*Math.cos(p)+5,'r','cx')+dot(...c,'currentColor',4)+bl(x,y,9)+(V&&w?VV(x,y,x-Math.sin(p)*q*l,y-Math.cos(p)*q*l,''):'')+(w?T(12,24,w>0?'逆時針（正）':'順時針（負）','bd','start'):'')};const O=(r,w)=>spn(['速率 v',(Math.abs(w)*r).toFixed(1)+' m/s'],['角動量 L',sg(r*r*w)+' kg·m²/s']);if(k==='try')return fr(222,D('t',s.r,s.w),O(s.r,s.w));if(k==='guess')return fr(222,D('g',1,1));if(k==='check')return fr(222,D('c',1.5,1));const[r,w]=k.split(',').map(Number);return fr(222,D(k,r,w),O(r,w))}},
{id:'w2a',sec:'w2',s:'力矩與角動量',title:'擺錘往下擺，角動量怎麼變？',
 guess:{say:'擺錘從水平的位置放手，往下擺到最低點。',q:'哪裡的角動量最大？',o:['剛放手時','擺到一半時','最低點'],a:2},
 cues:[
 {k:'0',d:10,t:'直線運動時，力改變動量。轉動時，力矩改變角動量，式子完全一樣。',b:'和動量的式子一樣|H|$$τ=\\frac{ΔL}{Δt}$$'},
 {k:'0',d:10,t:'以懸點 O 當參考點。張力通過 O，沒有力矩，只有重力有力矩。剛放手時，力臂最長，力矩最大。',b:'用擺錘來看|H|張力通過 O：**沒有力矩**'},
 {k:'45',d:9,t:'往下擺，力臂愈來愈短，力矩愈來愈小。角動量還在增加，只是增加得愈來愈慢。',b:'力矩變小，角動量**還在增加**。'},
 {k:'90',d:9,clr:1,t:'到最低點，力矩是零，角動量最大。',b:'最低點：力矩是 **0**，角動量**最大**'}],
 tr:{init:{q:30},ctl:[{k:'q',n:'從水平位置往下擺的角度',min:0,max:90,step:5,u:'°'}],task:[
  {t:'任務一：找出角動量最大的位置。',say:'一直增加，到哪裡才停？',ok:s=>s.q===90,r:'**最低點**，這裡的力矩是零。'},
  {t:'任務二：找出角動量增加得最快的位置。',say:'增加得最快，就是力矩最大。',ok:s=>s.q===0,r:'**水平位置**，力矩最大，但是角動量還是零。'}]},
 ck:{say:'力矩等於角動量隨時間的變化率。',q:'轉盤的角動量在 2.0 秒內，由 6.0 增加到 14 kg·m²/s。平均合力矩是多少？',o:['4.0 N·m','7.0 N·m','16 N·m'],a:0,h:['','要先求角動量的變化量。','要除以時間。'],r:'$\\frac{14-6.0}{2.0}=4.0$ N·m。'},
 draw({k,s}){const S=(q,o=[1,2])=>hid(so('swg',{q},o),'v');if(k==='try')return S(s.q);if(k==='guess')return fr(200,rc_(150,14,60,8,WLL)+`<path d="M280 22A100 100 0 0 1 180 122" style="fill:none;stroke:currentColor;stroke-dasharray:5 5;stroke-width:1.5"/>`+rope(180,22,280,22)+bl(280,22,11)+bl(250.7,92.700,11,'#8b949e')+bl(180,122,11,'#8b949e')+T(280,54,'剛放手','sm')+T(292,108,'一半','sm')+T(180,152,'最低點','sm'));if(k==='check')return fr(160,`<ellipse cx="180" cy="86" rx="110" ry="40" style="fill:light-dark(#c9d2dc,#46556a);stroke:#6b7686;stroke-width:2"/>`+dot(180,86,'currentColor',4)+`<path d="M90 122Q180 156 270 122" style="fill:none;stroke:currentColor;stroke-width:2.2"/>`+hd(270,122,.88,-.48,'currentColor',7));return S(+k)}},
{id:'w3a',sec:'w3',s:'角動量守恆',title:'把繩子拉短，會轉多快？',
 guess:{say:'小球繫著繩子，在光滑桌面上繞著小孔轉。慢慢把繩子往下拉，半徑變成一半。',q:'速率變成幾倍？',o:['不變','2 倍','4 倍'],a:1},
 cues:[
 {k:'1',d:10,t:'張力一直指向小孔，作用線通過參考點，所以對小孔沒有力矩。',b:'沒有外力矩，角動量不變|H|力**通過參考點**，力矩就是零。'},
 {k:'1',d:9,t:'外力矩和是零時，角動量保持不變。這就是角動量守恆定律。',b:'外力矩和是零：**角動量守恆**'},
 {k:'.5',d:9,t:'半徑變成一半，速率就變成 2 倍。',b:'把繩子拉短|H|$$r_1v_1=r_2v_2$$'},
 {k:'.5',d:9,t:'角速度和半徑的平方成反比，所以變成 4 倍。溜冰選手收起手臂，也是這樣愈轉愈快。',b:'$$r_1^2ω_1=r_2^2ω_2$$速率 **2 倍**，角速度 **4 倍**'}],
 tr:{init:{r:1},ctl:[{k:'r',n:'圓的半徑 $r$',min:.5,max:1,step:.05,u:'',f:v=>v.toFixed(2)+' m'}],task:[
  {t:'任務一：原來半徑 1.0 m、速率 2.00 m/s。讓速率變成 2.50 m/s。',say:'半徑乘以速率要一直是 2。',ok:s=>Math.abs(s.r-.8)<.01,r:'$0.80×2.50=2.0$，和原來**一樣**。'},
  {t:'任務二：讓角速度變成原來的 4 倍。',say:'要變成每秒 8 弧度。',ok:s=>Math.abs(s.r-.5)<.01,r:'半徑**一半**，角速度就是 4 倍。'}]},
 ck:{say:'角動量不變。',q:'小球繞著小孔轉，把半徑縮成原來的 $\\frac{1}{3}$。角速度變成幾倍？',o:['3 倍','6 倍','9 倍'],a:2,h:['這是速率的倍數。','要用平方，不是乘以 2。',''],r:'角速度和半徑的**平方**成反比，$3^2=9$ 倍。'},
 draw({k,s,dt}){if(k==='try')return hid(la('pull','t',{r:s.r},dt,[0,1,3]),'f');if(k==='guess')return hid(hid(la('pull','g',{r:1},dt,[]),'v'),'f');if(k==='check')return hid(hid(la('pull','c',{r:.9},dt,[]),'v'),'f');return hid(la('pull','q'+k,{r:+k},dt,[0,1,3]),k==='1'?'v':'f')}},
{id:'w3b',sec:'w3',s:'張力變幾倍',title:'半徑減半，要用多大的力拉？',
 guess:{say:'小球繞著小孔轉，慢慢把半徑縮成一半。',q:'繩子的張力變成幾倍？',o:['2 倍','4 倍','8 倍'],a:2},
 cues:[
 {k:'1',d:10,t:'先用角動量守恆求速率。半徑變成一半，速率變成 2 倍。',b:'$mrv=m×\\frac{r}{2}×v\'$<br>$v\'=2v$'},
 {k:'.5',d:10,t:'張力提供向心合力，等於 m v 平方除以 r。分子變成 4 倍，分母變成一半。',b:'$$T=\\frac{mv^2}{r}$$'},
 {k:'.5',d:9,t:'所以張力變成 8 倍。',b:'分子 4 倍、分母 $\\frac{1}{2}$ 倍：**8 倍**'},
 {k:'.5',d:10,clr:1,t:'再看週期。圓周變成一半，速率變成 2 倍，所以週期只有原來的 4 分之 1。',b:'週期：$\\frac{2πr}{v}$ 變成 **$\\frac{1}{4}$ 倍**'}],
 tr:{init:{r:1},ctl:[{k:'r',n:'圓的半徑 $r$',min:.5,max:1,step:.05,u:'',f:v=>v.toFixed(2)+' m'}],task:[
  {t:'任務一：原來的張力是 2.0 N。讓張力變成 8 倍。',say:'要變成 16 牛頓。',ok:s=>Math.abs(s.r-.5)<.01,r:'半徑**一半**，張力就是 8 倍。'},
  {t:'任務二：讓張力大約變成 2 倍（3.9 N）。',say:'半徑只要縮短一點點。',ok:s=>Math.abs(s.r-.8)<.01,r:'半徑只縮短 20%，張力就變成將近 **2 倍**。'}]},
 ck:{say:'先求速率，再代向心力的式子。',q:'如果把半徑**放長**成 2 倍，速率和張力各變成幾倍？',o:['速率 $\\frac{1}{2}$，張力 $\\frac{1}{8}$','速率 $\\frac{1}{2}$，張力 $\\frac{1}{4}$','速率 2，張力 8'],a:0,h:['','分母的半徑也變了。','半徑變長，速率要變小。'],r:'速率 $\\frac{1}{2}$ 倍，$\\frac{(1/2)^2}{2}=\\frac{1}{8}$ 倍。'},
 draw({k,s,dt}){const H=r=>hid(r,'v');if(k==='try')return H(la('pull','T',{r:s.r},dt,[0,2]));if(k==='guess'||k==='check')return hid(H(la('pull',k,{r:k==='guess'?1:.7},dt,[])),'f');return H(la('pull','p'+k,{r:+k},dt,[0,2]))}},
{id:'w4a',sec:'w4',s:'近日點與遠日點',title:'行星在哪裡跑得最快？',
 guess:{say:'行星沿著橢圓軌道繞太陽。',q:'在哪裡跑得最快？',o:['離太陽最近的地方','離太陽最遠的地方','到處都一樣快'],a:0},
 cues:[
 {k:'.5',d:10,t:'行星受到的引力，一直指向太陽。以太陽當參考點，力臂是零，沒有力矩。',b:'引力沒有力矩|H|行星對太陽的**角動量守恆**'},
 {k:'.5',d:10,t:'在近日點和遠日點，速度和連線垂直，所以距離乘以速率，兩個地方相等。',b:'$$r_{\\text{近}}v_{\\text{近}}=r_{\\text{遠}}v_{\\text{遠}}$$'},
 {k:'.5',d:9,t:'離太陽愈近，跑得愈快。遠日點的距離是 3 倍，速率就只有 3 分之 1。',b:'距離 3 倍，速率 **$\\frac{1}{3}$ 倍**'},
 {k:'.5',d:9,clr:1,t:'其他位置的速度和連線不垂直，不可以直接用這個式子。',b:'只能用在**近日點和遠日點**。'}],
 tr:{init:{e:.2},ctl:[{k:'e',n:'離心率（0 是圓）',min:0,max:.6,step:.1,u:'',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：讓近日點的速率是遠日點的 3 倍。',say:'兩個距離也要差 3 倍。',ok:s=>Math.abs(s.e-.5)<.01,r:'距離是 0.5 和 1.5 AU，比是 **1：3**。'},
  {t:'任務二：讓行星的速率一直不變。',say:'距離要一直不變。',ok:s=>s.e<.01,r:'軌道是**圓**，距離不變，速率就不變。'}]},
 ck:{say:'距離和速率成反比。',q:'彗星在近日點離太陽 1.0 AU，速率 40 km/s。遠日點離太陽 4.0 AU，那裡的速率是多少？',o:['10 km/s','40 km/s','160 km/s'],a:0,h:['','離得比較遠，會比較慢。','距離變遠，速率要變小。'],r:'$1.0×40=4.0×v$，$v=10$ km/s。'},
 draw({k,s,dt}){if(k==='try')return la('kpl','t',{e:s.e},dt,[2,3]);if(k==='guess')return hid(la('kpl','g',{e:.5},0,[]),'v');if(k==='check')return hid(la('kpl','c',{e:.6},0,[]),'v');return la('kpl','q',{e:+k},dt,[2,3])}},
{id:'w4b',sec:'w4',s:'掃過的面積',title:'為什麼面積一樣大？',
 guess:{say:'行星和太陽的連線，在 20 天內掃過一塊面積。',q:'近日點和遠日點，哪一塊比較大？',o:['近日點','遠日點','一樣大'],a:2},
 cues:[
 {k:'0',d:10,t:'很短的時間裡，連線掃過一個細長的三角形。底是走的距離，高是垂直距離。',b:'為什麼掃過的面積相等|H|$$ΔA=\\frac{1}{2}rv\\sinθΔt$$'},
 {k:'0',d:10,t:'和角動量比較，每秒掃過的面積，就是角動量除以 2 倍的質量。',b:'$$\\frac{ΔA}{Δt}=\\frac{L}{2m}$$'},
 {k:'180',d:10,t:'角動量不變，每秒掃過的面積就不變。近的地方短而寬，遠的地方長而窄，面積一樣大。',b:'角動量不變，面積**一樣大**。'},
 {k:'90',d:8,clr:1,t:'這就是克卜勒第二定律。',b:'**克卜勒第二定律**，就是角動量守恆。'}],
 tr:{init:{M:60},ctl:[{k:'M',n:'經過的時間（一圈是 360 份）',min:0,max:360,step:10,u:' 份'}],task:[
  {t:'任務一：找出掃過的形狀最短、最寬的位置。',say:'跑得最快的地方。',ok:s=>s.M===0||s.M===360,r:'**近日點**，走得快，但是離太陽近。'},
  {t:'任務二：找出形狀最長、最窄的位置，看面積有沒有變。',say:'離太陽最遠的地方。',ok:s=>s.M===180,r:'**遠日點**，面積還是一樣大。'}]},
 ck:{say:'等速直線運動，角動量會變嗎？',q:'質點沿直線等速前進，O 在直線外。它和 O 的連線，每秒掃過的面積怎麼變？',o:['愈來愈大','不變','愈靠近 O 愈大'],a:1,h:['底和高都沒有變。','','垂直距離一直不變。'],r:'對 O 的角動量不變，每秒掃過的面積也**不變**。'},
 draw({k,s}){const a=120,e=.5,b=a*Math.sqrt(1-e*e),c=[180,116],S=[c[0]-a*e,c[1]],P=m=>{const E=kep(m,e);return[c[0]-a*Math.cos(E),c[1]+b*Math.sin(E),1-e*Math.cos(E)]},sec=(m,col)=>{const w=.172;let d=`M${S[0]} ${S[1]}`;for(let i=0;i<=16;i++){const p=P(m-w+2*w*i/16);d+=`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`}return`<path d="${d}z" style="fill:${col};opacity:.6"/>`},D=(ms,pl)=>night(232,ell(c[0],c[1],a,b)+ms.map((m,i)=>sec(m,i?'#7fb3ff':'#f2b84b')).join('')+`<circle cx="${S[0]}" cy="${S[1]}" r="12" style="fill:#ffcf4a"/>`+(pl==null?'':bl(...P(pl).slice(0,2),7,'#5aa7e0')));if(k==='try'){const m=s.M*D2,p=P(m),v=Math.sqrt(2/p[2]-1);return fr(232,D([m],m),spn(['距離',p[2].toFixed(2)+' AU'],['速率',(29.8*v).toFixed(1)+' km/s'],['20 天掃過的面積','不變']))}if(k==='guess')return fr(232,D([],0));if(k==='check'){const q=[60,120,180,240,300];return fr(170,dash(20,50,340,50)+dot(180,140,'currentColor',4)+T(198,148,'O','bd')+(s.ans?`<path d="M180 140L60 50H120zM180 140L240 50H300z" style="fill:var(--x);opacity:.35"/>`:'')+bl(60,50,9)+VV(74,50,126,50,'')+T(100,34,'速度','cv'))}const m=+k*D2;return fr(232,D(+k===90?[0,PI]:[m],m))}}
);
const GO={"i1a":[[[0,4],[1,3]],[[1,-3]]],"i1b":[[[0,6],[1,0]],[[1,6]]],"i2a":[[[0,2],[1,6]],[[1,3],[0,4]]],"i2b":[[[0,180]],[[1,40],[0,90]]],"i3a":[[[0,8],[1,-8]],[[1,-4]]],"i4a":[[[0,40]],[[0,80]]],"n1a":[[[0,1],[1,2]],[[0,0],[1,1]]],"n1b":[[[0,80],[1,40]],[[1,80],[0,40]]],"n2a":[[[0,2],[1,10]],[[0,5]]],"n2b":[[[1,2]],[[1,6],[0,6]]],"n3a":[[[1,4]],[[0,1]]],"n3b":[[[0,-20]],[[0,20],[1,40]]],"m1a":[[[1,2]],[[0,2],[1,6]]],"m2a":[[[0,50],[1,8]],[[0,70]]],"m2b":[[[1,100]],[[0,3]]],"m3a":[[[1,150],[0,4]],[[1,50]]],"w1a":[[[0,0]],[[1,2]]],"w1b":[[[0,2],[1,2]],[[0,1],[1,-4]]],"w2a":[[[0,90]],[[0,0]]],"w3a":[[[0,0.8]],[[0,0.5]]],"w3b":[[[0,0.5]],[[0,0.8]]],"w4a":[[[0,0.5]],[[0,0]]],"w4b":[[[0,0]],[[0,180]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'mo',book:'index.html',secs:{"i1":{"no":"一","t":"動量","p":"2-1 動量與衝量","hue":0},"i2":{"no":"二","t":"衝量與動量變化","p":"2-1 動量與衝量","hue":0},"i3":{"no":"三","t":"力和時間的關係圖","p":"2-1 動量與衝量","hue":0},"i4":{"no":"四","t":"平均作用力","p":"2-1 動量與衝量","hue":0},"n1":{"no":"一","t":"內力與外力","p":"2-2 動量守恆","hue":0},"n2":{"no":"二","t":"分開與結合","p":"2-2 動量守恆","hue":0},"n3":{"no":"三","t":"單一方向與爆炸","p":"2-2 動量守恆","hue":0},"m1":{"no":"一","t":"質心的位置","p":"2-3 質心","hue":0},"m2":{"no":"二","t":"質心的運動","p":"2-3 質心","hue":0},"m3":{"no":"三","t":"質心不動的問題","p":"2-3 質心","hue":0},"w1":{"no":"一","t":"角動量","p":"2-4 角動量","hue":0},"w2":{"no":"二","t":"力矩與角動量的變化","p":"2-4 角動量","hue":0},"w3":{"no":"三","t":"角動量守恆","p":"2-4 角動量","hue":0},"w4":{"no":"四","t":"行星與等面積定律","p":"2-4 角動量","hue":0}},lessons:LS});
