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
// 選修 III 第 1 章（上）「老師來教你」共用的畫圖工具（圖優先用講義的 sims-ro.js）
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
const HB={v:'v',λ:'x',lambda:'x',y:'x',A:'x',F:'f',f:'a'};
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
// 1-1 波動的性質、1-2 週期波
LS.push(
{id:'a1a',sec:'a1',s:'波帶走什麼',title:'波跑過去了，繩子有跟著走嗎？',
 guess:{say:'在繩子的一端甩一下，隆起沿著繩子跑到另一端。',q:'繩子上的每一小段，也跟著往另一端跑嗎？',o:['會，跟著波一起走','不會，只在原處上下動'],a:1},
 cues:[
 {k:'p',d:9,t:'看橘色的記號。波經過的時候，它只是上下動，左右的位置沒有改變。',b:'記號只在原處**上下振動**'},
 {k:'p',d:10,t:'擾動一點一點往外傳，這種現象稱為波動。傳遞波的物質，稱為介質。',b:'擾動往外傳，介質留在原地|H|**介質**：傳遞波的物質'},
 {k:'p',d:9,t:'所以波傳遞的是能量和擾動，不是介質本身。',b:'傳遞的是**能量和擾動**'},
 {k:'c',d:10,clr:1,t:'只甩一下，是脈衝波。規律地一直甩，就是週期波。',b:'脈衝波與週期波|H|甩一下：**脈衝波**<br>一直規律地甩：**週期波**'}],
 tr:{init:{m:0,A:20},ctl:[{k:'m',n:'波的種類',min:0,max:1,step:1,u:'',f:v=>v?'週期波':'脈衝波'},{k:'A',n:'波的高度',min:10,max:40,step:5,u:' cm'}],task:[
  {t:'任務一：換成一連串相同的波形。',say:'要一直規律地甩。',ok:s=>s.m===1,r:'**週期波**經過時，記號還是在原處上下振動。'},
  {t:'任務二：甩一下就好，讓記號升到 40 cm 高。',say:'只甩一下，是哪一種波？',ok:s=>s.m===0&&s.A===40,r:'波愈高，記號動得愈大，帶的能量**愈多**。左右還是沒有移動。'}]},
 ck:{say:'想想記號怎麼動。',q:'平靜的湖面漂著一片葉子，水波經過以後，葉子會怎麼樣？',o:['被波帶到岸邊','大致在原處上下起伏','沉下去'],a:1,h:['波傳遞的不是水。','','波經過後，水面會恢復。'],r:'水是**介質**，留在原處附近，葉子也是。'},
 draw({k,s,dt}){const S=(m,A,o=[0,1])=>la('rope',k+m,{m,A},dt,o);if(k==='try')return S(s.m?'c':'p',s.A);if(k==='guess')return S('p',30,[]);if(k==='check')return fr(130,(()=>{const c=tk('leaf',dt),y=x=>10*Math.sin(x/24-c*3);let d='M0 130';for(let x=0;x<=360;x+=6)d+=`L${x} ${(80-y(x)).toFixed(1)}`;return`<path d="${d}L360 130z" style="fill:#2f6fe4;opacity:.45"/><ellipse cx="180" cy="${(74-y(180)).toFixed(1)}" rx="22" ry="7" style="fill:#4a9a5b;stroke:currentColor"/>`})());return S(k,30)}},
{id:'a2a',sec:'a2',s:'橫波與縱波',title:'波往右走，質點往哪邊動？',
 guess:{say:'推拉一條長彈簧，密的部分往前跑。',q:'彈簧的每一圈，往哪個方向振動？',o:['上下','前後，和波同一個方向'],a:1},
 cues:[
 {k:'x',d:10,t:'看上面那一排。質點上下振動，和波前進的方向垂直，稱為橫波。繩波就是橫波。',b:'看介質往哪個方向振動|H|振動和前進方向**垂直**：**橫波**'},
 {k:'x',d:10,t:'下面那一排，質點左右振動，和波前進的方向平行，稱為縱波。聲波就是縱波。',b:'振動和前進方向**平行**：**縱波**'},
 {k:'x',d:10,t:'橫波有波峰和波谷。縱波沒有高低，而是有密部和疏部。',b:'橫波：**波峰、波谷**<br>縱波：**密部、疏部**'},
 {k:'x',d:11,clr:1,t:'地震時，縱波跑得比較快，先到。橫波比較慢，但是搖晃通常比較厲害。預警就是利用這段時間差。',b:'地震：縱波（P 波）**先到**<br>橫波（S 波）後到，搖得比較大'}],
 tr:{init:{q:45},ctl:[{k:'q',n:'振動方向和前進方向的夾角',min:0,max:90,step:15,u:'°'}],task:[
  {t:'任務一：讓它變成橫波。',say:'振動和前進的方向要垂直。',ok:s=>s.q===90,r:'夾角 **90°**，看得到波峰和波谷。'},
  {t:'任務二：讓它變成縱波。',say:'振動和前進的方向要平行。',ok:s=>s.q===0,r:'夾角 **0°**，看得到密部和疏部。'}]},
 ck:{say:'想想空氣分子怎麼動。',q:'喇叭的紙盆前後振動，聲音往前傳。空氣中的聲波是哪一種波？',o:['橫波','縱波','都不是'],a:1,h:['空氣分子是前後振動。','','和前進方向平行的，有名稱。'],r:'空氣分子前後振動，和前進方向**平行**，是縱波。'},
 draw({k,s,dt}){const W=(q,o=1)=>{const c=tk('w'+k,dt),a=q;let g='';for(let j=0;j<4;j++)for(let i=0;i<28;i++){const x=12+i*12.6,u=8*Math.sin(c*2.4-2*PI*x/140);g+=`<circle cx="${(x+u*cn(a)).toFixed(1)}" cy="${(66+j*18-u*sn(a)*1.6).toFixed(1)}" r="${i===13?5:3.4}" class="${i===13?'b1':'dkf'}"/>`}return fr(o?186:150,arr(120,18,240,18,'dkl')+T(180,38,'波的前進方向','sm')+g,o?spn(['振動方向和前進方向',q===90?'垂直':q===0?'平行':'夾 '+q+'°']):'')};if(k==='try')return W(s.q);if(k==='guess'){const c=tk('sp',dt);let d='M10 70';for(let i=0;i<60;i++){const x=14+i*5.6+6*Math.sin(c*2.4-i*.27);d+=`L${x.toFixed(1)} ${i%2?48:92}`}return fr(140,`<path d="${d}" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round"/>`+arr(130,120,230,120,'dkl')+T(180,28,'波往右傳','sm'))}if(k==='check')return W(0,0);return la('long',k,{A:7},dt,[])}},
{id:'a3a',sec:'a3',s:'兩種速度',title:'波很快，繩子上的點也一樣快嗎？',
 guess:{say:'三角形的波以每秒 4 公尺向右通過 P 點。',q:'P 點的速度也是每秒 4 公尺嗎？',o:['是','不是，兩件事不一樣'],a:1},
 cues:[
 {k:'a,.2',d:10,t:'有兩個不同的速度。波速，是波形前進的速率，在同一條繩子上是固定的。',b:'兩個完全不同的速度|H|**波速**：波形前進的速率，固定'},
 {k:'a,.2',d:10,t:'質點的速度，是繩子上某一點上下振動的速度，每一刻都可能改變。',b:'**質點的速度**：上下振動，會改變'},
 {k:'a,.2',d:10,t:'前緣通過 P 點，P 點等速上升。',b:'三角形的波最容易看清楚|H|前緣通過：**上升**'},
 {k:'a,.4',d:8,t:'後緣通過，P 點等速下降。',b:'後緣通過：**下降**'},
 {k:'a,.2',d:12,clr:1,t:'前緣長 0.8 公尺，花 0.2 秒通過。P 點上升 0.1 公尺，速度只有每秒 0.5 公尺，比波速小很多。',b:'前緣通過：$\\frac{0.80}{4.0}=0.20$ s<br>P 點：$\\frac{0.10}{0.20}=0.50$ m/s'}],
 tr:{init:{m:0,t:0},ctl:[{k:'m',n:'波的形狀',min:0,max:1,step:1,u:'',f:v=>v?'前緣較陡':'前後對稱'},{k:'t',n:'時間 $t$',min:0,max:.6,step:.01,u:'',f:v=>v.toFixed(2)+' s'}],task:[
  {t:'任務一：前後對稱的波，找出波峰到達 P 點的時刻。',say:'P 點要升到最高。',ok:s=>s.m===0&&Math.abs(s.t-.3)<.006,r:'0.30 s，P 點的位移最大，正要由上升變成**下降**。'},
  {t:'任務二：換成前緣較陡的波，讓 P 點正在上升。',say:'前緣比較短，通過的時間也比較短。',ok:s=>s.m===1&&s.t>.105&&s.t<.195,r:'斜邊愈**陡**，P 點的速度愈大，這裡是 1.0 m/s。波速還是 4.0 m/s。'}]},
 ck:{say:'波速固定。',q:'同一條繩子，波的長度不變，高度變成 2 倍。通過 P 點時，質點的速度怎麼變？',o:['不變','變成 2 倍','變成一半'],a:1,h:['同樣的時間，要升得更高。','','時間沒有改變，高度變大了。'],r:'時間相同，高度 **2 倍**，速度就是 2 倍。'},
 draw({k,s}){const S=(m,t,o=[0,1])=>so('uv',{m,t},o);if(k==='try')return S(s.m?'b':'a',s.t,[0,1,2]);if(k==='guess'||k==='check')return fr(130,dash(20,96,344,96)+wv(x=>50*tri(x-150,64,64),20,344,96,RP)+arr(130,28,190,28,'v')+T(198,33,'4.0 m/s','cv','start')+bl(240,96,9,'#d9604a','P'));const v=k.split(',');return S(v[0],+v[1])}},
{id:'a4a',sec:'a4',s:'繩波的波速',title:'怎麼讓波跑得更快？',
 guess:{say:'同一條繩子，想讓波跑得比較快。',q:'應該怎麼做？',o:['甩得更用力','甩得更快','把繩子拉得更緊'],a:2},
 cues:[
 {k:'40,.4',d:10,t:'兩條繩子一樣長，同時出發。乙繩比較重，波跑得比較慢。',b:'只看張力和線密度|H|繩子愈**重**，波愈慢'},
 {k:'160,.1',d:9,t:'乙繩拉得比較緊，波就跑得比較快。',b:'拉得愈**緊**，波愈快'},
 {k:'160,.1',d:10,t:'繩子的輕重，用線密度來表示，就是每一公尺的質量。',b:'線密度：$$\\mu=\\frac{m}{L}$$'},
 {k:'160,.1',d:10,t:'波速等於張力除以線密度，再開根號。',b:'$$v=\\sqrt{\\frac{F}{\\mu}}$$'},
 {k:'160,.1',d:10,clr:1,t:'波速和振幅、頻率、波形都沒有關係。甩得用力，波比較高，但不會比較快到。',b:'和振幅、頻率、波形**都無關**'}],
 tr:{init:{F:40,m:.4},ctl:[{k:'F',n:'乙繩的張力 $F$',min:10,max:160,step:10,u:' N'},{k:'m',n:'乙繩的線密度 $\\mu$',min:.05,max:.4,step:.05,u:'',f:v=>v.toFixed(2)+' kg/m'}],task:[
  {t:'任務一：讓兩個波同時到達。',say:'甲繩是 40 牛頓、0.10 公斤每公尺。',ok:s=>Math.abs(s.F/s.m-400)<1,r:'只要 $\\frac{F}{\\mu}$ **相同**，波速就相同。'},
  {t:'任務二：讓乙的波速是甲的 2 倍。',say:'張力除以線密度，要變成 4 倍。',ok:s=>Math.abs(s.F/s.m-1600)<1,r:'開根號以後是 2 倍，所以 $\\frac{F}{\\mu}$ 要 **4 倍**。'}]},
 ck:{say:'波速和張力的平方根成正比。',q:'同一條繩子，波速是 30 m/s，張力是 90 N。要讓波速變成 60 m/s，張力要多大？',o:['180 N','360 N','8100 N'],a:1,h:['還要考慮開根號。','','波速 2 倍，張力是 $2^2$ 倍。'],r:'張力要變成 **4 倍**，$4×90=360$ N。'},
 draw({k,s,dt}){const S=(F,m,o=[0,1])=>la('race',k,{F,m},dt,o);if(k==='try')return S(s.F,s.m);if(k==='guess'||k==='check')return la('rope','g'+k,{m:'p',A:25},dt,[]);return S(...k.split(',').map(Number))}},
{id:'b1a',sec:'b1',s:'週期波的量',title:'甩得比較快，波會變怎樣？',
 guess:{say:'同一條繩子，甩得愈來愈快。',q:'波會怎麼改變？',o:['跑得比較快','波長變短','波長變長'],a:1},
 cues:[
 {k:'2,2,30',d:10,t:'振幅，是質點離開平衡位置的最大距離。波長，是相鄰兩個波峰之間的距離。',b:'五個量|H|**振幅** $A$、**波長** $\\lambda$'},
 {k:'2,2,30',d:9,t:'頻率，是質點每秒振動的次數。週期是頻率的倒數。',b:'**頻率** $f$、**週期** $T=\\frac{1}{f}$'},
 {k:'2,2,30',d:10,t:'質點振動一次，波剛好前進一個波長。所以波速等於頻率乘以波長。',b:'波速、頻率和波長|H|$$v=\\frac{\\lambda}{T}=f\\lambda$$'},
 {k:'3,2,30',d:12,clr:1,t:'頻率由波源決定，波速由介質決定，波長是算出來的。所以甩得愈快，波長愈短，波速不變。',b:'頻率：**波源**決定<br>波速：**介質**決定<br>波長：$\\lambda=\\frac{v}{f}$ 算出來'}],
 tr:{init:{f:2,v:2,A:30},ctl:[{k:'f',n:'頻率 $f$',min:1,max:3,step:.5,u:'',f:v=>v.toFixed(1)+' Hz'},{k:'v',n:'波速 $v$',min:1,max:3,step:.5,u:'',f:v=>v.toFixed(1)+' m/s'},{k:'A',n:'振幅 $A$',min:10,max:40,step:5,u:' cm'}],task:[
  {t:'任務一：波速保持 2.0 m/s，讓波長變成 2.0 m。',say:'只能改變頻率。',ok:s=>s.v===2&&s.f===1,r:'頻率變成一半，波長就變成 **2 倍**。'},
  {t:'任務二：頻率 3.0 Hz，讓波長是 1.0 m。',say:'波速等於頻率乘以波長。',ok:s=>s.f===3&&s.v===3,r:'$v=3.0×1.0=3.0$ m/s。改振幅**不會**影響波長。'}]},
 ck:{say:'質點一個週期走 4 個振幅。',q:'振幅是 5.0 cm。一個週期內，波前進一個波長，繩上的一個質點走了多長的路？',o:['5.0 cm','10 cm','20 cm'],a:2,h:['這只是從平衡位置到最高點。','還要再回來。',''],r:'上、下、上，來回共 $4×5.0=20$ cm，但是一直在**原處**。'},
 draw({k,s,dt}){const S=(f,v,A,o=[0,1])=>la('per',k,{f,v,A,p:LV.k==='per'+k?LV.s.p||0:0},dt,o);if(k==='try')return S(s.f,s.v,s.A);if(k==='guess'||k==='check')return S(2,2,30,[]);return S(...k.split(',').map(Number))}},
{id:'b2a',sec:'b2',s:'波形圖與振動圖',title:'兩張圖長得一樣，意思一樣嗎？',
 guess:{say:'一張正弦曲線，橫軸是時間。',q:'相鄰兩個波峰的距離，代表什麼？',o:['波長','週期','波速'],a:1},
 cues:[
 {k:'x',d:10,t:'看上面的圖，橫軸是位置。它像是替整條繩子拍一張照片，相鄰兩個波峰的距離是波長。',b:'先看橫軸|H|橫軸是**位置**：讀**波長**'},
 {k:'x',d:10,t:'下面的圖，橫軸是時間。它只盯著 P 點，記錄它的高低，相鄰兩個波峰的距離是週期。',b:'橫軸是**時間**：讀**週期**'},
 {k:'x',d:9,t:'兩個橘色圓點，都是 P 點現在的高度，永遠相同。',b:'兩個圓點，高度永遠**相同**'},
 {k:'x',d:9,clr:1,t:'要求波速，兩張圖都需要。波長除以週期。',b:'$$v=\\frac{\\lambda}{T}=\\frac{4.0}{2.0}=2.0\\text{ m/s}$$'}],
 tr:{init:{t:.4},ctl:[{k:'t',n:'時間 $t$',min:0,max:4,step:.02,u:'',f:v=>v.toFixed(2)+' s'}],task:[
  {t:'任務一：讓 P 點到達最低點。',say:'半個週期以後。',ok:s=>Math.abs(s.t-1)<.05||Math.abs(s.t-3)<.05,r:'P 點由最高到最低，需要 **半個週期**，1.0 s。'},
  {t:'任務二：從 0 開始，讓波前進 8.0 m。',say:'8 公尺是幾個波長？',ok:s=>s.t>3.97,r:'8.0 m 是 **2 個波長**，剛好經過 2 個週期，4.0 s。'}]},
 ck:{say:'先看橫軸。',q:'波形圖上相鄰兩個波峰相距 0.60 m，振動圖上相鄰兩個波峰相距 0.50 s。波速是多少？',o:['0.30 m/s','0.83 m/s','1.2 m/s'],a:2,h:['不是相乘。','波長要放在分子。',''],r:'$v=\\frac{0.60}{0.50}=1.2$ m/s。'},
 draw({k,s,dt}){if(k==='try')return so('xt',{t:s.t},[0]);if(k==='guess')return fr(170,arr(40,90,340,90,'dkl')+arr(40,150,40,16,'dkl')+wv(x=>42*Math.sin((x-40)/20),40,330,90,ls('x',2.6))+T(336,112,'時間 t','sm','end')+T(48,24,'位移 y','sm','start'));if(k==='check')return la('per','c',{f:2,v:2,A:30,p:0},0,[]);return la('xt',k,{},dt,[])}},
{id:'b2b',sec:'b2',s:'同相與反相',title:'哪兩點會一起上、一起下？',
 guess:{say:'繩子上有兩個點，相距半個波長。',q:'它們的振動有什麼關係？',o:['永遠一起上、一起下','永遠一個上、一個下','沒有關係'],a:1},
 cues:[
 {k:'1',d:10,t:'相距一個波長的兩點，振動完全相同，稱為同相。',b:'兩個點同步或相反|H|相距 $\\lambda$：**同相**'},
 {k:'.5',d:10,t:'相距半個波長的兩點，永遠一上一下，稱為反相。位移相加等於零。',b:'相距 $\\frac{\\lambda}{2}$：**反相**<br>位移相加等於零'},
 {k:'1.5',d:10,t:'再多隔一個波長，結果也相同。相距一又二分之一個波長，還是反相。',b:'再多一個 $\\lambda$，結果**相同**'}],
 tr:{init:{d:.25},ctl:[{k:'d',n:'Q 點和 P 點的距離',min:.25,max:2,step:.25,u:'',f:v=>v.toFixed(2)+' 個波長'}],task:[
  {t:'任務一：讓 Q 和 P 反相。',say:'一個在最高，另一個就在最低。',ok:s=>s.d%1===.5,r:'相距半個波長，或再加上整數個波長，都是**反相**。'},
  {t:'任務二：讓 Q 和 P 同相，而且距離最近。',say:'要相距一個波長。',ok:s=>s.d===1,r:'最近的同相點，相距剛好一個**波長**。'}]},
 ck:{say:'算算看是幾個波長。',q:'波長是 0.40 m，兩點相距 1.0 m。它們的振動是什麼關係？',o:['同相','反相','都不是'],a:1,h:['1.0 不是 0.40 的整數倍。','','算算看，是 2.5 個波長。'],r:'$\\frac{1.0}{0.40}=2.5$ 個波長，是**反相**。'},
 draw({k,s,dt}){const W=(d,o=1,q=1)=>{const c=tk('ph'+k,dt),L=120,X=x=>30+x*L,y=x=>38*Math.sin(2*PI*(x-30)/L-c*2.4),p=X(.35),z=X(.35+d);return fr(o?180:150,dash(20,80,346,80)+wv(y,20,344,80,RP)+seg2(p,80,p,80-y(p),'gl thin')+bl(p,80-y(p),10,'#d9604a','P')+(d?seg2(z,80,z,80-y(z),'gl thin')+bl(z,80-y(z),10,'#2f6fe4','Q'):'')+(q?dim(p,z,142,d===1?'λ':d.toFixed(2)+' λ'):''),o?spn(['Q 和 P 的振動',d%1===0?'同相':d%1===.5?'反相':'不同相，也不反相']):'')};if(k==='try')return W(s.d);if(k==='guess')return W(.5,0,0);if(k==='check')return W(2,0,0);return W(+k)}},
{id:'b3a',sec:'b3',s:'質點往哪動',title:'只有一張照片，看得出 P 點往哪動嗎？',
 guess:{say:'波向右走。P 點的左邊，剛好有一個波峰。',q:'P 點接下來會怎麼動？',o:['往上','往下','沿著波形往右'],a:0},
 cues:[
 {k:'r,.4',d:11,t:'方法只有一個。把整個波形，沿著前進方向移動一點點，看同一個位置變高還是變低。',b:'畫出下一刻的波形|H|波形**移動一點點**，看 P 點變高還是變低'},
 {k:'r,.4',d:10,t:'虛線是下一刻。在 P 點的位置，虛線比較高，所以 P 點正往上。',b:'虛線比較高：正**往上**'},
 {k:'l,.4',d:9,t:'波改成向左走，同一個點，就變成往下。',b:'波反過來，方向也**相反**'},
 {k:'r,.25',d:10,clr:1,t:'在波峰或波谷，速度是零。在平衡位置，速度最大。質點只會上下動，不會沿著曲線滑。',b:'波峰、波谷：速度**零**<br>平衡位置：速度**最大**'}],
 tr:{init:{x:.1,m:0},ctl:[{k:'x',n:'P 點的位置（波長的倍數）',min:0,max:2,step:.05,u:'',f:v=>v.toFixed(2)},{k:'m',n:'波的方向',min:0,max:1,step:1,u:'',f:v=>v?'向左':'向右'}],task:[
  {t:'任務一：波向右，讓 P 點往上，而且速度最大。',say:'要在平衡位置，左邊的鄰居比較高。',ok:s=>s.m===0&&Math.abs(s.x%1-.5)<.01,r:'在**平衡位置**，而且波峰正從左邊過來。'},
  {t:'任務二：波改成向左，讓 P 點的速度是零。',say:'要在最高或最低的地方。',ok:s=>s.m===1&&(Math.abs(s.x%1-.25)<.01||Math.abs(s.x%1-.75)<.01),r:'在**波峰或波谷**，這一瞬間靜止，和波的方向無關。'}]},
 ck:{say:'看波來的那一邊。',q:'波向右前進，P 點在波峰的右邊 $\\frac{1}{8}$ 個波長。至少再過多久，P 點會到最高點？',o:['$\\frac{T}{8}$','$\\frac{T}{4}$','$\\frac{7T}{8}$'],a:0,h:['','波峰只要再走八分之一個波長。','波峰是朝著 P 過來的。'],r:'波峰走 $\\frac{\\lambda}{8}$，需要 **$\\frac{T}{8}$**。'},
 draw({k,s}){const S=(m,x,o=[0,1])=>so('dir',{m,x},o);if(k==='try')return S(s.m?'l':'r',s.x);if(k==='guess'||k==='check'){const q=k==='guess'?.4:.375,p=60+q*200;return fr(160,dash(20,90,340,90)+wv(x=>44*Math.sin(2*PI*(x-60)/200),20,340,90,RP)+bl(p,90-44*Math.sin(2*PI*q),10,'#d9604a','P')+arr(130,24,200,24,'dkl')+T(210,29,'波的方向','sm','start'))}const v=k.split(',');return S(v[0],+v[1])}}
);
// 1-3 波的反射與透射、1-4 波的疊加與駐波
LS.push(
{id:'c1a',sec:'c1',s:'端點的反射',title:'波撞到牆，回來時還朝上嗎？',
 guess:{say:'繩子的末端綁死在牆上。一個朝上的波傳過去。',q:'反射回來的波，朝哪一邊？',o:['朝上','朝下','不會反射'],a:1},
 cues:[
 {k:'x',d:10,t:'末端綁死，不能動，稱為固定端。反射的波上下顛倒，左右也相反。',b:'兩種末端|H|**固定端**：上下顛倒'},
 {k:'o',d:10,t:'末端可以自由上下，稱為自由端。反射的波上下不顛倒。',b:'**自由端**：上下不顛倒'},
 {k:'x',d:11,t:'為什麼固定端會顛倒？隆起的波把牆往上拉，牆就以相同大小的力，把繩子往下拉。',b:'為什麼固定端會顛倒|H|繩子往上拉牆<br>牆往**下**拉繩子'},
 {k:'o',d:11,t:'自由端沒有東西拉住小環，小環會衝到兩倍高，再把繩子往上帶。',b:'自由端：最高到 **2 倍**'},
 {k:'o',d:9,clr:1,t:'兩種情形都一樣的是，波速、波長、頻率和振幅，都不變。',b:'波速、波長、頻率、振幅：**都不變**'}],
 tr:{init:{m:1,A:3},ctl:[{k:'m',n:'右邊的末端',min:0,max:1,step:1,u:'',f:v=>v?'自由端':'固定端'},{k:'A',n:'波的高度',min:2,max:4,step:.5,u:'',f:v=>v.toFixed(1)+' cm'}],task:[
  {t:'任務一：讓反射波上下顛倒。',say:'末端不可以動。',ok:s=>s.m===0,r:'**固定端**的位移永遠是零。'},
  {t:'任務二：讓末端最高衝到 8.0 cm。',say:'末端要能動，而且是波高的 2 倍。',ok:s=>s.m===1&&s.A===4,r:'**自由端**最大的位移是振幅的 2 倍，$2×4.0=8.0$ cm。'}]},
 ck:{say:'每遇到固定端，就顛倒一次。',q:'朝上的脈衝波，先遇到固定端，反射後再遇到另一端的固定端。第二次反射後朝哪裡？',o:['朝上','朝下'],a:0,h:['','一共顛倒了兩次。'],r:'顛倒**兩次**，又變回朝上。'},
 draw({k,s,dt}){const S=(m,A,o=[1,2])=>la('refl',k,{m,A},dt,o);if(k==='try')return S(s.m?'o':'x',s.A);if(k==='guess'||k==='check')return fr(130,dash(24,90,330,90)+wv(x=>46*hump(x-110,40),24,330,90,RP)+wall(330,90,80)+(k==='check'?wall(12,90,80):'')+arr(150,40,200,40,'dkl'));return S(k,3,[2])}},
{id:'c2a',sec:'c2',s:'反射與透射',title:'細繩接粗繩，波會怎麼走？',
 guess:{say:'細的繩子接上粗的繩子，波由細繩傳過去。',q:'到了接點，會發生什麼事？',o:['全部通過','全部反射','一部分反射，一部分通過'],a:2},
 cues:[
 {k:'4',d:11,t:'到了交界，一部分回頭，稱為反射波。一部分進入另一條繩子，稱為透射波。',b:'一部分反射，一部分透射|H|**反射波**、**透射波**'},
 {k:'4',d:10,t:'由輕繩傳向重繩，反射波顛倒，像固定端。透射波變慢。',b:'輕繩到重繩：反射波**顛倒**'},
 {k:'.25',d:10,t:'由重繩傳向輕繩，反射波不顛倒，像自由端。透射波變快。',b:'重繩到輕繩：反射波**不顛倒**'},
 {k:'4',d:12,clr:1,t:'判斷的順序。張力相同，線密度大的波速慢。頻率不變，所以波速慢的，波長就短。透射波一定不顛倒。',b:'判斷的順序|H|張力相同：$\\mu$ 大的**慢**<br>頻率**不變**，慢的波長**短**<br>透射波一定**不顛倒**'}],
 tr:{init:{r:1,A:3},ctl:[{k:'r',n:'乙繩的線密度是甲繩的',min:0,max:3,step:1,u:'',f:v=>['¼ 倍','1 倍','4 倍','9 倍'][v]},{k:'A',n:'入射波的高度',min:2,max:4,step:.5,u:'',f:v=>v.toFixed(1)+' cm'}],task:[
  {t:'任務一：讓透射波的波速剛好是甲繩的一半。',say:'波速和線密度的平方根成反比。',ok:s=>s.r===2,r:'線密度 **4 倍**，波速 $\\frac{1}{\\sqrt{4}}=\\frac{1}{2}$ 倍，反射波顛倒。'},
  {t:'任務二：讓反射波朝上，不顛倒。',say:'要由重繩傳向輕繩。',ok:s=>s.r===0,r:'乙繩比較**輕**，交界就像自由端。'}]},
 ck:{say:'頻率不變。',q:'甲、乙兩繩的線密度比是 1：9。週期波由甲繩傳到乙繩，在甲繩的波長是 18 cm。在乙繩的波長是多少？',o:['2.0 cm','6.0 cm','54 cm'],a:1,h:['要開根號。','','乙繩比較重，波比較慢。'],r:'波速比 3：1，頻率相同，$\\frac{18}{3}=6.0$ cm。'},
 draw({k,s,dt}){const S=(r,A,o=[0,1])=>la('joint',k+r,{r,A},dt,o);if(k==='try')return S([.25,1,4,9][s.r],s.A);if(k==='guess'||k==='check')return fr(120,wv(x=>42*hump(x-90,36),20,180,80,'stroke:#c98a3c;stroke-width:3.5')+ln1(180,80,342,80,1).replace(/stroke-width:[\d.]+/,'stroke-width:10')+arr(130,30,176,30,'dkl')+T(90,108,'甲（細）','sm')+T(262,108,'乙（粗）','sm'));return S(+k,3)}},
{id:'d1a',sec:'d1',s:'疊加原理',title:'兩個波相撞，會彈開嗎？',
 guess:{say:'兩個波在繩子上迎面相遇。',q:'相遇以後會怎麼樣？',o:['互相彈開','穿過去，各自恢復原狀','都消失'],a:1},
 cues:[
 {k:'3,2',d:10,t:'重疊的時候，每一點的位移，等於兩個波各自造成的位移相加。這是疊加原理。',b:'位移直接相加|H|$$y=y_1+y_2$$'},
 {k:'3,2',d:10,t:'重疊以後，各自繼續前進，形狀和速度都不變，好像沒有遇到對方。',b:'分開後：**各自恢復**'},
 {k:'3,2',d:9,t:'兩個都向上，位移變大，稱為建設性干涉。',b:'方向相同：**建設性干涉**'},
 {k:'3,-3',d:11,t:'一個向上，一個向下，位移變小，稱為破壞性干涉。大小相同時，那一瞬間繩子剛好是平的。',b:'方向相反：**破壞性干涉**'}],
 tr:{init:{a:3,b:2},ctl:[{k:'a',n:'甲波的高度',min:-4,max:4,step:1,u:'',f:v=>sgn(v)+' cm'},{k:'b',n:'乙波的高度',min:-4,max:4,step:1,u:'',f:v=>sgn(v)+' cm'}],task:[
  {t:'任務一：讓兩個波重疊時，剛好完全抵銷。',say:'一個向上，一個向下，一樣大。',ok:s=>s.a===-s.b&&s.a!==0,r:'那一瞬間繩子是平的，但是兩個波**沒有消失**，之後又分開。'},
  {t:'任務二：讓重疊時的位移是 +6 cm。',say:'兩個都要向上。',ok:s=>s.a+s.b===6,r:'位移帶正負號**相加**。'}]},
 ck:{say:'先相加，再想分開以後。',q:'甲波向上 4.0 cm，乙波向下 6.0 cm，重疊以後又分開。分開後，乙波是什麼樣子？',o:['向下 2.0 cm','向下 6.0 cm','向上 4.0 cm'],a:1,h:['這是重疊那一瞬間的位移。','','兩個波不會互相交換。'],r:'分開後**各自恢復**，乙波還是向下 6.0 cm。'},
 draw({k,s,dt}){const S=(a,b,o=[1])=>la('sup',k,{a,b},dt,o);if(k==='try')return S(s.a,s.b,[0,1]);if(k==='guess'||k==='check'){const z=k==='check',f=x=>(z?40:42)*hump(x-90,40)+(z?-60:30)*hump(x-270,40);return fr(170,dash(20,84,340,84)+wv(f,20,340,84,RP)+arr(120,26,165,26,'dkl')+arr(240,26,195,26,'dkl')+T(90,z?152:120,'甲','bd')+T(270,z?164:120,'乙','bd'))}return S(...k.split(',').map(Number))}},
{id:'d2a',sec:'d2',s:'駐波',title:'波為什麼會停在原地？',
 guess:{say:'兩列相同的正弦波，在繩子上迎面相遇，一直不停。',q:'繩子看起來會怎麼樣？',o:['波往右走','在原處上下振動，波形不前進','完全不動'],a:1},
 cues:[
 {k:'x',d:11,t:'兩列波，振幅、頻率、波長都相同，方向相反。疊加以後，波形不往左也不往右，稱為駐波。',b:'看起來不會前進的波|H|**駐波**：波形不前進'},
 {k:'x',d:10,t:'永遠不動的點，稱為節點。振動最大的點，稱為腹點，振幅是單一個波的兩倍。',b:'**節點**：不動<br>**腹點**：振幅 $2A$'},
 {k:'x',d:10,t:'相鄰兩個節點的距離，是半個波長。',b:'相鄰節點：$$\\frac{\\lambda}{2}$$'},
 {k:'x',d:12,clr:1,t:'每經過半個週期，整條繩子會同時變成直線一次。這時候位移都是零，但是速率最大。',b:'和行進波的差別|H|每隔 $\\frac{T}{2}$，變成**直線**一次<br>這時各點的速率**最大**'}],
 tr:{init:{t:.12},ctl:[{k:'t',n:'時間 $t$',min:0,max:2,step:.01,u:'',f:v=>v.toFixed(2)+' T'}],task:[
  {t:'任務一：找一個時刻，讓整條繩子變成直線。',say:'兩個波要剛好處處相反。',ok:s=>Math.abs((s.t%.5)-.25)<.012,r:'0.25 T、0.75 T……每隔**半個週期**一次。'},
  {t:'任務二：找一個時刻，讓腹點到達最高或最低，但是不可以是 0。',say:'兩個波要完全重合。',ok:s=>s.t>.3&&(s.t%.5<.012||s.t%.5>.488),r:'0.50 T、1.00 T……這時整條繩子瞬間**靜止**。'}]},
 ck:{say:'相鄰節點相距半個波長。',q:'駐波相鄰兩個節點相距 20 cm，頻率是 5.0 Hz。原來那兩列波的波速是多少？',o:['1.0 m/s','2.0 m/s','4.0 m/s'],a:1,h:['20 cm 只有半個波長。','','波長是 0.40 m。'],r:'波長 0.40 m，$v=5.0×0.40=2.0$ m/s。'},
 draw({k,s,dt}){if(k==='try')return so('stand',{t:s.t},[0]);if(k==='guess'){const c=tk('g',dt)*2;return fr(150,wv(x=>26*Math.sin(x/24-c),20,340,44,ls('v',2.6))+arr(150,10,210,10,'dkl')+wv(x=>26*Math.sin(x/24+c),20,340,112,ls('x',2.6))+arr(210,146,150,146,'dkl'))}if(k==='check')return fr(140,[1,-1].map(q=>wv(x=>q*40*Math.sin((x-30)*PI/100),30,330,64,q>0?RP:TH)).join('')+[30,130,230,330].map(x=>bl(x,64,5,'#4c5866')).join('')+dim(130,230,126,'20 cm'));return la('stand',k,{},dt,[])}},
{id:'d3a',sec:'d3',s:'兩端固定的弦',title:'弦可以發出任何頻率嗎？',
 guess:{say:'吉他弦的兩端固定。',q:'它振動時，可以是任何波長嗎？',o:['可以','不可以，只有某幾種'],a:1},
 cues:[
 {k:'1,90',d:11,t:'兩端固定，端點一定是節點。所以弦長，剛好要放得下整數個半波長。',b:'只有某些波長可以留下來|H|$$L=n\\frac{\\lambda}{2}$$$n=1、2、3……$'.replace('$n=1、2、3……$','$n$ 是 1、2、3……')},
 {k:'2,90',d:9,t:'這個整數，就是腹點的個數。現在有兩個。',b:'$n$ 就是**腹點的個數**'},
 {k:'2,90',d:10,t:'用波速除以波長，就得到可以產生的頻率。',b:'$$f_n=\\frac{nv}{2L}$$'},
 {k:'1,90',d:12,clr:1,t:'只有一個腹點的時候，頻率最低，稱為基音。其他的都是它的整數倍，稱為泛音。',b:'基音與泛音|H|$n=1$：**基音**，頻率 $f_1$<br>泛音：$2f_1$、$3f_1$……'}],
 tr:{init:{n:1,F:90},ctl:[{k:'n',n:'腹點的個數 $n$',min:1,max:5,step:1,u:' 個'},{k:'F',n:'張力 $F$',min:40,max:160,step:10,u:' N'}],task:[
  {t:'任務一：弦長 0.60 m，讓波長是 0.40 m。',say:'半個波長是 0.2 公尺，可以放幾個？',ok:s=>s.n===3,r:'放得下 **3 個**半波長，$n=3$。改張力不會改變波長。'},
  {t:'任務二：讓弦有 2 個腹點，而且頻率最高。',say:'波要跑得最快。',ok:s=>s.n===2&&s.F===160,r:'張力愈大，波速愈快，頻率**愈高**，波長不變。'}]},
 ck:{say:'基頻的整數倍。',q:'兩端固定的弦，基頻是 200 Hz。下面哪一個頻率可以形成駐波？',o:['300 Hz','500 Hz','600 Hz'],a:2,h:['不是 200 的整數倍。','500 除以 200 是 2.5。',''],r:'$600=3×200$，有 **3 個**腹點。'},
 draw({k,s,dt}){const S=(n,F,o=[0,2])=>la('str2',k,{n,F,p:LV.k==='str2'+k?LV.s.p||0:0},dt,o);if(k==='try')return S(s.n,s.F,[0,1,2]);if(k==='guess'||k==='check')return fr(110,ln1(30,56,330,56,2.4)+wall(18,56,60)+wall(330,56,60));return S(...k.split(',').map(Number))}},
{id:'d3b',sec:'d3',s:'樂器的音高',title:'吉他怎麼改變音高？',
 guess:{say:'彈吉他時，用手指按住弦，讓振動的部分變短。',q:'音會變高還是變低？',o:['變高','變低','不變'],a:0},
 cues:[
 {k:'.6',d:9,t:'這條弦的波速是每秒 240 公尺，長 0.6 公尺，基頻是 200 赫。',b:'$f_1=\\frac{v}{2L}=\\frac{240}{2×0.60}=200$ Hz'},
 {k:'.4',d:11,t:'按住弦，張力沒有改變，波速就不變。長度變短，波長變短，頻率變高。',b:'樂器怎麼改變音高|H|**按弦**：$L$ 變短，頻率變高'},
 {k:'.6',d:9,t:'把弦轉緊，張力變大，波速變快，頻率也變高。',b:'**轉緊**：$F$ 變大，頻率變高'},
 {k:'.6',d:9,t:'換成比較粗的弦，線密度變大，波速變慢，頻率變低。',b:'**換粗弦**：$\\mu$ 變大，頻率變低'}],
 tr:{init:{L:.6},ctl:[{k:'L',n:'振動的長度 $L$',min:.3,max:.6,step:.05,u:'',f:v=>v.toFixed(2)+' m'}],task:[
  {t:'任務一：讓基頻變成 300 Hz。',say:'頻率變成二分之三倍。',ok:s=>Math.abs(s.L-.4)<.01,r:'長度變成 **$\\frac{2}{3}$**，頻率變成 $\\frac{3}{2}$ 倍。'},
  {t:'任務二：讓頻率變成原來的 2 倍。',say:'長度要變成一半。',ok:s=>Math.abs(s.L-.3)<.01,r:'長度**一半**，頻率 400 Hz，剛好高八度。'}]},
 ck:{say:'頻率和波速成正比。',q:'弦長不變，要讓頻率變成 2 倍，張力要變成幾倍？',o:['2 倍','4 倍','$\\sqrt{2}$ 倍'],a:1,h:['波速和張力的平方根成正比。','','波速要 2 倍，反過來想。'],r:'波速要 2 倍，張力要 **4 倍**。'},
 draw({k,s,dt}){const G=(L,o=1)=>{const c=tk('gt',dt),X=x=>30+x*500,e=X(L),y=54,f=240/2/L;return fr(o?164:120,rc_(24,34,312,40,'fill:#c99a62;opacity:.5;stroke:currentColor')+[.3,.35,.4,.45,.5,.55].map(x=>seg2(X(x),34,X(x),74,'gl thin')).join('')+[1,-1].map(q=>wv(x=>q*15*Math.sin(PI*(x-30)/(e-30)),30,e,y,TH)).join('')+wv(x=>15*Math.sin(PI*(x-30)/(e-30))*Math.cos(c*12),30,e,y,ls('x',3))+(L<.6?ln1(e,y,330,y,2)+`<ellipse cx="${e}" cy="44" rx="9" ry="16" style="fill:#e8b48c;stroke:currentColor"/>`:'')+dim(30,e,100,'L＝'+L.toFixed(2)+' m'),o?spn(['波長',(2*L).toFixed(2)+' m'],['基頻',f.toFixed(0)+' Hz']):'')};if(k==='try')return G(s.L);if(k==='guess')return G(.45,0);if(k==='check')return G(.6,0);return G(+k)}},
{id:'d4a',sec:'d4',s:'一端自由',title:'一端可以動，頻率有什麼不同？',
 guess:{say:'弦的一端固定，另一端套在桿子上，可以自由上下。',q:'自由的那一端，是節點還是腹點？',o:['節點','腹點'],a:1},
 cues:[
 {k:'1',d:11,t:'固定端是節點，自由端是腹點。節點到相鄰的腹點，是四分之一個波長。',b:'自由端是腹點|H|節點到腹點：$\\frac{\\lambda}{4}$'},
 {k:'2',d:11,t:'下一個可以的，是四分之三個波長，再來是四分之五。只有奇數倍。',b:'$$L=m\\frac{\\lambda}{4}$$$m$ 只有 **1、3、5……**'},
 {k:'2',d:9,t:'所以頻率也只有基頻的奇數倍，沒有偶數倍。',b:'$$f_m=\\frac{mv}{4L}$$'},
 {k:'3',d:11,clr:1,t:'相鄰兩個頻率的差，是基頻的兩倍。兩端固定的弦，差值就等於基頻。',b:'相鄰頻率的差：<br>一端自由 **$2f_1$**，兩端固定 **$f_1$**'}],
 tr:{init:{j:1},ctl:[{k:'j',n:'第幾次形成駐波',min:1,max:4,step:1,u:' 次'}],task:[
  {t:'任務一：基頻是 20 Hz，讓頻率變成 100 Hz。',say:'是基頻的 5 倍。',ok:s=>s.j===3,r:'依序是 1、3、**5** 倍，第三次就是 5 倍。'},
  {t:'任務二：讓弦上剛好有 $\\frac{7}{4}$ 個波長。',say:'四分之一波長要有 7 個。',ok:s=>s.j===4,r:'$m=7$，頻率是 $7×20=140$ Hz。'}]},
 ck:{say:'先看差值，再檢查倍數。',q:'一條弦依序在 60 Hz 和 100 Hz 形成駐波，中間沒有別的頻率。它是哪一種？',o:['兩端固定，基頻 40 Hz','一端自由，基頻 20 Hz'],a:1,h:['60 不是 40 的整數倍。',''],r:'60 和 100 是 20 的 **3 倍**和 **5 倍**，符合一端自由。'},
 draw({k,s,dt}){const S=(j,o=[0,2])=>la('str1',k,{j,p:LV.k==='str1'+k?LV.s.p||0:0},dt,o);if(k==='try')return S(s.j,[0,1,2]);if(k==='guess'||k==='check')return fr(130,ln1(30,70,316,70,2.4)+wall(18,70,60)+rod(322,70,90,70));return S(+k)}}
);
const GO={"a1a":[[[0,1]],[[0,0],[1,40]]],"a2a":[[[0,90]],[[0,0]]],"a3a":[[[1,0.3]],[[0,1],[1,0.15]]],"a4a":[[[0,160]],[[1,0.1]]],"b1a":[[[0,1]],[[0,3],[1,3]]],"b2a":[[[0,1]],[[0,4]]],"b2b":[[[0,0.5]],[[0,1]]],"b3a":[[[0,0.5]],[[1,1],[0,0.25]]],"c1a":[[[0,0]],[[0,1],[1,4]]],"c2a":[[[0,2]],[[0,0]]],"d1a":[[[1,-3]],[[1,3]]],"d2a":[[[0,0.25]],[[0,0.5]]],"d3a":[[[0,3]],[[0,2],[1,160]]],"d3b":[[[0,0.4]],[[0,0.3]]],"d4a":[[[0,3]],[[0,4]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'ro',book:'index.html',secs:{"a1":{"no":"一","t":"波是什麼","p":"1-1 波動的性質","hue":0},"a2":{"no":"二","t":"橫波與縱波","p":"1-1 波動的性質","hue":0},"a3":{"no":"三","t":"波速與質點的速度","p":"1-1 波動的性質","hue":0},"a4":{"no":"四","t":"繩波的波速","p":"1-1 波動的性質","hue":0},"b1":{"no":"一","t":"描述週期波的量","p":"1-2 週期波","hue":0},"b2":{"no":"二","t":"波形圖與振動圖","p":"1-2 週期波","hue":0},"b3":{"no":"三","t":"判斷質點的運動方向","p":"1-2 週期波","hue":0},"c1":{"no":"一","t":"固定端與自由端的反射","p":"1-3 波的反射與透射","hue":0},"c2":{"no":"二","t":"兩條繩子的交界","p":"1-3 波的反射與透射","hue":0},"d1":{"no":"一","t":"疊加原理","p":"1-4 波的疊加與駐波","hue":0},"d2":{"no":"二","t":"駐波","p":"1-4 波的疊加與駐波","hue":0},"d3":{"no":"三","t":"兩端固定的弦","p":"1-4 波的疊加與駐波","hue":0},"d4":{"no":"四","t":"一端固定一端自由","p":"1-4 波的疊加與駐波","hue":0}},lessons:LS});
