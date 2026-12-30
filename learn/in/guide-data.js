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
// 選修 III 第 4 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-in.js）
// 下面這一段和 sims-tq.js 開頭相同（sims-nt.js 裡的沒有放到外面）
const HT={tq:1,F:"f",N:"f",T:"f",W:"f",f:"f","τ":"f",x:"x",r:"x",d:"x"},POS='#e8590c',D2=PI/180;
const f1_=v=>(+v).toFixed(1);
const ln_=(x1,y1,x2,y2,st)=>`<line x1="${f1_(x1)}" y1="${f1_(y1)}" x2="${f1_(x2)}" y2="${f1_(y2)}" style="${st}"/>`;
const rc_=(x,y,w,h,st)=>`<rect x="${f1_(x)}" y="${f1_(y)}" width="${f1_(w)}" height="${f1_(h)}" style="${st}"/>`;
const pa_=(d,st)=>`<path d="${d}" style="fill:none;${st}"/>`;
const A_=(x1,y1,x2,y2,c,lb,dx,dy)=>arr(...[x1,y1,x2,y2].map(v=>+f1_(v)),c,lb,dx,dy);
const B_=(x,y,r,c)=>ball(f1_(x),f1_(y),r,c);
const hd=(x,y,u,v,c,k=5.5)=>`<path d="M${f1_(x+u*k)} ${f1_(y+v*k)}L${f1_(x-u*k-v*k*.9)} ${f1_(y-v*k+u*k*.9)}L${f1_(x-u*k+v*k*.9)} ${f1_(y-v*k-u*k*.9)}z" style="fill:${c}"/>`;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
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
const HB={v:'v','λ':'x',lambda:'x'};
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
const la=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0,c:0,d:0,ph:0}};Object.assign(LV.s,ov);if(SIMS[key].step)SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
const bl=(x,y,r=11,c='#d9604a',t='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${c};stroke:currentColor;stroke-width:1.3"/>`+(t?`<text x="${(+x).toFixed(1)}" y="${(+y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:13px">${t}</text>`:'');
// tk(標籤, dt)：這張圖播了幾秒，換圖就歸零
const tk=(tag,dt)=>{if(LV.k!=='tk'+tag)LV={k:'tk'+tag,s:{c:0}};LV.s.c+=dt||0;return LV.s.c};
// 物理光學的小工具：屏幕上的條紋加位置標記
const mk_=(y,H,Y,t)=>{const x=xs(y,H).toFixed(1);return`<path d="M${x} ${Y}l-7 -11h14z" style="fill:var(--f)"/>`+(t?T(x,Y-17,t,'bd'):'')};
const YS_=[['藍光',450],['綠光',530],['紅光',650]];
// 雙狹縫條紋 D＝間距（公釐），y＝標記位置；單狹縫 z＝1
const ST_=(D,H,{y=null,l=600,z=0,o=1,out=[],ax=1,id='g1'}={})=>fr(ax?142:110,(y==null?'':mk_(y,H,44,'P'))+stripI(id,48,46,H,mono(l,x=>o*(z?sinc2(x/D)**.36:dbl(x/D))))+(ax?axis(98,H,ax)+T(350,136,'位置 y（mm）','sm','end'):''),out.length?spn(...out):'');
// 兩道光走到 P 點的簡圖（t1、t2 是兩段的標示）
const TW_=(t1,t2)=>fr(170,seg2(40,20,40,150,'gl')+rcI(36,46,8,8,`fill:${ORG}`)+rcI(36,112,8,8,`fill:${ORG}`)+T(24,54,'S₁','sm')+T(24,120,'S₂','sm')+lnI(320,14,320,156,'stroke:#7d8aa3;stroke-width:6')+rayI(44,50,316,40)+rayI(44,116,316,40)+ball(318,40,5,'dkf')+T(336,36,'P','bd')+T(170,32,t1,'sm')+T(196,108,t2,'sm')+T(300,168,'屏幕','sm'));
// 電燈與雷射筆照雙狹縫
const LP_=()=>fr(130,[[70,'電燈甲'],[150,'電燈乙']].map(([x,t])=>`<circle cx="${x}" cy="50" r="20" style="fill:#f7c948;stroke:currentColor;stroke-width:2"/>`+rcI(x-8,70,16,14,'fill:#7d8aa3')+T(x,108,t,'sm')).join('')+rcI(280,20,8,90,'fill:#7d8aa3')+T(284,126,'屏幕','sm')+T(320,68,'？','bd'));
// 雙狹縫的位置關係：d、L、y、θ
const GE_=()=>fr(190,rcI(56,20,6,42,'fill:#3a4256')+rcI(56,68,6,30,'fill:#3a4256')+rcI(56,104,6,50,'fill:#3a4256')+rcI(318,14,7,146,'fill:#7d8aa3')+seg2(62,83,318,83,'gl dash')+rayI(62,65,318,36)+rayI(62,101,318,36)+ball(320,36,5,'dkf')+T(338,32,'P','bd')+dimI(340,40,340,83)+T(352,66,'y','bd')+dimI(40,65,40,101)+T(26,88,'d','bd')+dimI(62,168,318,168)+T(190,186,'L','bd')+T(60,15,'雙狹縫','sm')+T(318,178,'屏幕','sm'));
// 4-1 光的波動說、4-2 光的干涉、4-3 光的繞射
LS.push(
{id:'a1a',sec:'a1',s:'微粒與波動',title:'光是一顆一顆的，還是波？',
 guess:{say:'牛頓說光是微粒，惠更斯說光是波。兩種說法都能解釋折射。',q:'測量哪一個量，可以分出勝負？',o:['水中的光速','折射角的大小','影子的形狀'],a:0},
 cues:[
 {k:'p',d:11,t:'微粒說認為，水把微粒拉進去，所以偏向法線。這樣一來，水中的光速應該比較快。',b:'兩種說法|H|**微粒說**（牛頓）：水中光速**較快**'},
 {k:'w',d:10,t:'波動說認為，波進入水中變慢，所以偏向法線。水中的光速應該比較慢。',b:'**波動說**（惠更斯）：水中光速**較慢**'},
 {k:'w',d:11,t:'1801 年，楊氏完成雙狹縫實驗，看到干涉條紋。微粒說沒有辦法解釋。',b:'實驗怎麼判決|H|1801 年 **楊氏**：雙狹縫干涉'},
 {k:'w',d:10,t:'1850 年，傅科和菲左測出水中的光速比較慢，微粒說的預測錯了。',b:'1850 年 **傅科、菲左**：水中光速較慢'},
 {k:'w',d:12,clr:1,t:'後來馬克士威推論光是電磁波。愛因斯坦又用光子解釋光電效應。現在認為，光同時有波動和粒子的性質。',b:'現在的看法：**波粒二象性**'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'說法',min:0,max:1,step:1,u:'',f:v=>['微粒說','波動說'][v]}],task:[
  {t:'任務一：選出預測「水中光速較慢」的說法。',say:'波進入水中，波前的間隔變短。',ok:s=>s.m===1,r:'**波動說**的預測，和 1850 年的測量相符。'},
  {t:'任務二：選出牛頓的說法，看微粒怎麼轉彎。',say:'微粒靠近水面時被吸引。',ok:s=>s.m===0,r:'微粒垂直水面的速度變大，所以預測水中光速**較快**，和實驗不符。'}]},
 ck:{say:'兩種說法都能解釋的，不能分出勝負。',q:'下列哪一個現象，只有波動說能解釋？',o:['鏡子裡的像','肥皂泡的彩色花紋','物體後方的影子'],a:1,h:['反射兩種說法都能解釋。','','直進兩種說法都能解釋。'],r:'肥皂泡的彩色是**干涉**，微粒說無法解釋。'},
 draw({k,s,dt}){const S=(m,o=[1])=>la('newton',k,{m},dt,o);if(k==='try')return S(s.m?'w':'p',[0,1]);if(k==='guess')return S('p',[]);if(k==='check')return S('w',[]);return S(k)}},
{id:'b1a',sec:'b1',s:'同調光',title:'兩盞電燈一起照，為什麼看不到條紋？',
 guess:{say:'兩盞一樣的電燈，一起照在牆上。',q:'牆上會不會出現明暗相間的條紋？',o:['會','不會'],a:1},
 cues:[
 {k:'0',d:11,t:'藍線和紫線是兩個光源的振動，橘線是相加的結果。頻率相同，又同時產生波峰，稱為同相。',b:'步調要一直保持固定|H|**同相**：同時產生波峰'},
 {k:'1',d:11,t:'波峰沒有同時產生，但是時間差固定不變，相加以後振幅也固定。這兩種都稱為同調光。',b:'頻率相同、時間差固定：**同調光**'},
 {k:'2',d:8,t:'頻率不同，相加的結果忽大忽小，沒有穩定的條紋。',b:'頻率不同：**沒有**穩定條紋'},
 {k:'3',d:10,t:'兩盞電燈的步調雜亂地改變，而且變得非常快，眼睛只看到平均的亮度。',b:'兩盞電燈：步調**雜亂**改變'},
 {k:'0',d:11,clr:1,t:'最簡單的方法，是把同一道光分成兩份。雷射光本身就是同調光，可以直接照射雙狹縫。',b:'怎麼得到同調光|H|**同一道光**分成兩份<br>**雷射光**直接照射雙狹縫'}],
 tr:{init:{m:2},ctl:[{k:'m',n:'兩個光源的關係',min:0,max:3,step:1,u:'',f:v=>['同相','時間差固定','頻率不同','雜亂改變'][v]}],task:[
  {t:'任務一：找出「同調，但是不同相」的情形。',say:'波峰不同時，時間差卻不變。',ok:s=>s.m===1,r:'時間差只要**固定**就是同調，時間差是零才是同相。'},
  {t:'任務二：模擬兩盞電燈的光。',say:'步調不斷改變。',ok:s=>s.m===3,r:'相加的結果**一直在變**，所以看不到條紋。'}]},
 ck:{say:'同調看的是時間差有沒有改變。',q:'兩個光源頻率相同，甲的波峰總是比乙晚四分之一個週期。它們是同調光嗎？',o:['是','不是'],a:0,h:['','時間差有沒有改變？'],r:'時間差**一直不變**，是同調光，只是不同相。'},
 draw({k,s,dt}){const S=(m,o=[1])=>la('coher',k,{m:String(m)},dt,o);if(k==='try')return S(s.m,[0,1]);if(k==='guess')return LP_();if(k==='check')return S(1,[]);return S(k)}},
{id:'b2a',sec:'b2',s:'楊氏的實驗',title:'光通過兩條細縫，屏幕上有幾條亮線？',
 guess:{say:'單色光照射兩條很窄、很靠近的狹縫。',q:'屏幕上會看到什麼？',o:['兩條亮線','明暗相間的很多條紋','一整片均勻的光'],a:1},
 cues:[
 {k:'5',d:11,t:'每一條狹縫都像新的光源，光向外展開。圖上的圓弧，就是兩條狹縫發出的波峰。',b:'楊氏的實驗|H|兩條狹縫：兩個**新的光源**'},
 {k:'5',d:11,t:'兩邊的光在屏幕上重疊。波峰一直同時到達的地方，就是亮紋。一個波峰、一個波谷的地方，就是暗紋。',b:'波峰同時到達：**亮紋**<br>波峰遇到波谷：**暗紋**'},
 {k:'5',d:9,t:'正中央到兩條狹縫的距離相等，一定是亮的，稱為中央亮紋。',b:'正中央：**中央亮紋**'},
 {k:'7',d:9,clr:1,t:'兩條狹縫離得愈遠，條紋愈密。靠得愈近，條紋愈疏。',b:'狹縫間距愈**大**，條紋愈**密**'}],
 tr:{init:{d:5},ctl:[{k:'d',n:'狹縫間距 $d$（圖上放大）',min:3,max:7,step:.5,u:' 個波長'}],task:[
  {t:'任務一：讓屏幕上的條紋最疏。',say:'狹縫要靠近，還是離遠？',ok:s=>s.d===3,r:'狹縫**靠近**，條紋反而分得開。'},
  {t:'任務二：讓屏幕上的條紋最密。',say:'狹縫間距最大。',ok:s=>s.d===7,r:'間距加大，屏幕上能放進**更多**條紋。'}]},
 ck:{say:'想想中央亮紋的條件。',q:'屏幕正中央為什麼一定是亮紋？（兩條狹縫的光同相）',o:['離光源最近','到兩條狹縫的距離相等','狹縫剛好對準中央'],a:1,h:['亮暗由兩道光的步調決定。','','中央沒有正對任何一條狹縫。'],r:'兩道光走一樣遠，**步調相同**，互相加強。'},
 draw({k,s,dt}){const S=(d,o=[1])=>la('young',k,{d},dt,o);if(k==='try')return S(s.d,[0,1]);if(k==='guess')return fr(150,rcI(110,14,8,46,'fill:#3a4256')+rcI(110,66,8,14,'fill:#3a4256')+rcI(110,86,8,46,'fill:#3a4256')+rayI(20,73,104,73)+rcI(300,14,8,118,'fill:#7d8aa3')+T(114,148,'雙狹縫','sm')+T(304,148,'屏幕','sm')+T(210,78,'？','bd'));if(k==='check')return TW_('','');return S(+k)}},
{id:'b2b',sec:'b2',s:'光程差',title:'屏幕上這一點，是亮的還是暗的？',
 guess:{say:'屏幕上有一點，到兩條狹縫的距離剛好相差一個波長。',q:'這一點是亮還是暗？',o:['亮','暗'],a:0},
 cues:[
 {k:'1',d:9,t:'一點到兩條狹縫的距離差，稱為光程差。',b:'比較兩條路的長度|H|<div class="qty"><div class="sym">$\\Delta\\ell$</div><div><p class="qn"><b>光程差</b><span>單位：m（常用 nm）</span></p><p>屏幕上一點到兩條狹縫的距離相差多少，$\\Delta\\ell=|\\overline{PS_1}-\\overline{PS_2}|$。</p></div></div>'},
 {k:'1',d:10,t:'相差整數個波長，兩道光的步調完全相同，互相加強，就是亮紋。',b:'**亮紋**：$$\\Delta\\ell=n\\lambda$$$n=0,1,2\\cdots$'},
 {k:'.5',d:9,t:'相差半個波長，一個向上、一個向下，互相抵消，這是第一暗紋。',b:'第一暗紋：$\\frac{1}{2}\\lambda$'},
 {k:'1.5',d:9,t:'再多一個波長，也就是 1.5 個波長，是第二暗紋。',b:'**暗紋**：$$\\Delta\\ell=(m-\\frac{1}{2})\\lambda$$$m=1,2,3\\cdots$'},
 {k:'0',d:10,clr:1,t:'亮紋從零開始數，零是中央亮紋。暗紋從一開始數，所以第五暗紋是 4.5 個波長。',b:'亮紋從 **0** 開始數<br>暗紋從 **1** 開始數：第五暗紋是 $4.5\\lambda$'}],
 tr:{init:{x:.25},ctl:[{k:'x',n:'P 點的光程差（移動 P 點）',min:-2.5,max:2.5,step:.25,u:'',f:v=>sgn(v,2)+' λ'}],task:[
  {t:'任務一：把 P 點移到第一亮紋。',say:'光程差是一個波長。',ok:s=>Math.abs(s.x)===1,r:'相差 **1 個波長**，步調相同，互相加強。'},
  {t:'任務二：把 P 點移到第二暗紋。',say:'第一暗紋是半個波長，再加一個波長。',ok:s=>Math.abs(s.x)===1.5,r:'光程差 **1.5λ**，步調相反，互相抵消。'}]},
 ck:{say:'用光程差除以波長。',q:'波長 500 nm 的光照射雙狹縫，某一點的光程差是 1250 nm。這一點是什麼？',o:['第二亮紋','第二暗紋','第三暗紋'],a:2,h:['1250 除以 500 不是整數。','第二暗紋是 1.5 個波長。',''],r:'$\\frac{1250}{500}=2.5=3-\\frac{1}{2}$，是**第三暗紋**。'},
 draw({k,s,dt}){const S=(x,o=[0,1])=>la('path2',k,{x},dt,o);if(k==='try')return S(s.x);if(k==='guess')return S(1,[]);if(k==='check')return TW_('','多走 1250 nm');return S(+k)}},
{id:'b3a',sec:'b3',s:'條紋間距',title:'不到千分之一毫米的波長，怎麼量出來？',
 guess:{say:'想讓雙狹縫的條紋變寬，比較容易看。',q:'屏幕應該怎麼移動？',o:['移近狹縫','移遠狹縫','移動沒有影響'],a:1},
 cues:[
 {k:'g',d:12,t:'狹縫間距是 d，屏幕距離是 L，P 點離中央線 y。屏幕很遠，兩道光幾乎平行，光程差大約是 d y 除以 L。',b:'把光程差換成屏幕上的距離|H|$$\\Delta\\ell=d\\sin\\theta\\approx\\frac{dy}{L}$$'},
 {k:'600,.2,1.5',d:11,t:'亮紋的光程差是整數個波長，所以相鄰兩條亮紋的距離，等於 L 乘以波長，再除以 d。',b:'<div class="qty"><div class="sym">$\\Delta y$</div><div><p class="qn"><b>條紋間距</b><span>單位：m（常用 mm）</span></p><p>相鄰兩條亮紋中線的距離，也等於相鄰兩條暗紋中線的距離，還等於每一條亮紋的寬度。</p></div></div>$$\\Delta y=\\frac{L\\lambda}{d}$$'},
 {k:'700,.2,2',d:9,t:'波長愈長、屏幕愈遠，條紋愈寬。',b:'波長愈長、屏幕愈遠：**愈寬**'},
 {k:'600,.35,1.5',d:8,t:'兩條狹縫離得愈遠，條紋愈窄。',b:'狹縫間距愈大：**愈窄**'},
 {k:'600,.2,1.5',d:9,clr:1,t:'雙狹縫的每一條條紋，都一樣寬、一樣亮。',b:'每一條**一樣寬、一樣亮**'}],
 tr:{init:{l:600,d:.2,L:1.2},ctl:[{k:'l',n:'波長 $\\lambda$',min:400,max:700,step:10,u:' nm'},{k:'d',n:'狹縫間距 $d$',min:.1,max:.4,step:.05,u:'',f:v=>v.toFixed(2)+' mm'},{k:'L',n:'屏幕距離 $L$',min:1,max:2,step:.1,u:'',f:v=>v.toFixed(1)+' m'}],task:[
  {t:'任務一：讓條紋間距是 4.0 mm。',say:'把屏幕移遠一些，或是換波長。',ok:s=>Math.abs(s.L*s.l*1e-3/s.d-4)<.05,r:'$\\Delta y=\\frac{L\\lambda}{d}$，很多種搭配都可以得到 4.0 mm。'},
  {t:'任務二：讓條紋最窄。',say:'波長最短、屏幕最近、狹縫間距最大。',ok:s=>s.l===400&&s.d>.39&&s.L===1,r:'只剩 **1.0 mm**，條紋很難分辨。'}]},
 ck:{say:'間距和 L 成正比，和 d 成反比。',q:'屏幕距離變成 2 倍，狹縫間距也變成 2 倍，條紋間距會怎麼變？',o:['變成 4 倍','不變','變成 $\\frac{1}{4}$'],a:1,h:['狹縫間距在分母。','','屏幕距離在分子。'],r:'分子、分母都變成 2 倍，**剛好不變**。'},
 draw({k,s}){const S=(l,d,L,o=[0])=>so('fringe',{l,d,L},o);if(k==='try')return S(s.l,s.d,s.L,[0,1,2]);if(k==='guess')return S(600,.2,1.2,[]);if(k==='g')return GE_();if(k==='check')return GE_();return S(...k.split(',').map(Number))}},
{id:'b3b',sec:'b3',s:'條紋的位置',title:'第二暗紋在哪裡？要不要背公式？',
 guess:{say:'條紋間距是 4.0 毫米。',q:'第一暗紋離中央線多遠？',o:['2.0 mm','4.0 mm','6.0 mm'],a:0},
 cues:[
 {k:'4',d:9,t:'只要記住間距。從中央往外數，亮紋在 0、1、2、3 倍間距的地方。',b:'只要記住間距|H|亮紋：$0、1、2、3$ 倍間距'},
 {k:'2',d:9,t:'暗紋在亮紋的正中間，所以是 0.5、1.5、2.5 倍間距。',b:'暗紋：$0.5、1.5、2.5$ 倍間距'},
 {k:'10',d:9,t:'例如第三暗紋，是 2.5 倍間距，也就是 10 毫米。',b:'第三暗紋：$2.5×4.0=10$ mm'},
 {k:'8',d:11,clr:1,t:'題目常常給很多條的距離。連續 10 條亮紋之間，只有 9 個間距，計算前要先數清楚。',b:'連續 10 條亮紋：只有 **9 個**間距'}],
 tr:{init:{y:0},ctl:[{k:'y',n:'P 點離中央線的距離 $y$',min:0,max:14,step:.5,u:' mm'}],task:[
  {t:'任務一：間距 4.0 mm，把 P 點移到第二暗紋。',say:'1.5 倍間距。',ok:s=>s.y===6,r:'$1.5×4.0=6.0$ mm。'},
  {t:'任務二：把 P 點移到第三亮紋。',say:'3 倍間距。',ok:s=>s.y===12,r:'$3×4.0=12$ mm，中央亮紋是第 0 條。'}]},
 ck:{say:'先數有幾個間隔。',q:'連續 6 條亮紋，第一條到最後一條相距 15 mm。條紋間距是多少？',o:['2.5 mm','3.0 mm','15 mm'],a:1,h:['6 條之間有幾個間隔？','','這是全部的長度。'],r:'6 條之間有 5 個間隔，$\\frac{15}{5}=3.0$ mm。'},
 draw({k,s}){const N=y=>{const v=y/4;return v%1===0?(v?'第 '+v+' 亮紋':'中央亮紋'):v%.5===0?'第 '+(v+.5)+' 暗紋':'亮紋和暗紋之間'},S=y=>ST_(4,16,{y,ax:4,out:[['P 點在',N(y)],['離中央線','間距的 '+(y/4)+' 倍']]});if(k==='try')return S(s.y);if(k==='guess')return ST_(4,16,{ax:4});if(k==='check')return fr(130,stripI('g2',30,46,8.8,mono(600,x=>Math.abs(x)<9?dbl((x+1.5)/3):0))+dimI(xs(-7.5,8.8),92,xs(7.5,8.8),92)+T(180,112,'15 mm','sm'));return S(+k)}},
{id:'b4a',sec:'b4',s:'改變條件',title:'整組裝置放進水裡，條紋會怎麼變？',
 guess:{say:'把雙狹縫的整組裝置放進水裡，再照同樣的光。',q:'條紋間距會怎麼變？',o:['變寬','變窄','不變'],a:1},
 cues:[
 {k:'2,0,0',d:9,t:'條紋間距等於 L 乘以波長，再除以 d。看公式就知道怎麼變。',b:'看公式就知道怎麼變|H|$$\\Delta y=\\frac{L\\lambda}{d}$$'},
 {k:'0,0,0',d:9,t:'紅光換成藍光，波長變短，條紋變窄。',b:'換成波長短的光：**變窄**'},
 {k:'2,1,0',d:11,t:'放進水裡，光的波長變成 n 分之一，所以條紋間距也變成 n 分之一。',b:'放進折射率 $n$ 的液體：變成 $\\frac{1}{n}$'},
 {k:'2,0,1',d:12,clr:1,t:'如果只把每一條狹縫變窄，兩條狹縫的間距沒有變，條紋間距就不變。但是通過的光變少，所以變暗。',b:'每一條狹縫變窄：間距**不變**，但是**變暗**'}],
 tr:{init:{c:1,m:1,w:0},ctl:[{k:'c',n:'光的顏色',min:0,max:2,step:1,u:'',f:v=>YS_[v][0]},{k:'m',n:'裝置放在',min:0,max:1,step:1,u:'',f:v=>['空氣中','水中'][v]},{k:'w',n:'每一條狹縫的寬度',min:0,max:1,step:1,u:'',f:v=>['原來的寬度','變窄'][v]}],task:[
  {t:'任務一：讓條紋間距最大。',say:'波長要最長，而且不要放進水裡。',ok:s=>s.c===2&&s.m===0,r:'**紅光、空氣中**，間距 4.9 mm。'},
  {t:'任務二：維持剛才的間距，只讓條紋變暗。',say:'改變每一條狹縫的寬度。',ok:s=>s.c===2&&s.m===0&&s.w===1,r:'通過的光變少，條紋變暗，**間距不變**。'}]},
 ck:{say:'波長變成 n 分之一。',q:'條紋間距在空氣中是 4.0 mm。整組放進折射率 $\\frac{4}{3}$ 的水裡，變成多少？',o:['3.0 mm','4.0 mm','5.3 mm'],a:0,h:['','波長改變了。','波長變短，間距也要變小。'],r:'$\\frac{4.0}{4/3}=3.0$ mm。'},
 draw({k,s}){const S=(c,m,w,o=1)=>{const l=YS_[c][1],D=1.5*l*1e-3/.2/(m?4/3:1);return ST_(D,16,{l,o:w?.35:1,ax:4,out:o?[[YS_[c][0]+'的條紋間距',D.toFixed(1)+' mm']]:[]})};if(k==='try')return S(s.c,s.m,s.w);if(k==='guess')return S(2,0,0,0);if(k==='check')return ST_(4,16,{ax:4});return S(...k.split(',').map(Number))}},
{id:'b4b',sec:'b4',s:'不同顏色的光',title:'用白光照雙狹縫，會看到什麼？',
 guess:{say:'改用白光照射雙狹縫。',q:'屏幕正中央是什麼顏色？',o:['紅色','白色','紫色'],a:1},
 cues:[
 {k:'a',d:10,t:'紅光的波長最長，條紋最寬。藍光的波長比較短，條紋比較窄。',b:'不同顏色的光|H|波長愈長，條紋**愈寬**'},
 {k:'a',d:11,t:'正中央，每一種顏色的光程差都是零，全部都亮，合起來是白色。往外走，各色逐漸錯開，出現彩色。',b:'白光：中央**白色**，外側**彩色**'},
 {k:'6',d:13,clr:1,t:'兩種顏色同時照射，亮紋會在某些地方重疊。這裡的紫光間距 2 毫米，橙光間距 3 毫米，第一次重疊在 6 毫米。',b:'兩種顏色的亮紋重疊|H|$$n_1\\lambda_1=n_2\\lambda_2$$'},
 {k:'6',d:9,t:'重疊的地方，兩種光的光程差相同，都是波長的整數倍。',b:'$3×400=2×600$ nm'}],
 tr:{init:{y:1},ctl:[{k:'y',n:'P 點離中央線的距離 $y$',min:.5,max:12.5,step:.5,u:' mm'}],task:[
  {t:'任務一：找出中央以外，兩色亮紋第一次重疊的位置。',say:'2 和 3 的最小公倍數。',ok:s=>s.y===6,r:'紫光的第 **3** 亮紋，和橙光的第 **2** 亮紋重疊。'},
  {t:'任務二：找出下一個重疊的位置。',say:'再加一次同樣的距離。',ok:s=>s.y===12,r:'每隔 **6.0 mm** 重疊一次。'}]},
 ck:{say:'找最小的整數比。',q:'波長 450 nm 和 600 nm 的光同時照射雙狹縫。450 nm 的第幾亮紋，和 600 nm 的亮紋第一次重疊？',o:['第 3 亮紋','第 4 亮紋','第 5 亮紋'],a:1,h:['$3×450=1350$，不是 600 的整數倍。','','$5×450=2250$，不是 600 的整數倍。'],r:'$4×450=3×600=1800$ nm。'},
 draw({k,s}){const S=(y,o=1)=>fr(178,(o?mk_(y,14,32,'P'):'')+stripI('g1',34,42,14,mono(400,x=>dbl(x/2)))+stripI('g2',82,42,14,mono(600,x=>dbl(x/3)))+(o?lnI(xs(y,14),30,xs(y,14),128,'stroke:var(--f);stroke-width:2;stroke-dasharray:4 4'):'')+axis(130,14,2)+T(350,170,'位置 y（mm）','sm','end')+T(10,170,'上：紫光 400 nm　下：橙光 600 nm','sm','start'),o?spn(['紫光',y%2?'不是亮紋中線':'第 '+y/2+' 亮紋'],['橙光',y%3?'不是亮紋中線':'第 '+y/3+' 亮紋']):'');if(k==='try')return S(s.y);if(k==='guess')return fr(120,rcI(110,8,8,40,'fill:#3a4256')+rcI(110,54,8,12,'fill:#3a4256')+rcI(110,72,8,40,'fill:#3a4256')+rayI(20,60,104,60,'#8d93a3',5)+T(60,46,'白光','sm')+rcI(300,8,8,104,'fill:#7d8aa3')+T(326,64,'？','bd'));if(k==='check')return fr(130,stripI('g1',20,40,14,mono(450,x=>dbl(x/2.25)))+stripI('g2',72,40,14,mono(600,x=>dbl(x/3))));if(k==='a')return so('colors',{m:'a'},[0,1,2]);return S(+k)}},
{id:'c1a',sec:'c1',s:'單狹縫條紋',title:'只有一條狹縫，也會有條紋嗎？',
 guess:{say:'光通過一條很窄的狹縫，在屏幕上形成條紋。把狹縫變得更窄。',q:'中央的亮紋會怎麼變？',o:['變窄','變寬','不變'],a:1},
 cues:[
 {k:'.12',d:10,t:'光通過很窄的狹縫，會向兩側展開，屏幕上也出現明暗相間的條紋，稱為單狹縫繞射。',b:'光會向兩側展開|H|**單狹縫繞射**'},
 {k:'.12',d:11,t:'中央亮紋最亮、最寬，寬度是其他亮紋的 2 倍。愈往外愈暗，而且暗得很快。',b:'中央亮紋**最亮**，寬度是其他的 **2 倍**'},
 {k:'.08',d:10,t:'狹縫愈窄，條紋愈寬。這和水波一樣，開口愈接近波長，繞射愈明顯。',b:'狹縫愈窄，條紋愈寬|H|和水波的繞射一樣'},
 {k:'.08',d:9,t:'狹縫變窄，通過的光變少，所以中央亮紋雖然變寬，卻變暗。',b:'狹縫變窄：變寬，但是**變暗**'},
 {k:'.12',d:11,clr:1,t:'光在狹縫比較窄的方向展開。所以鉛直的狹縫，得到左右排列的條紋。',b:'條紋沿著**垂直於狹縫**的方向展開'}],
 tr:{init:{a:.2,l:500},ctl:[{k:'a',n:'縫寬 $a$',min:.08,max:.3,step:.02,u:'',f:v=>v.toFixed(2)+' mm'},{k:'l',n:'波長 $\\lambda$',min:400,max:700,step:10,u:' nm'}],task:[
  {t:'任務一：讓中央亮紋最寬。',say:'狹縫最窄，波長最長。',ok:s=>s.a<.09&&s.l===700,r:'縫寬最**小**、波長最**長**，繞射最明顯。'},
  {t:'任務二：縫寬 0.12 mm，讓中央亮紋寬 15.0 mm。',say:'其他亮紋的寬度就是 7.5 毫米。',ok:s=>Math.abs(s.a-.12)<.005&&s.l===600,r:'波長 **600 nm**，其他亮紋都是 7.5 mm，剛好一半。'}]},
 ck:{say:'光在狹縫比較窄的方向展開。',q:'雷射光照射一條水平的狹縫，屏幕上的條紋怎麼排列？',o:['左右排列','上下排列'],a:1,h:['水平的狹縫，哪個方向最窄？',''],r:'水平狹縫在**上下方向**最窄，光往上下展開。'},
 draw({k,s}){const S=(a,l=600,o=[0,1])=>so('single',{a,l},o);if(k==='try')return S(s.a,s.l);if(k==='guess')return S(.12,600,[]);if(k==='check')return fr(130,rcI(60,14,130,100,'fill:#3a4256')+rcI(75,61,100,6,`fill:${ORG}`)+T(125,128,'水平的狹縫','sm')+rcI(230,14,100,100,'fill:#0b0d14')+T(280,128,'屏幕','sm')+`<g style="fill:#fff">${T(280,70,'？','')}</g>`);return S(+k)}},
{id:'c2a',sec:'c2',s:'為什麼有暗紋',title:'整條狹縫都有光，怎麼會抵消？',
 guess:{say:'單狹縫的最上緣和最下緣，兩道光剛好相差一個波長。',q:'屏幕上這個方向是亮還是暗？',o:['亮','暗'],a:1},
 cues:[
 {k:'1',d:11,t:'狹縫裡的每一點都發出子波。上緣和下緣的光，光程差最大，等於縫寬乘以正弦值。',b:'狹縫裡的每一點都是光源|H|<div class="qty"><div class="sym">$a$</div><div><p class="qn"><b>縫寬</b><span>單位：m（常用 mm）</span></p><p>單狹縫兩個邊緣的距離。雙狹縫的 $d$ 是兩條狹縫中心的距離，不要弄混。</p></div></div>最大光程差 $a\\sin\\theta$'},
 {k:'1',d:12,t:'相差一個波長時，把狹縫分成上下兩半。上半的每一點，都能在下半找到相差半個波長的點，全部抵消。',b:'暗紋：剛好成對抵消|H|分成 **2 區**，全部抵消：**第一暗紋**'},
 {k:'2',d:10,t:'最大光程差是兩個波長，分成四區，也是成對抵消，這是第二暗紋。',b:'暗紋：$$a\\sin\\theta=m\\lambda$$$m=1,2,3\\cdots$'},
 {k:'1.5',d:11,clr:1,t:'相差 1.5 個波長，分成三區。兩區抵消，剩下一區，形成比較暗的第一亮紋。',b:'亮紋：剩下一區沒有抵消|H|$1.5\\lambda$：剩 $\\frac{1}{3}$，**第一亮紋**'},
 {k:'2.5',d:9,t:'愈往外，剩下的比例愈小，所以愈來愈暗。',b:'$2.5\\lambda$：剩 $\\frac{1}{5}$，**更暗**'}],
 tr:{init:{D:1.5},ctl:[{k:'D',n:'最大光程差 $a\\sin\\theta$',min:1,max:3.5,step:.5,u:' λ'}],task:[
  {t:'任務一：找出第二暗紋。',say:'要剛好成對抵消，一共四區。',ok:s=>s.D===2,r:'最大光程差 **2λ**，分成 4 區，全部抵消。'},
  {t:'任務二：讓剩下沒有抵消的，只有五分之一。',say:'分成五區。',ok:s=>s.D===2.5,r:'最大光程差 2.5λ，是**第二亮紋**。'}]},
 ck:{say:'單狹縫相差整數個波長，會成對抵消。',q:'單狹縫最大光程差是 $3\\lambda$ 的方向，屏幕上是什麼？',o:['第三亮紋','第三暗紋','第二亮紋'],a:1,h:['雙狹縫才是亮紋。','','第二亮紋是 $2.5\\lambda$。'],r:'分成 6 區，成對抵消，是**第三暗紋**。'},
 draw({k,s}){const S=(D,o=[0,1,2])=>so('zones',{D},o);if(k==='try')return S(s.D);if(k==='guess')return S(1,[]);if(k==='check')return S(3,[]);return S(+k)}},
{id:'c2b',sec:'c2',s:'條紋的寬度',title:'知道中央亮紋多寬，就能算出縫寬嗎？',
 guess:{say:'單狹縫的中央亮紋寬 8.0 毫米。',q:'旁邊的亮紋有多寬？',o:['4.0 mm','8.0 mm','16 mm'],a:0},
 cues:[
 {k:'4',d:11,t:'第一暗紋的最大光程差是一個波長。換成屏幕上的距離，就是 L 乘以波長，再除以縫寬 a。',b:'暗紋：$$y_m=m\\frac{L\\lambda}{a}$$'},
 {k:'4',d:9,t:'中央亮紋從左邊的第一暗紋，到右邊的第一暗紋，所以是兩倍寬。',b:'中央亮紋寬：$\\frac{2L\\lambda}{a}$'},
 {k:'8',d:9,t:'其他亮紋，夾在相鄰兩條暗紋之間，只有一倍寬。',b:'其他亮紋寬：$\\frac{L\\lambda}{a}$'},
 {k:'6',d:10,clr:1,t:'第一亮紋在第一和第二暗紋的中間，也就是 1.5 倍的地方。',b:'第一亮紋：$1.5$ 倍；第二亮紋：$2.5$ 倍'}],
 tr:{init:{y:0},ctl:[{k:'y',n:'P 點離中央線的距離 $y$',min:0,max:15,step:.5,u:' mm'}],task:[
  {t:'任務一：$\\frac{L\\lambda}{a}$ 是 4.0 mm，把 P 點移到第二暗紋。',say:'單狹縫的暗紋在整數倍。',ok:s=>s.y===8,r:'$2×4.0=8.0$ mm。'},
  {t:'任務二：把 P 點移到第一亮紋。',say:'第一和第二暗紋的中間。',ok:s=>s.y===6,r:'$1.5×4.0=6.0$ mm，不是 4.0 mm。'}]},
 ck:{say:'中央亮紋是兩倍寬。',q:'波長 600 nm，屏幕在 2.0 m 外，中央亮紋寬 8.0 mm。縫寬是多少？',o:['0.15 mm','0.30 mm','0.60 mm'],a:1,h:['中央亮紋是 2 倍寬，先除以 2。','','先除以 2 一次就好。'],r:'$\\frac{L\\lambda}{a}=4.0$ mm，$a=\\frac{2.0×600×10^{-9}}{4.0×10^{-3}}$，等於 0.30 mm。'},
 draw({k,s}){const N=y=>{const v=y/4;return !v?'中央亮紋':v<1?'中央亮紋的範圍':v%1===0?'第 '+v+' 暗紋':v%.5===0?'第 '+(v-.5)+' 亮紋':'亮紋和暗紋之間'},S=(y,o=1)=>ST_(4,16,{y:o?y:null,z:1,ax:4,out:o?[['P 點在',N(y)],['離中央線',(y/4)+' 倍']]:[]});if(k==='try')return S(s.y);if(k==='guess'||k==='check')return fr(130,stripI('g2',44,46,16,mono(600,x=>sinc2(x/4)**.36))+dimI(xs(-4,16),32,xs(4,16),32)+T(180,22,'8.0 mm','bd'));return S(+k)}},
{id:'c3a',sec:'c3',s:'兩種條紋比較',title:'看到一組條紋，怎麼知道是單狹縫還是雙狹縫？',
 guess:{say:'屏幕上的條紋，中央亮紋寬 6 毫米，旁邊的各寬 3 毫米。',q:'這是哪一種裝置？',o:['雙狹縫','單狹縫'],a:1},
 cues:[
 {k:'.2,.2',d:10,t:'上面是雙狹縫，每一條一樣寬、一樣亮。下面是單狹縫，中央兩倍寬，而且最亮。',b:'放在一起看|H|**雙狹縫**：一樣寬、一樣亮<br>**單狹縫**：中央 **2 倍寬**、最亮'},
 {k:'.2,.2',d:12,t:'狹縫間距和縫寬相等時，單狹縫的暗紋，正好對到雙狹縫的亮紋。公式很像，亮暗卻相反。',b:'光程差 $\\lambda$、$2\\lambda$ 處：雙狹縫**亮**，單狹縫**暗**'},
 {k:'.2,.2',d:14,clr:1,t:'兩道光相差整數個波長，互相加強。一整條狹縫的上下緣相差整數個波長，剛好成對抵消。',b:'**兩道光**相差整數個波長：加強<br>**一整條狹縫**相差整數個波長：抵消'},
 {k:'.5,.1',d:9,t:'公式裡的 d 是兩條狹縫的間距，a 是一條狹縫的寬度，不要弄混。',b:'$d$：兩縫**間距**；$a$：縫**寬**'}],
 tr:{init:{d:.2,a:.4},ctl:[{k:'d',n:'雙狹縫的間距 $d$',min:.1,max:.5,step:.05,u:'',f:v=>v.toFixed(2)+' mm'},{k:'a',n:'單狹縫的縫寬 $a$',min:.1,max:.5,step:.05,u:'',f:v=>v.toFixed(2)+' mm'}],task:[
  {t:'任務一：讓單狹縫的暗紋，都對到雙狹縫的亮紋。',say:'讓兩個長度相等。',ok:s=>Math.abs(s.d-s.a)<.01,r:'$d=a$ 時，雙狹縫的**亮紋**位置，就是單狹縫的**暗紋**。'},
  {t:'任務二：讓雙狹縫的間距，是單狹縫其他亮紋寬度的一半。',say:'間距和 d 成反比。',ok:s=>Math.abs(s.d-2*s.a)<.01,r:'$d$ 是 $a$ 的 **2 倍**，條紋間距就是一半。'}]},
 ck:{say:'看中央亮紋的寬度。',q:'同一道雷射光、同樣的屏幕距離。單狹縫的其他亮紋寬 3.0 mm，雙狹縫的條紋間距 1.0 mm。$d$ 是 $a$ 的幾倍？',o:['$\\frac{1}{3}$ 倍','1 倍','3 倍'],a:2,h:['條紋愈窄，狹縫的長度愈大。','條紋寬度不同。',''],r:'條紋寬度和 $d$、$a$ 成**反比**，所以 $d$ 是 $a$ 的 3 倍。'},
 draw({k,s}){const S=(d,a,o=[0,1])=>so('versus',{d,a},o);if(k==='try')return S(s.d,s.a);if(k==='guess')return fr(110,stripI('g1',30,46,14,mono(630,x=>sinc2(x/3)**.36))+T(180,98,'屏幕上的條紋','sm'));if(k==='check')return S(.5,.15,[]);return S(...k.split(',').map(Number))}},
{id:'c4a',sec:'c4',s:'生活中的例子',title:'影子的正中央，為什麼會有亮點？',
 guess:{say:'雷射光照射一片小圓盤，後面的屏幕上有圓盤的影子。',q:'影子的正中央是亮還是暗？',o:['最暗','有一個亮點'],a:1},
 cues:[
 {k:'.8',d:11,t:'帕松原本想用這個預測，推翻波動說。實驗卻真的看到了亮點，現在稱為帕松亮點。',b:'影子中心的亮點|H|**帕松亮點**：支持波動說'},
 {k:'.8',d:10,t:'圓盤邊緣的每一點，到中心的距離都相同。繞過來的光步調一致，所以中心一直是亮的。',b:'邊緣到中心**等距離**：步調一致'},
 {k:'.8',d:12,clr:1,t:'肥皂泡和油膜的彩色，來自薄膜前後兩個表面的反射光互相干涉。光碟片的彩色，也是反射光的干涉。',b:'顏色從結構來|H|肥皂泡、油膜、光碟片：反射光的**干涉**'},
 {k:'.8',d:12,t:'站在牆角後面，聽得到聲音，卻看不到人。因為聲音的波長和牆角、門口接近，光的波長太短，繞射不明顯。',b:'聽得到，看不到|H|聲波波長**長**，容易繞射；可見光很**短**'}],
 tr:{init:{z:.8},ctl:[{k:'z',n:'圓盤到屏幕的距離',min:.2,max:2,step:.1,u:'',f:v=>v.toFixed(1)+' m'}],task:[
  {t:'任務一：讓中央的亮點變得最大。',say:'把屏幕移遠。',ok:s=>s.z>1.95,r:'屏幕愈遠，條紋**愈寬**，亮點也愈大。'},
  {t:'任務二：讓影子的輪廓最清楚。',say:'把屏幕移近。',ok:s=>s.z<.25,r:'屏幕很近時最像影子，但是中央的亮點**一直都在**。'}]},
 ck:{say:'分辨折射和光波的疊加。',q:'下列哪一種彩色，和干涉有關？',o:['彩虹','三稜鏡的光帶','水面上的油膜'],a:2,h:['彩虹是折射造成的色散。','這是折射造成的色散。',''],r:'油膜上下兩個表面的反射光**互相干涉**。'},
 draw({k,s}){const S=(z,o=[])=>so('poisson',{z},o);if(k==='try')return S(s.z,[1]);if(k==='guess')return fr(158,rayI(20,45,110,45,ORG,2.4)+rayI(20,75,110,75,ORG,2.4)+rayI(20,105,110,105,ORG,2.4)+rcI(120,45,6,60,'fill:#3a4256')+T(123,130,'小圓盤','sm')+rcI(300,14,8,122,'fill:#7d8aa3')+T(304,150,'屏幕','sm')+T(326,80,'？','bd'));if(k==='check')return fr(130,rcI(20,70,320,50,`fill:${WAT};opacity:.4`)+['#d92626','#d8b400','#2f9e44','#1c7ed6','#7b2fbf'].map((c,i)=>`<ellipse cx="180" cy="72" rx="${110-i*20}" ry="${22-i*4}" style="fill:${c};opacity:.5"/>`).join('')+T(180,40,'水面上的油膜','sm'));return S(+k)}}
);
const GO={"a1a":[[[0,1]],[[0,0]]],"b1a":[[[0,1]],[[0,3]]],"b2a":[[[0,3]],[[0,7]]],"b2b":[[[0,1]],[[0,1.5]]],"b3a":[[[0,500],[2,1.6]],[[0,400],[1,0.4],[2,1]]],"b3b":[[[0,6]],[[0,12]]],"b4a":[[[0,2],[1,0]],[[2,1]]],"b4b":[[[0,6]],[[0,12]]],"c1a":[[[0,0.08],[1,700]],[[0,0.12],[1,600]]],"c2a":[[[0,2]],[[0,2.5]]],"c2b":[[[0,8]],[[0,6]]],"c3a":[[[1,0.2]],[[0,0.4]]],"c4a":[[[0,2]],[[0,0.2]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'in',book:'index.html',secs:{"a1":{"no":"一","t":"微粒說與波動說","p":"4-1 光的波動說","hue":0},"b1":{"no":"一","t":"同調光","p":"4-2 光的干涉","hue":0},"b2":{"no":"二","t":"雙狹縫與光程差","p":"4-2 光的干涉","hue":0},"b3":{"no":"三","t":"條紋的位置與間距","p":"4-2 光的干涉","hue":0},"b4":{"no":"四","t":"改變條件時的條紋","p":"4-2 光的干涉","hue":0},"c1":{"no":"一","t":"單狹縫的繞射條紋","p":"4-3 光的繞射","hue":0},"c2":{"no":"二","t":"單狹縫的條紋位置","p":"4-3 光的繞射","hue":0},"c3":{"no":"三","t":"干涉與繞射的比較","p":"4-3 光的繞射","hue":0},"c4":{"no":"四","t":"生活中的干涉與繞射","p":"4-3 光的繞射","hue":0}},lessons:LS});
