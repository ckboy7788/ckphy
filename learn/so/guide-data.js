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
// 選修 III 第 2 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-so.js）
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
const HB={v:'v',λ:'x',lambda:'x',f:'a',P:'f'};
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
// 小工具：說話的弧線、標長度、空的管子（z＝1 左端封閉）
const arcP=(x,y,r,w=2)=>`<path d="M${(x+r*.7).toFixed(1)} ${(y-r*.7).toFixed(1)}A${r} ${r} 0 0 1 ${(x+r*.7).toFixed(1)} ${(y+r*.7).toFixed(1)}" style="fill:none;stroke:var(--v);stroke-width:${w}"/>`;
const dim_=(a,b,y,t)=>dimh(a,b,y,t,'sm');
const P_=z=>fr(120,ln1(40,34,320,34,3)+ln1(40,86,320,86,3)+(z?ln1(40,33,40,87,5):'')+T(40,112,z?'封閉端':'開口','sm')+T(320,112,'開口','sm'));
// 2-1 聲波的傳播、2-2 基音與泛音、2-3 聲音的共振
LS.push(
{id:'a1a',sec:'a1',s:'聲波是什麼',title:'聲音傳過來時，空氣也吹過來了嗎？',
 guess:{say:'喇叭發出聲音，傳到你的耳朵。',q:'喇叭旁邊的空氣分子，也跑到你的耳朵嗎？',o:['會，跟著聲音過來','不會，只在原處前後振動'],a:1},
 cues:[
 {k:'x',d:11,t:'膜片往前推，空氣被擠在一起，成為密部。膜片往後退，空氣變稀疏，成為疏部。',b:'空氣被一下子壓緊、一下子拉開|H|**密部**、**疏部**輪流往外傳'},
 {k:'x',d:10,t:'看橘色的分子。密部一直往右走，它卻只在原來的位置附近來回。',b:'分子只在原處**前後振動**'},
 {k:'x',d:9,t:'振動方向和前進方向平行，所以聲波是縱波。',b:'聲波是**縱波**'},
 {k:'x',d:11,clr:1,t:'聲波需要介質，真空中沒有聲音。人耳大約聽得到 20 到兩萬赫。更高的稱為超聲波。',b:'聲波的三個特點|H|需要**介質**<br>可聽聲：約 20 到 20000 Hz'}],
 tr:{init:{A:3,w:100},ctl:[{k:'A',n:'音量（振幅）',min:1,max:5,step:1,u:' 格'},{k:'w',n:'波長 $\\lambda$',min:60,max:140,step:10,u:' cm'}],task:[
  {t:'任務一：讓相鄰兩個密部相距 140 cm。',say:'相鄰兩個密部的距離就是波長。',ok:s=>s.w===140,r:'相鄰密部的距離是一個**波長**。'},
  {t:'任務二：讓聲音最大聲。',say:'分子來回的幅度要最大。',ok:s=>s.A===5,r:'分子來回的距離變大，聲音變**大聲**，但是還是留在原處。'}]},
 ck:{say:'聲波需要介質。',q:'月球表面沒有空氣。兩位太空人面對面大喊，聽得到嗎？',o:['聽得到','聽不到'],a:1,h:['想想聲音靠什麼傳。',''],r:'沒有**介質**，聲波傳不過去，要用無線電。'},
 draw({k,s,dt}){const S=(A,w,o=[])=>la('tube',k,{A,w},dt,o);if(k==='try')return S(s.A,s.w,[0,1]);if(k==='guess')return S(4,100);if(k==='check')return fr(150,rc_(0,120,360,30,'fill:#8b949e')+[[100,0],[260,1]].map(([x,i])=>`<rect x="${x-20}" y="66" width="40" height="54" rx="10" style="fill:#e8ecef;stroke:#4c5866;stroke-width:2"/><circle cx="${x}" cy="48" r="22" style="fill:#e8ecef;stroke:#4c5866;stroke-width:2"/><rect x="${x-14}" y="38" width="28" height="18" rx="8" style="fill:#2f3e63"/>`).join('')+T(180,56,'？','bd'));return S(4,100)}},
{id:'a2a',sec:'a2',s:'聲速',title:'大聲喊，聲音會比較快到嗎？',
 guess:{say:'小聲說話和大聲喊叫。',q:'哪一個聲音跑得比較快？',o:['大聲的','小聲的','一樣快'],a:2},
 cues:[
 {k:'15',d:10,t:'聲速由介質決定，和頻率、音量都沒有關係。',b:'由介質決定|H|和頻率、音量**都無關**'},
 {k:'15',d:9,t:'一般來說，固體最快，液體其次，氣體最慢。',b:'固體 > 液體 > 氣體'},
 {k:'35',d:10,t:'空氣的溫度愈高，聲音傳得愈快。',b:'空氣中的聲速和溫度有關|H|$$v=331+0.6t$$'},
 {k:'15',d:9,clr:1,t:'攝氏 15 度時，剛好是每秒 340 公尺，題目常用這個數字。',b:'15 °C：$331+0.6×15=340$ m/s'}],
 tr:{init:{c:0},ctl:[{k:'c',n:'空氣的溫度 $t$',min:-10,max:40,step:5,u:'',f:v=>sgn(v,0)+' °C'}],task:[
  {t:'任務一：讓空氣中的聲速是 343 m/s。',say:'比 331 多 12。',ok:s=>s.c===20,r:'$\\frac{12}{0.6}=20$ °C。'},
  {t:'任務二：讓空氣中的聲音傳得最慢。',say:'溫度要最低。',ok:s=>s.c===-10,r:'−10 °C 時 325 m/s，溫度愈**低**愈慢。'}]},
 ck:{say:'各自算時間再相減。',q:'敲長 1020 m 鐵管的一端，另一端先後聽到兩次聲音。空氣 340 m/s、鐵 5100 m/s，相隔多久？',o:['0.20 s','2.8 s','3.0 s'],a:1,h:['這是在鐵管裡的時間。','','還要減掉鐵管裡的時間。'],r:'$\\frac{1020}{340}-\\frac{1020}{5100}=3.0-0.20=2.8$ s。'},
 draw({k,s,dt}){const S=(c,o=[0])=>la('medium',k,{c},dt,o);if(k==='try')return S(s.c,[0,1]);if(k==='guess')return fr(140,person(80,120)+person(280,120,'#2f6fe4')+[14,24,34].map(r=>arcP(88,84,r)).join('')+[14,24,34].map((r,i)=>arcP(288,84,r,4)).join('')+T(80,64,'小聲','sm')+T(280,64,'大聲','sm'));if(k==='check')return fr(130,rc_(40,60,280,16,'fill:#8b949e;stroke:currentColor')+rc_(20,44,12,44,'fill:#a8652f')+dim_(40,320,104,'1020 m')+T(180,48,'鐵管','sm')+T(180,28,'空氣','sm'));return S(+k)}},
{id:'a3a',sec:'a3',s:'回聲',title:'喊一聲，多久以後聽到回聲？',
 guess:{say:'對著山壁喊一聲，1 秒以後聽到回聲。聲速是每秒 340 公尺。',q:'山壁離你多遠？',o:['170 m','340 m','680 m'],a:0},
 cues:[
 {k:'340',d:10,t:'聲波碰到山壁會反射，聽到的反射聲就是回聲。聲音要走去，再走回來。',b:'回聲|H|走**來回兩倍**的距離'},
 {k:'340',d:9,t:'所以兩倍的距離，等於聲速乘以時間。',b:'$$2d=vt$$'},
 {k:'17',d:11,t:'人耳要相隔大約 0.1 秒以上，才能分辨。相當於離牆至少 17 公尺。',b:'要相隔 **0.1 s** 以上<br>離牆至少約 **17 m**'},
 {k:'340',d:12,clr:1,t:'聲波進入另一種介質，頻率不變，聲速和波長一起改變。由空氣進入水中，波長變長。',b:'進入另一種介質|H|頻率**不變**<br>空氣到水中：變快，波長**變長**'}],
 tr:{init:{d:340},ctl:[{k:'d',n:'人和山壁的距離',min:17,max:510,step:17,u:' m'}],task:[
  {t:'任務一：讓回聲在 1.0 s 後聽到。',say:'一共走了 340 公尺。',ok:s=>s.d===170,r:'來回 340 m，單程是 **170 m**。'},
  {t:'任務二：讓回聲剛好是人耳能分辨的極限。',say:'相隔 0.1 秒。',ok:s=>s.d===17,r:'$2×17=34$ m，需要 **0.10 s**。'}]},
 ck:{say:'時間是來回的時間。',q:'船向海底發出超聲波，0.80 s 後收到反射波。海水中的聲速是 1500 m/s，海底有多深？',o:['600 m','1200 m','1875 m'],a:0,h:['','這是來回的距離。','要用乘的，再除以 2。'],r:'$\\frac{1500×0.80}{2}=600$ m。'},
 draw({k,s,dt}){const S=(d,o=[1])=>la('cliff',k,{d},dt,o);if(k==='try')return S(s.d,[0,1]);if(k==='guess')return S(340,[]);if(k==='check')return fr(170,rc_(0,40,360,130,'fill:#2f6fe4;opacity:.25')+rc_(0,152,360,18,'fill:#a8652f;opacity:.6')+`<path d="M130 26h100l-16 24h-68z" style="fill:#4c5866"/>`+arr(170,54,170,148,'v')+arr(190,148,190,54,'v')+T(204,104,'超聲波','cv','start'));return S(+k)}},
{id:'a4a',sec:'a4',s:'位移與壓力',title:'最擠的地方，分子移動最多嗎？',
 guess:{say:'聲波裡，空氣最擠的地方是密部中央。',q:'密部正中央的分子，離開原位多遠？',o:['最遠','零，剛好在原位'],a:1},
 cues:[
 {k:'.5',d:11,t:'把分子離開原位的距離畫在縱軸，向右的位移畫在上方，就是位移的波形圖。',b:'兩種畫法|H|**向右**的位移畫在**上方**'},
 {k:'.5',d:12,t:'看橘色的分子。左邊的分子往右移，右邊的往左移，大家往中間擠，它自己沒有動。這裡就是密部中央。',b:'位移最大的地方，壓力變化是零|H|密部中央：位移**零**，壓力**最大**'},
 {k:'1',d:10,t:'這裡相反，左邊的往左、右邊的往右，中間變稀疏，是疏部中央，壓力最小。',b:'疏部中央：位移**零**，壓力**最小**'},
 {k:'.75',d:9,t:'兩者的正中間，位移最大，壓力和沒有聲波時一樣。',b:'正中間：位移**最大**，壓力不變'},
 {k:'.5',d:12,clr:1,t:'怎麼找密部。在位移是零的地方，左邊的曲線在上方，右邊的曲線在下方，就是密部中央。',b:'怎麼從位移圖找密部|H|左邊在上、右邊在下：**密部**'}],
 tr:{init:{x:.2},ctl:[{k:'x',n:'橘色分子的位置（波長的倍數）',min:0,max:2,step:.05,u:'',f:v=>v.toFixed(2)}],task:[
  {t:'任務一：找到密部中央。',say:'位移是零，而且壓力最大。',ok:s=>Math.abs(s.x%1-.5)<.01,r:'左邊往右、右邊往左，分子都往這裡**擠**。'},
  {t:'任務二：找到位移最大的地方。',say:'曲線的最高點或最低點。',ok:s=>Math.abs(s.x%.5-.25)<.01,r:'這裡的壓力**和沒有聲波時相同**。'}]},
 ck:{say:'密部和疏部輪流出現。',q:'相鄰的密部中央和疏部中央，相距多遠？',o:['$\\frac{1}{4}$ 個波長','半個波長','一個波長'],a:1,h:['這是位移零到最大的距離。','','相鄰兩個密部才是一個波長。'],r:'相鄰兩個密部是一個波長，密部到疏部是**半個波長**。'},
 draw({k,s}){const D=(x,o=1)=>{const L=150,x0=30,X=q=>x0+q*L,u=q=>Math.sin(2*PI*q),px=X(x);let g=T(180,14,'空氣分子現在的位置','sm');for(let j=0;j<3;j++)for(let i=0;i<=40;i++){const q=i*.05,h=Math.abs(q-x)<.001;g+=`<circle cx="${(X(q)+11*u(q)).toFixed(1)}" cy="${30+j*13}" r="${h?5:2.8}" class="${h?'b1':'dkf'}"/>`}
  g+=arr(22,112,350,112,'dkl')+arr(X(0),160,X(0),70,'dkl')+T(X(0)+8,75,'位移（向右為正）','sm','start')+wv(z=>26*u((z-x0)/L),x0,X(2),112,ls('x',3))+seg2(px,24,px,o?226:150,'gl thin dash')+bl(px,112-26*u(x),6,'#ef8b00');
  if(o)g+=arr(22,202,350,202,'dkl')+arr(X(0),236,X(0),168,'dkl')+T(X(0)+8,172,'壓力的變化','sm','start')+wv(z=>-20*Math.cos(2*PI*(z-x0)/L),x0,X(2),202,ls('f',3))+bl(px,202+20*Math.cos(2*PI*x),6,'#ef8b00');const p=-Math.cos(2*PI*x),v=u(x);return fr(o?270:170,g,o?spn(['位移',Math.abs(v)<.01?'零':v>.99?'向右最大':v<-.99?'向左最大':v>0?'向右':'向左'],['壓力',p>.99?'最大':p<-.99?'最小':Math.abs(p)<.01?'沒有改變':p>0?'比原來大':'比原來小']):'')};if(k==='try')return D(s.x);if(k==='guess'||k==='check')return D(.5,0);return D(+k)}},
{id:'b1a',sec:'b1',s:'開管',title:'笛子為什麼吹得出固定的音？',
 guess:{say:'笛子的兩端都是開口。',q:'開口的地方，空氣分子的振動如何？',o:['最大，是腹點','不動，是節點'],a:0},
 cues:[
 {k:'1',d:11,t:'兩端都開口，稱為開管。開口處的空氣可以自由來回，是位移的腹點。',b:'開口的地方是腹點|H|**開管**：兩端都是腹點'},
 {k:'1',d:10,t:'管長必須剛好放得下整數個半波長，和兩端固定的弦一樣。',b:'$$L=n\\frac{\\lambda}{2}$$'},
 {k:'2',d:10,t:'可以發出的頻率，是基音的 1、2、3 倍。',b:'$$f_n=\\frac{nv}{2L}$$'},
 {k:'1',d:11,clr:1,t:'管子愈短，頻率愈高。氣溫升高時，聲速變快，音也會變高。',b:'管子愈**短**，音愈高<br>氣溫愈**高**，音愈高'}],
 tr:{init:{n:1,L:85},ctl:[{k:'n',n:'節點的個數 $n$',min:1,max:4,step:1,u:' 個'},{k:'L',n:'管長 $L$',min:25,max:85,step:5,u:' cm'}],task:[
  {t:'任務一：管長 85 cm，讓頻率變成 600 Hz。',say:'基音是 200 赫，要幾倍？',ok:s=>s.L===85&&s.n===3,r:'基音 200 Hz 的 **3 倍**，管內有 3 個節點。'},
  {t:'任務二：只有 1 個節點，讓頻率是 680 Hz。',say:'管子要變短。',ok:s=>s.n===1&&s.L===25,r:'$\\frac{340}{2×0.25}=680$ Hz，管子**愈短**，音愈高。'}]},
 ck:{say:'第一泛音是第二諧音。',q:'聲速 340 m/s，長 0.50 m 的開管，第一泛音的頻率是多少？',o:['340 Hz','680 Hz','1020 Hz'],a:1,h:['這是基音。','','第一泛音是 $n=2$。'],r:'基音 $\\frac{340}{2×0.50}=340$ Hz，第一泛音是 **2 倍**，680 Hz。'},
 draw({k,s,dt}){const S=(n,L,o=[1])=>la('open',k,{n,L},dt,o);if(k==='try')return S(s.n,s.L,[0,1]);if(k==='guess'||k==='check')return P_(0);return S(+k,85,[0,1])}},
{id:'b2a',sec:'b2',s:'閉管',title:'封住一端，音會變高還是變低？',
 guess:{say:'把笛子的一端封住，再吹一次。',q:'基音會怎麼樣？',o:['變高','變低','不變'],a:1},
 cues:[
 {k:'1',d:11,t:'一端封閉，稱為閉管。封閉端的空氣被擋住，不能左右移動，是節點。開口端是腹點。',b:'封閉的地方是節點|H|**閉管**：封閉端節點、開口端腹點'},
 {k:'2',d:10,t:'管長必須是四分之一波長的奇數倍，和一端自由的弦一樣。',b:'$$L=m\\frac{\\lambda}{4}$$$m$ 只有 1、3、5……'},
 {k:'2',d:9,t:'所以頻率只有基音的 1、3、5 倍。',b:'$$f_m=\\frac{mv}{4L}$$'},
 {k:'1',d:11,clr:1,t:'一樣長的管子，閉管的基音，頻率只有開管的一半，聽起來低八度。',b:'開管和閉管的比較|H|閉管的基音是開管的**一半**'}],
 tr:{init:{j:1,L:85},ctl:[{k:'j',n:'第幾次形成駐波',min:1,max:4,step:1,u:' 次'},{k:'L',n:'管長 $L$',min:25,max:85,step:5,u:' cm'}],task:[
  {t:'任務一：管長 85 cm，讓頻率變成 500 Hz。',say:'基音是 100 赫，要 5 倍。',ok:s=>s.L===85&&s.j===3,r:'依序是 1、3、**5** 倍，第三次就是 500 Hz。'},
  {t:'任務二：讓基音的頻率是 340 Hz。',say:'第一次形成駐波，管子要短。',ok:s=>s.j===1&&s.L===25,r:'$\\frac{340}{4×0.25}=340$ Hz。同樣 25 cm 的開管是 680 Hz。'}]},
 ck:{say:'閉管沒有偶數倍。',q:'開管的基音是 400 Hz。封住一端以後，第一泛音的頻率是多少？',o:['200 Hz','400 Hz','600 Hz'],a:2,h:['這是封住後的基音。','閉管沒有第二諧音。',''],r:'封住後基音 200 Hz，第一泛音是 **3 倍**，600 Hz。'},
 draw({k,s,dt}){const S=(j,L,o=[0,2])=>la('shut',k,{j,L},dt,o);if(k==='try')return S(s.j,s.L,[0,1,2]);if(k==='guess'||k==='check')return P_(1);return S(+k,85)}},
{id:'b3a',sec:'b3',s:'聲音三要素',title:'同一個音，為什麼聽起來不一樣？',
 guess:{say:'吉他和長笛都發出中央 La。',q:'聽起來不一樣，是因為哪裡不同？',o:['頻率','波形','聲速'],a:1},
 cues:[
 {k:'440,6,0',d:10,t:'聲音的高低稱為音調，由頻率決定。頻率愈高，重複一次的時間愈短。',b:'聲音的三個特徵|H|**音調**：頻率'},
 {k:'440,10,0',d:9,t:'大聲或小聲，稱為響度，由振幅決定。',b:'**響度**：振幅'},
 {k:'440,6,1',d:11,t:'像哪一種樂器，稱為音色，由波形決定。重複一次的時間相同，音調就相同。',b:'**音色**：波形'},
 {k:'880,6,1',d:10,clr:1,t:'頻率變成兩倍，聽起來就高了八度。中央 La 是 440 赫，高八度是 880 赫。',b:'音調相同，音色可以不同|H|頻率 **2 倍**：高八度'}],
 tr:{init:{f:440,A:4,m:0},ctl:[{k:'f',n:'頻率 $f$',min:220,max:880,step:110,u:' Hz'},{k:'A',n:'振幅',min:2,max:10,step:1,u:' 格'},{k:'m',n:'波形',min:0,max:2,step:1,u:'',f:v=>['音叉','樂器甲','樂器乙'][v]}],task:[
  {t:'任務一：讓音調高八度。',say:'頻率要 2 倍。',ok:s=>s.f===880,r:'**880 Hz**，重複一次的時間變成一半。'},
  {t:'任務二：維持 440 Hz，換一種音色，並且更大聲。',say:'改變波形和振幅。',ok:s=>s.f===440&&s.m>0&&s.A>4,r:'音調**沒有改變**，改變的是音色和響度。'}]},
 ck:{say:'看重複的次數，也看高低起伏。',q:'相同的時間裡，甲的波形重複 4 次，乙重複 6 次，甲的振幅比較大。哪一個說法正確？',o:['甲的音調高，也比較大聲','乙的音調高，甲比較大聲','乙的音調高，也比較大聲'],a:1,h:['重複次數多的，頻率高。','','振幅大的比較大聲。'],r:'乙的**頻率**高，甲的**振幅**大。'},
 draw({k,s,dt}){const S=(f,A,m,o=[0])=>la('tone',k,{f,A,m:String(m)},dt,o);if(k==='try')return S(s.f,s.A,s.m,[0,1]);if(k==='guess')return S(440,6,1,[]);if(k==='check')return fr(180,dash(20,46,340,46)+wv(x=>30*Math.sin((x-20)/320*8*PI),20,340,46,ls('v',2.6))+T(12,24,'甲','bd','start')+dash(20,134,340,134)+wv(x=>16*Math.sin((x-20)/320*12*PI),20,340,134,ls('x',2.6))+T(12,112,'乙','bd','start'));return S(...k.split(',').map(Number))}},
{id:'b4a',sec:'b4',s:'頻譜',title:'複雜的波形，是怎麼來的？',
 guess:{say:'把基音和泛音加在一起，波形變得很複雜。',q:'音調會跟著改變嗎？',o:['會，變高','不會，還是基音的音調'],a:1},
 cues:[
 {k:'10,0,0,0',d:9,t:'只有第一諧音，就是單純的正弦波，像音叉。',b:'只有基音：**正弦波**'},
 {k:'10,5,3,0',d:11,t:'樂器發聲時，基音和許多泛音同時存在，疊加起來就是複雜的波形。',b:'很多諧音疊加在一起|H|基音＋泛音：**複雜的波形**'},
 {k:'10,5,3,2',d:11,t:'不管加上多少泛音，重複一次的時間都和基音相同。所以音調由基音決定，強度比例決定音色。',b:'**音調**：基音決定<br>**音色**：各諧音的強度比例'},
 {k:'10,0,5,0',d:11,clr:1,t:'把每一個諧音的強度畫成長條，稱為頻譜。只有奇數倍的，是閉管。',b:'從頻譜看出是哪一種管子|H|1：2：3：4 是**開管**<br>1：3：5：7 是**閉管**'}],
 tr:{init:{a:10,b:5,c:3,d:0},ctl:[['a','第一諧音',1],['b','第二諧音',0],['c','第三諧音',0],['d','第四諧音',0]].map(([k,n,m])=>({k,n:n+'的強度',min:m,max:10,step:1,u:''})),task:[
  {t:'任務一：讓聲音像音叉。',say:'只留下第一諧音。',ok:s=>!s.b&&!s.c&&!s.d,r:'只剩**基音**，波形是單純的正弦曲線。'},
  {t:'任務二：讓頻譜像閉管樂器。',say:'只有奇數倍，而且不只有基音。',ok:s=>!s.b&&!s.d&&s.c>0,r:'閉管**沒有**第二、第四諧音。'}]},
 ck:{say:'先算比例。',q:'某管樂器的頻譜在 170、510、850 Hz 有長條。它是哪一種管子？',o:['開管','閉管'],a:1,h:['比例不是 1：2：3。',''],r:'$170:510:850=1:3:5$，只有奇數倍，是**閉管**。'},
 draw({k,s,dt}){const S=(a,b,c,d)=>la('spec',k,{a,b,c,d},dt,[0]);if(k==='try')return S(s.a,s.b,s.c,s.d);if(k==='guess')return fr(130,dash(20,64,340,64)+wv(x=>{const z=(x-20)/320*6*PI;return 24*(Math.sin(z)+.6*Math.sin(2*z)+.35*Math.sin(3*z))},20,340,64,ls('x',2.8)));if(k==='check')return fr(186,arr(30,140,340,140,'dkl')+T(338,180,'頻率（Hz）','sm','end')+[[170,96],[510,60],[850,36]].map(([f,h])=>hb(30+f*.3-8,140-h,16,h,'x',.8)+T(30+f*.3,158,f,'sm')).join('')+arr(30,140,30,16,'dkl')+T(38,24,'強度','sm','start'));return S(...k.split(',').map(Number))}},
{id:'c1a',sec:'c1',s:'共振',title:'小小的推力，怎麼讓鞦韆盪很高？',
 guess:{say:'每次只輕輕推一下鞦韆。',q:'怎麼推，才會愈盪愈高？',o:['推得愈快愈好','配合鞦韆自己的節奏','隨時都可以推'],a:1},
 cues:[
 {k:'.26',d:10,t:'輕輕碰一下鞦韆，它會以固定的頻率擺動。這個頻率稱為自然頻率。',b:'每個物體都有自己的頻率|H|**自然頻率**：自己振動的頻率'},
 {k:'.26',d:9,t:'推的頻率不對，有時候幫忙，有時候阻擋，盪不高。',b:'頻率不對：盪**不高**'},
 {k:'.4',d:10,t:'推的頻率等於自然頻率，每一次都推在對的時機，就愈盪愈高。這就是共振。',b:'推的頻率＝自然頻率：**共振**'},
 {k:'.4',d:11,clr:1,t:'聲音的共振稱為共鳴。兩支頻率相同的音叉，敲響一支，另一支也會跟著響。',b:'聲音的共振：**共鳴**<br>條件是**頻率**相同，不是振幅'}],
 tr:{init:{f:.3},ctl:[{k:'f',n:'推的頻率',min:.2,max:.7,step:.02,u:'',f:v=>v.toFixed(2)+' Hz'}],task:[
  {t:'任務一：每次推的力一樣小，讓鞦韆盪到最高。',say:'推的頻率要等於自然頻率。',ok:s=>Math.abs(s.f-.4)<.011,r:'**0.40 Hz**，和自然頻率相同，發生共振。'},
  {t:'任務二：推得愈快愈好嗎？把頻率調到最高看看。',say:'0.70 赫。',ok:s=>s.f>.69,r:'跟不上鞦韆的節奏，振幅反而**很小**。'}]},
 ck:{say:'共振的條件是頻率。',q:'部隊過橋時改走便步，不齊步走，是為了什麼？',o:['減輕橋上的重量','避免步伐的頻率接近橋的自然頻率','走得比較快'],a:1,h:['人數沒有變，重量也沒有變。','','和速度無關。'],r:'避免發生**共振**，讓橋大幅搖晃。'},
 draw({k,s,dt}){const S=(f,o=[1,2])=>la('reson',k,{f},dt,o);if(k==='try')return S(s.f,[0,1,2]);if(k==='guess')return S(.26,[]);if(k==='check')return fr(150,`<path d="M0 92Q180 70 360 92V104Q180 82 0 104Z" style="fill:#8b949e;stroke:currentColor"/>`+[90,130,170,210,250].map(x=>person(x,82+Math.abs(x-180)*.03,'#5b7a3c')).join('')+rc_(0,136,360,14,'fill:#2f6fe4;opacity:.4'));return S(+k)}},
{id:'c2a',sec:'c2',s:'量出聲速',title:'一支音叉，怎麼量出聲速？',
 guess:{say:'音叉放在管口，慢慢降低管內的水面。',q:'聲音會怎麼變化？',o:['一直變大','到某幾個長度突然變大','完全不變'],a:1},
 cues:[
 {k:'10',d:11,t:'水面是封閉端，管口是開口端，所以水面上方的空氣柱是閉管。降低水面，空氣柱就變長。',b:'用水面改變管長|H|水面以上：**閉管**'},
 {k:'15.5',d:9,t:'長度剛好符合條件，聲音就突然變大，這是第一次共鳴。',b:'第一次：大約 $\\frac{\\lambda}{4}$'},
 {k:'49',d:9,t:'再降低半個波長，就是第二次共鳴。',b:'第二次：大約 $\\frac{3}{4}\\lambda$'},
 {k:'49',d:12,clr:1,t:'腹點會在管口外面一點點，所以第一次的長度比較短。把兩次相減，這個誤差剛好消掉。',b:'相鄰兩次共鳴相差半個波長|H|$$L_2-L_1=\\frac{\\lambda}{2}$$'},
 {k:'49',d:8,t:'再乘以頻率，就得到聲速。',b:'$$v=2f(L_2-L_1)$$'}],
 tr:{init:{L:5,f:510},ctl:[{k:'L',n:'空氣柱的長度',min:2,max:100,step:.5,u:'',f:v=>v.toFixed(1)+' cm'},{k:'f',n:'音叉的頻率 $f$',min:425,max:850,step:85,u:' Hz'}],task:[
  {t:'任務一：用 510 Hz 的音叉，找出第一次共鳴的長度。',say:'大約是四分之一個波長。',ok:s=>s.f===510&&Math.abs(s.L+1-34000/510/4)<.8,r:'大約 **15.5 cm**，比 $\\frac{\\lambda}{4}$ 短一點點。'},
  {t:'任務二：再找出第二次共鳴的長度。',say:'再長半個波長，大約 33 公分。',ok:s=>s.f===510&&Math.abs(s.L+1-3*34000/510/4)<.8,r:'大約 49 cm，相差 33.3 cm，$v=2×510×0.333=340$ m/s。'}]},
 ck:{say:'用相減的方法。',q:'500 Hz 的音叉，在 16.0 cm、50.0 cm 先後共鳴。聲速是多少？',o:['320 m/s','340 m/s','500 m/s'],a:1,h:['不要直接用 16.0 cm 乘以 4。','','相減是半個波長。'],r:'半波長 34.0 cm，波長 0.680 m，$500×0.680=340$ m/s。'},
 draw({k,s,dt}){const S=(L,f,o=[0,2])=>la('col',k,{L,f},dt,o);if(k==='try')return S(s.L,s.f,[0,1,2]);if(k==='guess'||k==='check')return S(25,510,[]);return S(+k,510)}}
);
const GO={"a1a":[[[1,140]],[[0,5]]],"a2a":[[[0,20]],[[0,-10]]],"a3a":[[[0,170]],[[0,17]]],"a4a":[[[0,0.5]],[[0,0.25]]],"b1a":[[[0,3]],[[0,1],[1,25]]],"b2a":[[[0,3]],[[0,1],[1,25]]],"b3a":[[[0,880]],[[0,440],[1,9],[2,1]]],"b4a":[[[1,0],[2,0]],[[2,5]]],"c1a":[[[0,0.4]],[[0,0.7]]],"c2a":[[[0,15.5]],[[0,49]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'so',book:'index.html',secs:{"a1":{"no":"一","t":"聲波是什麼","p":"2-1 聲波的傳播","hue":0},"a2":{"no":"二","t":"聲速","p":"2-1 聲波的傳播","hue":0},"a3":{"no":"三","t":"聲波的反射與折射","p":"2-1 聲波的傳播","hue":0},"a4":{"no":"四","t":"聲波的波形","p":"2-1 聲波的傳播","hue":0},"b1":{"no":"一","t":"開管","p":"2-2 基音與泛音","hue":0},"b2":{"no":"二","t":"閉管","p":"2-2 基音與泛音","hue":0},"b3":{"no":"三","t":"音調、響度與音色","p":"2-2 基音與泛音","hue":0},"b4":{"no":"四","t":"諧音與頻譜","p":"2-2 基音與泛音","hue":0},"c1":{"no":"一","t":"共振與共鳴","p":"2-3 聲音的共振","hue":0},"c2":{"no":"二","t":"空氣柱的共鳴","p":"2-3 聲音的共振","hue":0}},lessons:LS});
