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
// 選修 II 第 5 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-he.js）
// 下面這一段和 sims-tq.js 開頭相同（sims-nt.js 裡的沒有放到外面）
const HT={tq:1,F:"f",N:"f",T:"f",W:"f",f:"f","τ":"f",x:"x",r:"x",d:"x"},POS='#e8590c',D2=PI/180;
const f1_=v=>(+v).toFixed(1);
const ln_=(x1,y1,x2,y2,st)=>`<line x1="${f1_(x1)}" y1="${f1_(y1)}" x2="${f1_(x2)}" y2="${f1_(y2)}" style="${st}"/>`;
const rc_=(x,y,w,h,st)=>`<rect x="${f1_(x)}" y="${f1_(y)}" width="${f1_(w)}" height="${f1_(h)}" style="${st}"/>`;
const pa_=(d,st)=>`<path d="${d}" style="fill:none;${st}"/>`;
const A_=(x1,y1,x2,y2,c,lb,dx,dy)=>arr(...[x1,y1,x2,y2].map(v=>+f1_(v)),c,lb,dx,dy);
const B_=(x,y,r,c)=>ball(f1_(x),f1_(y),r,c);
const hd=(x,y,u,v,c,k=5.5)=>`<path d="M${f1_(x+u*k)} ${f1_(y+v*k)}L${f1_(x-u*k-v*k*.9)} ${f1_(y-v*k+u*k*.9)}L${f1_(x-u*k+v*k*.9)} ${f1_(y-v*k-u*k*.9)}z" style="fill:${c}"/>`;
const RED='stroke:var(--a);stroke-width:3',GRN='stroke:var(--x);stroke-width:3',DSH='stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.2;opacity:.7',WIR='stroke:currentColor;stroke-width:2.2';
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
const HB={P:'f',V:'x',T:'a',K:'v',U:'v',v:'v',F:'f',h:'x'};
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
// 第 5 章：動量（綠）、速度（藍）的箭頭；會自己動的圖從頭開始
const PP=(x1,y1,x2,y2,l='{p}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'x')+(l?lab(x2+lx,y2+ly,l,'x',an):'');
const VV=(x1,y1,x2,y2,l='{v}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'v')+(l?lab(x2+lx,y2+ly,l,'v',an):'');
const la=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0,c:0,d:0,ph:0}};Object.assign(LV.s,ov);if(SIMS[key].step)SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
const bl=(x,y,r=11,c='#d9604a',t='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${c};stroke:currentColor;stroke-width:1.3"/>`+(t?`<text x="${(+x).toFixed(1)}" y="${(+y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:13px">${t}</text>`:'');
const ice=(y,h=30)=>`<rect x="0" y="${y}" width="360" height="${h}" class="sky"/>`+ln1(0,y,360,y,1.4);
const NS=' N·s',KG=' kg·m/s';
// 溫度滑桿帶動會自己動的分子：gg(標籤, 速率) 回傳目前走過的路程
const gg=(tag,k,dt)=>{if(LV.k!=='gg'+tag)LV={k:'gg'+tag,s:{c:0}};LV.s.c+=(dt||0)*k;return LV.s.c};
const FAr=(x1,y1,x2,y2,t='',tx=0,ty=0,an='start')=>arr(x1,y1,x2,y2,'f')+(t?T(tx||x2+8,ty||y2+5,t,'cf',an):'');
// 5-1 理想氣體狀態方程式
LS.push(
{id:'a1a',sec:'a1',s:'壓力是什麼',title:'活塞下面的氣體，壓力多大？',
 guess:{say:'圓筒裡的氣體，撐住一個可以滑動的活塞。',q:'筒內氣體的壓力，和外面的大氣壓力比起來如何？',o:['比較大','一樣大','比較小'],a:0},
 cues:[
 {k:'100,5',d:9,t:'壓力，是單位面積上所受的垂直作用力。',b:'單位面積上的垂直力|H|$$P=\\frac{F}{A}$$'},
 {k:'100,5',d:9,t:'單位是帕，一帕等於每平方公尺一牛頓。一大氣壓，大約是十萬帕。',b:'1 Pa＝1 N/m²<br>1 大氣壓 ≈ $1.0×10^5$ Pa'},
 {k:'100,5',d:12,t:'活塞靜止，合力是零。氣體往上推的力，等於活塞的重量，加上大氣往下壓的力。',b:'$$PA=P_0A+W$$'},
 {k:'100,5',d:12,clr:1,t:'兩邊除以面積。活塞重 100 牛頓，面積是千分之 5 平方公尺，所以筒內的壓力是 1.2 乘以 10 的 5 次方帕。',b:'$$P=P_0+\\frac{W}{A}$$$1.0×10^5+\\frac{100}{5.0×10^{-3}}$<br>$=1.2×10^5$ Pa'}],
 tr:{init:{W:100,A:5},ctl:[{k:'W',n:'活塞的重量 $W$',min:0,max:200,step:50,u:' N'},{k:'A',n:'活塞的面積 $A$',min:2,max:10,step:1,u:'',f:v=>v+'.0×10⁻³ m²'}],task:[
  {t:'任務一：讓筒內的壓力剛好等於大氣壓力。',say:'什麼情形不用多撐任何東西？',ok:s=>s.W===0,r:'活塞**沒有重量**時，內外的壓力相同。'},
  {t:'任務二：讓筒內的壓力變成 1.5×10⁵ Pa。',say:'重量除以面積，要等於半個大氣壓。',ok:s=>s.W*2===s.A*100,r:'$\\frac{W}{A}=0.5×10^5$ Pa。面積**愈小**，壓力增加愈多。'}]},
 ck:{say:'壓力要看力，也要看面積。',q:'同一塊磚，平放和直立在桌上，桌面受到的壓力哪一個大？',o:['平放','直立','一樣大'],a:1,h:['平放的接觸面積比較大。','','重量一樣，但是接觸面積不同。'],r:'力相同，直立的**面積小**，壓力比較大。'},
 draw({k,s,dt}){const D=(W,A,f=1,o=1)=>{const w=60+A*8,x=180-w/2,c=gg('a1'+k,45,dt),P=1+W/A/100,h=88,y=206-h-12,L=A*6,u=W*.14+4;return fr(o?232:206,room(x,206-h,w,h,300)+mol(Math.round(14*P),c,x,206-h,w,h,3.4,'dkf')+`<path d="M${x} 50V206H${x+w}V50" class="gl"/><rect x="${x+2}" y="${y}" width="${w-4}" height="12" class="b1"/>`+(W?rc_(165-W*.06,y-u,30+W*.12,u,'fill:#8b949e;stroke:currentColor')+T(180,y-u-7,'重量 W','sm'):'')+(f?arr(x+12,y-L,x+12,y,'f')+T(x-8,y-L/2+5,'大氣的力 P₀A','cf','end')+arr(180,206-h+L*P+2,180,206-h+2,'f')+T(x+w+8,206-h+L*P/2+8,'氣體的力 PA','cf','start'):''),o?spn(['大氣壓力 P₀','1.0×10⁵ Pa'],['氣體的壓力 P',P.toFixed(2)+'×10⁵ Pa']):'')};if(k==='try')return D(s.W,s.A);if(k==='guess')return D(100,6,0,0);if(k==='check')return fr(140,gnd(120)+bxx(60,90,90,30)+bxx(240,30,30,90)+T(105,76,'平放','bd')+T(255,20,'直立','bd'));return D(...k.split(',').map(Number))}},
{id:'a1b',sec:'a1',s:'U 形管壓力計',title:'水銀面的高低，怎麼看出壓力？',
 guess:{say:'裝有氣體的燒瓶，接上一根裝水銀的 U 形管，另一端開口。',q:'開口端的水銀面比較高，表示什麼？',o:['氣體的壓力比大氣大','氣體的壓力比大氣小','兩邊一樣大'],a:0},
 cues:[
 {k:'76',d:9,t:'密閉容器裡的氣體，會往四面八方推器壁。兩邊的水銀面一樣高，表示氣體的壓力等於大氣壓力。',b:'密閉容器裡的壓力|H|一樣高：$P=P_0$'},
 {k:'100',d:11,t:'氣體的壓力比較大，就會把水銀往開口端推。同一種靜止的液體，同一個高度，壓力相同。',b:'同一種靜止的液體<br>**同一個高度，壓力相同**'},
 {k:'100',d:10,t:'所以氣體的壓力，等於大氣壓力加上高度差。都用公分水銀柱當單位。',b:'$$P=P_0+h$$$76+24=100$ cm-Hg'},
 {k:'52',d:9,clr:1,t:'如果開口端比較低，高度差就用負的，氣體的壓力比大氣小。',b:'開口端比較低：$h$ 用**負的**<br>$76-24=52$ cm-Hg'}],
 tr:{init:{p:92},ctl:[{k:'p',n:'氣體的壓力 $P$',min:40,max:112,step:4,u:' cm-Hg'}],task:[
  {t:'任務一：讓開口端比左邊高 32 cm。',say:'大氣壓力是 76 公分水銀柱。',ok:s=>s.p===108,r:'$P=76+32=108$ cm-Hg。'},
  {t:'任務二：讓氣體的壓力剛好是 1 大氣壓。',say:'兩側的水銀面會怎麼樣？',ok:s=>s.p===76,r:'兩側**一樣高**，$P=P_0=76$ cm-Hg。'}]},
 ck:{say:'先看哪一端高。',q:'大氣壓力是 76 cm-Hg，開口端的水銀面比另一端低 10 cm。氣體的壓力是多少？',o:['66 cm-Hg','76 cm-Hg','86 cm-Hg'],a:0,h:['','兩端一樣高時才是 76。','開口端比較低，氣體的壓力比較小。'],r:'$P=76-10=66$ cm-Hg。'},
 draw({k,s}){if(k==='try')return so('mano',{p:s.p},[0,1,2]);if(k==='guess')return so('mano',{p:100},[]);if(k==='check')return so('mano',{p:66},[]);return so('mano',{p:+k},[0,1])}},
{id:'a2a',sec:'a2',s:'波以耳定律',title:'體積剩一半，壓力變幾倍？',
 guess:{say:'堵住針筒的出口，慢慢推活塞，體積變成一半。',q:'裡面的壓力變成幾倍？',o:['一半','兩倍','四倍'],a:1},
 cues:[
 {k:'6,300',d:12,t:'先假想最簡單的氣體，稱為理想氣體。分子的體積可以忽略，分子之間除了彈性碰撞，沒有其他作用力。',b:'先簡化：理想氣體|H|分子體積**忽略**<br>除了碰撞，**沒有作用力**'},
 {k:'3,300',d:10,t:'溫度不變時，體積變成一半，壓力就變成兩倍，乘積不變。這是波以耳定律。',b:'溫度不變時，壓力和體積成反比|H|$$P_1V_1=P_2V_2$$'},
 {k:'3,300',d:9,t:'條件有兩個，氣體的量不變，溫度也不變。所以活塞要慢慢推。',b:'條件：**量不變、溫度不變**'},
 {k:'3,600',d:9,clr:1,t:'溫度愈高，壓力和體積的乘積愈大，曲線離原點愈遠。',b:'溫度愈高，曲線離原點**愈遠**'}],
 tr:{init:{V:6,T:300},ctl:[{k:'V',n:'體積 $V$',min:1.5,max:6,step:.5,u:'',f:v=>v.toFixed(1)+' L'},{k:'T',n:'絕對溫度 $T$',min:300,max:600,step:150,u:' K'}],task:[
  {t:'任務一：保持 300 K，讓壓力變成 3.0 atm。',say:'壓力乘以體積，等於 6。',ok:s=>s.T===300&&s.V===2,r:'$3.0×2.0=6.0$，體積剩 **2.0 L**。'},
  {t:'任務二：改成 600 K，讓壓力還是 3.0 atm。',say:'溫度變高，要放大體積。',ok:s=>s.T===600&&s.V===4,r:'乘積變成 12，體積要 **4.0 L**。'}]},
 ck:{say:'乘積不變。',q:'60 mL、1.0 atm 的空氣，慢慢壓縮到 40 mL，溫度不變。壓力是多少？',o:['0.67 atm','1.2 atm','1.5 atm'],a:2,h:['體積變小，壓力要變大。','用乘積算，不是用差。',''],r:'$\\frac{1.0×60}{40}=1.5$ atm。'},
 draw({k,s,dt}){const S=(V,t,o=[0,1])=>la('boyle',k+t,{V,T:String(t)},dt,o);if(k==='try')return S(s.V,s.T);if(k==='guess')return fr(150,rc_(70,50,200,50,'fill:none;stroke:currentColor;stroke-width:2.5')+rc_(272,64,14,22,'fill:#8b949e')+mol(16,gg('g',40,dt),140,52,128,46,3.4,'dkf')+rc_(128,52,10,46,'fill:#d9604a')+rc_(20,70,108,10,'fill:#8b949e')+rc_(12,54,10,42,'fill:#8b949e')+T(279,106,'堵住','sm'));if(k==='check')return S(3,300,[]);return S(...k.split(',').map(Number))}},
{id:'a3a',sec:'a3',s:'絕對溫度',title:'加熱以後，壓力怎麼變？',
 guess:{say:'密閉的鋼瓶從 27 度加熱到 54 度，體積不變。',q:'壓力會變成兩倍嗎？',o:['會，溫度變兩倍','不會，只增加一點'],a:1},
 cues:[
 {k:'100',d:9,t:'體積固定，壓力和攝氏溫度的關係圖，是一條直線。',b:'體積固定，加熱後壓力變大|H|圖形是**直線**'},
 {k:'-150',d:10,t:'往低溫延長，不同的直線都交在同一點，大約零下 273 度，壓力是零。這就是絕對零度。',b:'絕對零度：**−273.15 °C**'},
 {k:'100',d:9,t:'把絕對零度當作起點，就是絕對溫標。攝氏溫度加 273。',b:'$$T=t+273$$'},
 {k:'100',d:10,t:'改用絕對溫度，壓力和溫度就成正比。這是給呂薩克定律。',b:'$$\\frac{P_1}{T_1}=\\frac{P_2}{T_2}$$'},
 {k:'20',d:11,clr:1,t:'所以 27 度變成 54 度，絕對溫度只從 300 變成 327，壓力只增加百分之 9。',b:'300 K → 327 K<br>只增加 **9%**，不是兩倍'.replace(' → ',' 變成 ')}],
 tr:{init:{t:0},ctl:[{k:'t',n:'攝氏溫度 $t$',min:-150,max:200,step:10,u:'',f:v=>sgn(v)+' °C'}],task:[
  {t:'任務一：讓絕對溫度是 373 K。',say:'減掉 273。',ok:s=>s.t===100,r:'$373-273=100$ °C，是水的沸點。'},
  {t:'任務二：讓壓力大約是 0 °C 時的 1.5 倍。',say:'絕對溫度要變成 1.5 倍。',ok:s=>s.t===130||s.t===140,r:'$273×1.5≈410$ K，大約 **137 °C**。'}]},
 ck:{say:'先換成絕對溫度。',q:'密閉的噴霧罐在 27 °C 時是 1.0 atm，丟進火裡升到 327 °C，罐子沒有破。壓力是多少？',o:['2.0 atm','12 atm','1.3 atm'],a:0,h:['','不可以用攝氏溫度算比例。','先算 300 K 和 600 K 的比例。'],r:'300 K 變成 600 K，壓力變成 **2 倍**。'},
 draw({k,s,dt}){const S=(t,o=[0,1])=>so('zero',{t,m:'P'},o);if(k==='try')return S(s.t);if(k==='guess'||k==='check')return fr(190,room(130,40,100,130,k==='check'?600:330)+mol(20,gg(k,k==='check'?80:50,dt),130,40,100,130,3.6,'dkf')+rc_(130,40,100,130,'fill:none;stroke:currentColor;stroke-width:4')+rc_(168,22,24,18,'fill:#8b949e')+(k==='check'?T(250,110,'327 °C','bd','start'):T(250,110,'27 °C','bd','start')));return S(+k)}},
{id:'a3b',sec:'a3',s:'查爾斯定律',title:'氣球放進冷凍庫，會怎麼樣？',
 guess:{say:'把充滿氣的氣球放進冷凍庫。',q:'氣球會怎麼樣？',o:['變大','變小','不變'],a:1},
 cues:[
 {k:'300',d:9,t:'活塞可以自由滑動，外面的壓力不變，裡面的壓力也就不變。',b:'壓力固定，加熱後體積變大|H|活塞可滑動：**壓力不變**'},
 {k:'600',d:10,t:'加熱到兩倍的絕對溫度，體積就變成兩倍。這是查爾斯定律。',b:'$$\\frac{V_1}{T_1}=\\frac{V_2}{T_2}$$'},
 {k:'250',d:10,t:'降溫，體積就變小。從 300 降到 250，3 公升變成 2.5 公升。',b:'$3.0×\\frac{250}{300}=2.5$ L'},
 {k:'600',d:11,clr:1,t:'天燈也是這樣。燈裡的空氣受熱膨脹，一部分從下方跑出去，剩下的空氣變輕，就升空了。',b:'天燈：空氣**膨脹**，跑出去一部分<br>剩下的比較**輕**，所以升空'}],
 tr:{init:{T:300},ctl:[{k:'T',n:'絕對溫度 $T$',min:200,max:600,step:50,u:' K'}],task:[
  {t:'任務一：300 K 時是 3.0 L，讓體積變成 4.5 L。',say:'體積變成 1.5 倍。',ok:s=>s.T===450,r:'$300×1.5=450$ K，也就是 177 °C。'},
  {t:'任務二：讓體積縮小成 2.0 L。',say:'是原來的三分之二。',ok:s=>s.T===200,r:'$300×\\frac{2}{3}=200$ K，也就是 −73 °C。'}]},
 ck:{say:'要先換成絕對溫度。',q:'壓力不變，27 °C 的氣體體積要變成 2 倍，要加熱到幾度？',o:['54 °C','327 °C','600 °C'],a:1,h:['不可以把攝氏溫度乘以 2。','','600 是絕對溫度，還要減 273。'],r:'300 K 變成 600 K，$600-273=327$ °C。'},
 draw({k,s,dt}){const D=(t,o=1)=>{const V=t/100,h=V*24,c=gg('b'+k,55*Math.sqrt(t/300),dt);return fr(o?220:206,cyl(110,104,196,h,t,20,c)+dash(214,196-h,300,196-h)+gln(262,196-h,262,196)+T(272,200-h/2,V.toFixed(1)+' L','cx','start'),o?spn(['溫度 T',t+' K'],['體積 V',V.toFixed(1)+' L'],['V 除以 T','不變']):'')};if(k==='try')return D(s.T);if(k==='guess'||k==='check')return fr(190,`<ellipse cx="180" cy="84" rx="62" ry="72" style="fill:#d9604a;opacity:.8;stroke:currentColor"/><path d="M180 156l-8 12h16z" style="fill:#d9604a;stroke:currentColor"/>`+(k==='check'?T(180,90,'27 °C','bd').replace('<text','<text style="fill:#fff;stroke:none"'):''));return D(+k)}},
{id:'a4a',sec:'a4',s:'定容氣體溫度計',title:'氣體怎麼當溫度計？',
 guess:{say:'把裝有氣體的燒瓶放進熱水，用水銀柱量它的壓力。',q:'要讓壓力能代表溫度，必須保持什麼不變？',o:['氣體的壓力','氣體的體積','水銀的高度差'],a:1},
 cues:[
 {k:'27',d:9,t:'開始的時候，兩側水銀面等高，在左管做一個記號。這時的壓力等於大氣壓力。',b:'用壓力量溫度|H|1. 等高，在左管做**記號**'},
 {k:'127',d:12,t:'加熱以後，氣體膨脹，會把左管的水銀往下推。把右管往上提，讓左管的水銀面回到記號，體積就和原來一樣。',b:'2. 提高右管，讓左管**回到記號**<br>體積就不變'},
 {k:'127',d:9,t:'這時候量出高度差，就能用給呂薩克定律。',b:'3. 量高度差 $h$：$$\\frac{P_0}{T_1}=\\frac{P_0+h}{T_2}$$'},
 {k:'127',d:11,clr:1,t:'大氣壓力 75，高度差 25，壓力變成 100。溫度就由 300 變成 400，也就是攝氏 127 度。',b:'$T_2=300×\\frac{75+25}{75}=400$ K<br>也就是 **127 °C**'}],
 tr:{init:{t:77},ctl:[{k:'t',n:'待測的溫度',min:27,max:227,step:10,u:' °C'}],task:[
  {t:'任務一：讓高度差是零。',say:'和做記號時的溫度相同。',ok:s=>s.t===27,r:'溫度還是 **27 °C**，壓力等於大氣壓力。'},
  {t:'任務二：讓高度差是 50 cm。',say:'每升高 40 度，高度差增加 10 公分。',ok:s=>s.t===227,r:'壓力 125 cm-Hg，$T_2=300×\\frac{125}{75}=500$ K，刻度很**均勻**。'}]},
 ck:{say:'壓力和絕對溫度成正比。',q:'大氣壓力 75 cm-Hg，27 °C 時等高。放進另一個物體後，高度差是 15 cm。它的溫度是多少？',o:['60 °C','87 °C','360 °C'],a:1,h:['別忘了開始是 27 °C。','','360 是絕對溫度。'],r:'$300×\\frac{75+15}{75}=360$ K，也就是 **87 °C**。'},
 draw({k,s}){const S=(t,o=[0,1,2])=>so('cvt',{t},o);if(k==='try')return S(s.t);if(k==='guess')return S(27,[]);if(k==='check')return S(87,[0]);return S(+k,[0,1])}},
{id:'a5a',sec:'a5',s:'三個量一起算',title:'三個量一起變，怎麼算？',
 guess:{say:'同一個鋼瓶，再打進一樣多的氣體，溫度不變。',q:'壓力變成幾倍？',o:['一樣','兩倍','四倍'],a:1},
 cues:[
 {k:'1,300,20',d:11,t:'溫度、壓力和體積都相同的氣體，不論是哪一種，分子的數目都相同。這是亞佛加厥定律。',b:'再加上氣體的量|H|同溫、同壓、同體積：<br>分子數目**相同**'},
 {k:'2,300,20',d:9,t:'所以莫耳數變成兩倍，壓力也變成兩倍。',b:'壓力和**莫耳數**成正比'},
 {k:'1,600,20',d:9,t:'全部合起來，就是理想氣體方程式。',b:'$$PV=nRT$$'},
 {k:'1,300,20',d:13,clr:1,t:'單位要成套使用。壓力用帕、體積用立方公尺，氣體常數就是 8.31。壓力用大氣壓、體積用公升，就是 0.082。',b:'單位要成套使用|H|Pa、m³：$R=8.31$<br>atm、L：$R=0.082$<br>溫度一律用 **K**'}],
 tr:{init:{n:1,T:300,V:20},ctl:[{k:'n',n:'莫耳數 $n$',min:.5,max:2,step:.5,u:'',f:v=>v.toFixed(1)+' mol'},{k:'T',n:'絕對溫度 $T$',min:200,max:600,step:50,u:' K'},{k:'V',n:'體積 $V$',min:10,max:30,step:1,u:' L'}],task:[
  {t:'任務一：莫耳數和體積不變，讓壓力變成原來的 2 倍。',say:'只能調溫度。',ok:s=>s.n===1&&s.V===20&&s.T===600,r:'絕對溫度變成 **2 倍**，600 K。'},
  {t:'任務二：讓壓力變成原來的 4 倍，1.0 mol 不變。',say:'溫度和體積都要改。',ok:s=>s.n===1&&s.T===600&&s.V===10,r:'溫度 2 倍、體積一半，$2×2=4$ 倍。'}]},
 ck:{say:'看溫度、體積、莫耳數各變成幾倍。',q:'莫耳數變成 2 倍，體積也變成 2 倍，絕對溫度不變。壓力怎麼變？',o:['不變','變成 2 倍','變成 4 倍'],a:0,h:['','體積變大會讓壓力變小。','體積是在分母。'],r:'$P=\\frac{nRT}{V}$，分子和分母都是 2 倍，壓力**不變**。'},
 draw({k,s,dt}){const S=(n,t,V,o=[0,1])=>la('pvt',k,{n,T:t,V},dt,o);if(k==='try')return S(s.n,s.T,s.V,[0]);if(k==='guess'||k==='check')return S(1,300,20,[]);return S(...k.split(',').map(Number),[0])}},
{id:'a5b',sec:'a5',s:'看圖比較溫度',title:'圖上哪一點，溫度最高？',
 guess:{say:'同一份氣體，在壓力和體積的關係圖上有兩個點。',q:'怎麼判斷哪一點的溫度比較高？',o:['看哪一點比較高','看哪一點比較右邊','看壓力乘以體積'],a:2},
 cues:[
 {k:'2,3',d:10,t:'同一份氣體，莫耳數不變，壓力乘以體積，再除以溫度，也就不變。',b:'比較兩個狀態|H|$$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$$'},
 {k:'1,6',d:10,t:'這兩個點，乘積都是 6，溫度就相同，在同一條曲線上。',b:'$2×3=1×6$，溫度**相同**'},
 {k:'4,3',d:10,t:'乘積變成 12，溫度就是兩倍。離原點愈遠的曲線，溫度愈高。',b:'$4×3=12$，溫度是 **2 倍**<br>離原點愈遠，溫度**愈高**'}],
 tr:{init:{P:3,V:4},ctl:[{k:'P',n:'狀態 B 的壓力 $P$',min:1,max:6,step:1,u:' atm'},{k:'V',n:'狀態 B 的體積 $V$',min:1,max:6,step:1,u:' L'}],task:[
  {t:'任務一：讓 B 的溫度和 A 相同，但是不要和 A 重疊。',say:'壓力乘以體積要等於 6。',ok:s=>s.P*s.V===6&&s.P!==2,r:'只要乘積**相同**，就在同一條曲線上。'},
  {t:'任務二：讓 B 的溫度是 A 的 2 倍，而且體積和 A 相同。',say:'乘積要變成 12。',ok:s=>s.P*s.V===12&&s.V===3,r:'體積不變，壓力**加倍**，溫度就加倍。'}]},
 ck:{say:'算出乘積。',q:'同一份氣體由 2.0 atm、3.0 L 變成 3.0 atm、4.0 L。絕對溫度變成幾倍？',o:['1.5 倍','2 倍','3 倍'],a:1,h:['體積也變了。','','用乘積相除。'],r:'$\\frac{3.0×4.0}{2.0×3.0}=2$ 倍。'},
 draw({k,s}){const X=v=>60+v*42,Y=p=>206-p*28,D=(P,V,o=1,a=1)=>{let g=arr(60,206,340,206,'dkl')+arr(60,206,60,16,'dkl')+T(68,24,'壓力 P（atm）','sm','start')+T(338,242,'體積 V（L）','sm','end')+[1,2,3,4,5,6].map(i=>T(X(i),222,i,'sm')+T(50,Y(i)+4,i,'sm','end')).join('');for(const c of[6,12])g+=plot(v=>c/v,c/6.3,6.3,X,Y,'cv2',50).replace('class="cv2"','style="fill:none;stroke:var(--a);stroke-width:2;opacity:'+(c===6?.55:1)+'"');g+=T(X(6.3)+14,Y(6/6.3)+4,'T','ca')+T(X(6.3)+14,Y(12/6.3)+4,'2T','ca');if(a)g+=bl(X(2)*0+X(3),Y(2),10,'#2f6fe4','A')+(P?bl(X(V),Y(P),10,'#d9604a','B'):'');return fr(o?272:248,g,o?spn(['A 的 PV','6 atm·L'],['B 的 PV',P*V+' atm·L'],['B 的溫度',(P*V/6).toFixed(1)+' 倍']):'')};if(k==='try')return D(s.P,s.V);if(k==='guess')return D(4,3,0);if(k==='check')return D(3,4,0);if(k==='2,3')return D(0,0,0);return D(...k.split(',').map(Number))}},
{id:'a6a',sec:'a6',s:'開口的瓶子',title:'開口的瓶子加熱，剩下多少空氣？',
 guess:{say:'開口的瓶子慢慢加熱。',q:'瓶子裡的空氣，哪一個量會改變？',o:['壓力','體積','莫耳數'],a:2},
 cues:[
 {k:'300',d:10,t:'開口的瓶子，壓力等於大氣壓力，體積就是瓶子的容積，兩個都不變。',b:'每一種情形，都先找相等的量|H|開口：**壓力、體積不變**'},
 {k:'600',d:10,t:'溫度升高，空氣就要跑出去一部分。莫耳數和絕對溫度成反比。',b:'$$n_1T_1=n_2T_2$$'},
 {k:'360',d:10,t:'從 300 加熱到 360，剩下六分之五，跑掉六分之一。',b:'剩下 $\\frac{300}{360}=\\frac{5}{6}$<br>跑掉 **$\\frac{1}{6}$**'},
 {k:'two',d:12,clr:1,t:'如果是兩個相連的容器，總莫耳數不變。溫度相同時，壓力乘以體積可以直接相加。',b:'連通：**總莫耳數不變**<br>$3.0×2.0+1.0×6.0=P×8.0$<br>$P=1.5$ atm'}],
 tr:{init:{T:300},ctl:[{k:'T',n:'絕對溫度 $T$',min:300,max:600,step:25,u:' K'}],task:[
  {t:'任務一：讓瓶子裡剩下 $\\frac{3}{4}$ 的空氣。',say:'溫度要變成三分之四倍。',ok:s=>s.T===400,r:'$\\frac{300}{400}=\\frac{3}{4}$。'},
  {t:'任務二：讓一半的空氣跑掉。',say:'莫耳數一半，溫度就要兩倍。',ok:s=>s.T===600,r:'**600 K**，也就是 327 °C。'}]},
 ck:{say:'溫度不變，用乘積相加。',q:'1.0 L、4.0 atm 的容器和 3.0 L、真空的容器連通，溫度不變。最後的壓力是多少？',o:['1.0 atm','1.3 atm','2.0 atm'],a:0,h:['','最後的體積是全部，4.0 L。','不可以直接平均。'],r:'$4.0×1.0=P×4.0$，$P=1.0$ atm。'},
 draw({k,s,dt}){const B=(t,o=1)=>{const c=gg('o'+k,50*Math.sqrt(t/300),dt),n=Math.round(24*300/t),z=24-n;return fr(o?226:200,room(120,70,120,120,t)+mol(n,c,122,72,116,116,3.6,'dkf')+`<path d="M160 20V46L120 76V190H240V76L200 46V20" style="fill:none;stroke:currentColor;stroke-width:3;stroke-linejoin:round"/>`+(o?hb(276,190-120*300/t,22,120*300/t,'v',.7)+rc_(276,70,22,120,'fill:none;stroke:currentColor')+T(287,60,'剩下','sm')+(z?T(210,34,'跑出去','sm','start'):''):''),o?spn(['溫度 T',t+' K'],['剩下的空氣',(100*300/t).toFixed(0)+'%']):'')},W=(a,b,A,C,wA,wC)=>fr(150,room(180-wA-24,30,wA,90,300)+room(204,30,wC,90,300)+mol(a,gg('w'+k,50,dt),180-wA-24,30,wA,90,3.4,'dkf')+(b?mol(b,gg('w'+k,0,dt),204,30,wC,90,3.4,'dkf'):'')+rc_(180-wA-24,30,wA,90,'fill:none;stroke:currentColor;stroke-width:3')+rc_(204,30,wC,90,'fill:none;stroke:currentColor;stroke-width:3')+rc_(157,70,46,8,'fill:var(--card);stroke:currentColor')+rc_(175,62,10,24,'fill:#d9604a')+T(156-wA/2,142,A,'bd')+T(204+wC/2,142,C,'bd'));if(k==='try')return B(s.T);if(k==='guess')return B(300,0);if(k==='check')return W(20,0,'1.0 L、4.0 atm','3.0 L、真空',70,130);if(k==='two')return W(18,18,'2.0 L、3.0 atm','6.0 L、1.0 atm',70,130);return B(+k)}},
{id:'a6b',sec:'a6',s:'可以滑動的隔板',title:'隔板會停在哪裡？',
 guess:{say:'容器中間有一片可以自由滑動的隔板。左邊的溫度升高。',q:'隔板停下來的時候，兩邊的什麼一定相同？',o:['溫度','體積','壓力'],a:2},
 cues:[
 {k:'2,300,1,400',d:9,t:'隔板靜止，左右受到的力相同，所以兩室的壓力相同。',b:'可以滑動的隔板：<br>兩室的**壓力相同**'},
 {k:'2,300,1,400',d:10,t:'壓力相同，體積就和莫耳數乘以溫度成正比。',b:'$$\\frac{V_1}{V_2}=\\frac{n_1T_1}{n_2T_2}$$'},
 {k:'2,300,1,400',d:11,t:'左室是 600，右室是 400，體積比是 3 比 2。總共 10 公升，左室就是 6 公升。',b:'$2×300:1×400=3:2$<br>左室 **6.0 L**'},
 {k:'2,300,1,300',d:10,clr:1,t:'如果隔板還可以導熱，最後溫度也相同，體積比就只看莫耳數。',b:'又可以導熱：溫度也相同<br>$$\\frac{V_1}{V_2}=\\frac{n_1}{n_2}$$'}],
 tr:{init:{a:2,p:300,b:1,q:400},ctl:[{k:'a',n:'左室的莫耳數',min:1,max:4,step:1,u:' mol'},{k:'p',n:'左室的溫度',min:200,max:600,step:50,u:' K'},{k:'b',n:'右室的莫耳數',min:1,max:4,step:1,u:' mol'},{k:'q',n:'右室的溫度',min:200,max:600,step:50,u:' K'}],task:[
  {t:'任務一：讓隔板停在正中間。',say:'兩邊的莫耳數乘以溫度要相等。',ok:s=>s.a*s.p===s.b*s.q,r:'兩邊的 $nT$ **相同**，體積就相同。'},
  {t:'任務二：兩邊溫度相同，讓左室的體積是右室的 3 倍。',say:'溫度相同時，只看莫耳數。',ok:s=>s.p===s.q&&s.a===3*s.b,r:'體積比就是**莫耳數**的比。'}]},
 ck:{say:'比較莫耳數乘以溫度。',q:'左室 1 mol、600 K，右室 3 mol、200 K，隔板可以自由滑動。隔板停在哪裡？',o:['偏左','正中間','偏右'],a:1,h:['左室的溫度比較高。','','右室的莫耳數比較多。'],r:'$1×600=3×200$，兩邊體積**相同**。'},
 draw({k,s,dt}){const S=(a,p,b,q,o=[1])=>la('room',k,{a,p,b,q},dt,o);if(k==='try')return S(s.a,s.p,s.b,s.q);if(k==='guess')return S(2,300,2,300,[]);if(k==='check')return S(1,300,1,300,[]);return S(...k.split(',').map(Number))}}
);
// 5-2 氣體動力論
LS.push(
{id:'b1a',sec:'b1',s:'分子撞擊器壁',title:'看不見的分子，怎麼產生壓力？',
 guess:{say:'盒子裡的分子，速率全部變成兩倍。',q:'壓力變成幾倍？',o:['不變','兩倍','四倍'],a:2},
 cues:[
 {k:'20,1,1',d:11,t:'把氣體想成很多小球。每一個撞到器壁都會反彈，給器壁一個很小的衝量。',b:'把氣體想成很多小球|H|分子撞擊器壁，給一個**衝量**'},
 {k:'40,1,1',d:9,t:'撞擊的次數非常多，合起來就是穩定的推力。分子愈多，壓力愈大。',b:'很多次撞擊，合起來就是**壓力**'},
 {k:'20,2,1',d:11,t:'速率變成兩倍，每一次撞得兩倍重，次數也變成兩倍，所以壓力是四倍。',b:'撞擊力道 2 倍、次數 2 倍<br>壓力 **4 倍**'},
 {k:'20,1,1',d:11,clr:1,t:'寫成式子。式子裡的平均，是先把每一個速率平方，再取平均。',b:'壓力的式子|H|$$PV=\\frac{1}{3}Nm\\bar{v^2}$$$\\bar{v^2}$：速率平方的**平均值**'}],
 tr:{init:{n:10,v:1,w:1},ctl:[{k:'n',n:'分子數 $N$',min:10,max:40,step:10,u:' 個'},{k:'v',n:'速率是原來的',min:.5,max:2,step:.5,u:'',f:v=>v.toFixed(1)+' 倍'},{k:'w',n:'盒子的寬度是原來的',min:1,max:2,step:.5,u:'',f:v=>v.toFixed(1)+' 倍'}],task:[
  {t:'任務一：20 個分子、盒子不變，讓壓力變成 4 倍。',say:'速率的影響是平方。',ok:s=>s.n===20&&s.w===1&&s.v===2,r:'速率 **2 倍**，壓力 $2^2=4$ 倍。'},
  {t:'任務二：盒子變成 2 倍寬、速率 1 倍，讓壓力維持 1 倍。',say:'體積加倍，要補多少分子？',ok:s=>s.w===2&&s.v===1&&s.n===40,r:'分子數也要**加倍**，每單位體積的分子數不變。'}]},
 ck:{say:'體積加倍，速率也加倍。',q:'分子數不變，體積變成 2 倍，每個分子的速率也變成 2 倍。壓力變成幾倍？',o:['1 倍','2 倍','4 倍'],a:1,h:['速率的影響要平方。','','還要除以體積。'],r:'$\\frac{2^2}{2}=2$ 倍。'},
 draw({k,s,dt}){const S=(n,v,w,o=[0,1,2])=>la('box',k+w,{n,v,w},dt,o);if(k==='try')return S(s.n,s.v,s.w);if(k==='guess'||k==='check')return S(20,1,1,[]);return S(...k.split(',').map(Number),[0])}},
{id:'b2a',sec:'b2',s:'溫度代表什麼',title:'溫度到底在量什麼？',
 guess:{say:'氦氣和氬氣的溫度相同。氬原子比較重。',q:'哪一種原子的平均動能比較大？',o:['氦','氬','一樣大'],a:2},
 cues:[
 {k:'300,300',d:11,t:'改用分子的個數來寫，理想氣體方程式變成這樣。k 是波茲曼常數。',b:'改用分子的個數來寫|H|$$PV=NkT$$$k=1.38×10^{-23}$ J/K'},
 {k:'300,300',d:12,t:'和剛才壓力的式子比較，就得到分子的平均動能。它只和絕對溫度有關，而且成正比。',b:'溫度是平均動能的指標|H|$$\\bar{K}=\\frac{3}{2}kT$$'},
 {k:'300,300',d:10,t:'溫度相同，平均動能就相同。氬比較重，所以跑得比較慢。',b:'溫度相同：平均動能**相同**<br>比較重的，速率**比較慢**'},
 {k:'300,600',d:10,clr:1,t:'絕對溫度兩倍，平均動能就是兩倍。和氣體的種類、壓力、體積都沒有關係。',b:'和種類、壓力、體積**都無關**'}],
 tr:{init:{a:300,b:500},ctl:[{k:'a',n:'氦氣的溫度',min:200,max:600,step:50,u:' K'},{k:'b',n:'氬氣的溫度',min:200,max:600,step:50,u:' K'}],task:[
  {t:'任務一：讓兩種原子的平均動能相同。',say:'只看溫度。',ok:s=>s.a===s.b,r:'**溫度相同**就可以，和質量無關。'},
  {t:'任務二：讓氬的平均動能是氦的 2 倍。',say:'絕對溫度要兩倍。',ok:s=>s.b===2*s.a,r:'絕對溫度 **2 倍**。這時候氦的速率還是比較快。'}]},
 ck:{say:'要用絕對溫度。',q:'27 °C 的氣體，要讓分子的平均動能變成 2 倍，要加熱到幾度？',o:['54 °C','327 °C','600 °C'],a:1,h:['平均動能和絕對溫度成正比。','','600 是絕對溫度。'],r:'300 K 變成 600 K，也就是 **327 °C**。'},
 draw({k,s,dt}){const S=(a,b,o=[0,1])=>la('kin',k,{a,b},dt,o);if(k==='try')return S(s.a,s.b,[0,1,2]);if(k==='guess')return fr(150,room(20,20,150,100,300)+room(190,20,150,100,300)+mol(14,gg('k',60,dt),20,20,150,100,3.4,'b2')+mol(14,LV.s.c*.32,190,20,150,100,6,'b1',30)+T(95,142,'氦氣 300 K','bd')+T(265,142,'氬氣 300 K','bd'));if(k==='check')return fr(150,room(100,20,160,100,300)+mol(18,gg('k2',50,dt),100,20,160,100,4,'dkf')+T(180,142,'27 °C','bd'));return S(...k.split(',').map(Number))}},
{id:'b3a',sec:'b3',s:'氣體的內能',title:'一瓶氣體裡，藏著多少能量？',
 guess:{say:'裝有氦氣的鋼瓶，放在高速行駛的火車上。',q:'火車開得愈快，鋼瓶裡氣體的內能愈大嗎？',o:['愈大','不受影響'],a:1},
 cues:[
 {k:'1,300',d:11,t:'氣體裡所有分子的動能，和分子之間的位能，合起來稱為內能。',b:'內能是什麼|H|分子的**動能**＋分子間的**位能**'},
 {k:'1,300',d:11,t:'理想氣體的分子之間沒有作用力，所以沒有位能。單原子氣體，就是全部原子的移動動能。',b:'理想氣體：沒有位能<br>$$U=N\\bar{K}=\\frac{3}{2}nRT$$'},
 {k:'2,300',d:10,t:'2 莫耳的氦氣，溫度 300，內能大約是 7500 焦耳。',b:'$\\frac{3}{2}×2.0×8.31×300$<br>$=7.5×10^3$ J'},
 {k:'2,300',d:12,clr:1,t:'題目給壓力和體積，就用二分之三 PV。整瓶一起運動的動能，不算在內能裡。',b:'$$U=\\frac{3}{2}PV$$整瓶一起運動的動能**不算**'}],
 tr:{init:{n:1,T:300},ctl:[{k:'n',n:'莫耳數 $n$',min:1,max:4,step:1,u:' mol'},{k:'T',n:'絕對溫度 $T$',min:200,max:600,step:50,u:' K'}],task:[
  {t:'任務一：3 mol 的氦氣，讓內能和 2 mol、300 K 時相同。',say:'莫耳數乘以溫度要等於 600。',ok:s=>s.n===3&&s.T===200,r:'$nT$ **相同**，內能就相同，都是 7.5 kJ。'},
  {t:'任務二：讓內能超過 25 kJ。',say:'莫耳數和溫度都要大。',ok:s=>s.n*s.T*12.465>25000,r:'分子愈多、溫度愈高，內能**愈大**。'}]},
 ck:{say:'用壓力和體積來算。',q:'單原子理想氣體的壓力是 $1.0×10^5$ Pa，體積是 0.020 m³。內能是多少？',o:['$2.0×10^3$ J','$3.0×10^3$ J','$6.0×10^3$ J'],a:1,h:['還要乘以二分之三。','','是二分之三，不是 3。'],r:'$\\frac{3}{2}×1.0×10^5×0.020=3.0×10^3$ J。'},
 draw({k,s,dt}){const D=(n,t,o=1)=>{const U=n*t*.012465;return fr(o?222:186,room(40,30,180,140,t)+mol(n*8,gg('u'+k,60*Math.sqrt(t/300),dt),40,30,180,140,3.8,'b2')+rc_(40,30,180,140,'fill:none;stroke:currentColor;stroke-width:4')+(o?rc_(276,30,26,140,'fill:none;stroke:currentColor')+hb(276,170-U*4.6,26,U*4.6,'v',.75)+T(289,22,'內能 U','sm')+T(310,Math.max(44,174-U*4.6),U.toFixed(1)+' kJ','cv','start'):''),o?spn(['莫耳數 n',n+' mol'],['溫度 T',t+' K'],['內能 U',U.toFixed(1)+' kJ']):'')};if(k==='try')return D(s.n,s.T);if(k==='guess')return fr(140,gnd(116)+rc_(60,88,220,18,'fill:var(--b2,#f2b84b);stroke:currentColor')+[100,240].map(x=>bl(x,108,8,'#4c5866')).join('')+rc_(110,46,110,42,'fill:#8b949e;stroke:currentColor;rx:8')+mol(12,gg('t',45,dt),112,48,106,38,3,'b2')+VV(290,70,344,70,''));if(k==='check')return D(2,300,0);return D(...k.split(',').map(Number))}},
{id:'b4a',sec:'b4',s:'方均根速率',title:'分子跑得多快？',
 guess:{say:'教室裡的空氣分子一直在動。',q:'它們大約跑多快？',o:['像走路，每秒 1 公尺','像汽車，每秒 30 公尺','比聲音還快，每秒約 500 公尺'],a:2},
 cues:[
 {k:'32,300',d:11,t:'分子有快有慢，要選一個值來代表。先平方，再平均，最後開根號，稱為方均根速率。',b:'方均根速率|H|$$v_{\\text{rms}}=\\sqrt{\\bar{v^2}}$$'},
 {k:'32,300',d:10,t:'由平均動能的式子，就可以得到速率。',b:'$$v_{\\text{rms}}=\\sqrt{\\frac{3kT}{m}}=\\sqrt{\\frac{3RT}{M}}$$'},
 {k:'32,1200',d:9,t:'溫度愈高，分子愈快。絕對溫度變成 4 倍，速率才變成 2 倍。',b:'溫度 **4 倍**，速率 **2 倍**'},
 {k:'4,300',d:11,t:'分子愈輕，跑得愈快。同樣 300 度，氦原子每秒大約 1400 公尺。算的時候，分子量要換成公斤。',b:'愈輕，愈**快**<br>$M$ 要用 **kg/mol**'}],
 tr:{init:{g:1,T:300},ctl:[{k:'g',n:'氣體',min:0,max:3,step:1,u:'',f:v=>['氦（4）','氖（20）','氧（32）','氬（40）'][v]},{k:'T',n:'絕對溫度 $T$',min:300,max:1200,step:100,u:' K'}],task:[
  {t:'任務一：選氧氣，讓速率變成 300 K 時的 2 倍。',say:'溫度要變成幾倍？',ok:s=>s.g===2&&s.T===1200,r:'溫度 **4 倍**，$\\sqrt{4}=2$。'},
  {t:'任務二：300 K 時，讓分子跑得最快。',say:'愈輕的愈快。',ok:s=>s.g===0&&s.T===300,r:'**氦**最輕，大約 $1.4×10^3$ m/s。'}]},
 ck:{say:'速率和質量的平方根成反比。',q:'溫度相同，甲分子的質量是乙的 4 倍。甲的方均根速率是乙的幾倍？',o:['$\\frac{1}{4}$','$\\frac{1}{2}$','2'],a:1,h:['還要開根號。','','比較重的，跑得比較慢。'],r:'$\\frac{1}{\\sqrt{4}}=\\frac{1}{2}$ 倍。'},
 draw({k,s,dt}){const N={4:'氦',20:'氖',32:'氧',40:'氬'},D=(M,t,o=1)=>{const v=Math.sqrt(3*8.31*t/(M/1000)),r=2.6+M*.09;return fr(o?212:150,room(20,16,320,118,Math.min(700,t/2+100))+mol(12,gg('r'+k+M,v/7,dt),20,16,320,118,r,'b2')+rc_(20,16,320,118,'fill:none;stroke:currentColor;stroke-width:3')+(o?hb(20,162,v*.108,14,'v',.8)+T(20,156,'方均根速率','sm','start'):''),o?spn(['氣體',N[M]],['溫度 T',t+' K'],['方均根速率',v.toFixed(0)+' m/s']):'')};if(k==='try')return D([4,20,32,40][s.g],s.T);if(k==='guess')return D(32,300,0);if(k==='check')return fr(130,bl(100,64,26,'#2f6fe4','甲')+bl(250,64,13,'#d9604a','乙')+T(100,116,'質量 4m','bd')+T(250,116,'質量 m','bd'));return D(...k.split(',').map(Number))}},
{id:'b4b',sec:'b4',s:'速率的分布',title:'加熱以後，每個分子都變快嗎？',
 guess:{say:'同一瓶氣體，溫度升高。',q:'速率的分布圖會怎麼變？',o:['往右移，變寬、變矮','往右移，變窄、變高','形狀不變，只往右移'],a:0},
 cues:[
 {k:'300,40',d:11,t:'橫軸是速率，曲線愈高，表示那個速率附近的分子愈多。非常慢和非常快的都很少。',b:'速率的分布|H|大多數分子，速率接近**中間**'},
 {k:'600,40',d:10,t:'溫度升高，曲線往右移，而且變寬、變矮。',b:'溫度升高：**右移、變寬、變矮**'},
 {k:'600,40',d:10,t:'曲線下的面積，代表全部的分子，所以面積不變。',b:'曲線下的**面積不變**'},
 {k:'600,20',d:9,t:'換成比較輕的氣體，曲線也會往右移。',b:'氣體愈輕，曲線也**愈往右**'}],
 tr:{init:{T:300,M:0},ctl:[{k:'T',n:'絕對溫度 $T$',min:200,max:800,step:50,u:' K'},{k:'M',n:'氣體',min:0,max:1,step:1,u:'',f:v=>v?'氖（比較輕）':'氬'}],task:[
  {t:'任務一：讓曲線變得最寬、最矮。',say:'溫度要高，分子要輕。',ok:s=>s.T===800&&s.M===1,r:'**高溫、輕的氣體**，速率分布得最廣。'},
  {t:'任務二：用氬氣，讓曲線變得最窄、最高。',say:'溫度要低。',ok:s=>s.T===200&&s.M===0,r:'**低溫**時，大多數分子的速率很接近。'}]},
 ck:{say:'想想快和慢的分子。',q:'哪一個說法正確？',o:['高溫的氣體裡，沒有跑得慢的分子','低溫的氣體裡，也有跑得快的分子','同一瓶氣體裡，分子的速率都相同'],a:1,h:['曲線的左邊還是有一些分子。','','曲線有寬度，表示有快有慢。'],r:'溫度代表的是**平均**，每一瓶裡都有快的，也有慢的。'},
 draw({k,s}){const S=(t,M,o=[0,1])=>so('mb',{T:t,M:String(M)},o);if(k==='try')return S(s.T,s.M?20:40,[0,1,2]);if(k==='guess')return S(300,40,[]);if(k==='check')return S(600,40,[]);return S(...k.split(',').map(Number))}},
{id:'b5a',sec:'b5',s:'混合後的溫度',title:'抽走隔板，最後是幾度？',
 guess:{say:'絕熱的容器裡，1 莫耳 300 K 的氦氣，和 2 莫耳 450 K 的氖氣混合。',q:'最後的溫度，比較接近哪一邊？',o:['300 K','剛好中間，375 K','450 K'],a:2},
 cues:[
 {k:'1,300,2,450,0',d:11,t:'容器絕熱，也沒有作功，所以有兩個量不變，總莫耳數和總內能。',b:'兩個不變的量|H|**莫耳數**、**總內能**都不變'},
 {k:'1,300,2,450,1',d:12,t:'抽走隔板。把兩邊的內能加起來，約掉相同的係數，就得到混合後的溫度。',b:'$$T\'=\\frac{n_1T_1+n_2T_2}{n_1+n_2}$$'},
 {k:'1,300,2,450,1',d:10,t:'代入數字，是 400 度。450 那一邊的莫耳數比較多，所以比較接近它。',b:'$\\frac{1×300+2×450}{3}=400$ K'},
 {k:'1,300,2,450,1',d:11,clr:1,t:'混合以後溫度相同，兩種原子的平均動能也相同。不過氦比較輕，跑得比較快。',b:'溫度相同：平均動能**相同**<br>氦比較輕，速率**比較快**'}],
 tr:{init:{o:0,a:2,p:300,b:2,q:500},ctl:[{k:'o',n:'隔板',min:0,max:1,step:1,u:'',f:v=>v?'抽走':'有隔板'},{k:'a',n:'左室的莫耳數',min:1,max:4,step:1,u:' mol'},{k:'p',n:'左室的溫度',min:200,max:600,step:50,u:' K'},{k:'b',n:'右室的莫耳數',min:1,max:4,step:1,u:' mol'},{k:'q',n:'右室的溫度',min:200,max:600,step:50,u:' K'}],task:[
  {t:'任務一：不改變 300 K 和 500 K，抽走隔板後讓溫度是 450 K。',say:'右室的莫耳數要多一點。',ok:s=>s.o===1&&s.p===300&&s.q===500&&s.b===3*s.a,r:'莫耳數 **1：3**，$\\frac{300+3×500}{4}=450$ K。'},
  {t:'任務二：讓混合後的溫度剛好在兩邊的正中間，而且兩邊的溫度不同。',say:'兩邊要一樣多。',ok:s=>s.o===1&&s.a===s.b&&s.p!==s.q,r:'**莫耳數相同**時，才是直接平均。'}]},
 ck:{say:'題目給的是壓力和體積。',q:'絕熱容器裡，2.0 L、3.0 atm 和 4.0 L、1.5 atm 的單原子理想氣體混合。最後的壓力是多少？',o:['2.0 atm','2.25 atm','4.5 atm'],a:0,h:['','不可以直接平均。','混合後的體積變大了。'],r:'$\\frac{3.0×2.0+1.5×4.0}{2.0+4.0}=2.0$ atm。'},
 draw({k,s,dt}){const S=(a,p,b,q,O,o=[2,3])=>la('mix',k,{a,p,b,q,o:String(O)},dt,o);if(k==='try')return S(s.a,s.p,s.b,s.q,s.o,s.o?[2,3]:[0,1]);if(k==='guess')return S(1,300,2,450,0,[]);if(k==='check')return S(2,300,2,300,0,[]);const v=k.split(',').map(Number);return S(...v,v[4]?[2,3]:[0,1])}}
);
const GO={"a1a":[[[0,0]],[[0,100],[1,2]]],"a1b":[[[0,108]],[[0,76]]],"a2a":[[[0,2]],[[1,600],[0,4]]],"a3a":[[[0,100]],[[0,140]]],"a3b":[[[0,450]],[[0,200]]],"a4a":[[[0,27]],[[0,227]]],"a5a":[[[1,600]],[[1,600],[2,10]]],"a5b":[[[0,1],[1,6]],[[0,4],[1,3]]],"a6a":[[[0,400]],[[0,600]]],"a6b":[[[1,200]],[[0,3],[1,400]]],"b1a":[[[0,20],[1,2]],[[1,1],[2,2],[0,40]]],"b2a":[[[1,300]],[[1,600]]],"b3a":[[[0,3],[1,200]],[[0,4],[1,600]]],"b4a":[[[0,2],[1,1200]],[[0,0],[1,300]]],"b4b":[[[0,800],[1,1]],[[0,200],[1,0]]],"b5a":[[[1,1],[3,3],[0,1]],[[1,2],[3,2]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'he',book:'index.html',secs:{"a1":{"no":"一","t":"氣體的壓力","p":"5-1 理想氣體狀態方程式","hue":0},"a2":{"no":"二","t":"體積和壓力","p":"5-1 理想氣體狀態方程式","hue":0},"a3":{"no":"三","t":"溫度的影響","p":"5-1 理想氣體狀態方程式","hue":0},"a4":{"no":"四","t":"定容氣體溫度計","p":"5-1 理想氣體狀態方程式","hue":0},"a5":{"no":"五","t":"理想氣體方程式","p":"5-1 理想氣體狀態方程式","hue":0},"a6":{"no":"六","t":"漏氣、連通與隔板","p":"5-1 理想氣體狀態方程式","hue":0},"b1":{"no":"一","t":"壓力的來源","p":"5-2 氣體動力論","hue":0},"b2":{"no":"二","t":"平均動能與溫度","p":"5-2 氣體動力論","hue":0},"b3":{"no":"三","t":"氣體的內能","p":"5-2 氣體動力論","hue":0},"b4":{"no":"四","t":"分子的速率","p":"5-2 氣體動力論","hue":0},"b5":{"no":"五","t":"氣體的混合","p":"5-2 氣體動力論","hue":0}},lessons:LS});
