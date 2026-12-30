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
// 選修 III 第 1 章（下）「老師來教你」共用的畫圖工具（圖優先用講義的 sims-wa.js）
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
const trk=(X,Y,f,T,st,n=60)=>{let d='';for(let i=0;i<=n;i++){const[a,b]=f(T*i/n);d+=(i?'L':'M')+f1_(X(a))+' '+f1_(Y(b))}return pa_(d,st)};
const PTH='stroke:currentColor;stroke-width:2.2;opacity:.75',PTD='stroke:currentColor;stroke-width:1.8;stroke-dasharray:5 5;opacity:.6';
const man=(x,y,k=1)=>`<g transform="translate(${f1_(x)} ${f1_(y)}) scale(${k})" style="stroke:currentColor;stroke-width:3;stroke-linecap:round;fill:none"><circle cx="0" cy="-46" r="7" style="fill:#f3c9a0"/><path d="M0 -39V-18M0 -18L-7 0M0 -18L8 0M0 -33L12 -40"/></g>`;
const loop=(s,dt,T,w=1)=>{s.t=(s.t??T*.45)+dt;if(s.t>T+w)s.t=0};
const HB={v:'v',λ:'x',lambda:'x',f:'a'};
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
// 1-5 波前與惠更斯原理、1-6 水波的反射與折射、1-7 水波的干涉與繞射
LS.push(
{id:'a1a',sec:'a1',s:'什麼是波前',title:'從上面看水波，要怎麼畫？',
 guess:{say:'丟一顆石頭到池塘裡，從正上方往下看。',q:'把同一個波峰上的點連起來，是什麼形狀？',o:['直線','圓','不規則的曲線'],a:1},
 cues:[
 {k:'c,3',d:10,t:'水面上振動情形相同的相鄰各點，連成的線稱為波前。實線是波峰，虛線是波谷。',b:'把步調相同的點連起來|H|振動相同的點連成**波前**'},
 {k:'c,3',d:9,t:'點波源產生圓形波，波前是一圈一圈的同心圓。',b:'點波源：**圓形波**'},
 {k:'l,3',d:9,t:'長條形的木條產生直線波，波前是互相平行的直線。',b:'長條波源：**直線波**'},
 {k:'l,3',d:11,clr:1,t:'有兩件一定成立的事。波前進的方向，和波前垂直。相鄰兩條波峰的距離，就是波長。',b:'兩件一定成立的事|H|前進方向和波前**垂直**<br>相鄰波峰的距離：**波長**'}],
 tr:{init:{m:0,w:4},ctl:[{k:'m',n:'波的種類',min:0,max:1,step:1,u:'',f:v=>v?'圓形波':'直線波'},{k:'w',n:'波長 $\\lambda$',min:2,max:5,step:.5,u:'',f:v=>v.toFixed(1)+' cm'}],task:[
  {t:'任務一：換成圓形波，讓相鄰波峰相距 2.0 cm。',say:'相鄰波峰的距離就是波長。',ok:s=>s.m===1&&s.w===2,r:'每一個箭頭都沿著**半徑**向外，和波前垂直。'},
  {t:'任務二：換成直線波，讓第 1 條到第 6 條波峰相距 15 cm。',say:'第一條到第六條，中間有幾個波長？',ok:s=>s.m===0&&s.w===3,r:'中間有 **5 個**波長，$\\frac{15}{5}=3.0$ cm。'}]},
 ck:{say:'數間隔，不要數線。',q:'第 1 條到第 5 條波峰波前相距 12 cm。波長是多少？',o:['2.4 cm','3.0 cm','4.0 cm'],a:1,h:['5 條線之間只有 4 個間隔。','','再數一次間隔。'],r:'$\\frac{12}{4}=3.0$ cm。'},
 draw({k,s,dt}){const S=(m,w,o=[0,1])=>la('front',k,{m,w},dt,o);if(k==='try')return S(s.m?'c':'l',s.w);if(k==='guess')return S('c',3,[]);if(k==='check')return S('l',3,[]);const v=k.split(',');return S(v[0],+v[1])}},
{id:'a2a',sec:'a2',s:'惠更斯原理',title:'下一刻的波前在哪裡？',
 guess:{say:'知道現在的波前，想畫出下一刻的波前。',q:'惠更斯把波前上的每一點，看成什麼？',o:['靜止的點','新的波源','障礙物'],a:1},
 cues:[
 {k:'l,.1',d:10,t:'波前上的每一點，都看成新的點波源，各自發出小小的圓形波，稱為子波。',b:'波前上的每一點都是新的波源|H|每一點發出**子波**'},
 {k:'l,.2',d:9,t:'子波的波速和原來相同。經過時間 t，半徑都是波速乘以時間。',b:'子波的半徑：$vt$'},
 {k:'l,.25',d:9,t:'畫一條和所有子波都相切的線，就是新的波前。直線波的新波前，還是直線。',b:'和子波都相切的線：**新的波前**'},
 {k:'c,.25',d:9,t:'圓形波也一樣，新的波前還是圓，只是變大了。',b:'圓形波：新波前是**更大的圓**'}],
 tr:{init:{m:0,t:.05},ctl:[{k:'m',n:'波的種類',min:0,max:1,step:1,u:'',f:v=>v?'圓形波':'直線波'},{k:'t',n:'經過的時間 $t$',min:0,max:.3,step:.01,u:'',f:v=>v.toFixed(2)+' s'}],task:[
  {t:'任務一：波速是 30 cm/s，讓子波的半徑是 6.0 cm。',say:'半徑除以波速。',ok:s=>Math.abs(s.t-.2)<.004,r:'$\\frac{6.0}{30}=0.20$ s。'},
  {t:'任務二：換成圓形波，讓新波前比原來的往外 9.0 cm。',say:'往外的距離就是子波的半徑。',ok:s=>s.m===1&&Math.abs(s.t-.3)<.004,r:'每一點都往外 $30×0.30=9.0$ cm，圓心還是**原來的波源**。'}]},
 ck:{say:'子波從原來的波前出發。',q:'圓形波的波速 30 cm/s，某個波前的半徑是 6.0 cm。再過 0.10 s，半徑是多少？',o:['3.0 cm','9.0 cm','18 cm'],a:1,h:['這是子波的半徑。','','是相加，不是相乘。'],r:'$6.0+30×0.10=9.0$ cm。'},
 draw({k,s}){const S=(m,t,o=[0])=>so('huy',{m,t},o);if(k==='try')return S(s.m?'c':'l',s.t);if(k==='guess')return S('l',0,[]);if(k==='check')return S('c',0,[]);const v=k.split(',');return S(v[0],+v[1])}},
{id:'b1a',sec:'b1',s:'水波槽',title:'白紙上的亮紋，是波峰還是波谷？',
 guess:{say:'光從上方照過水波，在下方的白紙上出現亮暗條紋。',q:'亮紋對應水波的哪裡？',o:['波峰','波谷','平衡位置'],a:0},
 cues:[
 {k:'3',d:10,t:'水波槽的底是透明的，上方有光源，下方放白紙，就可以把水波投影下來。',b:'用光把水波投影到白紙上|H|光穿過水面，投影到**白紙**'},
 {k:'3',d:10,t:'波峰像凸透鏡，把光會聚，白紙上是亮紋。',b:'波峰像**凸透鏡**：亮紋'},
 {k:'3',d:9,t:'波谷像凹透鏡，把光分散，白紙上是暗紋。',b:'波谷像**凹透鏡**：暗紋'},
 {k:'2',d:11,clr:1,t:'光是平行光時，相鄰兩條亮紋的距離，就是波長。知道起波器的頻率，就能算出波速。',b:'相鄰亮紋的距離：**波長**<br>$$v=f\\lambda$$'}],
 tr:{init:{w:3},ctl:[{k:'w',n:'波長 $\\lambda$',min:2,max:4,step:.25,u:'',f:v=>v.toFixed(2)+' cm'}],task:[
  {t:'任務一：讓第 1 條到第 5 條亮紋相距 14 cm。',say:'中間有 4 個波長。',ok:s=>s.w===3.5,r:'$\\frac{14}{4}=3.5$ cm。'},
  {t:'任務二：波速是 20 cm/s，起波器每秒振動 10 次。調出正確的波長。',say:'波速除以頻率。',ok:s=>s.w===2,r:'$\\lambda=\\frac{20}{10}=2.0$ cm。'}]},
 ck:{say:'想想海綿的作用。',q:'水波槽四周要放海綿，是為了什麼？',o:['讓水波變快','吸收水波，減少反射波','讓亮紋更亮'],a:1,h:['波速由水深決定。','','亮度和光源有關。'],r:'反射波會和原來的波重疊，海綿可以**吸收**它。'},
 draw({k,s,dt}){const S=(w,o=[0,1])=>la('tank',k,{w},dt,o);if(k==='try')return S(s.w);if(k==='guess'||k==='check')return S(3,[]);return S(+k,[1])}},
{id:'b2a',sec:'b2',s:'反射定律',title:'水波撞到擋板，往哪裡走？',
 guess:{say:'水波斜斜地射向擋板。',q:'反射角和入射角，哪一個比較大？',o:['入射角','反射角','一樣大'],a:2},
 cues:[
 {k:'40',d:10,t:'先畫一條垂直於擋板的線，稱為法線。角度都要從法線量起。',b:'用法線來量角度|H|**法線**：垂直於反射面的線'},
 {k:'40',d:10,t:'入射波前進的方向和法線的夾角，是入射角。反射波前進的方向和法線的夾角，是反射角。',b:'**入射角** $\\theta_i$、**反射角** $\\theta_r$<br>都和**法線**夾'},
 {k:'40',d:9,t:'反射角等於入射角，在法線的兩側。',b:'反射定律|H|$$\\theta_r=\\theta_i$$'},
 {k:'60',d:10,clr:1,t:'反射以後，還在一樣深的水裡，所以波速、波長、頻率都不變。',b:'波速、波長、頻率：**都不變**'}],
 tr:{init:{q:10},ctl:[{k:'q',n:'入射角 $\\theta_i$',min:0,max:70,step:5,u:'°'}],task:[
  {t:'任務一：讓入射波前和擋板的夾角是 30°。',say:'波前和擋板的夾角，就等於入射角。',ok:s=>s.q===30,r:'入射角 **30°**，反射角也是 30°。'},
  {t:'任務二：讓前進方向和擋板的夾角是 25°。',say:'和擋板夾 25 度，和法線夾幾度？',ok:s=>s.q===65,r:'$90-25=65$，入射角是 **65°**。'}]},
 ck:{say:'先換成入射角。',q:'直線水波的前進方向和擋板夾 40°。反射角是多少？',o:['40°','50°','80°'],a:1,h:['題目給的是和擋板的夾角。','','再想想法線在哪裡。'],r:'入射角 $90-40=50$ 度，反射角 **50°**。'},
 draw({k,s,dt}){const S=(q,o=[0,1])=>la('flect',k,{q},dt,o);if(k==='try')return S(s.q,[0,1,2]);if(k==='guess'||k==='check')return fr(170,rc_(20,140,320,12,'fill:#4c5866')+T(180,166,'擋板','sm')+(k==='guess'?arr(70,40,166,134,'v')+T(80,30,'入射波','cv','start'):arr(50,50,168,136,'v')+T(110,128,'40°','cv')+dash(180,30,180,138)+T(190,36,'法線','sm','start')));return S(+k)}},
{id:'b2b',sec:'b2',s:'圓形波的反射',title:'圓形波反射後，圓心在哪裡？',
 guess:{say:'點波源發出圓形波，碰到右邊的直線擋板。',q:'反射波的圓心在哪裡？',o:['原來的波源','擋板上','擋板的後面'],a:2},
 cues:[
 {k:'6',d:10,t:'反射波也是圓形，好像由擋板後面的一個點發出來的。這個點稱為假想波源。',b:'圓形波的反射|H|反射波像由**假想波源**發出'},
 {k:'6',d:10,t:'假想波源和真正的波源，對擋板對稱。到擋板的距離相等。',b:'兩個波源對擋板**對稱**'},
 {k:'4',d:9,t:'波源離擋板 4 公分，假想波源就在後面 4 公分，兩個圓心相距 8 公分。',b:'$4.0+4.0=8.0$ cm'}],
 tr:{init:{d:8},ctl:[{k:'d',n:'波源到擋板的距離',min:3,max:8,step:.5,u:'',f:v=>v.toFixed(1)+' cm'}],task:[
  {t:'任務一：讓兩個圓心相距 10 cm。',say:'兩段距離相等。',ok:s=>s.d===5,r:'各 **5.0 cm**，對擋板對稱。'},
  {t:'任務二：讓反射波的圓心在擋板後方 6.5 cm。',say:'波源到擋板也要一樣遠。',ok:s=>s.d===6.5,r:'波源離擋板多遠，假想波源就在後方**多遠**。'}]},
 ck:{say:'利用對稱。',q:'點波源離擋板 3.0 cm，波速 20 cm/s。波源發出的波，多久以後會反射回到波源？',o:['0.15 s','0.30 s','0.60 s'],a:1,h:['這只走到擋板。','','來回是 6.0 cm。'],r:'來回 $2×3.0=6.0$ cm，$\\frac{6.0}{20}=0.30$ s。'},
 draw({k,s,dt}){const S=(d,o=[0,1,2])=>la('echo',k,{d},dt,o);if(k==='try')return S(s.d);if(k==='guess'||k==='check'){const p=(tk('e',dt)*.5)%1;return fr(190,water(20,10,216,170)+clipR('eg',20,10,216,170,rings(100,95,30,p,260,0))+rc_(236,10,10,170,'fill:#4c5866')+bl(100,95,5,'#4c5866')+T(100,84,'波源','sm')+T(260,95,'擋板','sm','start'))}return S(+k,[2])}},
{id:'b3a',sec:'b3',s:'水深與波速',title:'走進淺水區，水波怎麼變？',
 guess:{say:'水波由深水區走進淺水區。',q:'哪一個量不會改變？',o:['波速','波長','頻率'],a:2},
 cues:[
 {k:'8,20',d:9,t:'水愈淺，水波愈慢。深水區快，淺水區慢。',b:'水愈淺，水波愈慢|H|深水區**快**，淺水區**慢**'},
 {k:'8,20',d:11,t:'看交界的地方。每秒有幾條波前到達，就有幾條離開，所以兩邊的頻率相同。',b:'兩邊的**頻率相同**'},
 {k:'8,20',d:10,t:'頻率相同，波速比較慢的，波長就比較短。',b:'$$\\frac{v_1}{v_2}=\\frac{\\lambda_1}{\\lambda_2}$$'},
 {k:'8,15',d:9,clr:1,t:'所以看到波前圖，間隔比較大的那一邊，就是深水區。',b:'波前比較疏：**深水區**<br>波前比較密：**淺水區**'}],
 tr:{init:{f:10,v:28},ctl:[{k:'f',n:'頻率 $f$',min:5,max:12,step:1,u:' Hz'},{k:'v',n:'淺水區的波速 $v$',min:15,max:30,step:1,u:' cm/s'}],task:[
  {t:'任務一：頻率 10 Hz，讓淺水區的波長是 2.0 cm。',say:'波速等於頻率乘以波長。',ok:s=>s.f===10&&s.v===20,r:'$v=10×2.0=20$ cm/s，深水區的波長是 3.0 cm。'},
  {t:'任務二：讓兩邊的波長相同。',say:'兩邊要一樣深。',ok:s=>s.v===30,r:'波速**相同**，波長就相同，等於沒有交界。'}]},
 ck:{say:'頻率不變。',q:'水波在深水區的波長是 3.0 cm、波速是 24 cm/s，進入淺水區後波長是 2.0 cm。淺水區的波速是多少？',o:['16 cm/s','24 cm/s','36 cm/s'],a:0,h:['','波長變了，波速也會變。','淺水區比較慢。'],r:'$24×\\frac{2.0}{3.0}=16$ cm/s，頻率都是 8.0 Hz。'},
 draw({k,s,dt}){const S=(f,v,o=[0,1])=>la('deep',k,{f,v},dt,o);if(k==='try')return S(s.f,s.v,[0,1,2]);if(k==='guess'||k==='check')return S(8,20,[]);return S(...k.split(',').map(Number))}},
{id:'b4a',sec:'b4',s:'折射',title:'斜著走進淺水區，會往哪邊偏？',
 guess:{say:'一排人手牽手前進，左邊的人先踩進泥巴，變慢了。',q:'整排人會怎麼樣？',o:['繼續直走','往左邊轉','往右邊轉'],a:1},
 cues:[
 {k:'.75,40',d:11,t:'波前斜斜地到達，先進入淺水區的一端先變慢，另一端還是很快，整條波前就轉了方向。這就是折射。',b:'一邊先變慢，方向就偏了|H|一端先變慢，波前**轉向**'},
 {k:'.75,40',d:10,t:'深水走進淺水，波速變慢，方向偏向法線，折射角比較小。',b:'深到淺：偏**向**法線'},
 {k:'1.33,40',d:9,t:'淺水走進深水，方向就偏離法線，折射角比較大。',b:'淺到深：偏**離**法線'},
 {k:'.75,40',d:12,t:'正弦值的比，等於波速的比，也等於波長的比。這是司乃耳定律。',b:'折射定律|H|$$\\frac{\\sin\\theta_1}{\\sin\\theta_2}=\\frac{v_1}{v_2}=\\frac{\\lambda_1}{\\lambda_2}$$'},
 {k:'.75,40',d:8,clr:1,t:'記一句話就好。波速快的那一邊，角度大，波長也長。',b:'波速**快**的那一邊：<br>角度**大**、波長**長**'}],
 tr:{init:{r:1,q:30},ctl:[{k:'r',n:'乙區的水深',min:0,max:2,step:1,u:'',f:v=>['較淺','和甲區一樣','較深'][v]},{k:'q',n:'入射角 $\\theta_1$',min:0,max:45,step:1,u:'°'}],task:[
  {t:'任務一：讓水波偏向法線，而且折射角剛好是 30°。',say:'乙區要比較淺，入射角要比 30 度大。',ok:s=>s.r===0&&s.q===42,r:'波速是 0.75 倍，$\\sin 42°×0.75=0.50$，折射角 **30°**。'},
  {t:'任務二：讓水波偏離法線。',say:'波速要變快，而且要斜著進入。',ok:s=>s.r===2&&s.q>0,r:'進入**深水區**，折射角比入射角大，波長也變長。'}]},
 ck:{say:'正弦值的比等於波長的比。',q:'水波以入射角 53° 進入淺水區，波長由 4.0 cm 變成 3.0 cm。折射角是多少？（$\\sin 37°=0.60$，$\\sin 53°=0.80$）',o:['30°','37°','53°'],a:1,h:['算出來的正弦值是 0.60。','','波長變了，方向也會改變。'],r:'$\\sin\\theta_2=0.80×\\frac{3.0}{4.0}=0.60$，**37°**。'},
 draw({k,s,dt}){const S=(r,q,o=[0,1])=>la('frac',k,{r:String(r),q},dt,o);if(k==='try')return S([.75,1,1.33][s.r],s.q,[0,1,2]);if(k==='guess')return fr(180,rc_(10,96,340,76,'fill:#a8652f;opacity:.35')+T(330,164,'泥巴','sm','end')+[0,1,2,3,4,5].map(i=>{const x=96+i*30,y=104-i*13;return bl(x,y,9,i?'#2f6fe4':'#d9604a')+(i<5?ln1(x+8,y-3,x+22,y-10,2):'')+arr(x+5,y+14,x+5+(i?9:4),y+14+(i?20:8),'v')}).join(''));if(k==='check')return S(.75,45,[]);const v=k.split(',').map(Number);return S(...v)}},
{id:'c1a',sec:'c1',s:'兩個波源',title:'兩圈水波重疊，哪裡不會動？',
 guess:{say:'兩個小球一起敲水面，產生兩圈水波。',q:'波峰遇到波谷的地方，水面會怎麼樣？',o:['振動最大','幾乎不動','形成漩渦'],a:1},
 cues:[
 {k:'0',d:11,t:'兩個波源頻率相同，同時產生波峰、同時產生波谷，稱為同相波源。',b:'同相的波源|H|同時產生波峰：**同相**'},
 {k:'0',d:11,t:'P 點在正中間。波峰遇到波峰，波谷遇到波谷，振幅變成兩倍，稱為腹點。',b:'步調相同：**腹點**，振幅 2 倍'},
 {k:'1.25',d:10,t:'P 點移到這裡，波峰遇到波谷，兩個波互相抵銷，水面幾乎不動，稱為節點。',b:'步調相反：**節點**，幾乎不動'},
 {k:'0',d:12,clr:1,t:'注意，腹點不是一直在最高處，而是上下振動，所以白紙上亮暗交替。節點的水面不動，是不變的灰色。',b:'白紙上看到什麼|H|腹點：**亮暗交替**<br>節點：**不變的灰色**'}],
 tr:{init:{x:0},ctl:[{k:'x',n:'P 點的位置',min:-7,max:7,step:.25,u:'',f:v=>sgn(v,2)+' cm'}],task:[
  {t:'任務一：找到一個節點。',say:'兩段距離要相差半個波長。',ok:s=>Math.abs(Math.abs(s.x)-1.25)<.01||Math.abs(Math.abs(s.x)-4.5)<.01,r:'距離差是 **0.5** 或 1.5 個波長，兩個波互相抵銷。'},
  {t:'任務二：找到正中間以外的腹點。',say:'兩段距離要相差一個波長。',ok:s=>Math.abs(s.x)>=2.5&&Math.abs(s.x)<=2.75,r:'距離差是 **1 個波長**，步調又相同了。'}]},
 ck:{say:'腹點還是在振動。',q:'關於腹點，哪一個說法正確？',o:['水面一直停在最高處','水面以 2 倍的振幅上下振動','水面不動'],a:1,h:['半個週期後會變成波谷。','','不動的是節點。'],r:'腹點是**振動最大**的地方，不是最高的地方。'},
 draw({k,s,dt}){const S=(x,o=[1,2])=>la('pair',k==='try'?k:'c',{x},dt,o);if(k==='try')return S(s.x);if(k==='guess'||k==='check'){const p=(tk('p',dt)*.5)%1;return fr(190,water(20,10,320,170)+clipR('pg',20,10,320,170,rings(130,150,40,p,300,1)+rings(230,150,40,p,300,1))+bl(130,150,6,'#4c5866')+bl(230,150,6,'#4c5866'))}return S(+k)}},
{id:'c2a',sec:'c2',s:'波程差',title:'怎麼算出是腹線還是節線？',
 guess:{say:'P 點到兩個波源的距離，剛好相差一個波長。',q:'P 點會怎麼樣？',o:['振動最大','不動'],a:0},
 cues:[
 {k:'0,3',d:10,t:'P 點到兩個波源的距離差，稱為波程差。',b:'比較兩條路的長度|H|**波程差** $\\Delta\\ell=|\\overline{PS_1}-\\overline{PS_2}|$'},
 {k:'1.05,3',d:10,t:'相差整數個波長，步調相同，是腹點。連起來就是腹線，圖上的實線。',b:'腹點：$$\\Delta\\ell=n\\lambda$$'},
 {k:'.5,3',d:11,t:'多出半個波長，步調就相反，是節點。連起來就是節線，圖上的虛線。',b:'節點：$$\\Delta\\ell=(m-\\frac{1}{2})\\lambda$$'},
 {k:'1.65,3',d:12,clr:1,t:'第一節線是二分之一個波長，第二節線是二分之三個波長。節線從第一條算起，沒有第零條。',b:'第一節線：$\\frac{1}{2}\\lambda$<br>第二節線：$\\frac{3}{2}\\lambda$'}],
 tr:{init:{x:0,d:3},ctl:[{k:'x',n:'P 點的位置（波長的倍數）',min:-3.5,max:3.5,step:.05,u:'',f:v=>sgn(v,2)},{k:'d',n:'兩波源的距離（波長的倍數）',min:1,max:4,step:.5,u:'',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：波源相距 3 個波長，讓 P 點落在第一腹線上。',say:'波程差要是 1 個波長。',ok:s=>s.d===3&&Math.abs(Math.abs(s.x)-1.05)<.06,r:'波程差 **$\\lambda$**，步調相同。'},
  {t:'任務二：波源相距 3 個波長，讓 P 點落在第二節線上。',say:'波程差要是一個半波長。',ok:s=>s.d===3&&Math.abs(Math.abs(s.x)-1.675)<.04,r:'波程差 **$\\frac{3}{2}\\lambda$**，互相抵銷。'}]},
 ck:{say:'算出距離差是幾個波長。',q:'同相波源的水波波長是 4.0 cm。P 點到兩個波源的距離是 10 cm 和 6.0 cm。P 點在哪裡？',o:['中央腹線','第一節線','第一腹線'],a:2,h:['中央腹線的距離差是 0。','第一節線要差 2.0 cm。',''],r:'波程差 $10-6.0=4.0$ cm，剛好 **1 個波長**。'},
 draw({k,s}){const S=(x,d,o=[0,1])=>so('lines',{x,d},o);if(k==='try')return S(s.x,s.d);if(k==='guess')return S(1.05,3,[]);if(k==='check')return fr(170,bl(90,140,7,'#4c5866')+bl(230,140,7,'#4c5866')+ln1(90,140,230,36,1.6)+ln1(230,140,230,36,1.6)+bl(230,36,10,'#d9604a','P')+T(90,164,'S₁','bd')+T(230,164,'S₂','bd')+T(146,80,'10 cm','bd','end')+T(240,94,'6.0 cm','bd','start'));return S(...k.split(',').map(Number))}},
{id:'c3a',sec:'c3',s:'線有幾條',title:'總共有幾條節線？',
 guess:{say:'兩個同相波源，節線左右對稱。',q:'節線的總數，是奇數還是偶數？',o:['奇數','偶數'],a:1},
 cues:[
 {k:'2.5',d:10,t:'每一條線都會穿過兩個波源的連線，所以只要數連線上有幾個腹點和節點。',b:'只看兩個波源的連線|H|數**連線上**的腹點和節點'},
 {k:'2.5',d:11,t:'正中央是腹點。往兩邊，每隔四分之一個波長，就是節點和腹點輪流出現。',b:'相鄰節點和腹點：$\\frac{\\lambda}{4}$<br>相鄰節點：$\\frac{\\lambda}{2}$'},
 {k:'2.5',d:11,t:'也可以用不等式。波程差最大，就是兩波源的距離。',b:'也可以用不等式|H|$n\\lambda\\le d$<br>$(m-\\frac{1}{2})\\lambda\\le d$'},
 {k:'2.5',d:11,clr:1,t:'距離是 2.5 個波長。腹線有中央 1 條，左右各 2 條，共 5 條。節線左右各 3 條，共 6 條。',b:'$d=2.5\\lambda$<br>腹線 $1+2×2=5$ 條（**奇數**）<br>節線 $3×2=6$ 條（**偶數**）'}],
 tr:{init:{d:1},ctl:[{k:'d',n:'兩波源的距離（波長的倍數）',min:.5,max:5,step:.1,u:'',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：讓節線總共有 4 條。',say:'左右各 2 條。',ok:s=>s.d>1.45&&s.d<2.45,r:'距離要超過 **1.5 個波長**，還不到 2.5 個波長。'},
  {t:'任務二：讓腹線有 7 條，而且節線有 8 條。',say:'腹線到第三條，節線到第四條。',ok:s=>s.d>3.45&&s.d<3.95,r:'距離在 **3.5** 到 4 個波長之間。'}]},
 ck:{say:'先算是幾個波長。',q:'兩個同相波源相距 9.0 cm，波長是 4.0 cm。共有幾條腹線？',o:['3 條','4 條','5 條'],a:2,h:['左右各有幾條？','同相波源的腹線是奇數。',''],r:'$\\frac{9.0}{4.0}=2.25$，左右各 2 條，加中央 1 條，共 **5 條**。'},
 draw({k,s,dt}){const S=(d,o=[0,1])=>la('count',k,{d},dt,o);if(k==='try')return S(s.d);if(k==='guess'||k==='check')return so('lines',{x:0,d:2},[]);return S(+k)}},
{id:'c4a',sec:'c4',s:'繞射',title:'開口變窄，波會怎麼走？',
 guess:{say:'直線水波通過擋板中間的開口。',q:'開口愈窄，通過以後會怎麼樣？',o:['直直前進，形成一條窄窄的波','愈往兩側散開','波長變短'],a:1},
 cues:[
 {k:'10',d:10,t:'開口很寬的時候，大部分的波直直前進，只有邊緣彎曲一點點。',b:'波通過開口後會散開|H|開口很寬：大多**直直前進**'},
 {k:'3',d:9,t:'開口變窄，兩側明顯彎進擋板的後方。這種現象稱為繞射。',b:'彎進障礙物後方：**繞射**'},
 {k:'1',d:10,t:'開口和波長差不多時，就像只剩一個點波源，通過以後幾乎是圓形波。',b:'比較開口和波長|H|開口接近**波長**：繞射最明顯'},
 {k:'1',d:10,clr:1,t:'水深一樣，所以波速、波長、頻率都不變。改變的是波前的形狀和方向。',b:'波速、波長、頻率**不變**<br>波前的形狀和方向**改變**'}],
 tr:{init:{d:6},ctl:[{k:'d',n:'開口的寬度（波長的倍數）',min:1,max:12,step:.5,u:'',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：讓繞射最明顯。',say:'開口要接近波長。',ok:s=>s.d===1,r:'開口等於 **1 個波長**，幾乎是圓形波。'},
  {t:'任務二：讓波大多直直前進。',say:'開口要比波長大很多。',ok:s=>s.d>=10,r:'開口是波長的 **10 倍以上**，只有邊緣彎一點點。'}]},
 ck:{say:'要讓波長變長。',q:'狹縫的寬度和水深都不變，想讓繞射更明顯。起波器的頻率應該怎麼調？',o:['調高','調低','沒有影響'],a:1,h:['頻率愈高，波長愈短。','','頻率會影響波長。'],r:'波速不變，頻率**調低**，波長變長，更接近狹縫的寬度。'},
 draw({k,s}){const S=(d,o=[0])=>so('slit',{d},o);if(k==='try')return S(s.d,[0,1]);if(k==='guess'||k==='check')return fr(170,water(20,10,320,150)+clipR('sg',20,86,320,74,[100,120,140].map(y=>ln(20,y,340,y,CR)).join(''))+rc_(20,78,130,8,'fill:#4c5866')+rc_(210,78,130,8,'fill:#4c5866')+arr(180,70,180,30,'v')+T(190,36,'?','bd','start'));return S(+k)}}
);
const GO={"a1a":[[[0,1],[1,2]],[[0,0],[1,3]]],"a2a":[[[1,0.2]],[[0,1],[1,0.3]]],"b1a":[[[0,3.5]],[[0,2]]],"b2a":[[[0,30]],[[0,65]]],"b2b":[[[0,5]],[[0,6.5]]],"b3a":[[[1,20]],[[1,30]]],"b4a":[[[0,0],[1,42]],[[0,2],[1,30]]],"c1a":[[[0,1.25]],[[0,2.5]]],"c2a":[[[0,1.05]],[[0,1.65]]],"c3a":[[[0,2]],[[0,3.7]]],"c4a":[[[0,1]],[[0,12]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'wa',book:'index.html',secs:{"a1":{"no":"一","t":"波前","p":"1-5 波前與惠更斯原理","hue":0},"a2":{"no":"二","t":"惠更斯原理","p":"1-5 波前與惠更斯原理","hue":0},"b1":{"no":"一","t":"水波槽","p":"1-6 水波的反射與折射","hue":0},"b2":{"no":"二","t":"水波的反射","p":"1-6 水波的反射與折射","hue":0},"b3":{"no":"三","t":"水深與波速","p":"1-6 水波的反射與折射","hue":0},"b4":{"no":"四","t":"水波的折射","p":"1-6 水波的反射與折射","hue":0},"c1":{"no":"一","t":"兩個波源的干涉","p":"1-7 水波的干涉與繞射","hue":0},"c2":{"no":"二","t":"波程差與腹線節線","p":"1-7 水波的干涉與繞射","hue":0},"c3":{"no":"三","t":"腹線與節線的條數","p":"1-7 水波的干涉與繞射","hue":0},"c4":{"no":"四","t":"水波的繞射","p":"1-7 水波的干涉與繞射","hue":0}},lessons:LS});
