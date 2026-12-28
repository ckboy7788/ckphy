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
// 選修 IV 第 2 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-ma.js）
// 下面這一段和 sims-tq.js 開頭相同（sims-nt.js 裡的沒有放到外面）
const HT={tq:1,F:"f",N:"f",T:"f",W:"f",f:"f","τ":"f",x:"x",r:"x",d:"x"};
const plot=(x0,y0,k,h,n,f,st)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f1_(x0+k*i/n)+' '+f1_(y0-h*f(i/n));return pa_(d,st)};
const RED='stroke:var(--a);stroke-width:3',GRN='stroke:var(--x);stroke-width:3',DSH='stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.2;opacity:.7',WIR='stroke:currentColor;stroke-width:2.2';
const bar=(x,y,w,h,c,op=.8)=>rc_(x,y,Math.max(0,w),h,`fill:${c};opacity:${op}`);
const go_=(s,dt,v)=>{s.p=((s.p||0)+dt*v)%1e5};
const BLK='stroke:currentColor;stroke-width:2.2',BG='light-dark(#fff,#10202e)';
const lbW=(x,y,t,c='bd',a)=>`<g style="paint-order:stroke;stroke:${BG};stroke-width:6px">${T(x,y,t,c,a)}</g>`;
const WH='light-dark(#fff,#132331)',WOOD='light-dark(#f3cf8d,#8a6a33)';
const sp=(v,n=1)=>(+v.toFixed(n)>0?'+':'')+sg(v,n),BLU='stroke:var(--v);stroke-width:3',FXG='fill:var(--x);opacity:.3';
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
const HB={F:'f',B:'x',I:'a',v:'v',E:'a',τ:'f'};
let CP=0;const clp=(g,vb)=>{if(!vb)return g;const [x,y,w,h]=vb.split(' '),id='gc'+(CP=(CP+1)%4000);return`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`};
const so=(key,s,pk=[],vb)=>{const r=SIMS[key].draw(s);return{svg:clp(r.svg,vb),vb:vb||`0 0 360 ${SIMS[key].h}`,out:pk.filter(i=>r.out[i]).map(i=>`<span>${tint(r.out[i][0].replace('<sub>g</sub>',''),HB)} <b>${String(r.out[i][1]).replace(/<svg[^]*?<\/svg>/g,'').trim()}</b></span>`).join(' ')}};
// 會自己動的圖：同一句話裡接著跑，換一句（tag 不同）就從頭開始
let LV={};const lv=(key,tag,init,dt,pk,vb)=>{if(LV.k!==key+tag){LV={k:key+tag,s:{...init}};if(init.go)SIMS[key].on('go',LV.s)}if(SIMS[key].step)SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
// 拿掉某一種箭頭和它的標籤（還沒講到，或會洩漏答案的時候用）
const hid=(r,c)=>({...r,svg:strip(r.svg,c).replace(RegExp(`<text[^>]*class="tx c${c}"[^]*?</text>`,'g'),'')});
const fr=(h,svg,out='')=>({svg,vb:`0 0 360 ${h}`,out});
const ln1=(a,b,c,d,w=2)=>`<line x1="${(+a).toFixed(1)}" y1="${(+b).toFixed(1)}" x2="${(+c).toFixed(1)}" y2="${(+d).toFixed(1)}" style="stroke:var(--ink);stroke-width:${w}"/>`;
const gnd=(y,a=0,b=360)=>`<rect x="${a}" y="${y}" width="${b-a}" height="7" style="fill:#8b949e"/>`+ln1(a,y,b,y,1.6);
const crv=(p,c,w=3)=>`<path d="M${p.map(q=>(+q[0]).toFixed(1)+' '+(+q[1]).toFixed(1)).join('L')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linejoin:round"/>`;
const P2=(n,f)=>[...Array(n+1)].map((_,i)=>f(i/n));
// 天上的底圖、地球、軌道（和講義 sims-gr.js 相同的畫法）
let NC=0;
const STR=[[14,20],[52,64],[96,14],[140,48],[208,18],[262,40],[312,16],[344,70],[22,130],[70,190],[334,140],[300,205],[118,226],[230,232],[348,240],[36,250],[160,12],[284,120]];
const night=(h,g)=>{const id='gn'+(NC=(NC+1)%4000);return`<clipPath id="${id}"><rect x="0" y="0" width="360" height="${h}" rx="10"/></clipPath><g class="ngt" clip-path="url(#${id})"><rect x="0" y="0" width="360" height="${h}" class="nsky"/>${STR.filter(p=>p[1]<h).map(([x,y],i)=>ball(x,y,i%3?.8:1.3,'star')).join('')}${g}</g>`};
const earth=(x,y,R,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${R/20})"><circle r="20" class="ea"/><path d="M-15 -9q6 -8 15 -7q3 6 -4 9q-3 4 -6 10q-6 -4 -5 -12zM4 3q8 -5 12 1q-1 10 -8 13q-6 -4 -4 -14zM-6 14q4 -2 6 2l-4 2z" class="land"/></g>`;
const ell=(cx,cy,a,b,c='orb')=>`<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" class="${c}"/>`;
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
// 波：會自己動的圖從頭開始
const VV=(x1,y1,x2,y2,l='{v}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'v')+(l?lab(x2+lx,y2+ly,l,'v',an):'');
const la=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0,c:0,d:0,ph:0}};Object.assign(LV.s,ov);if(SIMS[key].step)SIMS[key].step(LV.s,Math.max(0,dt||0));return so(key,LV.s,pk,vb)};
const bl=(x,y,r=11,c='#d9604a',t='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${c};stroke:currentColor;stroke-width:1.3"/>`+(t?`<text x="${(+x).toFixed(1)}" y="${(+y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:13px">${t}</text>`:'');
// tk(標籤, dt)：這張圖播了幾秒，換圖就歸零
const tk=(tag,dt)=>{if(LV.k!=='tk'+tag)LV={k:'tk'+tag,s:{c:0}};LV.s.c+=dt||0;return LV.s.c};
// 磁學的小工具：磁棒（右端是 N 極）、旋轉的帶電圓環
const MG_=(x,y,w,h=30,f=1)=>rc_(x,y,w/2,h,`fill:${f>0?'#9aa6b8':'#d7263d'}`)+rc_(x+w/2,y,w/2,h,`fill:${f>0?'#d7263d':'#9aa6b8'}`)+`<text x="${x+16}" y="${y+h/2+6}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:16px">${f>0?'S':'N'}</text><text x="${x+w-16}" y="${y+h/2+6}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:16px">${f>0?'N':'S'}</text>`;
const RG_=t=>{let g=`<circle cx="180" cy="100" r="66" style="fill:none;stroke:#c9a86a;stroke-width:20"/>`;for(let i=0;i<8;i++){const a=i*45+t*50;g+=chg(180+66*cn(a),100-66*sn(a),1,8)}return fr(200,g+ln_(232,100,268,100,'stroke:currentColor;stroke-dasharray:5 4;stroke-width:2')+T(276,96,'每轉一圈','sm','start')+T(276,114,'通過電量 q','sm','start')+T(180,105,'圓環帶電 q','sm'))};
// 2-1 電流與磁場、2-2 載流導線產生的磁場
LS.push(
{id:'a1a',sec:'a1',s:'電流',title:'電子往左跑，電流往哪邊？',
 guess:{say:'金屬導線裡面，自由電子正在往左移動。',q:'電流的方向是哪一邊？',o:['向左','向右','電流沒有方向'],a:1},
 cues:[
 {k:'f,2',d:8,t:'導體兩端有電位差時，裡面的自由電荷會移動，形成電流。',b:'電荷的流動|H|'},
 {k:'f,2',d:10,t:'電流就是每秒通過某一個截面的電量。1 安培，就是每秒通過 1 庫侖。',b:'<div class="qty"><div class="sym">$I$</div><div><p class="qn"><b>電流</b><span>單位：A（安培）</span></p><p>每秒通過導線某一個截面的電量。1 A 就是每秒通過 1 C。</p></div></div>$$I=\\frac{\\Delta Q}{\\Delta t}$$'},
 {k:'f,2',d:11,t:'電流的方向，規定是正電荷流動的方向。電子帶負電，所以電流的方向和電子移動的方向相反。',b:'電流和電子移動的方向**相反**'},
 {k:'r',d:12,clr:1,t:'帶電的圓環旋轉，也是電流。每轉一圈，全部的電量通過一次，所以電流等於電量除以週期。',b:'轉圈的電荷也是電流|H|$$I=\\frac{q}{T}$$'}],
 tr:{init:{I:1},ctl:[{k:'I',n:'電流 $I$（向右為正）',min:-3,max:3,step:.5,u:'',f:v=>sg(v)+' A'}],task:[
  {t:'任務一：讓電子向右移動，每秒通過 2.0 C。',say:'電流和電子的方向相反。',ok:s=>s.I===-2,r:'電子向右，電流就**向左**，量值是 2.0 A。'},
  {t:'任務二：讓電流向右，而且每秒通過的電子最多。',say:'電流愈大，電子愈多。',ok:s=>s.I===3,r:'3.0 A 就是每秒 **3.0 C**，大約 $1.9×10^{19}$ 個電子。'}]},
 ck:{say:'分別看正、負電荷的電流。',q:'鹽水通電時，正離子往右，負離子往左。兩者的電流會怎麼樣？',o:['互相抵消','都向右，要相加','都向左，要相加'],a:1,h:['負電荷往左，電流往哪邊？','','正離子往右，電流就往右。'],r:'負離子往左，電流也是**向右**，所以兩者相加。'},
 draw({k,s,dt}){const S=(I,o=[0,1])=>la('flow',k,{I},dt,o);if(k==='try')return S(s.I);if(k==='guess')return S(1,[]);if(k==='check')return fr(150,rc_(50,30,260,90,'fill:var(--v);opacity:.14')+chg(120,58,1,12)+A_(136,58,180,58,'dkl')+T(188,63,'正離子','sm','start')+chg(240,94,-1,12)+A_(224,94,180,94,'dkl')+T(172,99,'負離子','sm','end'));if(k==='r')return RG_(tk(k,dt));return S(+k.split(',')[1])}},
{id:'a2a',sec:'a2',s:'磁場與磁力線',title:'看不見的磁場，要怎麼畫出來？',
 guess:{say:'磁棒的右端是 N 極。把一個小磁針放在它的右邊。',q:'磁針的哪一端會靠近磁棒？',o:['N 極','S 極','兩端都有可能'],a:1},
 cues:[
 {k:'1,-90,70',d:10,t:'磁鐵周圍有磁場。放一個小磁針進去，N 極指的方向，就是那一點磁場的方向。',b:'用磁針找出磁場的方向|H|<div class="qty"><div class="sym">$B$</div><div><p class="qn"><b>磁場</b><span>單位：T（特士拉）</span></p><p>磁鐵或電流使周圍的空間具有的性質，是向量。另一個常用單位是高斯：1 T $=10^4$ G。</p></div></div>'},
 {k:'1,60,60',d:10,t:'把小磁針一路接下去，就能畫出磁力線。切線方向是磁場的方向，愈密的地方磁場愈強。',b:'磁力線|H|**切線**：磁場的方向<br>**愈密**：磁場愈強'},
 {k:'2,0,60',d:8,t:'兩個 N 極相對，磁力線互相推開。任何兩條磁力線都不會相交。',b:'兩條磁力線**不會相交**'},
 {k:'1,0,70',d:10,t:'在磁鐵外面，由 N 極到 S 極。在磁鐵裡面，由 S 極回到 N 極。所以磁力線是封閉的曲線。',b:'外面 N 到 S，裡面 S 到 N：**封閉曲線**'},
 {k:'3,0,60',d:10,clr:1,t:'電力線有起點和終點，磁力線沒有。這是因為正負電荷可以分開，N 極和 S 極不能分開。',b:'和電力線比一比|H|N 極和 S 極**不能分開**'}],
 tr:{init:{m:1,x:-90,y:70},ctl:[{k:'m',n:'磁鐵的排列',min:1,max:3,step:1,u:'',f:v=>['一根磁棒','N 極對 N 極','N 極對 S 極'][v-1]},{k:'x',n:'磁針的左右位置',min:-150,max:150,step:10,u:'',f:v=>v?(v<0?'左 ':'右 ')+Math.abs(v)/10:'正中央'},{k:'y',n:'磁針的上下位置',min:40,max:90,step:10,u:'',f:v=>'上方 '+v/10}],task:[
  {t:'任務一：把磁針放在一根磁棒的正上方，看它指向哪一邊。',say:'左右位置調到正中央。',ok:s=>s.m===1&&s.x===0,r:'在磁棒外面，磁場由 N 極到 S 極，和磁棒裡面的方向**相反**。'},
  {t:'任務二：讓兩個相同的磁極面對面。',say:'相同的磁極會互相排斥。',ok:s=>s.m===2,r:'兩邊的磁力線互相**推開**，正中央的磁場是零。'}]},
 ck:{say:'磁極一定成對。',q:'把一根磁棒由中間切成兩半，會得到什麼？',o:['一塊只有 N 極，一塊只有 S 極','兩根小磁棒，各有 N 極和 S 極','兩塊都沒有磁性'],a:1,h:['磁力線一定是封閉的。','','磁性不會因為切開就消失。'],r:'切口會出現新的磁極，每一半都有 **N 極和 S 極**。'},
 draw({k,s}){const S=(m,x,y,o=[0,1])=>so('magnet',{m:String(m),x,y},o);if(k==='try')return S(s.m,s.x,s.y);if(k==='guess')return fr(130,MG_(50,50,140)+`<circle cx="256" cy="65" r="26" style="fill:light-dark(#fff,#1a3042);stroke:currentColor;stroke-width:1.5"/>`+T(256,72,'？','bd')+T(256,112,'磁針','sm'));if(k==='check')return fr(130,rc_(56,50,100,30,'fill:#9aa6b8')+rc_(204,50,100,30,'fill:#d7263d')+`<text x="74" y="71" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:16px">S</text><text x="286" y="71" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:16px">N</text>`+T(144,71,'？','bd')+T(216,71,'？','bd')+T(180,108,'由中間切開','sm'));return S(...k.split(',').map(Number))}},
{id:'a3a',sec:'a3',s:'電流的磁效應',title:'導線一通電，旁邊的磁針會怎樣？',
 guess:{say:'導線旁邊放了小磁針。現在讓導線通上很大的電流。',q:'小磁針會怎麼樣？',o:['不受影響','偏轉','全部指向導線'],a:1},
 cues:[
 {k:'0',d:8,t:'這是由上往下看。沒有電流時，磁針都指向北方，這是地球的磁場。',b:'厄斯特的發現|H|沒有電流：指向北方'},
 {k:'4',d:10,t:'1820 年，厄斯特發現，導線一通電，旁邊的磁針就會偏轉。',b:'通電：磁針**偏轉**'},
 {k:'10',d:10,t:'電流很大時，磁針排成一圈一圈的圓。直導線的磁力線，就是以導線為圓心的同心圓。',b:'磁力線：以導線為圓心的**同心圓**'},
 {k:'-10',d:8,t:'電流反向，磁針也全部反過來。',b:'電流反向：磁場**反向**'},
 {k:'10',d:8,clr:1,t:'電流會在周圍產生磁場，這就是電流的磁效應。',b:'**電流會在周圍產生磁場**<br>稱為電流的磁效應'}],
 tr:{init:{I:2},ctl:[{k:'I',n:'電流（正的是流出紙面）',min:-10,max:10,step:2,u:'',f:v=>sA(v)}],task:[
  {t:'任務一：讓磁針排成順時針的圓，愈整齊愈好。',say:'電流要很大，而且要反向。',ok:s=>s.I===-10,r:'電流**流入紙面**時，磁場繞的方向是順時針。'},
  {t:'任務二：讓所有磁針都指向北方。',say:'只留下地球的磁場。',ok:s=>s.I===0,r:'**沒有電流**，磁針只受地球磁場影響。'}]},
 ck:{say:'磁力線是圓。',q:'電流很大時，導線正右方的磁針會指向哪裡？',o:['指向導線','背向導線','和「導線到磁針的連線」垂直'],a:2,h:['磁力線不是由導線射出來的。','磁力線不是由導線射出來的。',''],r:'磁場沿著圓的**切線**，所以和半徑垂直。'},
 draw({k,s}){const S=(I,o=[0,1])=>so('needles',{I},o);if(k==='try')return S(s.I);if(k==='guess')return S(0,[]);if(k==='check')return fr(150,wr(120,75,1,14)+T(120,112,'導線','sm')+ln_(136,75,222,75,'stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.4')+`<circle cx="246" cy="75" r="22" style="fill:light-dark(#fff,#1a3042);stroke:currentColor;stroke-width:1.5"/>`+T(246,82,'？','bd')+T(246,120,'磁針','sm'));return S(+k)}},
{id:'a3b',sec:'a3',s:'安培右手定則',title:'右手握住導線，就知道磁場的方向？',
 guess:{say:'導線在紙面上，電流向上。',q:'導線右側的磁場，是什麼方向？',o:['向上','穿入紙面','穿出紙面'],a:1},
 cues:[
 {k:'u',d:11,t:'用右手握住導線，大拇指指向電流，彎曲的四指，就是磁場繞的方向。',b:'安培右手定則|H|大拇指：**電流**<br>四指：**磁場**繞的方向'},
 {k:'u',d:10,t:'電流向上時，四指在右側穿入紙面，在左側穿出紙面。圈裡一點是穿出，打叉是穿入。',b:'右側**穿入**，左側**穿出**'},
 {k:'d',d:9,t:'電流改成向下，大拇指朝下，左右兩側的磁場都反過來。',b:'電流反向：兩側都**反過來**'},
 {k:'u',d:9,clr:1,t:'圖上的記號愈大，表示磁場愈強。愈靠近導線，磁場愈強。',b:'愈靠近導線，磁場**愈強**'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'電流的方向',min:0,max:1,step:1,u:'',f:v=>['向上','向下'][v]}],task:[
  {t:'任務一：讓導線右側的磁場穿出紙面。',say:'四指要在右側穿出來。',ok:s=>s.m===1,r:'電流**向下**，四指就在右側穿出紙面。'},
  {t:'任務二：讓導線左側的磁場穿出紙面。',say:'右側就會是穿入。',ok:s=>s.m===0,r:'電流**向上**，四指在左側穿出、右側穿入。'}]},
 ck:{say:'大拇指朝北，看四指在下方指向哪裡。',q:'水平的電線，電流由南向北流。電線正下方的磁場朝哪個方向？',o:['朝東','朝西','朝下'],a:1,h:['朝東的是電線的上方。','','磁場沿著圓的切線。'],r:'大拇指朝北，四指在上方朝東，在下方**朝西**。'},
 draw({k,s}){const S=(m,o=[0,1])=>so('side',{m},o);if(k==='try')return S(s.m?'d':'u');if(k==='guess')return fr(200,ud(180,10,190,1)+T(196,34,'I','ca')+T(260,106,'？','bd')+`<circle cx="260" cy="100" r="16" style="fill:none;stroke:currentColor;stroke-width:1.5;stroke-dasharray:4 4"/>`);if(k==='check')return fr(170,T(180,20,'面向北方看','sm')+wr(180,66,-1,14)+T(204,71,'電線','sm','start')+B_(180,124,5,'dkf')+T(196,129,'？','bd','start')+T(60,100,'西','bd')+T(300,100,'東','bd'));return S(k)}},
{id:'b1a',sec:'b1',s:'一小段導線的磁場',title:'一小段電流，在哪裡的磁場最強？',
 guess:{say:'紅色箭頭是一小段電流。各個位置到它的距離都一樣。',q:'哪裡的磁場最強？',o:['電流的正前方','電流的正側面','每個位置都一樣'],a:1},
 cues:[
 {k:'60,1',d:11,t:'必歐和沙伐找出一小段電流的磁場。和電流、長度成正比，和距離的平方成反比，還要乘上 sin θ。',b:'必歐—沙伐定律|H|$$\\Delta B=\\frac{\\mu_0}{4\\pi}\\frac{I\\Delta\\ell\\sin\\theta}{r^2}$$'},
 {k:'90,1',d:8,t:'θ 是電流方向和 r 的夾角。在正側面，θ 是 90 度，磁場最強。',b:'**正側面**：磁場最強'},
 {k:'0,1',d:8,t:'在電流的延長線上，θ 是零度，磁場是零。',b:'**延長線上**：磁場是零'},
 {k:'90,2',d:8,t:'距離變成 2 倍，磁場變成四分之一。',b:'距離 2 倍：磁場 $\\frac{1}{4}$ 倍'},
 {k:'60,1',d:9,clr:1,t:'式子裡的常數，稱為真空磁導率。方向還是用右手握住這一小段來判斷。',b:'<div class="qty"><div class="sym">$\\mu_0$</div><div><p class="qn"><b>真空磁導率</b><span>單位：T·m/A</span></p><p>決定電流能產生多強磁場的常數，$\\mu_0=4\\pi\\times 10^{-7}$ T·m/A。</p></div></div>'}],
 tr:{init:{q:60,r:1},ctl:[{k:'q',n:'夾角 $\\theta$',min:0,max:180,step:15,u:'°'},{k:'r',n:'距離 $r$',min:1,max:2,step:.25,u:'',f:v=>v.toFixed(2)+' 倍'}],task:[
  {t:'任務一：讓 P 點的磁場是零。',say:'到電流的延長線上找。',ok:s=>s.q%180===0,r:'$\\theta=0°$ 或 $180°$，$\\sin\\theta=0$，磁場是**零**。'},
  {t:'任務二：在正側面，讓磁場剩下四分之一。',say:'距離要變成 2 倍。',ok:s=>s.q===90&&s.r===2,r:'磁場和距離的**平方**成反比。'}]},
 ck:{say:'看 sin θ 的值。',q:'距離相同，$\\theta=30°$ 的磁場是正側面的多少倍？',o:['$\\frac{1}{3}$','$\\frac{1}{2}$','$\\frac{\\sqrt{3}}{2}$'],a:1,h:['和角度不成正比。','','那是 60° 的值。'],r:'$\\sin 30°=\\frac{1}{2}$，所以是**一半**。'},
 draw({k,s}){const S=(q,r,o=[0,1])=>so('biot',{q,r},o);if(k==='try')return S(s.q,s.r);if(k==='guess')return fr(170,A_(154,120,206,120,'a')+T(180,146,'一小段電流','sm')+B_(180,36,5,'dkf')+T(180,24,'正側面','sm')+B_(270,120,5,'dkf')+T(270,108,'正前方','sm'));if(k==='check')return S(30,1,[]);return S(...k.split(',').map(Number))}},
{id:'b2a',sec:'b2',s:'長直導線',title:'離電線遠 2 倍，磁場剩多少？',
 guess:{say:'很長的直導線通上電流。',q:'距離變成 2 倍，磁場變成多少？',o:['一半','四分之一','不變'],a:0},
 cues:[
 {k:'10,3',d:11,t:'把長直導線每一小段的磁場全部加起來，得到這個式子。r 是到導線的垂直距離。',b:'和距離成反比|H|$$B=\\frac{\\mu_0I}{2\\pi r}$$'},
 {k:'10,6',d:9,t:'距離變成 2 倍，磁場剩下一半。是和距離成反比，不是平方反比。',b:'和距離**成反比**，不是平方反比'},
 {k:'20,6',d:7,t:'電流變成 2 倍，磁場也變成 2 倍。',b:'和電流**成正比**'},
 {k:'10,3',d:11,clr:1,t:'代入數字時，用這個常數最方便。距離要換成公尺。',b:'$\\frac{\\mu_0}{2\\pi}=2×10^{-7}$ T·m/A<br>距離換成**公尺**'}],
 tr:{init:{I:10,r:3},ctl:[{k:'I',n:'電流 $I$',min:2,max:20,step:2,u:' A'},{k:'r',n:'距離 $r$',min:1,max:8,step:.5,u:'',f:v=>v.toFixed(1)+' cm'}],task:[
  {t:'任務一：電流是 10 A，讓 P 點的磁場是 4.0×10⁻⁵ T。',say:'距離變大，磁場變小。',ok:s=>s.I===10&&s.r===5,r:'$\\frac{2×10^{-7}×10}{0.050}=4.0×10^{-5}$ T，和地球磁場**差不多大**。'},
  {t:'任務二：讓 P 點的磁場最強。',say:'電流最大，距離最近。',ok:s=>s.I===20&&s.r===1,r:'電流**大**、距離**近**，磁場就強。'}]},
 ck:{say:'兩個因素分開看。',q:'電流變成 2 倍，距離也變成 2 倍，磁場變成多少？',o:['4 倍','不變','一半'],a:1,h:['距離變大，磁場會變小。','','電流也變大了。'],r:'2 倍乘以 $\\frac{1}{2}$，**不變**。'},
 draw({k,s}){const S=(I,r,o=[0])=>so('wireB',{I,r},o);if(k==='try')return S(s.I,s.r);if(k==='guess')return fr(140,wr(90,66,1,14)+T(90,104,'導線','sm')+ln_(106,66,290,66,'stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.4')+B_(190,66,5,'dkf')+T(190,52,'r','bd')+B_(290,66,5,'dkf')+T(290,52,'2r','bd'));if(k==='check')return S(10,3,[]);return S(...k.split(',').map(Number))}},
{id:'b2b',sec:'b2',s:'用磁針量磁場',title:'一根磁針，能量出電流多大？',
 guess:{say:'磁針在導線的正北方。電流的磁場朝東，和地磁的水平分量一樣大。',q:'磁針會偏轉幾度？',o:['30°','45°','90°'],a:1},
 cues:[
 {k:'0,5',d:8,t:'沒有電流時，磁針指向北方，這是地磁水平分量的方向。',b:'用磁針量電流的磁場|H|沒有電流：指向北方'},
 {k:'8,5',d:11,t:'通電後，電流的磁場和地磁垂直。磁針會指向兩者的合磁場。',b:'兩個磁場**互相垂直**<br>磁針指向**合磁場**'},
 {k:'8,5',d:9,t:'所以偏轉角的正切，等於電流的磁場除以地磁的水平分量。',b:'$$\\tan\\theta=\\frac{B}{B_e}$$'},
 {k:'15,5',d:10,clr:1,t:'電流變大，偏轉角變大。但和電流成正比的是正切，不是角度，所以永遠不會到 90 度。',b:'和電流成正比的是 $\\tan\\theta$，**不是角度**'}],
 tr:{init:{I:8,r:5},ctl:[{k:'I',n:'電流 $I$',min:0,max:15,step:1,u:' A'},{k:'r',n:'磁針到導線的距離 $r$',min:4,max:10,step:1,u:' cm'}],task:[
  {t:'任務一：讓磁針偏轉 45°。',say:'電流的磁場要和地磁一樣大，都是 4.0×10⁻⁵ T。',ok:s=>s.I===2*s.r,r:'$\\tan 45°=1$，兩個磁場**一樣大**。'},
  {t:'任務二：電流 15 A，讓偏轉角大約 37°。',say:'電流的磁場要變成 3.0×10⁻⁵ T。',ok:s=>s.I===15&&s.r===10,r:'$\\tan 37°=\\frac{3}{4}$，$B=\\frac{3}{4}B_e=3.0×10^{-5}$ T。'}]},
 ck:{say:'成正比的是正切。',q:'磁針偏轉 45°。電流變成 2 倍，偏轉角變成多少？',o:['90°','大約 63°','還是 45°'],a:1,h:['角度和電流不成正比。','','電流的磁場變大了。'],r:'$\\tan\\theta=2$，$\\theta$ 大約 **63°**。'},
 draw({k,s}){const S=(I,r,o=[0,1])=>so('tanc',{I,r},o);if(k==='try')return S(s.I,s.r);if(k==='guess')return S(0,5,[]);if(k==='check')return S(10,5,[]);return S(...k.split(',').map(Number))}},
{id:'b3a',sec:'b3',s:'磁場的疊加',title:'兩條導線的中間，磁場是多少？',
 guess:{say:'兩條平行導線，電流一樣大，方向也相同。',q:'正中間的磁場是多少？',o:['零','一條導線的 2 倍','和一條導線相同'],a:0},
 cues:[
 {k:'s,0,.8',d:10,t:'每一條導線各自產生磁場。先畫出每一個磁場的方向，再作向量相加。',b:'先畫方向，再相加|H|**向量相加**'},
 {k:'s,0,.8',d:10,t:'每一個磁場，都和導線到 P 點的連線垂直。這是最常畫錯的地方。',b:'每個磁場都和**連線垂直**'},
 {k:'s,0,0',d:9,t:'電流同方向時，正中間的兩個磁場剛好相反，互相抵消。',b:'同方向：正中間是**零**'},
 {k:'d,0,0',d:9,t:'電流反方向時，中間的兩個磁場方向相同，要相加。',b:'反方向：中間**相加**'},
 {k:'d,1.6,0',d:9,clr:1,t:'所以電流反方向時，磁場是零的位置不會在中間，要到外側去找。',b:'電流反方向：磁場是零的位置在**外側**'}],
 tr:{init:{m:0,x:.6,y:.4},ctl:[{k:'m',n:'兩個電流的方向',min:0,max:1,step:1,u:'',f:v=>['同方向','反方向'][v]},{k:'x',n:'P 點的 $x$',min:-1.6,max:1.6,step:.2,u:'',f:v=>sg(v)+' a'},{k:'y',n:'P 點的 $y$',min:-.8,max:.8,step:.2,u:'',f:v=>sg(v)+' a'}],task:[
  {t:'任務一：電流同方向，讓 P 點的磁場是零。',say:'離兩條導線要一樣遠，方向要相反。',ok:s=>s.m===0&&Math.abs(s.x)<.01&&Math.abs(s.y)<.01,r:'**正中間**的兩個磁場一樣大、方向相反。'},
  {t:'任務二：P 點留在正中間，讓兩個磁場相加。',say:'改變電流的方向。',ok:s=>s.m===1&&Math.abs(s.x)<.01&&Math.abs(s.y)<.01,r:'電流**反方向**時，兩個磁場在中間同方向。'}]},
 ck:{say:'要找方向相反的地方，而且離電流小的近一點。',q:'兩條平行導線，電流是 $I$ 和 $2I$，方向相反。磁場是零的位置在哪裡？',o:['兩條導線之間','$I$ 的外側','$2I$ 的外側'],a:1,h:['之間的兩個磁場同方向。','','離大電流近，不可能抵消。'],r:'外側的磁場方向相反，還要離**電流小的近**，才能抵消。'},
 draw({k,s}){const S=(m,x,y,o=[2])=>so('wires',{m,x,y},o);if(k==='try')return S(s.m?'d':'s',s.x,s.y,[0,1,2]);if(k==='guess')return fr(130,wr(94,60,1,13)+wr(266,60,1,13)+B_(180,60,5,'dkf')+T(180,46,'？','bd')+T(94,96,'I','ca')+T(266,96,'I','ca'));if(k==='check')return fr(130,dash(20,60,340,60)+wr(120,60,1,13)+wr(240,60,-1,13)+T(120,96,'I','ca')+T(240,96,'2I','ca'));const a=k.split(',');return S(a[0],+a[1],+a[2])}},
{id:'b3b',sec:'b3',s:'導線都在紙面上',title:'兩條導線交叉，哪裡的磁場是零？',
 guess:{say:'兩條絕緣的導線交叉，電流一樣大，一條向右，一條向上。',q:'右上方，離兩條導線一樣遠的地方，磁場是多少？',o:['零','一條導線的 2 倍','一條導線的一半'],a:0},
 cues:[
 {k:'1,2',d:9,t:'導線都在紙面上時，磁場只有穿出和穿入兩種，直接相加或相減就可以。',b:'導線都在紙面上|H|只有**穿出、穿入**兩種'},
 {k:'2,2',d:10,t:'看右上方。向右的電流，在上方穿出紙面。向上的電流，在右方穿入紙面。方向相反。',b:'右上方：一個穿出、一個穿入'},
 {k:'2,2',d:8,t:'在對角線上，離兩條導線一樣遠，剛好抵消。',b:'對角線上：**剛好抵消**'},
 {k:'-1,1',d:9,t:'左上方的兩個磁場都穿出紙面，直接相加。',b:'左上方：**同方向，相加**'},
 {k:'1,-1',d:9,clr:1,t:'右下方都穿入紙面，也是相加。所以有兩個象限相加，另外兩個相減。',b:'**兩個**象限相加，**兩個**象限相減'}],
 tr:{init:{x:1,y:2},ctl:[{k:'x',n:'P 點的 $x$',min:-3,max:3,step:1,u:'',f:v=>sg(v,0)+' a'},{k:'y',n:'P 點的 $y$',min:-2,max:2,step:1,u:'',f:v=>sg(v,0)+' a'}],task:[
  {t:'任務一：找一個磁場是零的位置。',say:'在右上方或左下方，離兩條導線一樣遠。',ok:s=>s.x===s.y&&s.x!==0,r:'兩個磁場**大小相同、方向相反**。'},
  {t:'任務二：找出穿出紙面的磁場最強的位置。',say:'兩個磁場都要穿出，而且離導線最近。',ok:s=>s.x===-1&&s.y===1,r:'左上方兩個都**穿出**，離得最近時最強。'}]},
 ck:{say:'改變一條的方向，相加和相減的象限就會對調。',q:'把向上的電流改成向下。這時右上方的兩個磁場會怎樣？',o:['同方向，相加','反方向，相減'],a:0,h:['','向下的電流，在右方是穿出還是穿入？'],r:'向下的電流在右方**穿出**紙面，和另一條同方向，要相加。'},
 draw({k,s}){const S=(x,y,o=[0,1,2])=>so('cross',{x,y},o);if(k==='try')return S(s.x,s.y);if(k==='guess'||k==='check')return fr(200,ln_(30,110,330,110,'stroke:var(--a);stroke-width:4')+hd(320,110,1,0,'var(--a)',9)+ln_(180,14,180,190,'stroke:var(--a);stroke-width:4')+hd(180,k==='guess'?28:176,0,k==='guess'?-1:1,'var(--a)',9)+B_(240,50,5,'dkf')+T(254,46,'？','bd'));return S(...k.split(',').map(Number))}},
{id:'b4a',sec:'b4',s:'圓形線圈的中心',title:'線圈只剩一半，中心的磁場剩多少？',
 guess:{say:'把圓形線圈剪掉一半，電流不變。',q:'圓心的磁場變成多少？',o:['一半','四分之一','零'],a:0},
 cues:[
 {k:'360',d:11,t:'線圈上每一小段電流，離圓心都一樣遠，在圓心的磁場全部同方向，所以直接相加。',b:'每一段都同方向|H|$$B=\\frac{\\mu_0I}{2R}$$'},
 {k:'360',d:10,t:'方向換一個握法。右手四指沿著電流彎曲，大拇指就是中心磁場的方向。繞 N 圈就是 N 倍。',b:'四指：**電流**，大拇指：**磁場**<br>$N$ 圈：$N$ 倍'},
 {k:'180',d:9,t:'只有半圈時，磁場也剩一半。圓弧的磁場，和圓心角成正比。',b:'只有一段圓弧|H|$$B=\\frac{\\mu_0I}{2R}×\\frac{\\phi}{360°}$$'},
 {k:'120',d:9,t:'兩段直導線的延長線通過圓心，它們在圓心的磁場是零。',b:'沿半徑的直導線：圓心磁場**是零**'},
 {k:'360',d:9,clr:1,t:'最後比較兩個式子。長直導線的分母是 2 π r，線圈中心是 2 R，沒有 π。',b:'直導線：$\\frac{\\mu_0I}{2\\pi r}$<br>線圈中心：$\\frac{\\mu_0I}{2R}$，**沒有 π**'}],
 tr:{init:{q:120},ctl:[{k:'q',n:'圓心角 $\\phi$',min:30,max:360,step:30,u:'°'}],task:[
  {t:'任務一：讓圓心的磁場是完整線圈的四分之一。',say:'圓心角也要是四分之一圈。',ok:s=>s.q===90,r:'$\\frac{90°}{360°}=\\frac{1}{4}$，磁場和圓心角**成正比**。'},
  {t:'任務二：讓圓心的磁場最強。',say:'每一段都會有貢獻。',ok:s=>s.q===360,r:'**完整的線圈**，每一小段都同方向相加。'}]},
 ck:{say:'圈數和半徑分開看。',q:'線圈改成繞 10 圈，半徑變成 2 倍，電流不變。中心的磁場變成幾倍？',o:['5 倍','10 倍','20 倍'],a:0,h:['','半徑變大，磁場會變小。','磁場和半徑成反比。'],r:'10 倍乘以 $\\frac{1}{2}$，是 **5 倍**。'},
 draw({k,s}){const S=(q,o=[0,1])=>so('arc',{q},o);if(k==='try')return S(s.q);if(k==='guess')return S(360,[]);if(k==='check')return S(360,[]);return S(+k)}},
{id:'b5a',sec:'b5',s:'線圈的軸線上',title:'沿著軸離開線圈，磁場怎麼變？',
 guess:{say:'由線圈的圓心出發，沿著軸往外走。',q:'磁場會怎麼變？',o:['變強','變弱','不變'],a:1},
 cues:[
 {k:'0',d:8,t:'通過圓心、和線圈面垂直的直線，稱為軸。圓心的磁場最強。',b:'離圓心愈遠，磁場愈弱|H|圓心：**最強**'},
 {k:'1',d:11,t:'離開圓心，磁場就減弱，方向一直沿著軸。這個式子不必硬背。',b:'$$B=\\frac{\\mu_0IR^2}{2(a^2+R^2)^{3/2}}$$'},
 {k:'3',d:9,t:'離得很遠時，磁場大約和距離的三次方成反比，減弱得很快。',b:'很遠：和距離的**三次方**成反比'},
 {k:'1',d:11,clr:1,t:'線圈就像一個小磁鐵。磁場穿出的那一面是 N 極，進入的那一面是 S 極。',b:'線圈就像一個小磁鐵|H|穿出的一面：**N 極**<br>進入的一面：**S 極**'}],
 tr:{init:{a:2},ctl:[{k:'a',n:'P 點到圓心的距離 $a$',min:0,max:4,step:.25,u:'',f:v=>v.toFixed(2)+' R'}],task:[
  {t:'任務一：找出磁場最強的位置。',say:'離線圈愈近愈強。',ok:s=>s.a===0,r:'代入 $a=0$，就是**圓心**的 $\\frac{\\mu_0I}{2R}$。'},
  {t:'任務二：讓磁場大約是圓心的 0.51 倍。',say:'試試四分之三半徑的地方。',ok:s=>s.a===.75,r:'$a=\\frac{3}{4}R$ 時，$(\\frac{4}{5})^3=\\frac{64}{125}$，大約 **0.51 倍**。'}]},
 ck:{say:'把線圈看成小磁鐵。',q:'兩個線圈面對面，相對的兩面都是 N 極，會怎麼樣？',o:['互相吸引','互相排斥','沒有作用'],a:1,h:['磁極相同會怎樣？','','線圈有磁場，就像磁鐵。'],r:'和磁鐵一樣，**同極相斥**。'},
 draw({k,s}){const S=(a,o=[0])=>so('axis',{a},o);if(k==='try')return S(s.a);if(k==='guess')return fr(150,dash(20,75,345,75)+`<ellipse cx="90" cy="75" rx="16" ry="52" style="fill:none;stroke:var(--a);stroke-width:4"/>`+T(90,146,'線圈','sm')+[90,190,290].map(x=>B_(x,75,5,'dkf')).join('')+T(345,66,'軸','sm','end'));if(k==='check')return fr(150,[110,250].map((x,i)=>`<ellipse cx="${x}" cy="66" rx="15" ry="48" style="fill:none;stroke:var(--a);stroke-width:4"/>`+T(x+(i?-34:34),72,'N','bd')+T(x,138,i?'線圈 2':'線圈 1','sm')).join(''));return S(+k)}},
{id:'b6a',sec:'b6',s:'螺線管',title:'線圈一圈一圈排起來，會變成什麼？',
 guess:{say:'把很多線圈緊密地排在一起，成為長筒。',q:'管內的磁場會是什麼樣子？',o:['中央強，旁邊弱很多','幾乎每個地方都一樣','管內沒有磁場'],a:1},
 cues:[
 {k:'1',d:8,t:'這是把線圈切開的側面圖。只有一圈時，磁力線穿過以後就散開。',b:'許多線圈排在一起|H|1 圈：往四面散開'},
 {k:'4',d:8,t:'排了 4 圈，相鄰線圈的磁場接起來，圈內變得比較整齊。',b:'4 圈：比較整齊'},
 {k:'15',d:10,t:'圈數很多、排得很密時，管內的磁力線互相平行，間隔相同，是均勻磁場。',b:'很多圈：管內是**均勻磁場**'},
 {k:'15',d:8,t:'管外的磁場很弱。',b:'管外：**很弱**'},
 {k:'15',d:8,clr:1,t:'整個螺線管就像一根磁棒，一端是 N 極，另一端是 S 極。',b:'整個螺線管像一根**磁棒**'}],
 tr:{init:{m:1},ctl:[{k:'m',n:'線圈的圈數',min:0,max:2,step:1,u:'',f:v=>['1 圈','4 圈','很多圈'][v]}],task:[
  {t:'任務一：讓圈內的磁力線互相平行。',say:'線圈要多，而且排得緊密。',ok:s=>s.m===2,r:'這時管內是**均勻磁場**，管外很弱。'},
  {t:'任務二：回到只有一圈，比較圈外的磁力線。',say:'看磁力線怎麼散開。',ok:s=>s.m===0,r:'只有一圈時，磁力線往四面**散開**。'}]},
 ck:{say:'均勻的意思是每個地方都相同。',q:'很長的螺線管，管內正中央和靠近管壁的磁場，哪個比較強？',o:['正中央','靠近管壁','一樣強'],a:2,h:['磁力線的間隔相同嗎？','磁力線的間隔相同嗎？',''],r:'管內是均勻磁場，**位置不影響**。'},
 draw({k,s}){const S=(m,o=[0,1])=>so('coils',{m:String(m)},o);if(k==='try')return S([1,4,15][s.m]);if(k==='guess')return fr(150,[...Array(13)].map((_,i)=>wr(90+i*15,36,1,6)+wr(90+i*15,112,-1,6)).join('')+T(180,80,'？','bd'));if(k==='check')return S(15,[]);return S(k)}},
{id:'b6b',sec:'b6',s:'管內的磁場',title:'圈數變多，磁場就一定變強嗎？',
 guess:{say:'螺線管的圈數變成 2 倍，管長也變成 2 倍，電流不變。',q:'管內的磁場會變成多少？',o:['2 倍','不變','4 倍'],a:1},
 cues:[
 {k:'600,30,2',d:9,t:'管內的磁場，由每公尺繞幾圈和電流決定。',b:'管內的磁場|H|$$B=\\mu_0nI$$'},
 {k:'600,30,2',d:9,t:'n 是單位長度的圈數，等於總圈數除以管長，表示線圈繞得多密。',b:'<div class="qty"><div class="sym">$n$</div><div><p class="qn"><b>單位長度的圈數</b><span>單位：1/m（每公尺的圈數）</span></p><p>總圈數 $N$ 除以管長 $L$，也就是 $n=\\frac{N}{L}$，表示線圈繞得多密。</p></div></div>'},
 {k:'1000,50,2',d:10,t:'圈數和管長同時變大，n 沒有變，磁場也就不變。',b:'重要的是**每公尺**繞幾圈'},
 {k:'600,30,4',d:7,t:'電流變成 2 倍，磁場也變成 2 倍。',b:'和電流**成正比**'},
 {k:'600,30,2',d:12,clr:1,t:'方向一樣用右手。四指沿著看得見的電流彎曲，大拇指就是管內磁場的方向，也是 N 極。磁場和管的粗細無關。',b:'大拇指：管內磁場，也是 **N 極**<br>和管的**粗細無關**'}],
 tr:{init:{N:400,L:40,I:2},ctl:[{k:'N',n:'總圈數 $N$',min:200,max:1000,step:100,u:' 圈'},{k:'L',n:'管長 $L$',min:20,max:50,step:5,u:' cm'},{k:'I',n:'電流 $I$',min:.5,max:4,step:.5,u:'',f:v=>v.toFixed(1)+' A'}],task:[
  {t:'任務一：讓每公尺的圈數是 2000 圈。',say:'總圈數除以管長，管長要換成公尺。',ok:s=>s.N===s.L*20,r:'例如 0.40 m 繞 800 圈，$n=\\frac{N}{L}=$ **2000 圈／m**。'},
  {t:'任務二：讓管內的磁場最強。',say:'繞得最密，電流最大。',ok:s=>s.N===1000&&s.L===20&&s.I===4,r:'$n$ **最大**、電流**最大**，磁場就最強。'}]},
 ck:{say:'式子裡有沒有管的半徑？',q:'單位長度的圈數和電流不變，把螺線管做得比較粗，磁場會怎樣？',o:['變強','變弱','不變'],a:2,h:['看看式子裡有哪些量。','看看式子裡有哪些量。',''],r:'$B=\\mu_0nI$ 裡沒有半徑，所以**不變**。'},
 draw({k,s}){const S=(N,L,I,o=[0,1])=>so('solen',{m:'u',N,L,I},o);if(k==='try')return S(s.N,s.L,s.I);if(k==='guess')return S(400,25,2,[]);if(k==='check')return S(600,30,2,[]);return S(...k.split(',').map(Number))}}
);
// 2-3 載流導線所受的磁力、2-4 帶電質點在磁場中的運動
LS.push(
{id:'c1a',sec:'c1',s:'導線受的磁力',title:'導線放在磁場裡，一定會受力嗎？',
 guess:{say:'磁場向右。導線也沿著左右方向，通上電流。',q:'導線會不會受到磁力？',o:['不受磁力','受力，而且最大','受力，只有一半'],a:0},
 cues:[
 {k:'90',d:11,t:'長度 ℓ 的導線，電流是 I，和磁場垂直時，受到的磁力最大，是 I ℓ B。',b:'只有垂直磁場的部分才算|H|互相垂直：$F=I\\ell B$，**最大**'},
 {k:'0',d:8,t:'轉到和磁場平行，磁力變成零。',b:'互相平行：**0**'},
 {k:'30',d:10,t:'一般的情形，只有和磁場垂直的部分才有作用，所以要乘上 sin θ。',b:'$$F=I\\ell B\\sin\\theta$$'},
 {k:'90',d:9,clr:1,t:'注意磁力的方向。導線和磁場都在紙面上，磁力卻垂直紙面，和兩者都垂直。',b:'磁力**同時垂直**於導線和磁場'}],
 tr:{init:{q:60},ctl:[{k:'q',n:'導線和磁場的夾角 $\\theta$',min:0,max:180,step:15,u:'°'}],task:[
  {t:'任務一：讓導線不受磁力。',say:'和磁場平行。',ok:s=>s.q%180===0,r:'$\\theta=0°$ 或 $180°$，磁力是**零**。'},
  {t:'任務二：讓磁力是最大值的一半。',say:'sin θ 要是二分之一。',ok:s=>s.q===30||s.q===150,r:'$\\sin 30°=\\sin 150°=\\frac{1}{2}$。'}]},
 ck:{say:'先求垂直時的磁力。',q:'長 0.30 m 的導線，電流 4.0 A，磁場 0.50 T，夾角 30°。磁力是多少？',o:['0.60 N','0.30 N','0.52 N'],a:1,h:['還要乘上 sin 30°。','','那是乘上 cos 30°。'],r:'$4.0×0.30×0.50×\\frac{1}{2}=0.30$ N。'},
 draw({k,s}){const S=(q,o=[0,1])=>so('ilb',{q},o);if(k==='try')return S(s.q);if(k==='guess')return fr(150,[24,126].map(y=>`<g style="opacity:.45">${A_(16,y,344,y,'x')}</g>`).join('')+lab(348,18,'{B}','x','end')+ln_(110,75,250,75,'stroke:var(--a);stroke-width:5;stroke-linecap:round')+hd(210,75,1,0,'var(--a)',9)+T(264,80,'I','ca'));if(k==='check')return fr(170,[24,75,126].map(y=>`<g style="opacity:.45">${A_(16,y,344,y,'x')}</g>`).join('')+lab(348,18,'{B}','x','end')+ln_(110,115,249,35,'stroke:var(--a);stroke-width:5;stroke-linecap:round')+hd(214,55,cn(30),-sn(30),'var(--a)',9)+angL(110,115,40,0,PI/6,'30°'));return S(+k)}},
{id:'c1b',sec:'c1',s:'磁力的方向',title:'手掌張開，掌心就是力的方向？',
 guess:{say:'磁場穿入紙面，導線的電流向右。',q:'導線受到的磁力是什麼方向？',o:['向上','向下','穿出紙面'],a:0},
 cues:[
 {k:'0,3',d:12,t:'右手張開，大拇指指電流，四指指磁場，掌心推出去的方向，就是磁力。',b:'方向：右手開掌定則|H|大拇指：**電流**<br>四指：**磁場**<br>掌心：**磁力**'},
 {k:'0,3',d:8,t:'大拇指向右，四指穿入紙面，掌心就朝上。',b:'電流向右：磁力**向上**'},
 {k:'90,3',d:8,t:'電流改成向上，磁力就向左，一直和導線垂直。',b:'電流向上：磁力**向左**'},
 {k:'0,-3',d:7,t:'電流反向，磁力也反向。',b:'電流反向：磁力**反向**'},
 {k:'30,3',d:12,clr:1,t:'寫成向量，就是電流的方向，外積磁場。和握起來的右手不要弄混，這裡要找的是力。',b:'$$\\vec{F}=I\\vec{\\ell}×\\vec{B}$$找磁場：手**握起來**<br>找力：手掌**張開**'}],
 tr:{init:{q:30,I:3},ctl:[{k:'q',n:'導線的方向（由右邊量起）',min:0,max:345,step:15,u:'°'},{k:'I',n:'電流 $I$',min:-4,max:4,step:1,u:'',f:v=>sA(v)}],task:[
  {t:'任務一：讓磁力向左。',say:'電流要向上。',ok:s=>s.q===90&&s.I>0||s.q===270&&s.I<0,r:'電流**向上**，四指穿入紙面，掌心就朝左。'},
  {t:'任務二：不改變磁力的方向，讓磁力最大。',say:'磁力和電流成正比。',ok:s=>s.q===90&&s.I===4||s.q===270&&s.I===-4,r:'電流 **4 A** 時，磁力最大。'}]},
 ck:{say:'四指換成穿出紙面。',q:'磁場改成穿出紙面，電流向右。磁力是什麼方向？',o:['向上','向下','向右'],a:1,h:['那是磁場穿入紙面的時候。','','磁力一定和導線垂直。'],r:'磁場反向，磁力也反向，所以**向下**。'},
 draw({k,s}){const S=(q,I,o=[0])=>so('push',{q,I},o);if(k==='try')return S(s.q,s.I);if(k==='guess'||k==='check')return fr(170,bg(24,22,340,160,45,42,k==='guess'?-1:1)+ln_(110,84,250,84,'stroke:var(--a);stroke-width:5;stroke-linecap:round')+hd(214,84,1,0,'var(--a)',9)+T(266,89,'I','ca'));return S(...k.split(',').map(Number))}},
{id:'c2a',sec:'c2',s:'彎曲的導線',title:'導線彎來彎去，磁力要怎麼算？',
 guess:{say:'同樣由 a 到 b，一條是直線，一條彎成半圓。磁場和電流都相同。',q:'哪一條受到的磁力比較大？',o:['半圓，因為比較長','直線','一樣大'],a:2},
 cues:[
 {k:'1',d:7,t:'先看直線，每一小段的磁力都向上。',b:'只看起點和終點|H|直線：每一段都向上'},
 {k:'2',d:10,t:'折成三段以後，左右兩段的磁力一個向左、一個向右，互相抵消。',b:'左右兩段：互相**抵消**'},
 {k:'3',d:11,t:'半圓也一樣，左右的部分抵消，合力和直線完全相同。所以只要看起點和終點。',b:'彎曲導線的磁力<br>＝起點直接連到**終點**的導線受的磁力'},
 {k:'4',d:9,t:'封閉線圈的起點和終點是同一點，合力就是零。',b:'封閉線圈：合力**是零**'},
 {k:'3',d:8,clr:1,t:'這個方法有條件，磁場一定要均勻。',b:'只能用在**均勻磁場**'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'導線的形狀',min:0,max:3,step:1,u:'',f:v=>['直線','折線','半圓','封閉線圈'][v]}],task:[
  {t:'任務一：讓合力是零。',say:'起點和終點要重合。',ok:s=>s.m===3,r:'**封閉線圈**在均勻磁場中，合力一定是零。'},
  {t:'任務二：讓導線最長，但是合力仍然和直線相同。',say:'起點和終點不能重合。比較折線和半圓，選圓滑的那一條。',ok:s=>s.m===2,r:'半圓比直線長，但是**起點和終點相同**，合力就相同。'}]},
 ck:{say:'找出兩個端點的直線距離。',q:'導線彎成半徑 $r$ 的四分之三圓弧，電流 $I$，磁場 $B$ 垂直這個平面。磁力是多少？',o:['$\\sqrt{2}IrB$','$2IrB$','$\\frac{3}{2}\\pi IrB$'],a:0,h:['','兩端不是在直徑上。','不能用弧長。'],r:'兩端和圓心連成直角，直線距離是 $\\sqrt{2}r$。'},
 draw({k,s}){const S=(m,o=[0,1])=>so('bend',{m:String(m)},o);if(k==='try')return S(s.m+1);if(k==='guess')return fr(170,bg(24,24,340,150,45,42,-1,.34)+ln_(90,136,270,136,'stroke:var(--a);stroke-width:4')+arcA(180,136,90,0,180,'stroke:var(--a);stroke-width:4')+T(78,141,'a','bd')+T(284,141,'b','bd'));if(k==='check')return fr(180,arcA(180,90,66,0,270,'stroke:var(--a);stroke-width:4')+dash(180,90,246,90)+dash(180,90,180,156)+T(212,84,'r','bd')+T(170,130,'r','bd')+B_(180,90,3,'dkf'));return S(k)}},
{id:'c3a',sec:'c3',s:'平行導線的磁力',title:'兩條導線會互相吸引嗎？',
 guess:{say:'兩條平行的導線，電流方向相同。',q:'它們之間會怎麼樣？',o:['互相吸引','互相排斥','沒有作用'],a:0},
 cues:[
 {k:'10,5,3',d:10,t:'導線 1 在導線 2 的位置產生磁場，導線 2 有電流，所以受到磁力。反過來也一樣。',b:'同向相吸，反向相斥|H|先求磁場：$B_1=\\frac{\\mu_0I_1}{2\\pi r}$'},
 {k:'10,5,3',d:10,t:'再求磁力。把磁場代進去，就得到兩條導線之間的力。',b:'再求磁力：$F=I_2\\ell B_1$<br>$$F=\\frac{\\mu_0I_1I_2\\ell}{2\\pi r}$$'},
 {k:'10,5,2',d:7,clr:1,t:'電流同方向，互相吸引。愈近，力愈大。',b:'電流同向：互相**吸引**'},
 {k:'10,-5,3',d:7,t:'電流反方向，互相排斥。',b:'電流反向：互相**排斥**'},
 {k:'10,5,3',d:11,clr:1,t:'這和電荷剛好相反，不要混在一起。兩條導線受的力是作用力和反作用力，一定一樣大。',b:'和電荷的吸引、排斥**相反**<br>兩邊的力**一樣大**'}],
 tr:{init:{p:10,q:5,r:3},ctl:[{k:'p',n:'導線 1 的電流 $I_1$',min:-10,max:10,step:5,u:'',f:v=>sA(v)},{k:'q',n:'導線 2 的電流 $I_2$',min:-10,max:10,step:5,u:'',f:v=>sA(v)},{k:'r',n:'距離 $r$',min:2,max:5,step:1,u:' cm'}],task:[
  {t:'任務一：讓兩條導線互相排斥。',say:'兩個電流的方向要相反。',ok:s=>s.p*s.q<0,r:'電流**反方向**，就互相排斥。'},
  {t:'任務二：讓兩條導線的吸引力最大。',say:'方向相同、電流最大、距離最近。',ok:s=>s.p*s.q===100&&s.r===2,r:'磁力和**兩個電流的乘積**成正比，和距離成反比。'}]},
 ck:{say:'想想作用力與反作用力。',q:'導線 1 的電流是導線 2 的 2 倍。哪一條受到的磁力比較大？',o:['導線 1','導線 2','一樣大'],a:2,h:['式子裡是兩個電流相乘。','式子裡是兩個電流相乘。',''],r:'兩個力是**作用力與反作用力**，量值一定相等。'},
 draw({k,s}){const S=(p,q,r,o=[0])=>so('par2',{p,q,r},o);if(k==='try')return S(s.p,s.q,s.r);if(k==='guess')return fr(180,ud(130,12,166,1)+ud(230,12,166,1)+T(112,60,'I₁','ca')+T(250,60,'I₂','ca'));if(k==='check')return fr(180,ud(130,12,166,1)+ud(230,12,166,1)+T(112,60,'2I','ca')+T(250,60,'I','ca'));return S(...k.split(',').map(Number))}},
{id:'c4a',sec:'c4',s:'線圈受的力矩',title:'合力是零，線圈為什麼會轉？',
 guess:{say:'矩形線圈在均勻磁場裡，通上電流。',q:'線圈面和磁場平行時，力矩是多少？',o:['零','最大','只有最大值的一半'],a:1},
 cues:[
 {k:'60',d:10,t:'沿著轉軸看線圈。相對兩邊的電流相反，受的磁力也相反，合力是零。',b:'一對大小相同、方向相反的力|H|合力**是零**'},
 {k:'60',d:9,t:'但是兩個力不在同一直線上，會產生力矩，使線圈轉動。',b:'不在同一直線：有**力矩**'},
 {k:'90',d:9,t:'線圈面和磁場平行時，力臂最長，力矩最大。',b:'線圈面和磁場**平行**：力矩最大'},
 {k:'0',d:8,t:'線圈面和磁場垂直時，兩個力在同一直線上，力矩是零。',b:'線圈面和磁場**垂直**：力矩是零'},
 {k:'60',d:12,clr:1,t:'N 圈、面積 A 的線圈，力矩是 N I A B sin θ。θ 是法線和磁場的夾角，不是線圈面的夾角。',b:'$$\\tau=NIAB\\sin\\theta$$$\\theta$ 是**法線**和磁場的夾角'}],
 tr:{init:{q:60},ctl:[{k:'q',n:'法線和磁場的夾角 $\\theta$',min:0,max:180,step:15,u:'°'}],task:[
  {t:'任務一：讓力矩最大。',say:'線圈面要和磁場平行。',ok:s=>s.q===90,r:'法線和磁場**垂直**，力臂最長。'},
  {t:'任務二：讓力矩是最大值的一半。',say:'sin θ 要是二分之一。',ok:s=>s.q===30||s.q===150,r:'$\\sin\\theta=\\frac{1}{2}$，$\\theta$ 是 **30°** 或 150°。'}]},
 ck:{say:'題目給的是線圈面。',q:'線圈面和磁場的夾角是 60°。式子裡的 $\\theta$ 要用多少？',o:['30°','60°','120°'],a:0,h:['','那是線圈面的夾角，不是法線。','法線和線圈面垂直。'],r:'法線的夾角是 $90°-60°=$ **30°**。'},
 draw({k,s}){const S=(q,o=[0,1])=>so('torque',{q},o);if(k==='try')return S(s.q);if(k==='guess'||k==='check'){const a=k==='guess'?0:60;return fr(180,[24,90,156].map(y=>`<g style="opacity:.4">${A_(16,y,344,y,'x')}</g>`).join('')+lab(348,18,'{B}','x','end')+ln_(180-62*cn(a),90+62*sn(a),180+62*cn(a),90-62*sn(a),'stroke:#b5793f;stroke-width:7')+wr(180-62*cn(a),90+62*sn(a),1,10)+wr(180+62*cn(a),90-62*sn(a),-1,10)+(a?angL(180,90,26,0,PI/3,'60°'):''))}return S(+k)}},
{id:'c5a',sec:'c5',s:'直流電動機',title:'電動機怎麼做到一直轉？',
 guess:{say:'線圈接上電池，電流的方向一直不變。',q:'線圈能一直朝同一個方向轉嗎？',o:['可以','不行，會來回擺動','完全不會動'],a:1},
 cues:[
 {k:'n',d:12,t:'先看沒有換向器的線圈。轉過力矩是零的位置以後，力矩反向，把線圈拉回來。',b:'每半圈把電流反過來|H|沒有換向器：被**拉回來**'},
 {k:'c',d:12,t:'裝上換向器，每轉半圈，就把線圈裡的電流反過來。力矩一直朝同一個方向，線圈就一直轉。',b:'換向器：每**半圈**使電流反向'},
 {k:'c',d:10,t:'換向器是兩個半圓形的金屬環，和線圈一起轉。電刷固定不動，把電送進去。',b:'換向器**一起轉**，電刷**不動**'},
 {k:'c',d:10,clr:1,t:'電動機把電能轉換成力學能。力矩的方向不變，大小隨著角度改變。',b:'**電能**轉換成**力學能**<br>力矩的大小並不固定'}],
 tr:{init:{m:1},ctl:[{k:'m',n:'線圈的裝置',min:0,max:1,step:1,u:'',f:v=>['有換向器','沒有換向器'][v]}],task:[
  {t:'任務一：讓線圈一直朝同一個方向轉。',say:'每半圈要把電流反過來。',ok:s=>s.m===0,r:'有**換向器**，力矩一直是順時針。'},
  {t:'任務二：讓線圈來回擺動，最後停下來。',say:'電流的方向一直不變。',ok:s=>s.m===1,r:'最後停在線圈面和磁場**垂直**的位置，力矩是零。'}]},
 ck:{say:'每半圈一次。',q:'線圈每轉一圈，換向器使線圈的電流反向幾次？',o:['1 次','2 次','4 次'],a:1,h:['轉半圈就要反一次。','','轉半圈才反一次。'],r:'每半圈一次，一圈就是 **2 次**。'},
 draw({k,s,dt}){const S=(m,t,o=[0])=>la('motor',t,{m},dt,o);if(k==='try')return S(s.m?'n':'c','try'+s.m);if(k==='guess')return so('motor',{m:'n',a:2.2},[]);if(k==='check')return S('c','ck',[]);return S(k,k)}},
{id:'c6a',sec:'c6',s:'電流天平',title:'一個小重物，能量出磁場嗎？',
 guess:{say:'天平的一端在螺線管裡受磁力，另一端放小重物，剛好水平。',q:'重物的質量變成 2 倍，螺線管的電流要變成多少？',o:['2 倍','一半','4 倍'],a:0},
 cues:[
 {k:'2,.1,2',d:10,t:'天平左端有一段導線伸進螺線管，通電以後受到向下的磁力。右端放一個小重物。',b:'用重量平衡磁力|H|左：磁力，右：重物'},
 {k:'2,.1,4',d:11,t:'把螺線管的電流慢慢調大，磁力等於重物的重量時，天平就恢復水平。',b:'水平時：$$mg=I\\ell B$$'},
 {k:'2,.1,4',d:10,t:'螺線管內的磁場和它的電流 I′ 成正比，所以重物的重量也和 I′ 成正比。',b:"$$mg=\\mu_0nII'\\ell$$"},
 {k:'2,.15,6',d:8,t:'重物變成 1.5 倍，電流也要變成 1.5 倍。',b:"$mg$ 和 $I'$ **成正比**"},
 {k:'2,.1,4',d:10,clr:1,t:'側面的兩段導線和螺線管的磁場平行，不受磁力。所以只算末端那一段的長度。',b:'側邊和磁場**平行**，不受磁力<br>只算**末端**那一段'}],
 tr:{init:{m:2,w:.1,J:2},ctl:[{k:'m',n:'天平的電流 $I$',min:1,max:2,step:1,u:' A'},{k:'w',n:'小重物的質量 $m$',min:.05,max:.15,step:.05,u:'',f:v=>v.toFixed(2)+' g'},{k:'J',n:"螺線管的電流 $I'$",min:0,max:12,step:.5,u:'',f:v=>v.toFixed(1)+' A'}],task:[
  {t:'任務一：天平的電流 2 A，重物 0.10 g，讓天平水平。',say:'左端太輕，把螺線管的電流調大。',ok:s=>s.m===2&&Math.abs(s.w-.1)<.01&&s.J===4,r:'螺線管的電流是 **4.0 A** 時，磁力等於重量。'},
  {t:'任務二：重物不變，天平的電流改成 1 A，再讓它水平。',say:'天平的電流剩一半，磁場就要變成 2 倍。',ok:s=>s.m===1&&Math.abs(s.w-.1)<.01&&s.J===8,r:'磁力和**兩個電流的乘積**成正比，所以要 8.0 A。'}]},
 ck:{say:'換成公斤和公尺。',q:'天平的電流 2.0 A，末端長 5.0 cm，重物 0.10 g 時水平，$g=10$ m/s²。磁場是多少？',o:['$1.0×10^{-2}$ T','$1.0×10^{-1}$ T','$1.0×10$ T'],a:0,h:['','長度要換成 0.050 m。','質量要換成公斤。'],r:'$\\frac{1.0×10^{-4}×10}{2.0×0.050}=1.0×10^{-2}$ T。'},
 draw({k,s}){const S=(m,w,J,o=[0,1])=>so('scale',{m:String(m),w,J},o);if(k==='try')return S(s.m,s.w,s.J);if(k==='guess'||k==='check')return S(2,.1,4,[]);return S(...k.split(',').map(Number))}},
{id:'d1a',sec:'d1',s:'運動電荷的磁力',title:'電荷在磁場裡，什麼時候才受力？',
 guess:{say:'把一個靜止的正電荷，放進均勻磁場。',q:'它會受到磁力嗎？',o:['會，沿著磁場方向','會，和磁場垂直','不會'],a:2},
 cues:[
 {k:'i,1,0',d:11,t:'電荷要動，而且不能沿著磁場方向動，才會受到磁力。θ 是速度和磁場的夾角。',b:'要動，才會受力|H|$$F=qvB\\sin\\theta$$'},
 {k:'i,1,0',d:9,t:'正電荷的方向，大拇指指速度，四指指磁場，掌心就是磁力。',b:'大拇指：**速度**，四指：**磁場**<br>掌心：正電荷受的**力**'},
 {k:'i,-1,0',d:9,t:'負電荷受的力，和這個方向相反。',b:'負電荷：方向**相反**'},
 {k:'i,1,45',d:11,clr:1,t:'不論往哪裡動，磁力永遠和速度垂直，所以磁力不作功。速率和動能不變，改變的只有方向。',b:'磁力不作功|H|速率、動能**不變**，只改變方向'}],
 tr:{init:{e:1,q:0},ctl:[{k:'e',n:'電量 $q$',min:-2,max:2,step:1,u:'',f:v=>vs(v)+' μC'},{k:'q',n:'速度的方向（由右邊量起）',min:0,max:345,step:15,u:'°'}],task:[
  {t:'任務一：讓正電荷受到的磁力向下。',say:'速度要反過來。',ok:s=>s.e>0&&s.q===180,r:'磁場穿入紙面，速度**向左**，掌心就朝下。'},
  {t:'任務二：速度不變，讓粒子不受磁力。',say:'改變電量。',ok:s=>s.e===0,r:'**不帶電**的粒子不受磁力，會直線前進。'}]},
 ck:{say:'先當成正電荷判斷。',q:'磁場穿入紙面，電子向右射入。剛進入時往哪邊偏？',o:['向上','向下','不偏'],a:1,h:['那是正電荷的方向。','','電子帶電，而且在動。'],r:'正電荷向上，電子帶負電，所以**向下**。'},
 draw({k,s}){const S=(m,e,q,o=[0,1])=>so('lorentz',{m,e,q},o);if(k==='try')return S('i',s.e,s.q);if(k==='guess')return fr(170,bg(24,22,340,160,45,42,-1)+chg(180,86,1,14)+T(180,128,'靜止','bd'));if(k==='check')return fr(170,bg(24,22,340,160,45,42,-1)+chg(130,86,-1,12)+A_(144,86,206,86,'v')+lab(214,91,'{v}','v','start')+T(130,122,'電子','sm'));const a=k.split(',');return S(a[0],+a[1],+a[2])}},
{id:'d2a',sec:'d2',s:'圓周運動',title:'跑得快的粒子，會先轉完一圈嗎？',
 guess:{say:'兩個相同的粒子，在同一個磁場裡轉圈，一個快，一個慢。',q:'誰先轉完一圈？',o:['快的','慢的','同時'],a:2},
 cues:[
 {k:'1,2,1',d:11,t:'磁力的大小固定，又永遠和速度垂直，所以粒子作等速圓周運動。磁力就是向心力。',b:'磁力就是向心力|H|$$qvB=\\frac{mv^2}{r}$$'},
 {k:'1,3,1',d:9,t:'整理得到半徑。速率愈大，圓愈大。',b:'$$r=\\frac{mv}{qB}$$'},
 {k:'1,2,2',d:7,t:'磁場愈強，圓愈小。',b:'磁場愈強：圓**愈小**'},
 {k:'2,3,1',d:12,t:'再求週期，速率會消掉。快的粒子圓比較大，路也比較長，結果同時回到原處。',b:'$$T=\\frac{2\\pi m}{qB}$$和速率**無關**'},
 {k:'1,2,1',d:9,clr:1,t:'由半徑可以求出動量，也可以求出動能。',b:'三個常用的關係|H|$p=qBr$<br>$K=\\frac{(qBr)^2}{2m}$'}],
 tr:{init:{v:2,B:1},ctl:[{k:'v',n:'速率 $v$',min:1,max:3,step:.5,u:'',f:v=>v.toFixed(1)+' v₀'},{k:'B',n:'磁場 $B$',min:1,max:2,step:.25,u:'',f:v=>v.toFixed(2)+' B₀'}],task:[
  {t:'任務一：速率不變，讓半徑變成一半。',say:'磁場要變成 2 倍。',ok:s=>s.v===2&&s.B===2,r:'$r=\\frac{mv}{qB}$，磁場 **2 倍**，半徑一半，週期也是一半。'},
  {t:'任務二：磁場維持 2 倍，讓半徑變大，看週期有沒有改變。',say:'速率調到最大。',ok:s=>s.v===3&&s.B===2,r:'半徑變大，週期**沒有變**。'}]},
 ck:{say:'α 粒子的質量是質子的 4 倍，電量是 2 倍。',q:'質子和 α 粒子以相同的速率，垂直射入同一個磁場。半徑的比是多少？',o:['1：1','1：2','1：4'],a:1,h:['質量和電量都不同。','','還要除以電量。'],r:'$r$ 和 $\\frac{m}{q}$ 成正比，$1:\\frac{4}{2}=$ **1：2**。'},
 draw({k,s,dt}){const S=(m,v,B,o=[0,1])=>la('circ',k,{m,v,B},dt,o);if(k==='try')return S('1',s.v,s.B);if(k==='guess')return so('circ',{m:'2',v:3,B:1,p:0},[]);if(k==='check')return fr(160,bg(24,22,340,150,45,42,-1)+chg(90,55,1,10)+A_(102,55,156,55,'v')+T(168,60,'質子','sm','start')+chg(90,110,1,15)+A_(107,110,161,110,'v')+T(173,115,'α 粒子','sm','start'));const a=k.split(',');return S(a[0],+a[1],+a[2])}},
{id:'d3a',sec:'d3',s:'由同一邊進出',title:'射進磁場又跑出來，走了多少圓弧？',
 guess:{say:'粒子和邊界夾 30 度，射入上方的磁場，再由同一邊離開。',q:'離開時和邊界夾幾度？',o:['30°','60°','90°'],a:0},
 cues:[
 {k:'p,60',d:11,t:'畫出和速度垂直的半徑，找到圓心，就能看出走了多少圓弧。',b:'由同一邊進出|H|先找**圓心**'},
 {k:'p,60',d:9,t:'進出兩點的距離是 2 r sin θ。離開時，和邊界的夾角仍然是 θ。',b:'進出兩點的距離：$2r\\sin\\theta$<br>離開的夾角：仍是 $\\theta$'},
 {k:'n,60',d:11,t:'換成負電荷，轉的方向相反，走的是另一段弧。兩段合起來，剛好一整圈。',b:'負電荷走另一段弧<br>合起來是**一整圈**'},
 {k:'n,60',d:9,clr:1,t:'在磁場中的時間，看轉過的角度占一圈的多少。',b:'時間：$\\frac{\\text{轉過的角度}}{360°}×T$'}],
 tr:{init:{m:0,q:60},ctl:[{k:'m',n:'電性',min:0,max:1,step:1,u:'',f:v=>['正電荷','負電荷'][v]},{k:'q',n:'和邊界的夾角 $\\theta$',min:30,max:150,step:15,u:'°'}],task:[
  {t:'任務一：讓粒子剛好走半圈。',say:'垂直邊界射入。',ok:s=>s.q===90,r:'$\\theta=90°$ 時走**半圈**，進出兩點的距離是直徑。'},
  {t:'任務二：讓粒子在磁場中的時間最短。',say:'轉過的角度要最小，兩種電性都試試看。',ok:s=>s.m===1&&s.q===30||s.m===0&&s.q===150,r:'只轉過 **60°**，時間是 $\\frac{1}{6}T$。'}]},
 ck:{say:'兩段弧合起來是一整圈。',q:'一正一負兩個粒子，質量、電量大小和速率都相同，都和邊界夾 30° 射入。在磁場中的時間比是多少（短：長）？',o:['1：2','1：5','1：1'],a:1,h:['先求兩者轉過的角度。','','兩者走的弧不同。'],r:'轉過 60° 和 300°，週期相同，時間比是 **1：5**。'},
 draw({k,s,dt}){const S=(m,q,o=[0,1])=>la('edge',k+m+q,{m,q},dt,o);if(k==='try')return S(s.m?'n':'p',s.q);if(k==='guess'||k==='check')return fr(170,rc_(4,4,352,116,'fill:var(--x);opacity:.08')+bg(24,22,340,110,45,36,-1,.34)+ln_(4,120,356,120,'stroke:currentColor;stroke-width:2')+A_(110,155,180,115,'v')+angL(171,120,34,PI,PI+PI/6,'30°'));const[a,b]=k.split(',');return S(a,+b)}},
{id:'d3b',sec:'d3',s:'穿過一片磁場',title:'速率要多大，才能穿過磁場？',
 guess:{say:'粒子垂直邊界，射入寬度是 d 的磁場。',q:'要穿過去，軌道半徑要多大？',o:['大於 $\\frac{d}{2}$','大於 $d$','大於 $2d$'],a:1},
 cues:[
 {k:'.75',d:9,t:'半徑比 d 小，碰不到右邊界，轉半圈回到原來那一側。',b:'穿過一片磁場|H|$r<d$：轉半圈**回來**'},
 {k:'1',d:8,t:'半徑剛好等於 d，軌跡和右邊界相切。',b:'$r=d$：和右邊界**相切**'},
 {k:'1.5',d:9,t:'半徑大於 d，來不及轉回來，就穿出去了。',b:'$r>d$：**穿過去**'},
 {k:'2',d:12,clr:1,t:'偏轉的角度，由寬度和半徑決定。半徑是寬度的 2 倍時，剛好偏轉 30 度。速率愈大，偏轉愈小。',b:'$$\\sin\\phi=\\frac{d}{r}$$速率愈大，偏轉**愈小**'}],
 tr:{init:{v:1.5},ctl:[{k:'v',n:'速率 $v$',min:.5,max:2.5,step:.25,u:'',f:v=>v.toFixed(2)+' 倍'}],task:[
  {t:'任務一：讓軌跡剛好和右邊界相切。',say:'半徑要等於 d。',ok:s=>s.v===1,r:'$\\frac{mv}{qB}=d$，再快一點就能**穿出**。'},
  {t:'任務二：讓粒子穿過去，而且偏轉 30°。',say:'半徑要是 d 的 2 倍。',ok:s=>s.v===2,r:'$\\sin 30°=\\frac{d}{r}=\\frac{1}{2}$，所以 $r=2d$。'}]},
 ck:{say:'轉過的角度，就是偏轉的角度。',q:'粒子穿過磁場，偏轉 30°。在磁場裡的時間是週期的多少倍？',o:['$\\frac{1}{12}$','$\\frac{1}{6}$','$\\frac{1}{2}$'],a:0,h:['','轉過 60° 才是六分之一。','那是轉半圈。'],r:'$\\frac{30°}{360°}=\\frac{1}{12}$。'},
 draw({k,s,dt}){const S=(v,o=[0,1])=>la('slab',k+v,{v},dt,o);if(k==='try')return S(s.v);if(k==='guess')return fr(170,rc_(120,8,94,150,'fill:var(--x);opacity:.08')+bg(136,30,200,150,31,39,-1,.4)+ln_(120,8,120,158,'stroke:currentColor;stroke-width:2')+ln_(214,8,214,158,'stroke:currentColor;stroke-width:2')+A_(50,110,112,110,'v')+chg(48,110,1,9)+T(167,22,'d','bd'));if(k==='check')return S(2,[]);return S(+k)}},
{id:'d4a',sec:'d4',s:'螺旋線運動',title:'斜著射入磁場，會走什麼路？',
 guess:{say:'粒子的速度和磁場夾 60 度，斜著射入。',q:'它的軌跡是什麼形狀？',o:['圓','螺旋線','直線'],a:1},
 cues:[
 {k:'60,1',d:11,t:'把速度分成兩個方向。和磁場垂直的部分受磁力，使粒子轉圈。',b:'把速度分成兩個方向|H|垂直：$v\\sin\\theta$，**轉圈**'},
 {k:'60,1',d:9,t:'和磁場平行的部分不受力，等速前進。一面轉圈，一面前進，就是螺旋線。',b:'平行：$v\\cos\\theta$，**等速前進**'},
 {k:'60,1',d:9,t:'半徑只看垂直的部分。',b:'$$r=\\frac{mv\\sin\\theta}{qB}$$'},
 {k:'30,1',d:11,t:'轉一圈前進的距離，稱為螺距。夾角愈小，前進得愈快，螺距愈大。',b:'<div class="qty"><div class="sym">$d$</div><div><p class="qn"><b>螺距</b><span>單位：m</span></p><p>轉一圈的時間裡，沿著磁場方向前進的距離。</p></div></div>$$d=v\\cos\\theta×\\frac{2\\pi m}{qB}$$'},
 {k:'90,1',d:9,clr:1,t:'夾角 90 度時，只轉圈，不前進。週期和速率、夾角都無關。',b:'90°：只轉圈<br>週期仍是 $\\frac{2\\pi m}{qB}$'}],
 tr:{init:{q:60,B:1},ctl:[{k:'q',n:'速度和磁場的夾角 $\\theta$',min:15,max:90,step:15,u:'°'},{k:'B',n:'磁場 $B$',min:1,max:2,step:.5,u:'',f:v=>v.toFixed(1)+' 倍'}],task:[
  {t:'任務一：讓粒子只轉圈，不前進。',say:'平行磁場的速度要是零。',ok:s=>s.q===90,r:'$\\cos 90°=0$，螺距是**零**。'},
  {t:'任務二：讓粒子轉一圈，前進得最遠。',say:'夾角要小，週期要長。',ok:s=>s.q===15&&s.B===1,r:'平行的速度**最大**，週期也最長，螺距就最大。'}]},
 ck:{say:'週期的式子裡有沒有夾角？',q:'速率不變，夾角由 60° 變成 30°。轉一圈的時間會怎麼變？',o:['變長','變短','不變'],a:2,h:['半徑變小了，轉圈的速度也變小了。','轉圈的速度也變小了。',''],r:'$T=\\frac{2\\pi m}{qB}$，和夾角**無關**。'},
 draw({k,s,dt}){const S=(q,B,o=[0,1])=>la('helix',k,{q,B},dt,o);if(k==='try')return S(s.q,s.B,[0,1,2]);if(k==='guess')return fr(160,[30,80,130].map(y=>`<g style="opacity:.4">${A_(16,y,344,y,'x')}</g>`).join('')+lab(348,22,'{B}','x','end')+chg(130,104,1,9)+A_(135,96,163,47,'v')+lab(170,44,'{v}','v','start')+angL(130,104,30,0,PI/3,'60°'));if(k==='check')return S(60,1,[]);return S(...k.split(',').map(Number))}},
{id:'d5a',sec:'d5',s:'速度選擇器',title:'怎麼挑出速率剛好的粒子？',
 guess:{say:'電場向下，磁場穿入紙面。正電荷以某個速率，剛好直線通過。',q:'如果跑得更快，會往哪邊偏？',o:['往上','往下','還是直線'],a:0},
 cues:[
 {k:'p,2,4,.2',d:12,t:'正電荷由左邊射入。電場向下，靜電力就向下，磁力向上。兩個力一樣大時，粒子直線前進。',b:'讓兩個力抵消|H|$$qE=qvB$$'},
 {k:'p,2,4,.2',d:8,t:'所以能直線通過的速率，是電場除以磁場。',b:'$$v=\\frac{E}{B}$$'},
 {k:'p,3,4,.2',d:8,t:'速率比較大，磁力比較大，粒子往上偏。',b:'$v>\\frac{E}{B}$：往**磁力**的方向偏'},
 {k:'p,1.25,4,.2',d:9,t:'速率比較小，靜電力比較大，粒子往下偏。',b:'$v<\\frac{E}{B}$：往**靜電力**的方向偏'},
 {k:'n,2,4,.2',d:10,clr:1,t:'換成負電荷，兩個力都反向，仍然抵消。所以這個條件和電量、電性、質量都無關。',b:'和**電量、電性、質量**都無關'}],
 tr:{init:{v:1.5,E:4,B:.2},ctl:[{k:'v',n:'速率 $v$',min:1,max:3,step:.25,u:'',f:v=>v.toFixed(2)+'×10⁵ m/s'},{k:'E',n:'電場 $E$',min:0,max:6,step:.5,u:'',f:v=>v.toFixed(1)+'×10⁴ N/C'},{k:'B',n:'磁場 $B$',min:0,max:.3,step:.05,u:'',f:v=>v.toFixed(2)+' T'}],task:[
  {t:'任務一：電場和磁場不變，讓粒子直線通過。',say:'速率要是電場除以磁場。',ok:s=>s.v===2&&s.E===4&&Math.abs(s.B-.2)<.01,r:'$\\frac{4.0×10^4}{0.20}=2.0×10^5$ m/s。'},
  {t:'任務二：磁場不變，讓速率 3.00×10⁵ m/s 的粒子直線通過。',say:'磁力變大，靜電力也要變大。',ok:s=>s.v===3&&s.E===6&&Math.abs(s.B-.2)<.01,r:'$E=vB=$ **6.0×10⁴ N/C**，選出來的速率可以自己調整。'}]},
 ck:{say:'速度反向，哪一個力會跟著反向？',q:'同樣的速率，改由右邊射入。正電荷還能直線通過嗎？',o:['可以','不行，會往下偏','不行，會往上偏'],a:1,h:['磁力和速度有關，靜電力沒有。','','磁力反向後，是往哪邊？'],r:'磁力反向變成向下，靜電力也向下，兩個力**同方向**。'},
 draw({k,s,dt}){const S=(m,v,E,B,o=[0,1])=>la('vsel',k,{m,v,E,B},dt,o);if(k==='try')return S('p',s.v,s.E,s.B);if(k==='guess')return S('p',2,4,.2,[]);if(k==='check')return fr(170,rc_(60,20,240,9,`fill:${POS}`)+rc_(60,140,240,9,`fill:${NEG}`)+bg(80,52,290,124,42,32,-1,.4)+[95,265].map(x=>`<g style="opacity:.6">${A_(x,34,x,64,'a')}</g>`).join('')+lab(280,50,'{E}','a','start')+chg(326,85,1,10)+A_(314,85,254,85,'v')+lab(246,90,'{v}','v','end'));const a=k.split(',');return S(a[0],+a[1],+a[2],+a[3])}},
{id:'d6a',sec:'d6',s:'質譜儀',title:'質量只差一點點，怎麼分得開？',
 guess:{say:'兩種離子的速率和電量相同，質量不同，射入同一個磁場。',q:'哪一種落得比較遠？',o:['質量大的','質量小的','落在同一點'],a:0},
 cues:[
 {k:'20,24',d:10,t:'離子先通過速度選擇器，速率就都相同。再進入均勻磁場，走半圈，打在偵測器上。',b:'先選速率，再比半徑|H|速率都是 $v=\\frac{E}{B_0}$'},
 {k:'20,24',d:10,t:'速率和電量相同時，半徑和質量成正比。質量大的離子不容易轉彎，落得比較遠。',b:'$r=\\frac{mv}{qB}$：半徑和**質量**成正比'},
 {k:'20,24',d:9,t:'反過來，由半徑就能求出質量。',b:'$$m=\\frac{qBr}{v}$$'},
 {k:'20,40',d:11,clr:1,t:'落點和小孔的距離是直徑，不是半徑。同位素的質量差一點點，落點就會分開。',b:'落點的距離是**直徑**'}],
 tr:{init:{p:20,q:24},ctl:[{k:'p',n:'甲離子的質量',min:12,max:40,step:1,u:' u'},{k:'q',n:'乙離子的質量',min:12,max:40,step:1,u:' u'}],task:[
  {t:'任務一：甲是 20 u，讓乙的半徑是甲的 2 倍。',say:'半徑和質量成正比。',ok:s=>s.p===20&&s.q===40,r:'質量 **2 倍**，半徑也是 2 倍。'},
  {t:'任務二：讓兩種離子落在同一個位置。',say:'質量要一樣。',ok:s=>s.p===s.q,r:'速率、電量、質量都相同，**分不開**。'}]},
 ck:{say:'先求兩個半徑，再求直徑的差。',q:'20 u 的離子，半徑是 4.0 cm。22 u 的離子落點，和它相距多少？',o:['0.4 cm','0.8 cm','4.4 cm'],a:1,h:['這是半徑的差。','','這是 22 u 的半徑。'],r:'半徑是 4.4 cm，落點差 $2×(4.4-4.0)=$ **0.8 cm**。'},
 draw({k,s,dt}){const S=(p,q,o=[0,1,2])=>la('mspec',k,{p,q},dt,o);if(k==='try')return S(s.p,s.q);if(k==='guess')return fr(170,rc_(4,4,352,130,'fill:var(--x);opacity:.08')+bg(24,22,340,120,45,38,1,.32)+rc_(4,134,31,8,'fill:#3c4657')+rc_(45,134,311,8,'fill:#3c4657')+A_(40,166,40,128,'v')+T(120,162,'偵測器','sm'));if(k==='check')return S(20,22,[]);return S(...k.split(',').map(Number))}}
);
const GO={"a1a":[[[0,-2]],[[0,3]]],"a2a":[[[1,0]],[[0,2]]],"a3a":[[[0,-10]],[[0,0]]],"a3b":[[[0,1]],[[0,0]]],"b1a":[[[0,0]],[[0,90],[1,2]]],"b2a":[[[1,5]],[[0,20],[1,1]]],"b2b":[[[0,10]],[[0,15],[1,10]]],"b3a":[[[1,0],[2,0]],[[0,1]]],"b3b":[[[0,2]],[[0,-1],[1,1]]],"b4a":[[[0,90]],[[0,360]]],"b5a":[[[0,0]],[[0,0.75]]],"b6a":[[[0,2]],[[0,0]]],"b6b":[[[0,800]],[[0,1000],[1,20],[2,4]]],"c1a":[[[0,0]],[[0,30]]],"c1b":[[[0,90]],[[1,4]]],"c2a":[[[0,3]],[[0,2]]],"c3a":[[[1,-5]],[[1,10],[2,2]]],"c4a":[[[0,90]],[[0,30]]],"c5a":[[[0,0]],[[0,1]]],"c6a":[[[2,4]],[[0,1],[2,8]]],"d1a":[[[1,180]],[[0,0]]],"d2a":[[[1,2]],[[0,3]]],"d3a":[[[1,90]],[[0,1],[1,30]]],"d3b":[[[0,1]],[[0,2]]],"d4a":[[[0,90]],[[0,15]]],"d5a":[[[0,2]],[[0,3],[1,6]]],"d6a":[[[1,40]],[[0,40]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'ma',book:'index.html',secs:{"a1":{"no":"一","t":"電流","p":"2-1 電流與磁場","hue":0},"a2":{"no":"二","t":"磁場與磁力線","p":"2-1 電流與磁場","hue":0},"a3":{"no":"三","t":"電流的磁效應","p":"2-1 電流與磁場","hue":0},"b1":{"no":"一","t":"一小段導線的磁場","p":"2-2 載流導線產生的磁場","hue":0},"b2":{"no":"二","t":"長直導線","p":"2-2 載流導線產生的磁場","hue":0},"b3":{"no":"三","t":"好幾條導線","p":"2-2 載流導線產生的磁場","hue":0},"b4":{"no":"四","t":"圓形線圈的中心","p":"2-2 載流導線產生的磁場","hue":0},"b5":{"no":"五","t":"線圈的軸線上","p":"2-2 載流導線產生的磁場","hue":0},"b6":{"no":"六","t":"螺線管","p":"2-2 載流導線產生的磁場","hue":0},"c1":{"no":"一","t":"導線受的磁力","p":"2-3 載流導線所受的磁力","hue":0},"c2":{"no":"二","t":"彎曲的導線","p":"2-3 載流導線所受的磁力","hue":0},"c3":{"no":"三","t":"平行導線的磁力","p":"2-3 載流導線所受的磁力","hue":0},"c4":{"no":"四","t":"線圈受的力矩","p":"2-3 載流導線所受的磁力","hue":0},"c5":{"no":"五","t":"直流電動機","p":"2-3 載流導線所受的磁力","hue":0},"c6":{"no":"六","t":"電流天平","p":"2-3 載流導線所受的磁力","hue":0},"d1":{"no":"一","t":"運動電荷的磁力","p":"2-4 帶電質點在磁場中的運動","hue":0},"d2":{"no":"二","t":"圓周運動","p":"2-4 帶電質點在磁場中的運動","hue":0},"d3":{"no":"三","t":"進出磁場的邊界","p":"2-4 帶電質點在磁場中的運動","hue":0},"d4":{"no":"四","t":"螺旋線運動","p":"2-4 帶電質點在磁場中的運動","hue":0},"d5":{"no":"五","t":"速度選擇器","p":"2-4 帶電質點在磁場中的運動","hue":0},"d6":{"no":"六","t":"質譜儀","p":"2-4 帶電質點在磁場中的運動","hue":0}},lessons:LS});
