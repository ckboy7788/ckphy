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
// 選修 III 第 3 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-op.js）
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
const HB={v:'v','λ':'x',lambda:'x',p:'v',q:'x',f:'a'};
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
const la=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0,c:0,d:0,ph:0}};Object.assign(LV.s,ov);if(SIMS[key].step)SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
const bl=(x,y,r=11,c='#d9604a',t='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${c};stroke:currentColor;stroke-width:1.3"/>`+(t?`<text x="${(+x).toFixed(1)}" y="${(+y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:13px">${t}</text>`:'');
// tk(標籤, dt)：這張圖播了幾秒，換圖就歸零
const tk=(tag,dt)=>{if(LV.k!=='tk'+tag)LV={k:'tk'+tag,s:{c:0}};LV.s.c+=dt||0;return LV.s.c};
// 光學的小工具：界面圖（q 入射角、r 折射角，空值不畫；U、D 是上下介質）、七種色光的稜鏡
const AIR=['空氣',1,'#fff',0],I_=(q,{r=null,rf=0,U=AIR,D=MED.w,a='',b='',m=0}={})=>{const x=180,y=88,L=80;let g=box(20,8,320,80,U[2],U[3])+box(20,88,320,80,D[2],D[3])+(m?box(20,88,320,7,'#7d8aa3',.9):seg2(20,y,340,y,'gl'))+seg2(x,12,x,m?88:164,'gl dash')+T(28,24,U[0],'sm','start')+(m?'':T(28,160,D[0],'sm','start'));
 g+=ray(x-L*sn(q),y-L*cn(q),x,y,{w:3})+(a?angO(x,y,34,PI/2,PI/2+rad(q),a,14):'');if(rf)g+=ray(x,y,x+L*sn(q),y-L*cn(q),{w:3});if(r!=null)g+=ray(x,y,x+L*sn(r),y+L*cn(r),{w:3})+(b?angO(x,y,34,-PI/2,-PI/2+rad(r),b,24):'');return fr(m?120:176,g)};
const CLR=[['紅光','#d92626',1.514],['橙光','#f07000',1.516],['黃光','#d8b400',1.517],['綠光','#2f9e44',1.519],['藍光','#1c7ed6',1.522],['靛光','#3b4cca',1.526],['紫光','#7b2fbf',1.530]];
const PR_=i=>{const c=CLR[i],n=1.46+.02*i,S=sn(60),p=[112,106],q=rad(-20),d=[Math.cos(q),Math.sin(q)],e=vrefr(d,[-S,-.5],1/n),t=((158-p[0])*S-(26-p[1])*.5)/(e[0]*S-e[1]*.5),P=[p[0]+e[0]*t,p[1]+e[1]*t],w=vrefr(e,[-S,.5],n);
 return fr(236,`<path d="M158 26L66 186H250z" style="fill:${GL};fill-opacity:.4;stroke:${GL};stroke-width:2.5"/>`+ext(...p,p[0]+d[0]*215,p[1]+d[1]*215,'currentColor')+ray(p[0]-d[0]*100,p[1]-d[1]*100,...p,{c:c[1],w:4})+ray(...p,...P,{c:c[1],w:4})+ray(...P,P[0]+w[0]*130,P[1]+w[1]*130,{c:c[1],w:4})+T(180,206,'虛線：光原來的方向','sm'),spn([c[0]+'的折射率',c[2].toFixed(3)],['玻璃中的光速',(3/c[2]).toFixed(3)+'×10⁸ m/s']))};
// 光垂直進入介質：波前的間隔就是波長
const WV_=(n,dt,k,o=1)=>{const t=tk('wv'+k,dt)*26,L=36,x0=170;let g=box(x0,20,174,96,GL,.12+.3*(n-1))+seg2(x0,14,x0,122,'gl');const ph=t%L;for(let x=ph;x<x0-10;x+=L)g+=lnO(10+x,28,10+x,108,'stroke:var(--v);stroke-width:3');
 const f0=((t-(x0-10))%L+L)%L;for(let j=0;;j++){const x=x0+(f0+j*L)/n;if(x>342)break;g+=lnO(x,28,x,108,'stroke:var(--v);stroke-width:3')}
 g+=T(90,14,'真空','sm')+T(257,14,'介質','sm')+dimO(60,134,60+L,134)+T(78,152,'波長','cx')+dimO(240,134,240+L/n,134)+T(240+L/2/n,152,'波長','cx');return fr(164,g,o?spn(['折射率 n',n.toFixed(1)],['介質中的光速',(3/n).toFixed(2)+'×10⁸ m/s'],['波長','真空中的 '+(1/n).toFixed(2)+' 倍']):'')};
const CF_=[21,24,25,28];
// 主軸上的簡圖：1 凸透鏡 p＝2f；0 凹透鏡 p＝f；2 物距 10 像距 30；3 物距 6 正立像
const LO_=z=>{z=+z;const X=z===2?130:z===3?210:200,k=z===2?6:z===3?9:z?4.4:5,p=z===2?10:z===3?6:20,f=z===2?7.5:z===3?9:z?10:20,v=z?1:0;return fr(150,seg2(10,76,350,76,'gl thin')+lensI(X,76,38,v,8)+(z===3?'':mark(X-f*k,76,'F','sm')+mark(X+f*k,76,'F','sm'))+obj(X-p*k,76,z===3?18:30,'v','物體')+(z===2?obj(X+30*k-12,76,-44,'x','像'):'')+dimO(X-p*k,120,X,120)+T(X-p*k/2,138,'物距 '+p+' cm','sm')+(z===2?dimO(X,120,X+30*k-12,120)+T(X+84,138,'像距 30 cm','sm'):''))};
const person=(x,y,c='#e2574c')=>`<g><circle cx="${x}" cy="${y-40}" r="8" style="fill:#f0c090"/><path d="M${x-8} ${y-30}h16v18h-16z" style="fill:${c}"/><path d="M${x-4} ${y-12}V${y}M${x+4} ${y-12}V${y}" style="stroke:#2f3e63;stroke-width:5"/></g>`;
// 3-1 光的反射與折射、3-2 全反射、3-3 透鏡的成像與應用
LS.push(
{id:'a1a',sec:'a1',s:'反射定律',title:'白紙和鏡子都會反光，為什麼紙上看不到自己？',
 guess:{say:'光射到白紙，也會被反射。',q:'紙面上的反射光，遵守反射定律嗎？',o:['不遵守，所以很亂','每一條都遵守'],a:1},
 cues:[
 {k:'s,30',d:11,t:'在光線碰到界面的那一點，畫一條垂直於界面的線，稱為法線。入射角和反射角，都從法線量起。',b:'光線與法線|H|**法線**：垂直於界面<br><div class="qty"><div class="sym">$\\theta_i$</div><div><p class="qn"><b>入射角</b><span>單位：度</span></p><p>入射光線和**法線**的夾角。</p></div></div>、<div class="qty"><div class="sym">$\\theta_r$</div><div><p class="qn"><b>反射角</b><span>單位：度</span></p><p>反射光線和**法線**的夾角。</p></div></div> 都和**法線**夾'},
 {k:'s,30',d:8,t:'光的反射定律和水波相同。反射角等於入射角。',b:'$$\\theta_r=\\theta_i$$'},
 {k:'s,30',d:9,t:'表面光滑時，平行的光反射後仍然平行，可以看到清楚的像，稱為鏡面反射。',b:'光滑的表面與粗糙的表面|H|光滑：**鏡面反射**'},
 {k:'r,30',d:12,clr:1,t:'表面粗糙時，每一點的法線方向不同，反射光就射向四面八方，稱為漫反射。但是每一條光線仍然遵守反射定律。',b:'粗糙：**漫反射**<br>每一條仍遵守**反射定律**'}],
 tr:{init:{m:0,q:20},ctl:[{k:'m',n:'表面',min:0,max:1,step:1,u:'',f:v=>['光滑','粗糙'][v]},{k:'q',n:'光線和鉛直線的夾角',min:10,max:40,step:5,u:'°'}],task:[
  {t:'任務一：讓反射光射向四面八方。',say:'法線的方向要各不相同。',ok:s=>s.m===1,r:'這就是**漫反射**，所以從各個方向都看得到書本。'},
  {t:'任務二：讓反射光互相平行，而且反射角是 40°。',say:'表面要光滑，入射角也是 40 度。',ok:s=>s.m===0&&s.q===40,r:'反射角等於入射角，都是 **40°**。'}]},
 ck:{say:'角度要從法線量起。',q:'光線和鏡面的夾角是 35°，反射角是多少？',o:['35°','55°','70°'],a:1,h:['這是和鏡面的夾角。','','先求入射角。'],r:'入射角 $90-35=55$ 度，反射角也是 **55°**。'},
 draw({k,s}){const S=(m,q,o=[1])=>so('diffuse',{m,q},o);if(k==='try')return S(s.m?'r':'s',s.q,[0,1]);if(k==='guess')return S('r',30,[]);if(k==='check')return fr(130,box(20,104,320,8,'#7d8aa3',.9)+ray(180-110*cn(35),104-110*sn(35),180,104,{w:3})+seg2(180,14,180,104,'gl dash')+T(192,24,'法線','sm','start')+angO(180,104,40,PI,PI-rad(35),'35°',20));const[m,q]=k.split(',');return S(m,+q)}},
{id:'a1b',sec:'a1',s:'平面鏡的像',title:'鏡子裡的你，站在哪裡？',
 guess:{say:'你站在平面鏡前面 1 公尺。',q:'你看到的像，在哪裡？',o:['在鏡面上','在鏡子後面 1 公尺','在鏡子後面 2 公尺'],a:1},
 cues:[
 {k:'50',d:10,t:'燭火的光被鏡子反射以後，才進入眼睛。但是眼睛以為，光一直沿直線前進。',b:'平面鏡裡的像|H|眼睛往**直線**的方向找'},
 {k:'50',d:9,t:'把反射光線往後延長，會交在鏡子後面的一點，看起來光就從那裡發出來。',b:'反射光線的**延長線**交會處'},
 {k:'50',d:9,t:'鏡子後面沒有真正的光，這種像稱為虛像。',b:'沒有真正的光：**虛像**'},
 {k:'70',d:10,clr:1,t:'像和物體一樣大，到鏡面的距離也相等。物體離鏡面愈遠，像也愈遠。',b:'**大小相同**<br>到鏡面的**距離相等**'}],
 tr:{init:{d:60},ctl:[{k:'d',n:'蠟燭到鏡面的距離',min:30,max:75,step:5,u:' cm'}],task:[
  {t:'任務一：讓蠟燭和它的像相距 90 cm。',say:'兩段距離相等。',ok:s=>s.d===45,r:'$45+45=90$ cm。'},
  {t:'任務二：讓像在鏡面後方 75 cm。',say:'物體到鏡面也是 75 公分。',ok:s=>s.d===75,r:'像到鏡面的距離，和物體到鏡面的距離**相等**。'}]},
 ck:{say:'物體和像都在移動。',q:'你以 1.0 m/s 走向平面鏡，你和自己的像，以多快的速率靠近？',o:['1.0 m/s','2.0 m/s','0'],a:1,h:['這是你靠近鏡面的速率。','','像也會移動。'],r:'像也以 1.0 m/s 靠近鏡面，兩者每秒靠近 **2.0 m**。'},
 draw({k,s}){const S=(d,o=[0,1])=>so('plane',{d},o);if(k==='try')return S(s.d);if(k==='guess')return fr(150,box(178,20,7,112,'#7d8aa3',.9)+person(100,124)+T(262,84,'？','bd')+dimO(100,142,178,142)+T(139,136,'1 m','sm')+T(182,14,'平面鏡','sm'));if(k==='check')return fr(140,box(178,20,7,104,'#7d8aa3',.9)+person(80,124)+arr(96,70,140,70,'v')+T(118,60,'1.0 m/s','cv')+T(182,14,'平面鏡','sm'));return S(+k)}},
{id:'a2a',sec:'a2',s:'折射率',title:'光進入玻璃，速率會變嗎？',
 guess:{say:'光從真空進入玻璃。',q:'哪一個量不會改變？',o:['速率','波長','頻率'],a:2},
 cues:[
 {k:'1',d:9,t:'光在真空中，每秒前進 3 乘以 10 的 8 次方公尺，用小寫的 c 表示。',b:'光在介質中變慢了|H|$$c=3.0×10^8$$單位是 m/s'},
 {k:'1.5',d:9,t:'進入介質以後會變慢。變慢的程度，用折射率表示。',b:'<div class="qty"><div class="sym">$n$</div><div><p class="qn"><b>折射率</b><span>單位：沒有單位</span></p><p>光在真空中的速率 $c$ 是介質中速率 $v$ 的幾倍。</p></div></div>$$n=\\frac{c}{v}$$'},
 {k:'1.5',d:11,t:'玻璃的折射率大約 1.5，水大約三分之四。所有物質的折射率都大於 1。',b:'水約 $\\frac{4}{3}$，玻璃約 1.5<br>物質的折射率都**大於 1**'},
 {k:'2.4',d:12,clr:1,t:'光每秒通過的波數沒有改變，所以頻率不變。速率變小，波長就跟著變短，都變成 n 分之一。',b:'頻率**不變**<br>速率、波長都變成 $\\frac{1}{n}$'},
 {k:'1.5',d:11,t:'兩種介質比較，折射率大的稱為光密介質，小的稱為光疏介質。比的不是密度。',b:'折射率大：**光密介質**<br>折射率小：**光疏介質**'}],
 tr:{init:{n:1.2},ctl:[{k:'n',n:'介質的折射率 $n$',min:1,max:2.5,step:.1,u:'',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：讓介質中的光速是 $2.0×10^8$ m/s。',say:'3 除以幾等於 2？',ok:s=>Math.abs(s.n-1.5)<.01,r:'$\\frac{3.0}{1.5}=2.0$，這就是玻璃。'},
  {t:'任務二：讓波長變成真空中的一半。',say:'波長是 n 分之一。',ok:s=>Math.abs(s.n-2)<.01,r:'折射率 **2.0**，光速也變成一半。'}]},
 ck:{say:'波長變成 n 分之一。',q:'真空中波長 600 nm 的光，進入折射率 1.5 的玻璃，波長變成多少？',o:['400 nm','600 nm','900 nm'],a:0,h:['','不變的是頻率。','光變慢，波長應該變短。'],r:'$\\frac{600}{1.5}=400$ nm。'},
 draw({k,s,dt}){if(k==='try')return WV_(s.n,dt,'t');if(k==='guess')return WV_(1,dt,'g',0);if(k==='check')return WV_(1.5,dt,'c',0);return WV_(+k,dt,k)}},
{id:'a2b',sec:'a2',s:'司乃耳定律',title:'光斜斜射進水裡，會往哪邊偏？',
 guess:{say:'光從空氣斜斜射入水中。',q:'折射光線會怎麼走？',o:['偏向法線','偏離法線','方向不變'],a:0},
 cues:[
 {k:'a,45',d:9,t:'折射角是折射光線和法線的夾角。把水波的司乃耳定律，換成折射率來寫。',b:'司乃耳定律|H|<div class="qty"><div class="sym">$\\theta_2$</div><div><p class="qn"><b>折射角</b><span>單位：度</span></p><p>折射光線和**法線**的夾角。入射角這時寫成 $\\theta_1$。</p></div></div>和**法線**的夾角'},
 {k:'a,45',d:9,t:'每一邊的折射率，乘以正弦值，兩邊相等。',b:'$$n_1\\sin\\theta_1=n_2\\sin\\theta_2$$'},
 {k:'g,45',d:9,t:'光疏到光密，正弦值要變小，所以偏向法線。',b:'光疏到光密：**偏向**法線'},
 {k:'w,35',d:9,t:'光密到光疏，正弦值要變大，所以偏離法線。',b:'光密到光疏：**偏離**法線'},
 {k:'a,0',d:8,clr:1,t:'垂直射入時，方向不變。但是光速仍然改變了。',b:'垂直射入：**不偏折**，光速仍改變'}],
 tr:{init:{m:0,q:30},ctl:[{k:'m',n:'光的走法',min:0,max:2,step:1,u:'',f:v=>['空氣到水','空氣到玻璃','水到空氣'][v]},{k:'q',n:'入射角 $\\theta_1$',min:0,max:75,step:1,u:'°'}],task:[
  {t:'任務一：光由空氣射入水中，讓折射角大約是 37°。',say:'正弦值要是 0.6 的三分之四倍。',ok:s=>s.m===0&&Math.abs(s.q-53)<=1,r:'$1×\\sin 53°=\\frac{4}{3}×\\sin 37°$，都是 0.80。'},
  {t:'任務二：讓折射光線偏離法線。',say:'要由光密介質射向光疏介質，不要垂直射入。',ok:s=>s.m===2&&s.q>=5&&s.q<=48,r:'由**水到空氣**，折射角比入射角大。'}]},
 ck:{say:'折射率乘以正弦值相等。',q:'光由空氣射入液體，入射角 45°、折射角 30°。液體的折射率是多少？',o:['$\\frac{1}{\\sqrt{2}}$','$\\sqrt{2}$','1.5'],a:1,h:['物質的折射率要大於 1。','','用正弦值算，不是用角度的比。'],r:'$n=\\frac{\\sin 45°}{\\sin 30°}=\\sqrt{2}$，約 1.41。'},
 draw({k,s}){const S=(m,q,o=[0,1])=>so('refr',{m,q},o);if(k==='try')return S('agw'[s.m],s.q,[0,1,2]);if(k==='guess')return I_(45);if(k==='check')return I_(45,{r:30,a:'45°',b:'30°',D:['液體',1.41,WA,.3]});const[m,q]=k.split(',');return S(m,+q)}},
{id:'a3a',sec:'a3',s:'玻璃板',title:'隔著玻璃看，光轉彎了嗎？',
 guess:{say:'光斜斜射入一片平行的玻璃板，再從另一面出來。',q:'出來的光往哪裡走？',o:['和原來的方向平行','比較偏向法線','比較偏離法線'],a:0},
 cues:[
 {k:'55,7',d:10,t:'兩個界面互相平行時，光在每一層的折射率乘以正弦值，都相等。',b:'一層一層都遵守同一個式子|H|$$n_1\\sin\\theta_1=n_2\\sin\\theta_2=n_3\\sin\\theta_3$$'},
 {k:'55,7',d:9,t:'所以要找第三層的角度，可以跳過中間那一層。',b:'第一層和第三層**直接比較**'},
 {k:'55,7',d:11,t:'玻璃板的上下都是空氣，所以射出的角度等於入射的角度，光線互相平行，只往旁邊移開一段距離。',b:'穿過平行的玻璃板|H|方向**不變**，只有**側位移**'},
 {k:'70,8',d:9,clr:1,t:'玻璃板愈厚、折射率愈大、入射角愈大，側位移就愈大。',b:'厚度、折射率、入射角愈大：側位移**愈大**'}],
 tr:{init:{q:40,n:1.4,t:5},ctl:[{k:'q',n:'入射角 $\\theta_1$',min:0,max:70,step:5,u:'°'},{k:'n',n:'板的折射率 $n$',min:1.2,max:1.8,step:.1,u:'',f:v=>v.toFixed(1)},{k:'t',n:'板的厚度',min:4,max:8,step:1,u:' cm'}],task:[
  {t:'任務一：讓側位移最大。',say:'三個量都要最大。',ok:s=>s.q===70&&s.n>1.75&&s.t===8,r:'射出的角度仍然是 **70°**，和入射光線平行。'},
  {t:'任務二：讓側位移變成 0。',say:'讓光不偏折。',ok:s=>s.q===0,r:'**垂直**射入時不偏折，直線通過。'}]},
 ck:{say:'跳過玻璃。',q:'水面上蓋一片平行玻璃板，光由空氣以 53° 射入。改用折射率更大的玻璃，光在水中的折射角會怎樣？',o:['變大','變小','不變'],a:2,h:['直接比較空氣和水。','直接比較空氣和水。',''],r:'只和**空氣、水**的折射率有關，都是 37°。'},
 draw({k,s}){const S=(q,t,n=1.5,o=[0,1])=>so('slab',{q,t,n},o);if(k==='try')return S(s.q,s.t,s.n);if(k==='guess')return fr(170,box(20,60,320,60,GL,.42)+ray(70,4,126,60,{w:3})+ray(126,60,157,120,{w:3})+T(200,150,'？','bd')+T(320,94,'玻璃','sm','end'));if(k==='check')return fr(180,box(20,56,320,44,GL,.42)+box(20,100,320,76,WA,.3)+ray(60,2,126,56,{w:3})+ray(126,56,154,100,{w:3})+ray(154,100,209,174,{w:3})+T(330,40,'空氣','sm','end')+T(330,82,'玻璃','sm','end')+T(330,144,'水','sm','end'));const[q,t]=k.split(',').map(Number);return S(q,t)}},
{id:'a4a',sec:'a4',s:'視深',title:'水池看起來很淺，真的淺嗎？',
 guess:{say:'站在池邊，從正上方看水裡的魚。',q:'魚看起來的位置，和實際比起來呢？',o:['比較淺','比較深','一樣'],a:0},
 cues:[
 {k:'m,3',d:10,t:'光從水中射出時，偏離法線。眼睛以為光走直線，就往延長線的方向找。',b:'眼睛只會往直線找|H|看到的魚是**虛像**，比較**淺**'},
 {k:'m,3',d:9,t:'看起來的深度稱為視深。人在空氣中看水裡，視深是實深除以折射率。',b:`<div class="qty"><div class="sym">$h'$</div><div><p class="qn"><b>視深</b><span>單位：m</span></p><p>從介質外往界面看，物體看起來離界面多遠。實際的距離寫成 $h$，稱為實深。</p></div></div>人看魚：$h'=\\frac{h}{n}$`},
 {k:'f,3',d:10,t:'反過來，魚看空中的鳥，鳥看起來比較高，是實際高度乘以折射率。',b:'魚看鳥：$h\'=nh$'},
 {k:'m,3',d:11,clr:1,t:'兩種情形可以寫成同一個式子。有撇號的是眼睛這一邊，沒有撇號的是物體那一邊。',b:'$$\\frac{h\'}{n\'}=\\frac{h}{n}$$$n\'$：**眼睛**那邊；$n$：**物體**那邊'},
 {k:'m,3',d:8,t:'這個式子只適用在正上方，或是正下方往界面看。',b:'只適用於**正上方、正下方**'}],
 tr:{init:{m:0,h:2.4},ctl:[{k:'m',n:'誰看誰',min:0,max:1,step:1,u:'',f:v=>['人看魚','魚看鳥'][v]},{k:'h',n:'實際的距離 $h$',min:2,max:4,step:.2,u:'',f:v=>v.toFixed(1)+' m'}],task:[
  {t:'任務一：人看魚，讓魚看起來在 3.0 m 深。',say:'實深是視深的三分之四倍。',ok:s=>s.m===0&&Math.abs(s.h-4)<.05,r:'實深 4.0 m，$\\frac{4.0}{4/3}=3.0$ m。'},
  {t:'任務二：魚看鳥，讓鳥看起來在水面上 4.0 m。',say:'實際高度的三分之四倍是 4。',ok:s=>s.m===1&&Math.abs(s.h-3)<.05,r:'$\\frac{4}{3}×3.0=4.0$ m，看起來比較**高**。'}]},
 ck:{say:'只有對方那一段會改變。',q:'魚在水面下 2.0 m，鳥在水面上 3.0 m 的正上方。魚看到的鳥，離自己多遠？',o:['4.0 m','5.0 m','6.0 m'],a:2,h:['還要加上魚到水面的距離。','這是實際的距離。',''],r:'鳥看起來在水面上 $\\frac{4}{3}×3.0=4.0$ m，$2.0+4.0=6.0$ m。'},
 draw({k,s}){const S=(m,h,o=[0,1])=>so('depth',{m,h},o);if(k==='try')return S(s.m?'f':'m',s.h);if(k==='guess')return fr(160,box(20,56,320,100,WA,.3)+seg2(20,56,340,56,'gl thin')+eyeI(180,24)+fishI(180,130));if(k==='check')return fr(210,box(20,120,320,86,WA,.3)+seg2(20,120,340,120,'gl thin')+birdI(150,24)+fishI(150,186)+dimO(230,24,230,120)+T(240,76,'3.0 m','sm','start')+dimO(230,120,230,186)+T(240,158,'2.0 m','sm','start'));const[m,h]=k.split(',');return S(m,+h)}},
{id:'a5a',sec:'a5',s:'色散',title:'白光通過三稜鏡，為什麼變成彩色？',
 guess:{say:'白光通過三稜鏡，分成紅到紫的光帶。',q:'哪一種顏色偏折最多？',o:['紅光','綠光','紫光'],a:2},
 cues:[
 {k:'50',d:10,t:'白光裡有很多種顏色。通過三稜鏡以後，各種顏色分開，這種現象稱為色散。',b:'每種顏色偏折的程度不同|H|**色散**：白光分成各種色光'},
 {k:'50',d:10,t:'同一種玻璃，對不同顏色的光，折射率不一樣。頻率愈高，折射率愈大。',b:'頻率愈高，折射率**愈大**'},
 {k:'50',d:9,t:'紫光的頻率最高，偏折最多。紅光的頻率最低，偏折最少。',b:'**紫光**偏折最多，**紅光**最少'},
 {k:'50',d:10,clr:1,t:'折射率愈大，光走得愈慢。所以在玻璃中，紅光最快，紫光最慢。在真空中則一樣快。',b:'玻璃中：紅光**最快**，紫光**最慢**<br>真空中：一樣快'}],
 tr:{init:{c:3},ctl:[{k:'c',n:'射入的色光',min:0,max:6,step:1,u:'',f:v=>CLR[v][0]}],task:[
  {t:'任務一：找出偏折最少的色光。',say:'折射率最小的那一種。',ok:s=>s.c===0,r:'**紅光**的頻率最低，折射率最小。'},
  {t:'任務二：找出在玻璃中走得最慢的色光。',say:'折射率最大的那一種。',ok:s=>s.c===6,r:'**紫光**的折射率最大，速率最小，偏折也最多。'}]},
 ck:{say:'顏色由頻率決定。',q:'紅光由空氣進入水中，波長變短了。它在水中是什麼顏色？',o:['變成黃光','仍然是紅光','變成紫光'],a:1,h:['頻率有沒有改變？','','頻率有沒有改變？'],r:'**頻率不變**，顏色也不變。'},
 draw({k,s}){if(k==='try')return PR_(s.c);if(k==='check')return I_(45,{r:32});return so('prism',{q:50},[])}},
{id:'a5b',sec:'a5',s:'虹與霓',title:'彩虹的紅色，為什麼在最外圈？',
 guess:{say:'天空有時候會同時出現兩道彩虹，比較暗的那一道稱為霓。',q:'霓的紅色在哪裡？',o:['也在外圈','在內圈'],a:1},
 cues:[
 {k:'1',d:11,t:'陽光從背後射來，進入小水滴，折射、反射，再折射出來。虹在水滴裡反射一次。',b:'虹與霓|H|**虹**：折射 2 次、反射 1 次'},
 {k:'1',d:12,t:'紅光射出的方向比較陡，要從比較高的水滴，才能射進眼睛。所以紅色在外圈，紫色在內圈。',b:'虹：**紅色在外圈**'},
 {k:'2',d:10,t:'霓在水滴裡多反射一次，顏色的順序就相反，也比較暗。',b:'**霓**：反射 2 次，紫色在外圈，較**暗**'},
 {k:'1',d:12,clr:1,t:'水滴裡的反射不是全反射。光射到內側的角度，等於剛進來的折射角，一定小於臨界角，所以有一部分光跑出去。',b:'水滴裡的反射**不是全反射**'}],
 tr:{init:{m:1},ctl:[{k:'m',n:'光在水滴裡反射的次數',min:1,max:2,step:1,u:' 次'}],task:[
  {t:'任務一：讓觀察者看到的上方是紫色。',say:'多反射一次，順序會相反。',ok:s=>s.m===2,r:'反射 2 次是**霓**，紫色在外圈。'},
  {t:'任務二：換成比較亮的那一道。',say:'反射次數愈少，損失的光愈少。',ok:s=>s.m===1,r:'**虹**只反射 1 次，比較亮，紅色在外圈。'}]},
 ck:{say:'想想陽光從哪裡來。',q:'下午雨停了，太陽在西邊。要看到彩虹，應該面向哪一邊？',o:['西邊','東邊','正上方'],a:1,h:['陽光要從背後射來。','','虹的仰角約 40 度。'],r:'要**背對太陽**，下午面向東邊。'},
 draw({k,s}){const S=(m,o=[1,2])=>so('drop',{m},o);if(k==='try')return S(s.m,[0,1,2]);if(k==='guess'||k==='check'){const c=['#d92626','#f07000','#d8b400','#2f9e44','#1c7ed6','#3b4cca','#7b2fbf'];return fr(170,c.map((z,i)=>`<path d="M${40+i*5} 160A${140-i*5} ${140-i*5} 0 0 1 ${320-i*5} 160" style="fill:none;stroke:${z};stroke-width:5;opacity:.85"/>`).join('')+seg2(10,160,350,160,'gl')+person(180,160))}return S(+k)}},
{id:'b1a',sec:'b1',s:'全反射',title:'光從水裡射向空氣，一定出得去嗎？',
 guess:{say:'光從水中射向空氣，入射角慢慢變大。',q:'最後會怎麼樣？',o:['折射光愈來愈亮','折射光消失，全部反射','沒有變化'],a:1},
 cues:[
 {k:'w,25',d:10,t:'光從光密介質射向光疏介質，折射角比入射角大。一部分光反射，一部分折射。',b:'折射角先到 90 度|H|入射角小：一部分**反射**、一部分**折射**'},
 {k:'w,48',d:9,t:'折射角先到達 90 度。這時候的入射角，稱為臨界角。',b:'<div class="qty"><div class="sym">$\\theta_c$</div><div><p class="qn"><b>臨界角</b><span>單位：度</span></p><p>光由光密介質射向光疏介質，折射角剛好是 90° 時的入射角。</p></div></div>折射角 90° 時的入射角'},
 {k:'w,60',d:8,t:'入射角再大，折射光消失，光全部反射回來，這就是全反射。',b:'再大：**全反射**'},
 {k:'w,48',d:10,clr:1,t:'把 90 度代入司乃耳定律。外面是空氣時，臨界角的正弦值就是折射率分之一。',b:'$$\\sin\\theta_c=\\frac{n_2}{n_1}$$'},
 {k:'d,30',d:12,t:'全反射要兩個條件。第一，由光密射向光疏。第二，入射角大於或等於臨界角。',b:'兩個條件要同時成立|H|光密到光疏，而且 $\\theta_1\\ge\\theta_c$'}],
 tr:{init:{m:0,q:30},ctl:[{k:'m',n:'光所在的介質',min:0,max:2,step:1,u:'',f:v=>['水','玻璃','鑽石'][v]},{k:'q',n:'入射角 $\\theta_1$',min:0,max:80,step:1,u:'°'}],task:[
  {t:'任務一：光在水中，找出剛開始全反射的入射角。',say:'慢慢加大，看折射光什麼時候消失。',ok:s=>s.m===0&&s.q===49,r:'水的臨界角約 **48.6°**，49° 就全反射。'},
  {t:'任務二：入射角只有 30°，也要全反射。',say:'換成折射率更大的介質。',ok:s=>s.m===2&&s.q===30,r:'**鑽石**的折射率最大，臨界角只有約 24°。'}]},
 ck:{say:'比較折射率乘以正弦值。',q:'折射率 $\\frac{5}{3}$ 的液體，光由液體射向空氣，入射角 30°。會全反射嗎？',o:['會','不會'],a:1,h:['$\\frac{5}{3}×\\sin 30°$ 有沒有超過 1？',''],r:'$\\frac{5}{3}×0.5=0.83$，小於 1，**不會**。臨界角是 37°。'},
 draw({k,s}){const S=(m,q,o=[0,1])=>so('critical',{m,q},o);if(k==='try')return S('wgd'[s.m],s.q);if(k==='guess')return S('w',25,[]);if(k==='check')return fr(176,box(20,88,320,80,WA,.3)+seg2(20,88,340,88,'gl')+seg2(180,12,180,164,'gl dash')+ray(140,157,180,88,{w:3})+angO(180,88,34,-PI/2,-PI/2-rad(30),'30°',14)+T(28,24,'空氣','sm','start')+T(28,160,'液體','sm','start')+T(222,64,'？','bd'));const[m,q]=k.split(',');return S(m,+q)}},
{id:'b2a',sec:'b2',s:'稜鏡',title:'一塊玻璃，怎麼比鏡子還會反光？',
 guess:{say:'等腰直角稜鏡裡，光以 45 度射向玻璃和空氣的界面。玻璃的臨界角大約 42 度。',q:'光會怎麼樣？',o:['大部分跑出去','全部反射回來'],a:1},
 cues:[
 {k:'a,1.5',d:10,t:'45 度大於玻璃的臨界角，所以剛好全反射，沒有光漏出去。',b:'用稜鏡轉彎|H|$45°$ 大於 $42°$：**全反射**'},
 {k:'a,1.5',d:8,t:'光從直角邊射入，反射一次，方向轉 90 度，可以做潛望鏡。',b:'反射 1 次：轉 **90°**，潛望鏡'},
 {k:'b,1.5',d:10,t:'光從斜邊射入，反射兩次，方向轉 180 度。雙筒望遠鏡和腳踏車的反光片都這樣用。',b:'反射 2 次：轉 **180°**，反光片'},
 {k:'a,1.3',d:9,clr:1,t:'折射率太小，臨界角就會大於 45 度，光會從斜面漏出去。',b:'折射率太小：光會**漏出去**'}],
 tr:{init:{m:0,n:1.5},ctl:[{k:'m',n:'擺法',min:0,max:1,step:1,u:'',f:v=>['由直角邊射入','由斜邊射入'][v]},{k:'n',n:'稜鏡的折射率 $n$',min:1.2,max:1.8,step:.05,u:'',f:v=>v.toFixed(2)}],task:[
  {t:'任務一：讓光轉 180°，而且沒有漏光。',say:'要全反射兩次。',ok:s=>s.m===1&&s.n>1.42,r:'兩次都是**全反射**，光沿原方向的反向回去。'},
  {t:'任務二：由直角邊射入，讓光從斜面漏出去。',say:'臨界角要大於 45 度。',ok:s=>s.m===0&&s.n<1.41,r:'折射率小於 1.41，臨界角就**大於 45°**。'}]},
 ck:{say:'外面的介質換成水了。',q:'折射率 1.5 的稜鏡放進水裡，光以 45° 射向斜面。會全反射嗎？（$\\sin 45°≈0.71$）',o:['會','不會'],a:1,h:['要和水的折射率 1.33 比較。',''],r:'$1.5×0.71≈1.06$，小於 1.33，**不會**全反射。'},
 draw({k,s}){const S=(m,n,o=[1,2])=>so('prism45',{m,n},o);if(k==='try')return S(s.m?'b':'a',s.n);if(k==='guess'||k==='check')return fr(200,(k==='check'?box(10,4,340,192,WA,.3)+T(330,24,'水','sm','end'):'')+`<path d="M110 30V180H260z" style="fill:${GL};fill-opacity:.42;stroke:${GL};stroke-width:2.5"/>`+ray(20,106,110,106,{w:3})+ray(110,106,186,106,{w:3})+T(212,102,'？','bd'));const[m,n]=k.split(',');return S(m,+n)}},
{id:'b2b',sec:'b2',s:'光纖',title:'光怎麼跟著彎彎的光纖走？',
 guess:{say:'光纖的中心是纖芯，外面包著一層包層。',q:'哪一層的折射率比較大？',o:['纖芯','包層','一樣大'],a:0},
 cues:[
 {k:'25',d:10,t:'光纖的中心是纖芯，外面的包層折射率比較小。光從纖芯射向包層，就是光密到光疏。',b:'光纖|H|**纖芯**折射率大，**包層**折射率小'},
 {k:'25',d:10,t:'在界面上的入射角大於臨界角，光一次又一次全反射，幾乎沒有損失。',b:'一次又一次**全反射**'},
 {k:'45',d:11,t:'從端面射入的角度太大，到了側面，入射角反而變小，小於臨界角，光就漏到包層。',b:'射入端面太斜：光會**漏掉**'},
 {k:'25',d:11,clr:1,t:'通訊用的海底電纜，和醫療用的內視鏡，都使用光纖。鑽石特別亮，也是因為臨界角很小。',b:'用途：海底電纜、內視鏡<br>鑽石為什麼特別亮|H|臨界角只有約 **24°**'}],
 tr:{init:{q:15},ctl:[{k:'q',n:'光射入端面的入射角',min:5,max:60,step:1,u:'°'}],task:[
  {t:'任務一：讓光漏到包層。',say:'從端面更斜地射入。',ok:s=>s.q>=33,r:'界面上的入射角小於臨界角 **69°**，光就漏出去。'},
  {t:'任務二：找出不會漏光的最大入射角。',say:'從漏光的角度慢慢減小。',ok:s=>s.q===32,r:'端面的入射角在 **32°** 以內，光都能沿著纖芯前進。'}]},
 ck:{say:'要由光密介質射向光疏介質。',q:'纖芯的折射率是 1.50。要讓光全反射，包層可以選哪一個？',o:['折射率 1.45','折射率 1.50','折射率 1.60'],a:0,h:['','一樣大，光直接穿過去。','這樣是光疏到光密。'],r:'包層的折射率要**比纖芯小**。'},
 draw({k,s}){const S=(q,o=[0,1])=>so('fiber',{q},o);if(k==='try')return S(s.q);if(k==='guess'||k==='check')return fr(130,box(40,20,280,24,'#c9a227',.45)+box(40,44,280,44,GL,.45)+box(40,88,280,24,'#c9a227',.45)+T(180,38,'包層','sm')+T(180,71,'纖芯','bd')+T(180,106,'包層','sm'));return S(+k)}},
{id:'c1a',sec:'c1',s:'焦點與焦距',title:'放大鏡為什麼能把陽光聚成一點？',
 guess:{say:'平行的光，射向中央比較薄的透鏡。',q:'通過以後會怎麼樣？',o:['會聚在一點','發散','仍然平行'],a:1},
 cues:[
 {k:'v,12',d:10,t:'中央比邊緣厚的是凸透鏡。平行於主軸的光，通過以後會聚在另一側的焦點。',b:'凸透鏡會聚，凹透鏡發散|H|**凸透鏡**：會聚在另一側的焦點'},
 {k:'v,12',d:8,t:'焦點到鏡心的距離，稱為焦距。焦距愈短，光偏折得愈多。',b:'<div class="qty"><div class="sym">$f$</div><div><p class="qn"><b>焦距</b><span>單位：m（常用 cm）</span></p><p>焦點到鏡心的距離。凸透鏡取正，凹透鏡取負。</p></div></div>焦距愈短，偏折**愈多**'},
 {k:'c,12',d:12,t:'中央比較薄的是凹透鏡，會讓光發散。光線往後延長，交在同一側的焦點，好像從那裡發出來。',b:'**凹透鏡**：發散，**延長線**交於同一側的焦點'},
 {k:'c,12',d:8,t:'所以凸透鏡的焦距取正，凹透鏡的焦距取負。',b:'凸透鏡 $f$ 取**正**，凹透鏡 $f$ 取**負**'},
 {k:'v,12',d:10,clr:1,t:'高中只討論薄透鏡。光在中央的平面折射一次，通過鏡心的光線直線前進。',b:'薄透鏡|H|通過**鏡心**的光線：直線前進'}],
 tr:{init:{m:0,f:14},ctl:[{k:'m',n:'透鏡',min:0,max:1,step:1,u:'',f:v=>['凸透鏡','凹透鏡'][v]},{k:'f',n:'焦距的量值',min:8,max:16,step:1,u:' cm'}],task:[
  {t:'任務一：讓平行光會聚在透鏡右方 10 cm。',say:'用會聚的透鏡。',ok:s=>s.m===0&&s.f===10,r:'焦距 **10 cm** 的凸透鏡，會聚點就是焦點。'},
  {t:'任務二：讓平行光發散，而且偏折得最多。',say:'焦距的量值要最小。',ok:s=>s.m===1&&s.f===8,r:'凹透鏡，焦距 **−8 cm**，延長線交在左方 8 cm 處。'}]},
 ck:{say:'偏折得少，會聚點就比較遠。',q:'把玻璃凸透鏡放進水裡，焦距會怎麼變？',o:['變長','變短','不變'],a:0,h:['','玻璃和水的折射率比較接近。','偏折的程度和外面的介質有關。'],r:'玻璃和水的折射率比較接近，偏折**變少**，焦距變長。'},
 draw({k,s}){const S=(m,f,o=[0,1])=>so('focus',{m,f},o);if(k==='try')return S(s.m?'c':'v',s.f);if(k==='guess')return fr(170,[-50,-20,20,50].map(h=>ray(30,85+h,180,85+h,{w:2.5})).join('')+lensI(180,85,70,0,9)+T(260,92,'？','bd'));if(k==='check')return S('v',14,[]);const[m,f]=k.split(',');return S(m,+f)}},
{id:'c2a',sec:'c2',s:'凸透鏡成像',title:'物體愈靠近凸透鏡，像會怎麼變？',
 guess:{say:'物體在凸透鏡的焦點外側，慢慢靠近焦點。',q:'像會怎麼變？',o:['愈來愈大','愈來愈小','不變'],a:0},
 cues:[
 {k:'20',d:9,t:'物體上的一點，會向四面八方發光。畫圖時，挑兩條容易畫的光線就夠了。',b:'三條好畫的光線|H|任選**兩條**就能找到像'},
 {k:'20',d:12,t:'平行於主軸的，通過另一側的焦點。通過鏡心的，方向不變。通過這一側焦點的，折射後平行於主軸。',b:'平行主軸：過**焦點**<br>過鏡心：**方向不變**<br>過焦點：**平行主軸**'},
 {k:'20',d:9,t:'物體在兩倍焦距以外，像是倒立、縮小的實像。',b:'2F 以外：倒立、**縮小**、實像'},
 {k:'16',d:8,t:'剛好在兩倍焦距，像和物體一樣大。',b:'剛好在 2F：倒立、**等大**'},
 {k:'12',d:9,t:'在焦點和兩倍焦距之間，像變成倒立、放大的實像。',b:'F 和 2F 之間：倒立、**放大**、實像'}],
 tr:{init:{p:25},ctl:[{k:'p',n:'物距 $p$',min:4,max:28,step:1,u:' cm'}],task:[
  {t:'任務一：焦距 8 cm，讓像和物體一樣大。',say:'物體放在兩倍焦距。',ok:s=>s.p===16,r:'物距 16 cm，像距也是 **16 cm**。'},
  {t:'任務二：讓像倒立而且放大。',say:'放在焦點和兩倍焦距之間。',ok:s=>s.p>8&&s.p<16,r:'物體在 **F 和 2F 之間**，投影機就是這樣放大的。'}]},
 ck:{say:'記住 2F 分大小。',q:'焦距 10 cm 的凸透鏡，物體放在前方 35 cm。像的性質是什麼？',o:['倒立、縮小、實像','倒立、放大、實像','正立、放大、虛像'],a:0,h:['','2F 是 20 cm，物體在它的外面。','要在焦點以內才是虛像。'],r:'35 cm 大於 2F，像**倒立、縮小**。'},
 draw({k,s}){const S=(p,o=[1,2])=>so('convex',{p},o);if(k==='try')return S(s.p,[0,1,2]);if(k==='guess')return S(20,[]);if(k==='check')return fr(130,seg2(10,70,350,70,'gl thin')+lensI(230,70,52,1,9)+[-50,50].map(d=>mark(230+d,70,'F')).join('')+obj(55,70,30,'v','物體')+dimO(55,112,230,112)+T(142,106,'35 cm','sm'));return S(+k)}},
{id:'c2b',sec:'c2',s:'實像與虛像',title:'放大鏡裡的字，能不能投在紙上？',
 guess:{say:'用放大鏡看字，字變大，而且是正立的。',q:'在放大鏡後面放一張紙，能接到這個像嗎？',o:['可以','不行'],a:1},
 cues:[
 {k:'12',d:9,t:'光線真的交會在一點，就是實像。在那裡放紙屏，可以看到像。',b:'實像與虛像|H|**實像**：光線真的交會，可顯示在紙屏'},
 {k:'8',d:9,t:'物體剛好放在焦點，折射後的光線互相平行，不會成像。',b:'剛好在 F：**不成像**'},
 {k:'5',d:12,t:'物體在焦點以內，光線不再交會，只有往後的延長線會相交，這是虛像。要用眼睛透過透鏡看。',b:'**虛像**：延長線交會，紙屏接不到'},
 {k:'5',d:9,t:'這個虛像正立、放大，和物體在同一側。放大鏡就是這樣用的。',b:'F 以內：**正立、放大、虛像**'},
 {k:'12',d:9,clr:1,t:'所以只要記兩個分界。焦點分虛實，兩倍焦距分大小。',b:'物體放在不同的位置|H|**F 分虛實，2F 分大小**'}],
 tr:{init:{p:14},ctl:[{k:'p',n:'物距 $p$',min:4,max:28,step:1,u:' cm'}],task:[
  {t:'任務一：焦距 8 cm，讓凸透鏡當放大鏡用。',say:'要正立放大，物體在焦點以內。',ok:s=>s.p<8,r:'物距**小於 8 cm**，是正立、放大的虛像。'},
  {t:'任務二：讓折射後的光互相平行，不成像。',say:'物體放在焦點。',ok:s=>s.p===8,r:'物體在**焦點**，光線通過後互相平行。'}]},
 ck:{say:'每一點的光，都照到整片透鏡。',q:'凸透鏡把燭火成像在紙屏上。遮住透鏡的上半部，像會怎麼樣？',o:['只剩一半','仍然完整，但是變暗','完全消失'],a:1,h:['下半部的透鏡還能會聚每一點的光。','','還有光通過透鏡。'],r:'每一點的光仍有一部分會聚到原來的位置，像**完整但變暗**。'},
 draw({k,s}){const S=(p,o=[1,2])=>so('convex',{p},o);if(k==='try')return S(s.p);if(k==='guess')return S(5,[]);if(k==='check')return fr(150,seg2(10,80,350,80,'gl thin')+candle(60,62)+lensI(180,80,60,1,9)+box(166,14,28,64,'#333',.95)+box(312,20,6,120,'#7d8aa3',1)+T(300,34,'紙屏','sm','end')+T(158,30,'黑紙','sm','end'));return S(+k)}},
{id:'c3a',sec:'c3',s:'凹透鏡成像',title:'凹透鏡能不能把東西放大？',
 guess:{say:'透過凹透鏡看課本上的字。',q:'字看起來會怎樣？',o:['正立、縮小','倒立、縮小','正立、放大'],a:0},
 cues:[
 {k:'24',d:11,t:'平行於主軸的光線，通過以後，好像從同一側的焦點發出來。通過鏡心的，方向不變。',b:'光線的畫法|H|平行主軸：好像從**同側焦點**發出<br>過鏡心：**方向不變**'},
 {k:'24',d:9,t:'光線愈走愈開，只有延長線會相交，所以是虛像，和物體同一側。',b:'永遠是**虛像**'},
 {k:'10',d:9,t:'物體靠近，像也靠近，而且變大，但是一直比物體小。',b:'一直**正立、縮小**'},
 {k:'24',d:13,clr:1,t:'所以看像就能分辨透鏡。倒立的一定是凸透鏡。正立放大的，也是凸透鏡。正立縮小的，才是凹透鏡。',b:'倒立：**凸透鏡**<br>正立放大：**凸透鏡**<br>正立縮小：**凹透鏡**'}],
 tr:{init:{p:30},ctl:[{k:'p',n:'物距 $p$',min:4,max:36,step:1,u:' cm'}],task:[
  {t:'任務一：讓像的高度剛好是物體的一半。',say:'讓放大率是 0.50。',ok:s=>s.p===10,r:'物體在焦點的位置，也就是 10 cm，放大率是 **0.50**。'},
  {t:'任務二：讓像盡量大。',say:'物體盡量靠近透鏡。',ok:s=>s.p===4,r:'放大率 0.71，還是**比物體小**。'}]},
 ck:{say:'看正立和大小。',q:'透過一片透鏡看遠處的樹，樹是正立、縮小的。這片透鏡能用來聚集陽光嗎？',o:['能','不能'],a:1,h:['正立縮小是哪一種透鏡？',''],r:'正立縮小的是**凹透鏡**，會讓光發散。'},
 draw({k,s}){const S=(p,o=[1,2])=>so('concave',{p},o);if(k==='try')return S(s.p,[0,1,2]);if(k==='guess')return S(24,[]);if(k==='check')return fr(130,lensI(180,65,56,0,10)+[[60,1],[180,.4]].map(([x,z])=>`<g transform="translate(${x} ${x>100?84:108}) scale(${z})"><rect x="-5" y="-40" width="10" height="40" style="fill:#8a5a3c"/><circle cy="-56" r="28" style="fill:#2f9e44"/></g>`).join('')+T(236,70,'透鏡','sm','start'));return S(+k)}},
{id:'c4a',sec:'c4',s:'薄透鏡公式',title:'不畫圖，怎麼算出像在哪裡？',
 guess:{say:'焦距 10 公分的凸透鏡，物體放在前方 20 公分。',q:'像在哪裡？',o:['另一側 10 cm','另一側 20 cm','同一側 20 cm'],a:1},
 cues:[
 {k:'v,20',d:10,t:'物體到鏡心的距離稱為物距，用 p 表示。像到鏡心的距離稱為像距，用 q 表示。',b:'三個距離|H|<div class="qty"><div class="sym">$p$</div><div><p class="qn"><b>物距</b><span>單位：m（常用 cm）</span></p><p>物體到鏡心的距離。物體放在鏡前，取正。</p></div></div>、<div class="qty"><div class="sym">$q$</div><div><p class="qn"><b>像距</b><span>單位：m（常用 cm）</span></p><p>像到鏡心的距離。實像取正，虛像取負。</p></div></div>'},
 {k:'v,20',d:9,t:'p 分之一，加上 q 分之一，等於 f 分之一。',b:'$$\\frac{1}{p}+\\frac{1}{q}=\\frac{1}{f}$$'},
 {k:'v,20',d:10,t:'20 分之一加上 q 分之一，等於 10 分之一，所以 q 是 20 公分。',b:'$\\frac{1}{20}+\\frac{1}{q}=\\frac{1}{10}$，$q=20$ cm'},
 {k:'v,5',d:11,clr:1,t:'物距小於焦距時，算出來的 q 是負的，代表虛像，和物體在同一側。',b:'$q$ 是**正**的：實像，在另一側<br>$q$ 是**負**的：虛像，在同一側'},
 {k:'c,20',d:9,t:'凹透鏡的焦距要代負的，算出來的像距也一直是負的。',b:'凹透鏡：$f$ 代**負**的'}],
 tr:{init:{m:0,p:30},ctl:[{k:'m',n:'透鏡（焦距的量值 10 cm）',min:0,max:1,step:1,u:'',f:v=>['凸透鏡','凹透鏡'][v]},{k:'p',n:'物距 $p$',min:3,max:40,step:1,u:' cm'}],task:[
  {t:'任務一：用凸透鏡，讓像距是 +30 cm。',say:'10 分之一減掉 30 分之一。',ok:s=>s.m===0&&s.p===15,r:'$\\frac{1}{10}-\\frac{1}{30}=\\frac{1}{15}$，物距 **15 cm**。'},
  {t:'任務二：用凹透鏡，讓像距是 −5.0 cm。',say:'負 10 分之一，加上 5 分之一。',ok:s=>s.m===1&&s.p===10,r:'$-\\frac{1}{10}+\\frac{1}{5}=\\frac{1}{10}$，物距 **10 cm**。'}]},
 ck:{say:'先寫對焦距的正負號。',q:'焦距量值 20 cm 的凹透鏡，物體在前方 20 cm。像距是多少？',o:['+10 cm','−10 cm','不成像'],a:1,h:['凹透鏡只會形成虛像。','','凹透鏡都會成像。'],r:'$\\frac{1}{q}=-\\frac{1}{20}-\\frac{1}{20}=-\\frac{1}{10}$，$q=-10$ cm。'},
 draw({k,s}){const S=(m,p,o=[0,1])=>so('pqgraph',{m,p},o);if(k==='try')return S(s.m?'c':'v',s.p);if(k==='guess'||k==='check')return LO_(k==='guess');const[m,p]=k.split(',');return S(m,+p)}},
{id:'c4b',sec:'c4',s:'放大率',title:'像是倒立還是正立，式子看得出來嗎？',
 guess:{say:'物距 10 公分，像距 30 公分，是實像。',q:'像的高度是物體的幾倍？',o:['3 倍，倒立','3 倍，正立','$\\frac{1}{3}$ 倍，倒立'],a:0},
 cues:[
 {k:'v,15',d:9,t:'像的高度是物體的幾倍，稱為放大率，用 m 表示。',b:'放大率|H|<div class="qty"><div class="sym">$m$</div><div><p class="qn"><b>放大率</b><span>單位：沒有單位</span></p><p>像的高度 $h_i$ 是物體高度 $h_o$ 的幾倍。</p></div></div>$$m=\\frac{h_i}{h_o}$$'},
 {k:'v,15',d:10,t:'通過鏡心的光線，畫出兩個相似三角形，所以高度的比，等於距離的比。',b:'$$m=-\\frac{q}{p}$$'},
 {k:'v,15',d:9,t:'前面的負號代表方向。實像的像距是正的，放大率就是負的，表示倒立。',b:'$m$ 是**負**的：倒立'},
 {k:'v,5',d:9,t:'虛像的像距是負的，負負得正，放大率是正的，表示正立。',b:'$m$ 是**正**的：正立'},
 {k:'v,30',d:9,clr:1,t:'不管正負，量值大於 1 就是放大，小於 1 就是縮小。',b:'$|m|$ 大於 1：放大<br>$|m|$ 小於 1：縮小'}],
 tr:{init:{m:0,p:35},ctl:[{k:'m',n:'透鏡（焦距的量值 10 cm）',min:0,max:1,step:1,u:'',f:v=>['凸透鏡','凹透鏡'][v]},{k:'p',n:'物距 $p$',min:3,max:40,step:1,u:' cm'}],task:[
  {t:'任務一：讓放大率是 −0.50 倍。',say:'像距是物距的一半，而且是實像。',ok:s=>s.m===0&&s.p===30,r:'$p=30$、$q=15$ cm，$m=-\\frac{15}{30}=-0.50$，**倒立縮小**。'},
  {t:'任務二：讓放大率是 +2.00 倍。',say:'正立放大，要用凸透鏡，放在焦點以內。',ok:s=>s.m===0&&s.p===5,r:'$p=5$、$q=-10$ cm，$m=-\\frac{-10}{5}=+2$，**正立放大**。'}]},
 ck:{say:'正立的像，像距是負的。',q:'物體在凸透鏡前 6.0 cm，看到放大 3 倍的正立像。焦距是多少？',o:['4.5 cm','9.0 cm','18 cm'],a:1,h:['正立的像是虛像，像距要代負的。','','這是像距的量值。'],r:'$q=-18$ cm，$\\frac{1}{f}=\\frac{1}{6}-\\frac{1}{18}=\\frac{1}{9}$，$f=9.0$ cm。'},
 draw({k,s}){const S=(m,p,o=[1,2])=>so('pqgraph',{m,p},o);if(k==='try')return S(s.m?'c':'v',s.p);if(k==='guess')return LO_(2);if(k==='check')return LO_(3);const[m,p]=k.split(',');return S(m,+p)}},
{id:'c5a',sec:'c5',s:'共軛成像',title:'蠟燭和紙屏都不動，有幾個位置能成像？',
 guess:{say:'蠟燭和紙屏固定，只移動中間的凸透鏡。',q:'最多有幾個位置，紙屏上的像是清楚的？',o:['1 個','2 個','很多個'],a:1},
 cues:[
 {k:'24,40',d:10,t:'蠟燭和紙屏相距 100 公分。透鏡離蠟燭 40 公分時，像是清楚的，而且放大。',b:'兩個位置都清楚|H|$p=40$、$q=60$ cm：**放大**'},
 {k:'24,60',d:9,t:'移到 60 公分，又清楚了一次，這次是縮小的。',b:'$p=60$、$q=40$ cm：**縮小**'},
 {k:'24,60',d:9,t:'兩個位置的物距和像距，剛好互換。這稱為共軛成像。',b:'物距、像距**互換**：**共軛成像**'},
 {k:'25,50',d:12,clr:1,t:'蠟燭和紙屏的距離，至少要四倍焦距。剛好四倍時，只有正中間一個位置，像和物體一樣大。',b:'物體和紙屏至少要多遠|H|$$D\\ge 4f$$相等時只有**一個**位置'},
 {k:'28,50',d:8,t:'距離不到四倍焦距，放在哪裡都不清楚。',b:'小於 $4f$：**不能**在紙屏上成像'}],
 tr:{init:{f:1,p:34},ctl:[{k:'p',n:'物體到透鏡的距離 $p$',min:26,max:74,step:1,u:' cm'},{k:'f',n:'焦距 $f$',min:0,max:3,step:1,u:'',f:v=>CF_[v]+' cm'}],task:[
  {t:'任務一：用焦距 24 cm，讓紙屏上的像清楚而且縮小。',say:'透鏡離紙屏比較近。',ok:s=>s.f===1&&s.p===60,r:'$p=60$、$q=40$ cm，像是物體的 $\\frac{2}{3}$ 倍。'},
  {t:'任務二：換成焦距 21 cm，找出放大的清楚像。',say:'兩個數相加是 100，相乘是 2100。',ok:s=>s.f===0&&s.p===30,r:'$p=30$、$q=70$ cm，像放大 $\\frac{7}{3}$ 倍。'}]},
 ck:{say:'用相加和相減解出兩個距離。',q:'物體和紙屏相距 80 cm，兩個成像位置相距 40 cm。焦距是多少？',o:['15 cm','20 cm','30 cm'],a:0,h:['','這是物距，還要代入公式。','先解出 $p$、$q$。'],r:'$p=20$、$q=60$ cm，$\\frac{1}{f}=\\frac{1}{20}+\\frac{1}{60}=\\frac{1}{15}$。'},
 draw({k,s}){const S=(f,p,o=[0,1])=>so('conj',{f:String(f),p},o);if(k==='try')return S(CF_[s.f],s.p);if(k==='guess')return S(24,34,[]);if(k==='check')return fr(140,seg2(20,60,340,60,'gl thin')+candle(40,62,1,.62)+lensI(115,60,42,1,8)+`<g style="opacity:.45">${lensI(265,60,42,1,8)}</g>`+box(340,18,6,88,'#7d8aa3',1)+dimO(115,116,265,116)+T(190,132,'40 cm','sm'));const[f,p]=k.split(',').map(Number);return S(f,p)}},
{id:'c6a',sec:'c6',s:'眼睛與相機',title:'近視眼鏡，為什麼用凹透鏡？',
 guess:{say:'近視的人，看遠方的東西會模糊。',q:'遠方的光會聚在哪裡？',o:['視網膜前方','視網膜上','視網膜後方'],a:0},
 cues:[
 {k:'n0',d:12,t:'相機的鏡頭相當於凸透鏡，感光元件就是紙屏，得到倒立縮小的實像。拍近的東西，鏡頭要離感光元件遠一點。',b:'相機|H|**倒立、縮小的實像**'},
 {k:'n0',d:10,t:'眼睛的角膜和水晶體，相當於凸透鏡，視網膜相當於紙屏。眼睛靠改變焦距來看清楚。',b:'眼睛|H|水晶體改變**焦距**'},
 {k:'s0',d:8,t:'近視的眼睛，遠方的光在視網膜前方就會聚了。',b:'近視：會聚在視網膜**前方**'},
 {k:'s1',d:8,t:'先用凹透鏡讓光發散一些，會聚的位置就往後移。',b:'矯正：**凹透鏡**'},
 {k:'l1',d:10,clr:1,t:'遠視相反，光會聚在視網膜後方，所以用凸透鏡，先會聚一些。',b:'遠視：視網膜**後方**，用**凸透鏡**'}],
 tr:{init:{m:0,g:0},ctl:[{k:'m',n:'眼睛',min:0,max:2,step:1,u:'',f:v=>['正常','近視','遠視'][v]},{k:'g',n:'眼鏡',min:0,max:1,step:1,u:'',f:v=>['沒有戴','戴上'][v]}],task:[
  {t:'任務一：讓遠方物體成像在視網膜後方。',say:'選遠視，先不要戴眼鏡。',ok:s=>s.m===2&&!s.g,r:'**遠視**的眼睛沒有出力調節時，光到視網膜還沒會聚。'},
  {t:'任務二：矯正近視的眼睛。',say:'選近視，再戴上眼鏡。',ok:s=>s.m===1&&!!s.g,r:'**凹透鏡**讓光先發散，剛好會聚在視網膜上。'}]},
 ck:{say:'想想哪一種透鏡會聚光。',q:'只有一副眼鏡，想用它把陽光會聚成亮點。應該選誰的眼鏡？',o:['近視的人','遠視的人','兩者都可以'],a:1,h:['近視眼鏡是凹透鏡，會發散光。','','有一種會讓光發散。'],r:'**遠視**眼鏡是凸透鏡。實驗時不可以透過透鏡看太陽。'},
 draw({k,s}){const S=(m,g,o=[0,1])=>so('eye',{m,g},o);if(k==='try')return S('nsl'[s.m],s.g);if(k==='guess')return S('n',0,[]);if(k==='check')return fr(130,[[90,0,'近視'],[270,1,'遠視']].map(([x,v,t])=>lensI(x-34,54,30,v,6)+lensI(x+34,54,30,v,6)+seg2(x-22,54,x+22,54,'gl')+T(x,112,t+'眼鏡','sm')).join(''));return S(k[0],+k[1])}},
{id:'c6b',sec:'c6',s:'顯微鏡',title:'兩片凸透鏡，怎麼看到很小的東西？',
 guess:{say:'光學顯微鏡有物鏡和目鏡，都是凸透鏡。',q:'物鏡先形成什麼像？',o:['倒立放大的實像','正立放大的虛像'],a:0},
 cues:[
 {k:'2.4',d:11,t:'左邊是物鏡，焦距很短。物體放在焦點外側一點點，形成倒立放大的實像。',b:'顯微鏡|H|**物鏡**：倒立放大的**實像**'},
 {k:'2.4',d:10,t:'這個實像，剛好落在目鏡的焦點以內。目鏡就像放大鏡，再放大一次，形成虛像。',b:'**目鏡**：當放大鏡，形成**虛像**'},
 {k:'2.4',d:9,t:'所以最後看到的像，和原來的物體上下顛倒、左右相反。',b:'最後的像：上下、左右都**相反**'},
 {k:'2.35',d:10,clr:1,t:'物體愈靠近物鏡的焦點，物鏡放大的倍數就愈大，實像也愈遠離物鏡。',b:'愈靠近物鏡焦點：放大**愈多**'}],
 tr:{init:{p:2.44},ctl:[{k:'p',n:'物體到物鏡的距離 $p$',min:2.34,max:2.45,step:.01,u:'',f:v=>v.toFixed(2)+' cm'}],task:[
  {t:'任務一：讓物鏡放大 5.0 倍。',say:'看圖下方的物鏡放大。',ok:s=>Math.abs(s.p-2.4)<.005,r:'物距 2.40 cm，像距 **12 cm**，剛好 5 倍。'},
  {t:'任務二：讓物鏡放大最多。',say:'物體盡量靠近物鏡的焦點。',ok:s=>s.p<2.345,r:'愈靠近焦點，實像愈大，再由**目鏡**放大一次。'}]},
 ck:{say:'看到的方向是相反的。',q:'顯微鏡裡看到小蟲往右游。小蟲實際上往哪裡游？',o:['往右','往左'],a:1,h:['最後的像左右相反。',''],r:'像上下、左右都相反，實際上**往左**游。'},
 draw({k,s}){const S=(p,o=[0,1])=>so('micro',{p},o);if(k==='try')return S(s.p,[0,1,2]);if(k==='guess')return S(2.4,[]);if(k==='check')return fr(170,`<circle cx="180" cy="84" r="72" style="fill:none;stroke:currentColor;stroke-width:5"/><ellipse cx="164" cy="84" rx="20" ry="10" style="fill:#2f9e44"/>`+arr(192,84,232,84,'v')+T(180,128,'看到的方向','cv'));return S(+k)}}
);
const GO={"a1a":[[[0,1]],[[0,0],[1,40]]],"a1b":[[[0,45]],[[0,75]]],"a2a":[[[0,1.5]],[[0,2]]],"a2b":[[[1,53]],[[0,2],[1,35]]],"a3a":[[[0,70],[1,1.8],[2,8]],[[0,0]]],"a4a":[[[1,4]],[[0,1],[1,3]]],"a5a":[[[0,0]],[[0,6]]],"a5b":[[[0,2]],[[0,1]]],"b1a":[[[1,49]],[[0,2],[1,30]]],"b2a":[[[0,1]],[[0,0],[1,1.3]]],"b2b":[[[0,45]],[[0,32]]],"c1a":[[[1,10]],[[0,1],[1,8]]],"c2a":[[[0,16]],[[0,12]]],"c2b":[[[0,5]],[[0,8]]],"c3a":[[[0,10]],[[0,4]]],"c4a":[[[1,15]],[[0,1],[1,10]]],"c4b":[[[1,30]],[[1,5]]],"c5a":[[[0,60]],[[1,0],[0,30]]],"c6a":[[[0,2]],[[0,1],[1,1]]],"c6b":[[[0,2.4]],[[0,2.34]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'op',book:'index.html',secs:{"a1":{"no":"一","t":"光的反射","p":"3-1 光的反射與折射","hue":0},"a2":{"no":"二","t":"光的折射與折射率","p":"3-1 光的反射與折射","hue":0},"a3":{"no":"三","t":"平行的界面","p":"3-1 光的反射與折射","hue":0},"a4":{"no":"四","t":"視深","p":"3-1 光的反射與折射","hue":0},"a5":{"no":"五","t":"色散與彩虹","p":"3-1 光的反射與折射","hue":0},"b1":{"no":"一","t":"臨界角與全反射","p":"3-2 全反射","hue":0},"b2":{"no":"二","t":"全反射的應用","p":"3-2 全反射","hue":0},"c1":{"no":"一","t":"焦點與焦距","p":"3-3 透鏡的成像與應用","hue":0},"c2":{"no":"二","t":"凸透鏡的成像","p":"3-3 透鏡的成像與應用","hue":0},"c3":{"no":"三","t":"凹透鏡的成像","p":"3-3 透鏡的成像與應用","hue":0},"c4":{"no":"四","t":"薄透鏡公式","p":"3-3 透鏡的成像與應用","hue":0},"c5":{"no":"五","t":"共軛成像","p":"3-3 透鏡的成像與應用","hue":0},"c6":{"no":"六","t":"透鏡的應用","p":"3-3 透鏡的成像與應用","hue":0}},lessons:LS});
