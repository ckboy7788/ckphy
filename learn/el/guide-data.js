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
// 選修 IV 第 1 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-el.js）
// 下面這一段和 sims-tq.js 開頭相同（sims-nt.js 裡的沒有放到外面）
const HT={tq:1,F:"f",N:"f",T:"f",W:"f",f:"f","τ":"f",x:"x",r:"x",d:"x"},D2=PI/180;
const f1_=v=>(+v).toFixed(1);
const pa_=(d,st)=>`<path d="${d}" style="fill:none;${st}"/>`;
const B_=(x,y,r,c)=>ball(f1_(x),f1_(y),r,c);
const hd=(x,y,u,v,c,k=5.5)=>`<path d="M${f1_(x+u*k)} ${f1_(y+v*k)}L${f1_(x-u*k-v*k*.9)} ${f1_(y-v*k+u*k*.9)}L${f1_(x-u*k+v*k*.9)} ${f1_(y-v*k-u*k*.9)}z" style="fill:${c}"/>`;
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
const HB={F:'f',E:'a',V:'x',U:'x',v:'v',a:'a',K:'v'};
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
const la=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0,c:0,d:0,ph:0}};Object.assign(LV.s,ov);if(SIMS[key].step)SIMS[key].step(LV.s,Math.max(0,dt||0));return so(key,LV.s,pk,vb)};
const bl=(x,y,r=11,c='#d9604a',t='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${c};stroke:currentColor;stroke-width:1.3"/>`+(t?`<text x="${(+x).toFixed(1)}" y="${(+y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:13px">${t}</text>`:'');
// tk(標籤, dt)：這張圖播了幾秒，換圖就歸零
const tk=(tag,dt)=>{if(LV.k!=='tk'+tag)LV={k:'tk'+tag,s:{c:0}};LV.s.c+=dt||0;return LV.s.c};
// 靜電學的小工具：一排電荷 C＝[x, y, 正負, 名稱]；帶電棒靠近金屬球
const Q_=(h,C,more='')=>fr(h,more+C.map(([x,y,s,t,r=15])=>chg(x,y,s,r)+(t?T(x,y+r+18,t,'bd'):'')).join(''));
const ID_=(s,d,o=1)=>{const n=d<=1?4:d<=2?3:d<=3?2:1,X=236,R=46,rx=X-R-14-d*22;let g=rc_(rx-90,66,90,28,'fill:#5b6f8f;rx:8')+[0,1,2,3].map(i=>chg(rx-78+i*22,80,s,7)).join('')+T(rx-45,54,s>0?'帶正電的棒子':'帶負電的棒子','sm')+`<circle cx="${X}" cy="80" r="${R}" style="${metal}"/>`;
 for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.42;g+=chg(X-36*Math.cos(a),80+36*Math.sin(a),-s,6)+chg(X+36*Math.cos(a),80+36*Math.sin(a),s,6)}g+=T(X,85,'金屬球','sm');
 return fr(150,g+(o?A_(X,140,X-n*11,140,'f')+T(X+8,145,'金屬球受到的力','sm','start'):''),o?spn(['靠近棒子的一側',s>0?'負電荷':'正電荷'],['金屬球的總電量','0']):'')};
const BL_=(x,y,t,s=0)=>ln_(x,10,x,y-14,'stroke:currentColor;stroke-width:1.5')+chg(x,y,s,14)+T(x,y+34,t,'bd');
const dimh=(x1,x2,y,t,c='')=>arr((x1+x2)/2,y,x1,y,'dkl')+arr((x1+x2)/2,y,x2,y,'dkl')+(t?T((x1+x2)/2,y-7,t,c):'');
// 1-1 電荷與庫侖定律、1-2 電場與電力線、1-3 電位能與電位
LS.push(
{id:'a1a',sec:'a1',s:'電荷',title:'兩個金屬球碰一下，電會跑到哪裡？',
 guess:{say:'兩個相同的金屬球，一個帶正 6 奈庫，一個帶負 2 奈庫。碰一下再分開。',q:'每一球各帶多少電？',o:['+2 nC','+4 nC','+6 nC 和 −2 nC，不變'],a:0},
 cues:[
 {k:'a,6,-2',d:11,t:'平常質子和電子一樣多，物體是電中性。失去電子就帶正電，得到電子就帶負電。移動的只有電子。',b:'帶電就是電子的數目變了|H|失去電子：**正電**<br>得到電子：**負電**'},
 {k:'a,6,-2',d:10,t:'電子不能分割，所以物體的電量，一定是基本電荷的整數倍，稱為電荷量子化。',b:'兩個重要的性質|H|**量子化**：$q=ne$<br>$e=1.6×10^{-19}$ C'},
 {k:'b,6,-2',d:9,t:'電荷只會轉移，總電量不變，稱為電荷守恆。',b:'**守恆**：總電量不變'},
 {k:'b,6,-2',d:11,clr:1,t:'兩球完全相同，接觸以後各得總電量的一半。帶著正負號相加，再除以 2，就是正 2 奈庫。',b:'相同的金屬球接觸後，電量平分|H|$\\frac{6+(-2)}{2}=+2$ nC'}],
 tr:{init:{p:4,q:-2,m:0},ctl:[{k:'p',n:'甲球原來的電量',min:-8,max:8,step:2,u:'',f:v=>sgn(v,0)+' nC'},{k:'q',n:'乙球原來的電量',min:-8,max:8,step:2,u:'',f:v=>sgn(v,0)+' nC'},{k:'m',n:'狀態',min:0,max:1,step:1,u:'',f:v=>['接觸前','接觸後'][v]}],task:[
  {t:'任務一：讓接觸後的每一球都帶 +3 nC。',say:'總電量要是正 6 奈庫。',ok:s=>s.m===1&&s.p+s.q===6,r:'總電量 **+6 nC**，兩球平分，各是 +3 nC。'},
  {t:'任務二：甲原來帶 +8 nC，讓接觸後兩球都不帶電。',say:'總電量要是零。',ok:s=>s.m===1&&s.p===8&&s.q===-8,r:'乙要帶 **−8 nC**，相加剛好是零。'}]},
 ck:{say:'移動的是電子。',q:'甲球由 +6 nC 變成 +2 nC，是怎麼發生的？',o:['甲失去正電荷','甲得到電子','甲失去電子'],a:1,h:['質子固定在原子核裡。','','失去電子會更正。'],r:'質子不會移動，是**電子**由另一球移到甲球。'},
 draw({k,s}){const S=(m,p,q,o=[0,1])=>so('touch',{m,p,q},o);if(k==='try')return S(s.m?'b':'a',s.p,s.q);if(k==='guess')return S('a',6,-2,[]);if(k==='check')return S('b',6,-2,[]);const[m,p,q]=k.split(',');return S(m,+p,+q,m==='a'?[0]:[0,1])}},
{id:'a2a',sec:'a2',s:'靜電感應',title:'不帶電的東西，為什麼也會被吸引？',
 guess:{say:'帶負電的棒子，靠近一個不帶電的金屬球。',q:'金屬球會怎麼樣？',o:['被吸引','被排斥','沒有反應'],a:0},
 cues:[
 {k:'-1,2',d:10,t:'金屬裡有很多自由電子，稱為導體。棒子帶負電，把球上的電子推到遠的一側。',b:'電荷被拉到兩端|H|**導體**：有自由電子'},
 {k:'-1,2',d:10,t:'近的一側留下正電，遠的一側是負電。兩端出現相反的電荷，稱為靜電感應。',b:'**靜電感應**：兩端出現相反的電荷'},
 {k:'-1,0',d:11,t:'球的總電量還是零。但是異性電荷離得比較近，吸引力大於排斥力，所以一定被吸引。',b:'異性電荷**比較近**：一定被**吸引**'},
 {k:'1,1',d:11,clr:1,t:'換成帶正電的棒子，近的一側變成負電，還是被吸引。所以看到吸引，不能確定它帶電。看到排斥才能確定。',b:'由吸引和排斥判斷電性|H|要看到**排斥**，才能確定帶電'}],
 tr:{init:{s:0,d:3},ctl:[{k:'s',n:'棒子的電性',min:0,max:1,step:1,u:'',f:v=>['負電','正電'][v]},{k:'d',n:'棒子和球的距離',min:0,max:4,step:1,u:'',f:v=>['很近','近','中等','遠','很遠'][v]}],task:[
  {t:'任務一：讓靠近棒子的一側出現負電荷。',say:'電子要被吸引過來。',ok:s=>s.s===1,r:'棒子帶**正電**，自由電子被吸引到近的一側。'},
  {t:'任務二：讓吸引力最大。',say:'距離要最近。',ok:s=>s.d===0,r:'棒子愈近，移動的電子愈多，**吸引力愈大**。'}]},
 ck:{say:'排斥才能確定兩者都帶電。',q:'甲球帶正電。甲、乙互相吸引，可以確定乙帶負電嗎？',o:['可以','不行'],a:1,h:['不帶電的導體會不會被吸引？',''],r:'乙**帶負電，或者不帶電**，都會被吸引。'},
 draw({k,s}){if(k==='try')return ID_(s.s?1:-1,s.d);if(k==='guess')return fr(150,rc_(66,66,90,28,'fill:#5b6f8f;rx:8')+[0,1,2,3].map(i=>chg(78+i*22,80,-1,7)).join('')+`<circle cx="236" cy="80" r="46" style="${metal}"/>`+T(236,85,'不帶電','sm'));if(k==='check')return fr(140,BL_(140,80,'甲',1)+BL_(220,80,'乙',0)+A_(162,80,184,80,'f')+A_(198,80,176,80,'f'));const[a,d]=k.split(',').map(Number);return ID_(a,d)}},
{id:'a2b',sec:'a2',s:'感應起電',title:'沒有碰到帶電棒，金屬球也能帶電嗎？',
 guess:{say:'用帶負電的棒子靠近金屬球，不接觸，再用手碰一下金屬球。',q:'最後金屬球會帶什麼電？',o:['正電','負電','不帶電'],a:0},
 cues:[
 {k:'1',d:9,t:'第一步，帶負電的棒子靠近，電子被推到右側，左側剩下正電。',b:'感應起電|H|① 棒子**靠近**'},
 {k:'2',d:10,t:'第二步，用手接地。電子可以離得更遠，經過手流到地面。',b:'② 用手**接地**：電子流到地面'},
 {k:'3',d:9,t:'第三步，先移開手。電子回不來，球上只剩正電荷。',b:'③ 先**移開手**'},
 {k:'4',d:9,t:'第四步，再移走棒子。正電荷互相排斥，均勻分布在球的表面。',b:'④ 再**移走棒子**'},
 {k:'4',d:11,clr:1,t:'最後帶的電，和棒子相反。順序不能對調，如果先移走棒子，電子會從地面流回來。',b:'球的電性和棒子**相反**<br>要**先移開手**，再移走棒子'}],
 tr:{init:{n:1},ctl:[{k:'n',n:'步驟',min:1,max:4,step:1,u:'',f:v=>['1 棒子靠近','2 用手接地','3 移開手','4 移走棒子'][v-1]}],task:[
  {t:'任務一：讓電子流到地面。',say:'要有路讓電子離開。',ok:s=>s.n===2,r:'**接地**以後，被排斥的電子就流到地面。'},
  {t:'任務二：讓球上的正電荷均勻分布。',say:'手和棒子都要離開。',ok:s=>s.n===4,r:'沒有棒子吸引，正電荷互相**排斥**而均勻分布。'}]},
 ck:{say:'和棒子的電性相反。',q:'想用感應起電讓金屬球帶負電，要用什麼棒子？',o:['帶正電的棒子','帶負電的棒子'],a:0,h:['','球的電性會和棒子相反。'],r:'帶**正電**的棒子，會把電子由地面吸引到球上。'},
 draw({k,s}){const S=(n,o=[0])=>so('induce',{n:String(n)},o);if(k==='try')return S(s.n);if(k==='guess')return S(1,[]);if(k==='check')return fr(130,`<circle cx="180" cy="62" r="42" style="${metal}"/>`+[0,1,2,3,4,5].map(i=>chg(180+32*cn(i*60+30),62+32*sn(i*60+30),-1,7)).join('')+T(180,126,'帶負電的金屬球','sm'));return S(k)}},
{id:'a3a',sec:'a3',s:'庫侖定律',title:'電量不一樣大，誰受到的力比較大？',
 guess:{say:'甲的電量是乙的 2 倍，兩者互相排斥。',q:'誰受到的靜電力比較大？',o:['甲','乙','一樣大'],a:2},
 cues:[
 {k:'s,1,1,.2',d:10,t:'庫侖用扭秤量出來，靜電力和兩個電量的乘積成正比，和距離的平方成反比。',b:'和萬有引力長得很像|H|$$F=\\frac{kq_1q_2}{r^2}$$'},
 {k:'s,2,1,.2',d:10,t:'不論電量差多少，這兩個力都是作用力與反作用力，量值相等，方向相反。',b:'兩個力**量值相等、方向相反**'},
 {k:'s,1,1,.4',d:9,t:'距離變成 2 倍，力變成四分之一。',b:'距離 2 倍：力 $\\frac{1}{4}$ 倍'},
 {k:'d,1,1,.2',d:8,t:'同性相斥，異性相吸，方向都在兩個電荷的連線上。',b:'**同性相斥，異性相吸**'},
 {k:'s,1,1,.2',d:11,clr:1,t:'庫侖常數很大，大約 9 乘以 10 的 9 次方。所以在原子裡，靜電力比萬有引力大得多。',b:'<div class="qty"><div class="sym">$k$</div><div><p class="qn"><b>庫侖常數</b><span>單位：N·m²/C²</span></p><p>大小約為 $9.0\\times 10^9$。</p></div></div>'}],
 tr:{init:{p:1,q:1,r:.2},ctl:[{k:'p',n:'甲的電量 $q_1$',min:1,max:2,step:.5,u:'',f:v=>v.toFixed(1)+' μC'},{k:'q',n:'乙的電量 $q_2$',min:1,max:2,step:.5,u:'',f:v=>v.toFixed(1)+' μC'},{k:'r',n:'距離 $r$',min:.2,max:.4,step:.05,u:'',f:v=>v.toFixed(2)+' m'}],task:[
  {t:'任務一：電量不變，讓靜電力變成原來的四分之一。',say:'距離要變成 2 倍。',ok:s=>s.p===1&&s.q===1&&s.r>.39,r:'距離由 0.20 m 變成 **0.40 m**，是 2 倍，力就是 $\\frac{1}{4}$ 倍。'},
  {t:'任務二：讓靜電力最大。',say:'電量都最大，距離最近。',ok:s=>s.p===2&&s.q===2&&s.r<.21,r:'兩個電量都 2 倍，力是原來的 **4 倍**。'}]},
 ck:{say:'先求接觸後的電量。',q:'相同的金屬球帶 $+5Q$ 和 $-Q$，力的量值是 $F$。接觸後放回原處，力變成多少？',o:['$\\frac{4}{5}F$，排斥','$\\frac{4}{5}F$，吸引','$\\frac{9}{5}F$，排斥'],a:0,h:['','接觸後兩球電性相同。','要帶正負號相加再平分。'],r:'接觸後各是 $+2Q$，$\\frac{2×2}{5×1}=\\frac{4}{5}$，變成**排斥**。'},
 draw({k,s}){const S=(m,p,q,r,o=[0])=>so('coul',{m,p,q,r},o);if(k==='try')return S('s',s.p,s.q,s.r);if(k==='guess')return Q_(110,[[120,46,1,'甲 +2Q',22],[240,46,1,'乙 +Q',15]]);if(k==='check')return Q_(110,[[120,46,1,'+5Q',22],[240,46,-1,'−Q',15]]);const a=k.split(',');return S(a[0],+a[1],+a[2],+a[3])}},
{id:'a4a',sec:'a4',s:'力的疊加',title:'三個電荷在一起，力要怎麼算？',
 guess:{say:'電荷 q 的右邊和上方，各有一個電荷。',q:'q 受到的力怎麼求？',o:['兩個力的量值直接相加','每個力分別求出，再作向量相加','只算比較近的那一個'],a:1},
 cues:[
 {k:'3,-2',d:10,t:'每一對電荷之間的力，都照庫侖定律計算，不受其他電荷影響。',b:'一個一個算，再作向量相加|H|每一對**分別計算**'},
 {k:'3,-2',d:10,t:'右邊的正電荷把 q 往左推，上方的負電荷把 q 往上拉。先畫出每一個力的方向。',b:'先畫出**每一個力**的方向'},
 {k:'3,-2',d:9,t:'最後把所有的力作向量和，橘色虛線就是合力。',b:'$$\\vec{F}=\\vec{F_1}+\\vec{F_2}+\\cdots$$'},
 {k:'L',d:12,clr:1,t:'要找合力為零的位置，先看方向。兩個電荷電性相同，位置在兩者之間，靠近電量小的。電性相反，就在外側。',b:'合力為零的位置|H|電性相同：在**之間**，靠近電量小的<br>電性相反：在**外側**，靠近電量小的'}],
 tr:{init:{x:3,y:-2},ctl:[{k:'x',n:'右邊的電荷',min:-3,max:3,step:1,u:'',f:v=>qQ(v)},{k:'y',n:'上方的電荷',min:-3,max:3,step:1,u:'',f:v=>qQ(v)}],task:[
  {t:'任務一：讓 q 受到的合力指向左下方。',say:'兩個電荷都要排斥它。',ok:s=>s.x>0&&s.y>0,r:'兩個都是**正電荷**，一個往左推，一個往下推。'},
  {t:'任務二：讓合力是 3 份，水平向右。',say:'上方不能有電荷，右邊的要吸引它。',ok:s=>s.x===-3&&s.y===0,r:'右邊的電荷是 **−3Q**，把 q 往右吸引。'}]},
 ck:{say:'電性相同，先看兩者之間。',q:'$+4Q$ 在 $x=0$，$+Q$ 在 $x=3a$。第三個電荷放在哪裡，合力是零？',o:['$x=a$','$x=2a$','$x=6a$'],a:1,h:['要靠近電量小的。','','電性相同，不會在外側。'],r:'$\\frac{4}{(2a)^2}=\\frac{1}{a^2}$，兩個力剛好抵消。'},
 draw({k,s}){const S=(x,y,o=[2])=>so('super',{x,y},o);if(k==='try')return S(s.x,s.y,[0,1,2]);if(k==='guess')return Q_(170,[[110,130,1,'q',11],[230,130,1,'',15],[110,34,-1,'',15]]);const AX=(a,b,m)=>Q_(120,[[60,50,1,a,20],[300,50,1,b,13]],seg2(20,50,340,50,'gl thin dash')+(m?ball(220,50,5,'dkf')+T(220,36,'合力為零','sm'):''));if(k==='L')return AX('+4Q','+Q',1);if(k==='check')return AX('+4Q','+Q',0);return S(...k.split(',').map(Number))}},
{id:'b1a',sec:'b1',s:'電場',title:'電荷沒有接觸，怎麼隔空施力？',
 guess:{say:'空間中某一點，放 1 微庫的電荷，受到向右的力。改放 2 微庫。',q:'這一點的電場會怎麼變？',o:['變成 2 倍','變成一半','不變'],a:2},
 cues:[
 {k:'0',d:10,t:'法拉第認為，電荷會在周圍的空間建立電場。其他電荷放進來，就會受到作用。',b:'電荷改變了周圍的空間|H|電荷在周圍建立**電場**'},
 {k:'2',d:11,t:'放一個電荷 q 進去，量出它受到的力，再除以 q，就是電場。方向是正電荷受力的方向。',b:'<div class="qty"><div class="sym">$\\vec{E}$</div><div><p class="qn"><b>電場</b><span>單位：N/C</span></p><p>每單位正電荷所受的靜電力，是向量。方向是**正電荷受力的方向**。</p></div></div>$$\\vec{E}=\\frac{\\vec{F}}{q}$$'},
 {k:'4',d:10,t:'電量變成 2 倍，力也變成 2 倍，比值不變。電場和放進去的 q 沒有關係。',b:'電場和放入的 $q$ **無關**'},
 {k:'-2',d:9,t:'放負電荷，受力方向就和電場相反。',b:'$$\\vec{F}=q\\vec{E}$$正電荷**同向**，負電荷**反向**'},
 {k:'0',d:7,clr:1,t:'就算沒有放電荷，電場仍然存在。',b:'沒有放 $q$，電場**仍然存在**'}],
 tr:{init:{q:1},ctl:[{k:'q',n:'放入的電荷 $q$',min:-4,max:4,step:1,u:'',f:v=>sgn(v,0)+' μC'}],task:[
  {t:'任務一：讓靜電力向左。',say:'電場向右，什麼電荷受力相反？',ok:s=>s.q<0,r:'**負電荷**的受力方向和電場相反。'},
  {t:'任務二：讓靜電力向右，量值是 $16×10^{-3}$ N。',say:'電場是 4 乘以 10 的 3 次方。',ok:s=>s.q===4,r:'$4.0×10^{-6}×4.0×10^3=16×10^{-3}$ N。'}]},
 ck:{say:'負電荷的受力和電場相反。',q:'放 $-2.0$ μC 的電荷，受到 $8.0×10^{-3}$ N 向右的力。電場是多少？',o:['$4.0×10^3$ N/C，向右','$4.0×10^3$ N/C，向左','$1.6×10^{-8}$ N/C，向左'],a:1,h:['負電荷的方向要相反。','','電場是力除以電量。'],r:'$\\frac{8.0×10^{-3}}{2.0×10^{-6}}=4.0×10^3$ N/C，方向**向左**。'},
 draw({k,s}){const S=(q,o=[0,1])=>so('efield',{q},o);if(k==='try')return S(s.q);if(k==='guess')return S(1,[]);if(k==='check')return Q_(110,[[160,46,-1,'−2.0 μC']],A_(176,46,250,46,'f')+T(262,52,'8.0×10⁻³ N','cf','start'));return S(+k)}},
{id:'b2a',sec:'b2',s:'點電荷的電場',title:'哪裡放了電荷，也不會受力？',
 guess:{say:'兩個相同的正電荷，相隔一段距離。',q:'哪一點的電場是零？',o:['連線的中點','電荷的旁邊','到處都不是零'],a:0},
 cues:[
 {k:'d,-0.4,0.8',d:10,t:'點電荷的電場，和電量成正比，和距離的平方成反比。',b:'由庫侖定律得到|H|$$E=\\frac{kQ}{r^2}$$'},
 {k:'d,-0.4,0.8',d:9,t:'正電荷的電場向外，負電荷的電場向內。',b:'正電荷：**向外**<br>負電荷：**向內**'},
 {k:'d,0,0.8',d:10,t:'有好幾個電荷時，先畫出每一個電荷的電場，再作向量相加。粗虛線就是合電場。',b:'好幾個電荷的電場|H|作**向量**相加'},
 {k:'s,0,0',d:9,t:'兩個相同的正電荷，在連線的中點，兩個電場剛好抵消，是零。',b:'同性中點：互相**抵消**，是零'},
 {k:'d,0,0',d:9,clr:1,t:'換成一正一負，中點的兩個電場方向相同，變成 2 倍。',b:'異性中點：方向相同，**2 倍**'}],
 tr:{init:{m:0,x:.6,y:.4},ctl:[{k:'m',n:'兩個電荷',min:0,max:1,step:1,u:'',f:v=>['+q 和 −q','+q 和 +q'][v]},{k:'x',n:'P 點的 $x$',min:-1.6,max:1.6,step:.2,u:'',f:v=>sgn(v,1)+' a'},{k:'y',n:'P 點的 $y$',min:-.8,max:.8,step:.2,u:'',f:v=>sgn(v,1)+' a'}],task:[
  {t:'任務一：找出合電場是零的位置。',say:'兩個電荷要同性，P 點在中點。',ok:s=>s.m===1&&Math.abs(s.x)<.05&&Math.abs(s.y)<.05,r:'同性電荷的**中點**，兩個電場量值相等、方向相反。'},
  {t:'任務二：P 點留在中點，讓合電場變成 2 份。',say:'把其中一個換成負電荷。',ok:s=>s.m===0&&Math.abs(s.x)<.05&&Math.abs(s.y)<.05,r:'兩個電場都由 $+q$ 指向 $-q$，**直接相加**。'}]},
 ck:{say:'和距離的平方成反比。',q:'距離點電荷 $r$ 處，電場是 $E$。距離 $3r$ 處的電場是多少？',o:['$\\frac{1}{3}E$','$\\frac{1}{6}E$','$\\frac{1}{9}E$'],a:2,h:['是距離的平方。','是平方，不是乘以 2。',''],r:'距離 3 倍，電場是 $\\frac{1}{3^2}=\\frac{1}{9}$ 倍。'},
 draw({k,s}){const S=(m,x,y,o=[2])=>so('field2',{m,x,y},o);if(k==='try')return S(s.m?'s':'d',s.x,s.y);if(k==='guess')return Q_(110,[[110,46,1,'+q'],[250,46,1,'+q']]);if(k==='check')return fr(110,chg(50,50,1,15)+ball(120,50,4,'dkf')+ball(260,50,4,'dkf')+T(120,36,'E','bd')+T(260,36,'？','bd')+dimh(50,120,82,'r','bd')+dimh(50,260,104,'3r','bd'));const[m,x,y]=k.split(',');return S(m,+x,+y)}},
{id:'b3a',sec:'b3',s:'電力線',title:'看不見的電場，怎麼畫出來？',
 guess:{say:'用線條畫出電場，箭頭代表電場的方向。',q:'線比較密的地方，代表什麼？',o:['電場比較強','電場比較弱','電荷跑得比較快'],a:0},
 cues:[
 {k:'1',d:10,t:'電力線由正電荷出發，到負電荷結束，或是延伸到無窮遠處，不會形成封閉曲線。',b:'用線條表示電場|H|由**正**電荷出發，到**負**電荷結束'},
 {k:'2',d:9,t:'線上某一點的切線方向，就是電場的方向。線愈密，電場愈強。',b:'切線：電場的**方向**<br>愈密：電場**愈強**'},
 {k:'3',d:10,t:'兩個同性電荷，正中央沒有電力線通過，電場是零。任何兩條電力線都不會相交。',b:'任何兩條**不會相交**'},
 {k:'4',d:9,t:'線的條數和電量成正比。正 4 q 出發的線，只有四分之一進入負 q。',b:'條數和**電量**成正比'},
 {k:'2',d:9,clr:1,t:'注意，電力線不是電荷運動的軌跡。它只告訴你受力的方向。',b:'電力線**不是**運動的軌跡'}],
 tr:{init:{m:1},ctl:[{k:'m',n:'電荷的組合',min:1,max:4,step:1,u:'',f:v=>['單一正電荷','等量異性','等量同性','+4q 和 −q'][v-1]}],task:[
  {t:'任務一：找出正中央電場是零的組合。',say:'中央沒有電力線通過。',ok:s=>s.m===3,r:'**等量同性**電荷，中點的電場互相抵消。'},
  {t:'任務二：找出兩個電量不相等的組合。',say:'出發的線，比進入的線多。',ok:s=>s.m===4,r:'只有四分之一的線進入 $-q$，其餘延伸到**無窮遠處**。'}]},
 ck:{say:'條數和電量成正比。',q:'甲發出 24 條電力線，8 條進入乙。甲帶 +6 μC，乙帶多少電？',o:['−2 μC','+2 μC','−8 μC'],a:0,h:['','線進入的是負電荷。','用比例計算。'],r:'$\\frac{8}{24}×6=2$，線**進入**乙，所以是 −2 μC。'},
 draw({k,s}){const S=(m,o=[0])=>so('lines',{m:String(m)},o);if(k==='try')return S(s.m);if(k==='guess')return S(2,[]);if(k==='check')return S(4,[]);return S(k)}},
{id:'b4a',sec:'b4',s:'導體的電場',title:'打雷時，為什麼留在車子裡比較安全？',
 guess:{say:'把一塊金屬放進電場裡。',q:'金屬內部的電場最後會變成多少？',o:['和外面一樣','零','比外面大'],a:1},
 cues:[
 {k:'20',d:10,t:'自由電子受到力，往左邊移動，堆積在左側，右側留下正電荷。',b:'導體內部的電場是零|H|自由電子移動，兩側出現**感應電荷**'},
 {k:'60',d:9,t:'感應電荷建立反方向的電場，抵消一部分外加的電場。',b:'感應電荷的電場和外加的**相反**'},
 {k:'100',d:10,t:'直到內部的電場完全抵消，電子才停止移動，稱為靜電平衡。這只需要極短的時間。',b:'完全抵消：**靜電平衡**'},
 {k:'100',d:11,clr:1,t:'達到平衡時，內部電場是零，多餘的電荷都在表面，表面外側的電場和表面垂直。',b:'內部電場**零**，電荷在**表面**<br>表面的電場和表面**垂直**'},
 {k:'100',d:11,t:'中空的導體也一樣，外面的電場進不去，稱為靜電屏蔽。所以打雷時，留在車子裡比較安全。',b:'靜電屏蔽|H|外面的電場**進不去**'}],
 tr:{init:{p:20},ctl:[{k:'p',n:'感應電荷累積的程度',min:0,max:100,step:10,u:' %'}],task:[
  {t:'任務一：讓金屬內的合電場剩下 40 %。',say:'感應電荷要抵消 60 趴。',ok:s=>s.p===60,r:'內部還有電場，電子**繼續移動**。'},
  {t:'任務二：讓電子停止移動。',say:'內部的電場要變成零。',ok:s=>s.p===100,r:'感應電荷剛好抵消外加電場，達到**靜電平衡**。'}]},
 ck:{say:'電荷都在表面。',q:'帶電的實心金屬球，球內的電場是多少？',o:['0','$\\frac{kQ}{R^2}$','愈靠近球心愈大'],a:0,h:['','這是表面外側的電場。','靜電平衡時內部是多少？'],r:'球內是 **0**。球外像電荷集中在球心，$E=\\frac{kQ}{r^2}$。'},
 draw({k,s}){const S=(p,o=[0,1])=>so('cond',{p},o);if(k==='try')return S(s.p);if(k==='guess')return S(0,[]);if(k==='check')return fr(130,`<circle cx="180" cy="64" r="50" style="${metal}"/>`+[0,1,2,3,4,5,6,7].map(i=>chg(180+42*cn(i*45),64+42*sn(i*45),1,6)).join('')+T(180,70,'？','bd'));return S(+k)}},
{id:'b5a',sec:'b5',s:'均勻電場',title:'兩塊金屬板之間，哪裡的力最大？',
 guess:{say:'兩塊平行的金屬板，帶等量異性電。把電荷放在兩板之間。',q:'放在哪裡受到的力最大？',o:['靠近正極板','正中間','每個位置都一樣'],a:2},
 cues:[
 {k:'p',d:10,t:'一塊很大的帶正電平板，電力線互相平行，電場不隨距離改變，兩側方向相反。',b:'兩塊帶異性電的平板|H|一塊大平板：電場**不隨距離改變**'},
 {k:'n',d:8,t:'帶負電的平板也是一樣，只是電場都指向平板。',b:'負電板：指向平板'},
 {k:'b',d:10,t:'兩塊放在一起。兩板之間，兩個電場方向相同。兩板外側，方向相反。',b:'兩板之間：**同方向**<br>兩板外側：**反方向**'},
 {k:'s',d:12,clr:1,t:'疊加以後，外側完全抵消，只有兩板之間有電場，而且處處相同，稱為均勻電場，由正極板指向負極板。',b:'**均勻電場**：由正極板指向負極板'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'畫出哪些電場',min:0,max:3,step:1,u:'',f:v=>['只有正電板','只有負電板','兩塊一起畫','合電場'][v]}],task:[
  {t:'任務一：看單獨的負電板，兩側的電場都指向它。',say:'只留下負電板。',ok:s=>s.m===1,r:'每一處的電場都是 $E_0$，方向**指向**負電板。'},
  {t:'任務二：讓兩板外側的電場變成零。',say:'把兩個電場疊加起來。',ok:s=>s.m===3,r:'外側互相抵消，兩板之間是 **$2E_0$**。'}]},
 ck:{say:'靜電力要向上。',q:'帶負電的油滴，在水平的平行板之間靜止不動。電場的方向是什麼？',o:['向上','向下'],a:1,h:['負電荷的受力和電場相反。',''],r:'靜電力**向上**才能和重力平衡，油滴帶負電，所以電場**向下**。'},
 draw({k,s}){const S=(m,o=[0,1])=>so('plates',{m},o);if(k==='try')return S('pnbs'[s.m]);if(k==='guess')return fr(150,rc_(110,16,9,120,`fill:${POS}`)+rc_(250,16,9,120,`fill:${NEG}`)+[134,184,234].map(x=>chg(x,76,1,8)).join(''));if(k==='check')return fr(140,rc_(70,14,220,9,'fill:#7d8aa3')+rc_(70,118,220,9,'fill:#7d8aa3')+chg(180,70,-1,9)+A_(180,60,180,30,'f')+A_(180,80,180,110,'f')+T(196,44,'靜電力','cf','start')+T(196,104,'重力','cf','start'));return S(k)}},
{id:'b6a',sec:'b6',s:'電場中的運動',title:'電子飛過平行板，會走什麼路線？',
 guess:{say:'電子水平射入兩板之間，電場是固定的。',q:'它的軌跡是什麼形狀？',o:['直線','拋物線','圓弧'],a:1},
 cues:[
 {k:'e,2.5,8',d:10,t:'均勻電場裡，受力固定，加速度也固定，等於 q E 除以 m。',b:'和水平拋射一樣|H|$$a=\\frac{qE}{m}$$'},
 {k:'e,2.5,8',d:10,t:'沿著初速的方向是等速，沿著電場的方向是等加速，所以軌跡是拋物線，和水平拋射一樣。',b:'初速方向：**等速**<br>電場方向：**等加速**'},
 {k:'e,2,8',d:11,t:'先用板長除以初速，求出通過的時間。再用二分之一 a t 平方，求出偏移量。',b:'$t=\\frac{L}{v_0}$，$y=\\frac{1}{2}at^2$'},
 {k:'p,2.5,8',d:9,t:'帶正電的粒子，偏向負極板。電子則偏向正極板。',b:'正電荷偏向**負極板**<br>電子偏向**正極板**'},
 {k:'e,2.5,8',d:9,clr:1,t:'電子的質量很小，靜電力比重力大得多，所以忽略重力。',b:'電子、質子：**忽略重力**'}],
 tr:{init:{m:0,v:2.5,E:8},ctl:[{k:'m',n:'粒子',min:0,max:1,step:1,u:'',f:v=>['電子（負）','正子（正）'][v]},{k:'v',n:'初速 $v_0$',min:1.5,max:3,step:.25,u:'',f:v=>v.toFixed(2)+'×10⁷ m/s'},{k:'E',n:'電場 $E$',min:0,max:30,step:2,u:'×10³ N/C'}],task:[
  {t:'任務一：讓粒子偏向負極板。',say:'要換成帶正電的粒子。',ok:s=>s.m===1&&s.E>0,r:'**正電荷**的受力和電場同方向，偏向負極板。'},
  {t:'任務二：讓粒子打到極板。',say:'初速小一點，電場強一點。',ok:s=>.5*1.76e14*s.E*(.06/(s.v*1e7))**2>.02,r:'時間變長、加速度變大，**偏移量**就變大。'}]},
 ck:{say:'時間和初速成反比，偏移量和時間的平方成正比。',q:'電子的初速變成 2 倍，離開平行板時的偏移量變成幾倍？',o:['$\\frac{1}{2}$ 倍','$\\frac{1}{4}$ 倍','2 倍'],a:1,h:['偏移量和時間的平方成正比。','','時間變短，偏移應該變小。'],r:'時間變成 $\\frac{1}{2}$，$y=\\frac{1}{2}at^2$ 變成 **$\\frac{1}{4}$ 倍**。'},
 draw({k,s,dt}){const S=(m,v,E,o=[0,1])=>la('deflect',k,{m,v,E},dt,o);if(k==='try')return S(s.m?'p':'e',s.v,s.E);if(k==='guess')return S('e',2.5,0,[]);if(k==='check')return S('e',2.5,8,[]);const[m,v,E]=k.split(',');return S(m,+v,+E)}},
{id:'c1a',sec:'c1',s:'電位能',title:'電荷放手以後，會往哪邊跑？',
 guess:{say:'兩個電荷相距一段距離，由靜止釋放。',q:'電位能會怎麼變？',o:['一定減少','一定增加','同性減少，異性增加'],a:0},
 cues:[
 {k:'s,1.2',d:11,t:'靜電力作的功，和路徑無關，是保守力。所以可以定義電位能，習慣上取無窮遠處是零。',b:'靜電力也是保守力|H|<div class="qty"><div class="sym">$U$</div><div><p class="qn"><b>電位能</b><span>單位：J</span></p><p>電荷因為受到靜電力而具有的位能。習慣上取**相距無窮遠時為零**。</p></div></div>'},
 {k:'s,1.2',d:9,t:'兩個點電荷的電位能，等於 k 大 Q 小 q 除以 r。電量要帶正負號代入。',b:'$$U=\\frac{kQq}{r}$$電量**帶正負號**'},
 {k:'s,2.4',d:9,t:'電性相同，電位能是正的。放手以後互相遠離，電位能減少。',b:'同性：$U$ 是**正**的，遠離時減少'},
 {k:'d,1.2',d:9,t:'電性相反，電位能是負的。放手以後互相靠近，電位能也減少。',b:'異性：$U$ 是**負**的，靠近時減少'},
 {k:'d,1.2',d:11,clr:1,t:'只有靜電力作功時，動能加電位能不變。緩慢移動電荷時，外力作的功等於電位能的增加量。',b:'作功與能量|H|$$K_1+U_1=K_2+U_2$$'}],
 tr:{init:{m:0,r:1.2},ctl:[{k:'m',n:'兩個電荷',min:0,max:1,step:1,u:'',f:v=>['電性相同','電性相反'][v]},{k:'r',n:'距離 $r$',min:.6,max:3.6,step:.2,u:'',f:v=>v.toFixed(1)+' a'}],task:[
  {t:'任務一：電性相同，讓電位能是 0.50 份。',say:'1 除以距離等於 0.5。',ok:s=>s.m===0&&Math.abs(s.r-2)<.05,r:'電位能和**距離**成反比，不是和平方成反比。'},
  {t:'任務二：讓電位能最低。',say:'要負的，而且距離最近。',ok:s=>s.m===1&&s.r<.65,r:'異性電荷愈靠近，電位能愈**負**，也就是愈低。'}]},
 ck:{say:'距離變成 2 倍，電位能變成一半。',q:'$+Q$ 固定，$+q$ 由相距 $r$ 處靜止釋放，到 $2r$ 處時，動能是多少？',o:['$\\frac{kQq}{r}$','$\\frac{kQq}{2r}$','$\\frac{kQq}{4r}$'],a:1,h:['在 $2r$ 處還有電位能。','','電位能和距離成反比，不是平方。'],r:'$\\frac{kQq}{r}-\\frac{kQq}{2r}=\\frac{kQq}{2r}$，減少的電位能變成**動能**。'},
 draw({k,s}){const S=(m,r,o=[0])=>so('pe',{m,r},o);if(k==='try')return S(s.m?'d':'s',s.r);if(k==='guess')return Q_(170,[[110,30,1,'',13],[250,30,1,'同性',13],[110,110,1,'',13],[250,110,-1,'異性',13]]);if(k==='check')return fr(110,chg(50,40,1,15)+chg(150,40,1,11)+`<g style="opacity:.5">${chg(250,40,1,11)}</g>`+dimh(50,150,72,'r','bd')+dimh(50,250,98,'2r','bd'));const[m,r]=k.split(',');return S(m,+r)}},
{id:'c2a',sec:'c2',s:'電位',title:'電場是零的地方，電位也是零嗎？',
 guess:{say:'兩個相同的正電荷，連線中點的電場是零。',q:'中點的電位也是零嗎？',o:['是','不是'],a:1},
 cues:[
 {k:'d,-0.5',d:9,t:'每單位正電荷具有的電位能，稱為電位，單位是伏特。',b:'每單位電荷的電位能|H|<div class="qty"><div class="sym">$V$</div><div><p class="qn"><b>電位</b><span>單位：V（伏特）＝J/C</span></p><p>每單位正電荷具有的電位能，$V=\\frac{U}{q}$，是純量，有正有負。</p></div></div>$$V=\\frac{U}{q}$$'},
 {k:'d,-0.5',d:11,t:'點電荷的電位，等於 k 大 Q 除以 r，要帶正負號。正電荷附近像山峰，負電荷附近像深谷。',b:'$$V=\\frac{kQ}{r}$$$Q$ **帶正負號**'},
 {k:'d,0.5',d:9,t:'電位沒有方向，有好幾個電荷時，把有正負的數字直接相加就好。',b:'好幾個電荷：**直接相加**，不管方向'},
 {k:'s,0',d:10,t:'兩個正電荷的中點，兩個電場互相抵消，但是兩個電位都是正的，相加不是零。',b:'電位和電場不能互相推論|H|同性中點：電場零，電位**不是零**'},
 {k:'d,0',d:9,clr:1,t:'一正一負的中點剛好相反。電位是零，電場卻不是零。',b:'異性中點：電位零，電場**不是零**'}],
 tr:{init:{m:0,x:.5},ctl:[{k:'m',n:'兩個電荷',min:0,max:1,step:1,u:'',f:v=>['+q 和 −q','+q 和 +q'][v]},{k:'x',n:'P 點的 $x$ 坐標',min:-1.7,max:1.7,step:.1,u:'',f:v=>sgn(v,1)+' a'}],task:[
  {t:'任務一：找出電位是零，電場不是零的位置。',say:'一正一負，剛好抵消的地方。',ok:s=>s.m===0&&Math.abs(s.x)<.05,r:'電位 $\\frac{kq}{a}-\\frac{kq}{a}=0$，但是兩個電場**同方向**。'},
  {t:'任務二：找出電場是零，電位不是零的位置。',say:'換成兩個正電荷。',ok:s=>s.m===1&&Math.abs(s.x)<.05,r:'電場互相抵消，電位是 $\\frac{2kq}{a}$。'}]},
 ck:{say:'電位直接相加。',q:'正方形四個頂點的電荷是 $+q$、$+q$、$-q$、$-q$。中心的電位是多少？',o:['0','不是零，要看怎麼排列'],a:0,h:['','到中心的距離都相同，方向不影響電位。'],r:'距離都相同，$q+q-q-q=0$，電位是 **0**，和排列無關。'},
 draw({k,s}){const S=(m,x,o=[0,1])=>so('vhill',{m,x},o);if(k==='try')return S(s.m?'s':'d',s.x);if(k==='guess')return Q_(110,[[110,46,1,'+q'],[250,46,1,'+q']],ball(180,46,4,'dkf')+T(180,32,'中點','sm'));if(k==='check')return fr(170,`<rect x="120" y="24" width="120" height="120" style="fill:none;stroke:currentColor;stroke-width:1.5;stroke-dasharray:5 4"/>`+chg(120,24,1,13)+chg(240,24,1,13)+chg(120,144,-1,13)+chg(240,144,-1,13)+ball(180,84,4,'dkf')+T(180,72,'？','bd'));const[m,x]=k.split(',');return S(m,+x)}},
{id:'c3a',sec:'c3',s:'等位線',title:'電場也有等高線嗎？',
 guess:{say:'把電位相同的點連起來，就是等位線。',q:'等位線和電力線的夾角是多少？',o:['處處垂直','處處平行','不一定'],a:0},
 cues:[
 {k:'1',d:10,t:'地圖上，高度相同的點連成等高線。電位相同的點，連成等位線，在空間中就是等位面。',b:'電場的等高線|H|電位相同的點：**等位線**'},
 {k:'1',d:9,t:'沿著等位線移動電荷，電位能不變，靜電力不作功。',b:'沿等位線移動：靜電力**不作功**'},
 {k:'2',d:9,t:'所以電場沒有沿著等位線的分量，等位線和電力線處處垂直。',b:'等位線和電力線**垂直**'},
 {k:'3',d:9,t:'沿著電力線的方向，電位愈來愈低。',b:'沿電力線方向：電位**愈來愈低**'},
 {k:'4',d:10,clr:1,t:'等位線愈密，電場愈強。平行板之間的間隔都相同，表示電場處處一樣大。',b:'等位線**愈密**，電場**愈強**'}],
 tr:{init:{m:1},ctl:[{k:'m',n:'電荷的組合',min:1,max:4,step:1,u:'',f:v=>['單一正電荷','等量異性','等量同性','平行板'][v-1]}],task:[
  {t:'任務一：找出電場處處相同的組合。',say:'等位線的間隔都一樣。',ok:s=>s.m===4,r:'**平行板**之間，等位線平行，而且間隔相同。'},
  {t:'任務二：找出正中央有一條直線，電位是零的組合。',say:'到正、負電荷的距離相等。',ok:s=>s.m===2,r:'**等量異性**電荷的中垂線上，電位都是零。'}]},
 ck:{say:'電子帶負電。',q:'電子由靜止釋放，會往電位高還是低的地方跑？',o:['電位高的地方','電位低的地方'],a:0,h:['','電子的電位能 $U=qV$，$q$ 是負的。'],r:'電子帶負電，電位**愈高**，電位能**愈低**。'},
 draw({k,s}){const S=(m,o=[0])=>so('equi',{m:String(m)},o);if(k==='try')return S(s.m);if(k==='guess')return S(1,[]);if(k==='check')return S(4,[]);return S(k)}},
{id:'c4a',sec:'c4',s:'電位差',title:'電壓一樣，兩塊板靠近一點會怎樣？',
 guess:{say:'平行板接上固定的電壓，把兩塊板靠近一些。',q:'板間的電場會怎麼變？',o:['變強','變弱','不變'],a:0},
 cues:[
 {k:'100,8,50',d:9,t:'兩點電位的差，稱為電位差，也就是電壓。',b:'電場等於電位差除以距離|H|<div class="qty"><div class="sym">$\\Delta V$</div><div><p class="qn"><b>電位差（電壓）</b><span>單位：V</span></p><p>兩點電位的差。電荷 $q$ 通過電位差 $\\Delta V$，電位能改變 $q\\Delta V$。</p></div></div>'},
 {k:'100,8,100',d:11,t:'把正電荷由負極板移到正極板，作功是力乘以距離，q E d，也等於 q 乘以電位差。',b:'$qEd=q\\Delta V$'},
 {k:'100,8,50',d:9,t:'所以電場等於電位差除以距離，單位也可以寫成伏特每公尺。',b:'$$E=\\frac{\\Delta V}{d}$$N/C 和 V/m **相同**'},
 {k:'100,4,50',d:8,t:'電壓不變，兩板愈近，電場愈強。',b:'$d$ 變小：電場**變強**'},
 {k:'100,8,50',d:10,clr:1,t:'電場均勻，所以電位隨高度等量增加。在正中央，電位剛好是一半。',b:'正中央：電位是**一半**'}],
 tr:{init:{V:120,d:8,p:50},ctl:[{k:'V',n:'兩板的電位差 $\\Delta V$',min:50,max:200,step:10,u:' V'},{k:'d',n:'兩板的距離 $d$',min:4,max:10,step:1,u:' cm'},{k:'p',n:'P 點離下板（占 $d$ 的）',min:0,max:100,step:10,u:' %'}],task:[
  {t:'任務一：讓電場是 2000 V/m。',say:'每 1 公分要差 20 伏特。',ok:s=>Math.abs(s.V/s.d-20)<.01,r:'$E=\\frac{\\Delta V}{d}$，距離要換成**公尺**再計算。'},
  {t:'任務二：讓 P 點的電位是 40 V。',say:'電位差乘以占的比例。',ok:s=>Math.abs(s.V*s.p/100-40)<.01,r:'下板是零，往上**等量增加**，所以照比例計算。'}]},
 ck:{say:'先求兩板的電位差。',q:'兩板相距 5.0 cm，上板 +60 V，下板 −40 V。電場是多少？',o:['400 V/m','1200 V/m','2000 V/m'],a:2,h:['下板是負的，相減要小心。','還要考慮下板的電位。',''],r:'$\\frac{60-(-40)}{0.050}=2.0×10^3$ V/m。'},
 draw({k,s}){const S=(V,d,p,o=[0,1])=>so('plateV',{V,d,p},o);if(k==='try')return S(s.V,s.d,s.p);if(k==='guess')return S(100,8,50,[]);if(k==='check')return fr(140,rc_(70,24,200,9,`fill:${POS}`)+rc_(70,106,200,9,`fill:${NEG}`)+T(280,33,'+60 V','bd','start')+T(280,115,'−40 V','bd','start')+arr(110,70,110,34,'dkl')+arr(110,70,110,105,'dkl')+T(120,75,'5.0 cm','sm','start'));return S(...k.split(',').map(Number))}},
{id:'c5a',sec:'c5',s:'加速電壓',title:'電子通過 200 伏特，得到多少能量？',
 guess:{say:'電子和質子，都由靜止通過相同的電壓。',q:'誰得到的動能比較大？',o:['電子','質子','一樣大'],a:2},
 cues:[
 {k:'e,400',d:9,t:'粒子通過電位差，減少的電位能，全部變成動能。',b:'電位能變成動能|H|$$\\frac{1}{2}mv^2=q\\Delta V$$'},
 {k:'p,400',d:11,t:'電子和質子的電量大小相同，所以動能相同。但是質子的質量大得多，速率就小得多。',b:'電量大小相同：**動能相同**<br>質量大：速率**小**'},
 {k:'e,200',d:11,t:'一個電子通過 1 伏特得到的能量，稱為 1 電子伏特。它是能量的單位，不是電壓。',b:'電子伏特|H|$1$ eV $=1.6×10^{-19}$ J'},
 {k:'e,200',d:8,t:'所以電子通過 200 伏特，動能就是 200 電子伏特。',b:'電子通過 200 V：**200 eV**'},
 {k:'a,200',d:10,clr:1,t:'阿爾法粒子的電量是 2 e，通過 200 伏特，得到 400 電子伏特。',b:'α 粒子通過 200 V：**400 eV**<br>和兩板的距離**無關**'}],
 tr:{init:{m:1,V:400},ctl:[{k:'m',n:'粒子',min:0,max:2,step:1,u:'',f:v=>['電子','質子','α 粒子'][v]},{k:'V',n:'加速電壓 $\\Delta V$',min:100,max:1000,step:100,u:' V'}],task:[
  {t:'任務一：讓電子得到 600 eV 的動能。',say:'電子的 eV 數，和電壓的數字相同。',ok:s=>s.m===0&&s.V===600,r:'電量是 $e$，通過 **600 V**，就是 600 eV。'},
  {t:'任務二：讓 α 粒子也得到 600 eV 的動能。',say:'電量是 2 倍，電壓只要一半。',ok:s=>s.m===2&&s.V===300,r:'$2e×300$ V $=600$ eV。'}]},
 ck:{say:'動能由電量和電壓決定。',q:'電壓不變，把兩塊板的距離變成 2 倍，電子到達時的動能會怎麼變？',o:['變成 2 倍','變成一半','不變'],a:2,h:['電場也變小了。','走的距離也變長了。',''],r:'電場變成一半，距離變成 2 倍，**剛好一樣**。'},
 draw({k,s,dt}){const S=(m,V,o=[0,2])=>la('accel',k,{m,V},dt,o);if(k==='try')return S('epa'[s.m],s.V);if(k==='guess'||k==='check')return S('e',400,[]);const[m,V]=k.split(',');return S(m,+V)}},
{id:'c6a',sec:'c6',s:'導體的電位',title:'金屬球裡面電場是零，電位是多少？',
 guess:{say:'帶正電的金屬球，球內的電場是零。',q:'球心的電位是多少？',o:['0','和球的表面相同','比球的表面高'],a:1},
 cues:[
 {k:'0.4',d:11,t:'導體內部的電場是零，在裡面移動電荷，靜電力不作功。所以整個導體的電位處處相同，稱為等位體。',b:'導體是等位體|H|整個導體**電位相同**'},
 {k:'0.4',d:9,t:'球內每一點，都和表面的電位一樣，等於 k 大 Q 除以半徑。',b:'$$V_{\\text{內}}=\\frac{kQ}{R}$$'},
 {k:'2',d:11,t:'到了球外，才隨著距離降低。距離變成 2 倍，電位剩一半，電場剩四分之一。',b:'$$V_{\\text{外}}=\\frac{kQ}{r}$$'},
 {k:'0.4',d:9,clr:1,t:'電場是零，代表電位不變，不代表電位是零。',b:'電場是零：電位**不變**，不是零'}],
 tr:{init:{r:1.4},ctl:[{k:'r',n:'P 點到球心的距離 $r$',min:0,max:4,step:.2,u:'',f:v=>v.toFixed(1)+' R'}],task:[
  {t:'任務一：讓電位剩下表面的一半。',say:'電位和距離成反比。',ok:s=>Math.abs(s.r-2)<.05,r:'距離 $2R$ 處，電位是 $\\frac{kQ}{2R}$，電場只剩 $\\frac{1}{4}$。'},
  {t:'任務二：找出電場是零，電位卻最高的地方。',say:'到球的裡面去。',ok:s=>s.r<.95,r:'**球內**每一點的電場都是零，電位都等於表面的電位。'}]},
 ck:{say:'電位處處相同。',q:'在帶電金屬球的內部，把電荷由球心移到表面，靜電力作功多少？',o:['0','$\\frac{kQq}{R}$','$-\\frac{kQq}{R}$'],a:0,h:['','球心和表面的電位差是多少？','球心和表面的電位差是多少？'],r:'電位差是零，所以靜電力**不作功**。'},
 draw({k,s}){const S=(r,o=[0,1])=>so('sphV',{r},o);if(k==='try')return S(s.r);if(k==='guess'||k==='check')return fr(130,`<circle cx="180" cy="64" r="50" style="${metal}"/>`+[0,1,2,3,4,5,6,7].map(i=>chg(180+42*cn(i*45),64+42*sn(i*45),1,6)).join('')+ball(180,64,4,'dkf')+T(180,54,'球心','sm'));return S(+k)}}
);
const GO={"a1a":[[[0,8],[1,-2],[2,1]],[[0,8],[1,-8]]],"a2a":[[[0,1]],[[1,0]]],"a2b":[[[0,2]],[[0,4]]],"a3a":[[[2,0.4]],[[0,2],[1,2],[2,0.2]]],"a4a":[[[1,2]],[[0,-3],[1,0]]],"b1a":[[[0,-2]],[[0,4]]],"b2a":[[[0,1],[1,0],[2,0]],[[0,0]]],"b3a":[[[0,3]],[[0,4]]],"b4a":[[[0,60]],[[0,100]]],"b5a":[[[0,1]],[[0,3]]],"b6a":[[[0,1]],[[1,1.5],[2,20]]],"c1a":[[[1,2]],[[0,1],[1,0.6]]],"c2a":[[[1,0]],[[0,1]]],"c3a":[[[0,4]],[[0,2]]],"c4a":[[[0,160]],[[0,100],[2,40]]],"c5a":[[[0,0],[1,600]],[[0,2],[1,300]]],"c6a":[[[0,2]],[[0,0.6]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'el',book:'index.html',secs:{"a1":{"no":"一","t":"電荷","p":"1-1 電荷與庫侖定律","hue":0},"a2":{"no":"二","t":"靜電感應","p":"1-1 電荷與庫侖定律","hue":0},"a3":{"no":"三","t":"庫侖定律","p":"1-1 電荷與庫侖定律","hue":0},"a4":{"no":"四","t":"靜電力的疊加","p":"1-1 電荷與庫侖定律","hue":0},"b1":{"no":"一","t":"電場","p":"1-2 電場與電力線","hue":0},"b2":{"no":"二","t":"點電荷的電場","p":"1-2 電場與電力線","hue":0},"b3":{"no":"三","t":"電力線","p":"1-2 電場與電力線","hue":0},"b4":{"no":"四","t":"導體的電場","p":"1-2 電場與電力線","hue":0},"b5":{"no":"五","t":"平行板的均勻電場","p":"1-2 電場與電力線","hue":0},"b6":{"no":"六","t":"電荷在電場中的運動","p":"1-2 電場與電力線","hue":0},"c1":{"no":"一","t":"電位能","p":"1-3 電位能與電位","hue":0},"c2":{"no":"二","t":"電位","p":"1-3 電位能與電位","hue":0},"c3":{"no":"三","t":"等位線","p":"1-3 電位能與電位","hue":0},"c4":{"no":"四","t":"均勻電場的電位差","p":"1-3 電位能與電位","hue":0},"c5":{"no":"五","t":"加速電壓與電子伏特","p":"1-3 電位能與電位","hue":0},"c6":{"no":"六","t":"導體球的電位","p":"1-3 電位能與電位","hue":0}},lessons:LS});
