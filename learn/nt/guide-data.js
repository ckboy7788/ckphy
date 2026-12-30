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
// 選修 I 第 5 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-nt.js）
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
const plot=(x0,y0,k,h,n,f,st)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f1_(x0+k*i/n)+' '+f1_(y0-h*f(i/n));return pa_(d,st)};
const RED='stroke:var(--a);stroke-width:3',GRN='stroke:var(--x);stroke-width:3',DSH='stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.2;opacity:.7',WIR='stroke:currentColor;stroke-width:2.2';
const bar=(x,y,w,h,c,op=.8)=>rc_(x,y,Math.max(0,w),h,`fill:${c};opacity:${op}`);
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
const HB={F:'f',N:'f',T:'f',W:'f',f:'f',a:'a',v:'v',x:'x'};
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
// 5-1 牛頓第一運動定律
LS.push(
{id:'a1a',sec:'a1',s:'伽利略的想像',title:'沒有力，會停下來嗎？',
 guess:{say:'小球從左邊的斜面滑下來，完全沒有摩擦，右邊是水平面。',q:'小球會怎樣？',o:['慢慢停下來','一直等速前進','愈來愈快'],a:1},
 cues:[
 {k:'a',d:10,t:'伽利略想像一個沒有摩擦的斜面。小球滑下來，再滑上右邊，會回到原來的高度。',b:'伽利略的想像實驗|H|沒有摩擦，回到**原來的高度**。'},
 {k:'b',d:9,t:'右邊的斜面放緩一點，小球要走得比較遠，才能到達原來的高度。',b:'右邊愈平緩，走得**愈遠**。'},
 {k:'d',d:9,t:'如果右邊是水平面，永遠到不了原來的高度，小球就一直等速前進。',b:'水平面上，**一直等速前進**。'},
 {k:'d',d:9,clr:1,t:'所以維持運動並不需要力。推出去的書會停下來，是因為有摩擦力。',b:'**維持運動不需要力。**'}],
 tr:{init:{g:0},ctl:[{k:'g',n:'右邊的斜面',min:0,max:3,step:1,u:'',f:SC(['較陡','較緩','更緩','水平'])}],task:[
  {t:'任務一：讓小球在右邊的斜面走 3.0 m 以上，但是會停下來。',say:'斜面要緩一點，但不是水平。',ok:s=>s.g===2,r:'**愈緩走得愈遠**，但還是停在原來的高度。'},
  {t:'任務二：讓小球一直前進，不會停。',say:'讓它永遠到不了原來的高度。',ok:s=>s.g===3,r:'右邊是**水平面**，小球等速前進。'}]},
 ck:{say:'沒有摩擦，也沒有推力。',q:'太空船在遠離星球的地方關掉引擎，接下來會怎樣？',o:['慢慢停下來','保持原來的速度前進','馬上停住'],a:1,h:['太空中沒有摩擦力。','','速度要改變，需要力。'],r:'沒有受力，就**保持原來的速度**，沿直線等速前進。'},
 draw({k,dt,s}){const S=(g,o=[1])=>lw('gal','g'+g+k,{g},dt,o);if(k==='try')return S('abcd'[s.g]);if(k==='guess')return so('gal',{g:'d',t:0},[]);if(k==='check')return fr(170,dot(60,30,'#e9b04a',2)+dot(300,40,'#e9b04a',2)+dot(250,140,'#e9b04a',2)+dot(110,130,'#e9b04a',2)+`<path d="M120 70h90l36 18l-36 18h-90l-14 -18z" style="fill:light-dark(#aab6c4,#7c8a9c);stroke:currentColor;stroke-width:1.5"/>`+arr(256,88,316,88,'v')+T(286,74,'速度','cv'));return S(k)}},
{id:'a1b',sec:'a1',s:'慣性',title:'慣性是一種力嗎？',
 guess:{say:'公車緊急煞車，車上的人往前傾。',q:'這是為什麼？',o:['有一個向前的力推他','身體想維持原來的運動','車子把他往前推'],a:1},
 cues:[
 {k:'0',d:10,t:'公車本來帶著人一起前進。煞車時，車子慢下來，人的身體還維持原來的速度，就往前傾。',b:'物體想維持原狀|H|沒有人推他，是身體**維持原來的運動**。'},
 {k:'0',d:9,t:'物體維持原來運動狀態的性質，稱為慣性。慣性的大小，用質量代表。',b:'<div class="qty"><div class="sym">$m$</div><div><p class="qn"><b>慣性</b><span>單位：公斤 kg</span></p><p>物體維持原來運動狀態的性質。慣性的大小用**質量**代表。</p></div></div>'},
 {k:'1',d:9,t:'質量愈大，慣性愈大，運動狀態愈難改變。所以滿載的推車，不容易推動，也不容易停。',b:'質量愈大，**慣性愈大**。'},
 {k:'1',d:9,clr:1,t:'慣性不是力。受力圖上不能畫慣性，也不可以說受到慣性的作用。',b:'**慣性不是力**，受力圖上不能畫。'}],
 tr:{init:{m:20},ctl:[{k:'m',n:'推車的質量',min:10,max:60,step:5,u:' kg'}],task:[
  {t:'任務一：用固定的 60 N 推光滑地面上的車，讓它 2 秒後的速度最小。',say:'最難改變運動狀態的車。',ok:s=>s.m===60,r:'質量 **60 kg** 的慣性最大，2 秒後只有 2 m/s。'},
  {t:'任務二：讓 2 秒後的速度變成 12 m/s。',say:'最容易改變運動狀態的車。',ok:s=>s.m===10,r:'質量 **10 kg** 的慣性最小，速度改變最多。'}]},
 ck:{say:'慣性只和什麼有關？',q:'同一輛車，靜止時和高速行駛時，哪一個慣性比較大？',o:['靜止時','高速時','一樣大'],a:2,h:['慣性只看質量。','慣性只看質量，和速度無關。',''],r:'質量沒有變，慣性**一樣大**。'},
 draw({k,s}){const ca=(m,x,e='')=>{const h=14+m*.8;return gnd(150)+bxx(x,132-h,70,h,m+' kg')+rc_(x-6,132,82,6,'fill:#4c5866')+[14,56].map(d=>`<circle cx="${x+d}" cy="144" r="6" style="fill:#4c5866"/>`).join('')+e};if(k==='try'){const v=120/s.m;return fr(190,ca(s.m,110,arr(200,100,200+v*10,100,'v')+T(200,84,'2 秒後的速度','cv','start')),spn(['2 秒後的速度',v.toFixed(1)+' m/s']))}if(k==='1')return fr(180,ca(60,60)+ca(10,230)+T(95,172,'難推動，也難停','bd')+T(265,172,'容易','bd'));if(k==='check')return fr(170,bus(65,20)+gnd(136));return fr(170,bus(65,20,`<g transform="rotate(16 190 100)">${man(190,100,1.1)}</g>`)+gnd(136)+T(328,60,'前進方向','sm')+arr(304,72,350,72,'dkl'))}},
{id:'a2a',sec:'a2',s:'第一運動定律',title:'合力是零，會怎樣？',
 guess:{say:'物體正在前進，受到的合力是零。',q:'它接下來會怎樣？',o:['停下來','等速度前進','愈來愈快'],a:1},
 cues:[
 {k:'z',d:12,t:'物體所受的合力是零時，靜止的繼續靜止，運動的沿直線等速前進。這就是牛頓第一運動定律。',b:'合力是零，速度不變|H|靜止的繼續靜止，運動的沿**直線等速**前進。'},
 {k:'z',d:8,t:'每隔相同的時間留下一個記號。間隔相等，表示速度不變，合力是零。',b:'間隔相等：合力是 **0**'},
 {k:'p',d:8,t:'合力向前，記號的間隔愈來愈大，愈走愈快。',b:'合力向前：變快'},
 {k:'b',d:8,t:'合力向後，間隔愈來愈小，愈走愈慢。',b:'合力向後：變慢'},
 {k:'c',d:10,clr:1,t:'轉彎也一樣。繞圈的物體，快慢不變，方向卻一直在變，合力不是零。',b:'只要變快、變慢或**轉彎**，合力就不是 0。'}],
 tr:{init:{g:1},ctl:[{k:'g',n:'合力的方向',min:0,max:2,step:1,u:'',f:SC(['向後','零','向前'])}],task:[
  {t:'任務一：讓記號的間隔愈來愈大。',say:'要讓物體變快。',ok:s=>s.g===2,r:'合力和前進方向**相同**，愈走愈快。'},
  {t:'任務二：讓物體前進，但是最後停下來。',say:'要讓物體變慢。',ok:s=>s.g===0,r:'合力和前進方向**相反**，愈走愈慢。'}]},
 ck:{say:'等速率不等於等速度。',q:'下面哪一個物體，受到的合力是零？',o:['等速率轉彎的汽車','等速直線上升的電梯','由最高點落下的球'],a:1,h:['方向在改變，速度就改變了。','','愈落愈快，合力不是零。'],r:'**等速度**運動，合力才是零。'},
 draw({k,dt,s}){const S=(g)=>lw('iner','g'+g+k,{g},dt,[0]);if(k==='try')return S('bzp'[s.g]);if(k==='guess')return fr(130,gnd(100)+bxx(130,64,44,36)+arr(186,78,246,78,'v')+T(216,64,'速度','cv'));if(k==='c')return fr(200,`<circle cx="180" cy="100" r="74" style="fill:none;stroke:#8b949e;stroke-width:20"/>`+dot(254,100,POS,9)+T(180,96,'快慢不變','bd')+T(180,118,'方向在變','bd'));if(k==='check')return fr(170,rc_(150,10,60,150,'fill:none;stroke:currentColor;stroke-width:1.5')+ln1(180,10,180,60)+`<rect x="156" y="60" width="48" height="66" rx="4" style="fill:light-dark(#dfe5ec,#46556a);stroke:currentColor"/>`+T(180,98,'電梯','bd'));return S(k)}},
{id:'a2b',sec:'a2',s:'慣性坐標系',title:'瓶子為什麼自己滾？',
 guess:{say:'公車突然起步，地上的空瓶往後滾，沒有東西推它。',q:'站在路邊的人，會看到瓶子怎樣？',o:['往後飛出去','幾乎留在原地','和車子一起加速'],a:1},
 cues:[
 {k:'r',d:10,t:'站在路邊看。瓶子幾乎沒有受到水平的力，留在原地，是車子往前走了。',b:'在哪裡才成立|H|路邊的人：瓶子不受力，**留在原地**，符合第一運動定律。'},
 {k:'i',d:10,t:'坐在車上看。沒有東西推瓶子，它卻自己往後滾。第一運動定律不成立了。',b:'車上的人：沒有力，瓶子卻動了，**不成立**。'},
 {k:'r',d:10,t:'第一運動定律成立的坐標系，稱為慣性坐標系。地面，和等速度前進的車子，都可以。',b:'**慣性坐標系**：地面、相對地面等速度前進的車廂'},
 {k:'i',d:9,clr:1,t:'正在加速、減速或轉彎的車子，就不是慣性坐標系。',b:'加速、減速、轉彎的車廂，**不是**慣性坐標系。'}],
 tr:{init:{g:0,a:1},ctl:[{k:'g',n:'由誰來看',min:0,max:1,step:1,u:'',f:v=>v?'車上的人':'路邊的人'},{k:'a',n:'車子的運動',min:0,max:2,step:1,u:'',f:SC(['正在減速','正在加速','等速度前進'])}],task:[
  {t:'任務一：讓車上的人看到瓶子停著不動。',say:'車子的速度不要改變。',ok:s=>s.g===1&&s.a===2,r:'**等速度**前進的車廂，也是慣性坐標系。'},
  {t:'任務二：讓車上的人看到瓶子自己往前滾。',say:'瓶子維持原來的速度，車子變慢。',ok:s=>s.g===1&&s.a===0,r:'車子**減速**，瓶子維持原來的速度，看起來往前滾。'}]},
 ck:{say:'速度有沒有改變？',q:'下面哪一個，可以當作慣性坐標系？',o:['正在轉彎的火車','等速直線飛行的飛機','剛起跑的捷運'],a:1,h:['轉彎時，速度的方向在改變。','','正在加速。'],r:'**等速直線**飛行，速度沒有改變。'},
 draw({k,u,s}){const B=(g,a)=>{const m=u===99?.7:ez(((u%4)-.6)/2.6),d=g==='o'?0:a===1?-m:a===0?m:0,car=g==='r'?(a===2?0:a===1?40*m:-40*m):0,x=50+car,bt=g==='r'&&a!==2?165:x+115+d*46;return fr(190,gnd(146)+(g==='r'?rc_(24,100,6,46,'fill:#8a5a2b')+`<circle cx="27" cy="88" r="17" style="fill:#5f9d5a"/>`:'')+bus(x,30)+`<g transform="translate(${bt.toFixed(1)} 102)"><rect x="-13" y="-7" width="20" height="14" rx="4" style="fill:#7fc7a5;stroke:#2d6b4f"/><rect x="7" y="-3" width="8" height="6" style="fill:#7fc7a5;stroke:#2d6b4f"/></g>`+(g==='r'?'':man(x+36,110,.95))+T(180,20,g==='r'?'路邊的人看到的':'車上的人看到的','bd')+T(180,176,'車子的前進方向：向右','sm'))};if(k==='try')return B(s.g?'i':'r',s.a);if(k==='guess')return fr(190,gnd(146)+bus(65,30)+`<rect x="160" y="95" width="22" height="14" rx="4" style="fill:#7fc7a5;stroke:#2d6b4f"/>`);if(k==='check')return fr(130,`<path d="M70 70q100 -26 200 -6q26 8 0 14h-190z" style="fill:light-dark(#dfe5ec,#46556a);stroke:currentColor;stroke-width:1.5"/><path d="M150 72l-26 34h22l50 -34zM78 66l-16 -30h16l24 24z" style="fill:light-dark(#b7c1cf,#5d667c);stroke:currentColor"/>`);return B(k,1)}});
// 5-2 牛頓第二運動定律（前半）
LS.push(
{id:'b1a',sec:'b1',s:'力與加速度',title:'推得愈大力，愈快嗎？',
 guess:{say:'在光滑的平面上，拉一輛小車。',q:'拉力不變，小車的質量變成 2 倍，加速度變成幾倍？',o:['2 倍','不變','一半'],a:2},
 cues:[
 {k:'10,2',d:8,t:'拉力 10 牛頓，質量 2 公斤，加速度是每秒每秒 5 公尺。',v:'拉力十牛頓，質量兩公斤，加速度是五。',b:'兩個實驗結果|H|10 N、2.0 kg：5.0 m/s²'},
 {k:'20,2',d:8,t:'質量固定，合力變成 2 倍，加速度也變成 2 倍，成正比。',b:'質量固定，加速度和合力成**正比**。'},
 {k:'10,4',d:8,t:'合力固定，質量變成 2 倍，加速度變成一半，成反比。',b:'合力固定，加速度和質量成**反比**。'},
 {k:'10,2',d:10,clr:1,t:'寫成式子，合力等於質量乘以加速度。這就是牛頓第二運動定律。',b:'寫成式子|H|$$\\Sigma\\vec{F}=m\\vec{a}$$'},
 {k:'br',d:11,t:'加速度的方向和合力相同，不一定和速度相同。煞車時，車子往前走，合力和加速度都向後。',b:'加速度和**合力**同方向，不一定和速度同方向。'}],
 tr:{init:{F:4,m:3},ctl:[{k:'F',n:'拉力 $F$',min:2,max:20,step:1,u:' N'},{k:'m',n:'小車的質量 $m$',min:1,max:5,step:.5,u:' kg'}],task:[
  {t:'任務一：質量 4.0 kg，讓加速度是 3.0 m/s²。',say:'力等於質量乘以加速度。',ok:s=>s.m===4&&s.F===12,r:'$F=4.0\\times 3.0=12$ N。'},
  {t:'任務二：拉力不變，讓加速度變成 2 倍。',say:'質量要怎麼變？',ok:s=>s.F===12&&s.m===2,r:'質量減為**一半**，2.0 kg，加速度 6.0 m/s²。'}]},
 ck:{say:'先求合力。',q:'5.0 kg 的箱子放在光滑的地面，右邊用 30 N 拉，左邊用 10 N 拉。加速度是多少？',o:['4.0 m/s²','6.0 m/s²','8.0 m/s²'],a:0,h:['','還有向左的 10 N。','兩個力方向相反，要相減。'],r:'合力 $30-10=20$ N，$a=\\frac{20}{5.0}=4.0$ m/s²，向右。'},
 draw({k,dt,s}){const S=(tag,F,m)=>lw('fma',tag,{F,m},dt,[0]);if(k==='try')return S('t'+s.F+','+s.m,s.F,s.m);if(k==='guess')return fr(150,gnd(120)+bxx(90,74,60,36,'')+[104,136].map(x=>`<circle cx="${x}" cy="114" r="6" style="fill:#4c5866"/>`).join('')+FF(150,92,220,92,'拉力 {F}'));if(k==='br')return fr(180,gnd(140)+bxx(140,94,80,40,'')+[156,204].map(x=>`<circle cx="${x}" cy="134" r="7" style="fill:#4c5866"/>`).join('')+T(180,40,'車子正在往右走，愈來愈慢','bd')+RR(140,112,80,112,'合力',30,-10,'middle')+AA(190,70,130,70,'{a}',-8,5,'end'));if(k==='check')return fr(160,gnd(120)+bxx(145,70,70,50,'5.0 kg')+FF(215,95,305,95)+T(262,82,'30 N','cf')+FF(145,95,115,95)+T(120,82,'10 N','cf')+(s.ans?AA(150,40,206,40):''));return S(k,...k.split(',').map(Number))}},
{id:'b1b',sec:'b1',s:'三種關係圖',title:'曲線怎麼變成直線？',
 guess:{say:'合力固定，畫出加速度和質量的關係圖。',q:'圖線是什麼形狀？',o:['通過原點的直線','水平線','愈來愈低的曲線'],a:2},
 cues:[
 {k:'F',d:9,t:'質量固定，加速度和合力的圖，是通過原點的直線。斜率是質量的倒數。',b:'$a$ 和 $F$：直線，斜率 $\\frac{1}{m}$'},
 {k:'m',d:9,t:'合力固定，加速度和質量的圖，是一條曲線。不容易看出是不是反比。',b:'$a$ 和 $m$：曲線'},
 {k:'i',d:10,t:'把橫軸改成質量的倒數，就變成通過原點的直線，證明是反比。斜率就是合力。',b:'$a$ 和 $\\frac{1}{m}$：直線，斜率是合力 $F$'}],
 tr:{init:{g:0,F:4,m:2},ctl:[{k:'g',n:'哪一種圖',min:0,max:2,step:1,u:'',f:SC(['a 和 F','a 和 m','a 和 1/m'])},{k:'F',n:'合力 $F$',min:2,max:10,step:.5,u:' N'},{k:'m',n:'質量 $m$',min:1,max:5,step:.5,u:' kg'}],task:[
  {t:'任務一：在 a 和 F 的圖上，讓直線變成最陡。',say:'質量愈小，直線愈陡。',ok:s=>s.g===0&&s.m===1,r:'質量 **1.0 kg**，斜率 $\\frac{1}{m}$ 最大。'},
  {t:'任務二：在 a 和 1/m 的圖上，讓直線的斜率是 8.0。',say:'斜率代表合力。',ok:s=>s.g===2&&s.F===8,r:'斜率就是合力，**8.0 N**。'}]},
 ck:{say:'斜率是質量的倒數。',q:'甲、乙兩車的 $a$–$F$ 圖都通過原點，甲的直線比較陡。哪一車的質量大？',o:['甲','乙','一樣大'],a:1,h:['比較陡，表示同樣的力加速度比較大。','','斜率不同，質量就不同。'],r:'斜率是 $\\frac{1}{m}$，直線比較平的**乙**質量比較大。'},
 draw({k,s}){const S=(g,F=6,m=2)=>so('fmg',{g,F,m},[0]);if(k==='try')return S('Fmi'[s.g],s.F,s.m);const ax=e=>fr(200,arr(60,170,310,170,'dkl')+arr(60,170,60,20,'dkl')+T(68,24,'加速度','sm','start')+e);if(k==='guess')return ax(T(310,192,'質量','sm','end')+T(180,100,'？','bd'));if(k==='check')return ax(T(310,192,'合力','sm','end')+ln1(60,170,190,40,3)+ln1(60,170,280,90,3)+T(198,42,'甲','bd','start')+T(288,90,'乙','bd','start'));return S(k)}},
{id:'b2a',sec:'b2',s:'質量與重量',title:'到月球會變輕嗎？',
 guess:{say:'把 5 公斤的物體帶到月球，用等臂天平量。',q:'量到的質量是多少？',o:['約 0.8 kg','5 kg','0'],a:1},
 cues:[
 {k:'e',d:10,t:'物體只受重力時，加速度是 g。代進第二運動定律，重量等於質量乘以 g。',v:'物體只受重力時，加速度是重力加速度。代進第二運動定律，重量等於質量乘以重力加速度。',b:'重力讓物體落下|H|$$W=mg$$'},
 {k:'e',d:9,t:'在地球上，5 公斤的物體，重量是 50 牛頓。天平量質量，彈簧秤量重量。',b:'天平量**質量**，彈簧秤量**重量**。'},
 {k:'m',d:10,t:'到了月球，重力變成約六分之一，彈簧秤的讀數變小。可是天平兩邊一起變輕，還是平衡。',b:'月球：重量約 $\\frac{1}{6}$，**質量不變**。'},
 {k:'s',d:10,clr:1,t:'在太空站裡處於失重狀態，兩種都量不出來。可以用相同的力去推，加速度愈小的，質量愈大。',b:'失重時：用相同的力推，**加速度小的質量大**。'}],
 tr:{init:{g:0,m:3},ctl:[{k:'g',n:'地點',min:0,max:2,step:1,u:'',f:SC(['地球','月球','太空站'])},{k:'m',n:'物體的質量 $m$',min:1,max:8,step:.5,u:' kg'}],task:[
  {t:'任務一：在月球上，讓彈簧秤的讀數是 8.0 N。',say:'月球的 g 大約是 1.6。',ok:s=>s.g===1&&s.m===5,r:'$W=5.0\\times 1.6=8.0$ N。'},
  {t:'任務二：同一個物體帶回地球，看天平的讀數有沒有變。',say:'質量不要改。',ok:s=>s.g===0&&s.m===5,r:'重量變成 50 N，**質量還是 5.0 kg**。'}]},
 ck:{say:'哪一個會隨地點改變？',q:'太空人在地球重 600 N（$g=10$ m/s²）。在 $g=4.0$ m/s² 的行星上，質量和重量各是多少？',o:['60 kg、240 N','24 kg、240 N','60 kg、600 N'],a:0,h:['','質量不會隨地點改變。','重量會隨 g 改變。'],r:'$m=\\frac{600}{10}=60$ kg，$W=60\\times 4.0=240$ N。'},
 draw({k,s}){const S=(g,m,o=[0,1])=>so('wt',{g,m},o);if(k==='try')return S('ems'[s.g],s.m);if(k==='guess')return S('m',5,[]);if(k==='check')return fr(180,`<path d="M0 150Q180 118 360 150V180H0z" style="fill:light-dark(#d9c7a5,#5b4a30);stroke:#7a6137"/>`+man(180,136,1.7)+(s.ans?FF(180,100,180,164,'240 N',10,-6):''));return S(k,5)}},
{id:'b3a',sec:'b3',s:'受力圖',title:'斜著拉，加速度多大？',
 guess:{say:'光滑的地面上，用固定的力拉箱子，可以改變拉力的方向。',q:'怎麼拉，加速度最大？',o:['水平拉','斜著往上拉','都一樣'],a:0},
 cues:[
 {k:'1',d:9,t:'解題有四個步驟。先選定一個物體，只看它。',b:'四個步驟|H|1. **選定一個物體**'},
 {k:'1',d:10,t:'再畫出它受到的所有的力。先畫重力，再看它碰到什麼，畫出拉力和正向力。',b:'2. 畫出**所有的力**'},
 {k:'1',d:9,t:'第三，選兩個垂直的方向，一個沿著加速度的方向，把斜的力拆開。',b:'3. 沿**加速度的方向**拆開'},
 {k:'1',d:11,clr:1,t:'最後列式。水平方向，分量等於質量乘以加速度。鉛直方向，合力是零。',b:'4. 列式：$$F\\cosθ=ma$$$$N+F\\sinθ=mg$$'},
 {k:'1',d:9,t:'受力圖只畫別的物體給它的力。m a 是合力的結果，不可以當成另一個力。',v:'受力圖只畫別的物體給它的力。質量乘以加速度，是合力的結果，不可以當成另一個力。',b:'$ma$ 是合力的結果，**不可以畫成一個力**。'}],
 tr:{init:{F:30,q:20},ctl:[{k:'F',n:'拉力 $F$',min:10,max:100,step:5,u:' N'},{k:'q',n:'拉力的仰角 $θ$',min:0,max:60,step:1,u:'°'}],task:[
  {t:'任務一：箱子 10 kg，讓加速度是 4.0 m/s²，正向力是 70 N（相差不到 1）。',say:'水平分量 40，鉛直分量 30。',ok:s=>Math.abs(s.F*Math.cos(s.q*PI/180)-40)<1&&Math.abs(s.F*Math.sin(s.q*PI/180)-30)<1,r:'拉力 **50 N**、仰角 **37°**。'},
  {t:'任務二：拉力不變，讓加速度最大。',say:'全部的力都用在水平方向。',ok:s=>s.F===50&&s.q===0,r:'**水平拉**，加速度 5.0 m/s²，正向力等於重力 100 N。'}]},
 ck:{say:'推的時候，鉛直分量向下。',q:'光滑地面上的 10 kg 箱子，用 50 N 斜向下 37° 的力推。正向力是多少？',o:['70 N','100 N','130 N'],a:2,h:['往下推，會把箱子壓向地面。','還要加上推力的鉛直分量。',''],r:'$N=100+50\\sin 37°=130$ N。加速度還是 $\\frac{40}{10}=4.0$ m/s²。'},
 draw({k,dt,s}){const S=(tag,F,q,o=[0,1])=>lw('pull',tag,{F,q},dt,o);if(k==='try')return S('t'+s.F+','+s.q,s.F,s.q);if(k==='guess')return fr(160,gnd(130)+bxx(100,84,64,46,'')+[0,30,60].map(q=>arr(164,107,164+84*cn(q),107-84*sn(q),'f')).join('')+T(262,60,'拉力','cf','start'));if(k==='check')return fr(170,gnd(140)+bxx(170,90,70,50,'10 kg')+FF(168-80*cn(37),108-80*sn(37),168,108)+T(96,56,'50 N','cf','end')+dash(100,108,170,108)+T(126,100,'37°','sm'));return S('c',60,37)}},
{id:'b3b',sec:'b3',s:'沿繩子滑下來',title:'繩子快斷了，怎麼辦？',
 guess:{say:'人重 600 牛頓，繩子最多只能承受 480 牛頓。',q:'怎麼樣才能沿著繩子下來，又不會斷？',o:['慢慢等速下來','加速往下滑','不可能做到'],a:1},
 cues:[
 {k:'0',d:9,t:'先選人來看。他受到向下的重力 600 牛頓，和向上的張力。',b:'**沿繩子滑下來**：$mg=600$ N，張力 $T$ 最多 480 N'},
 {k:'0',d:9,t:'等速下來，合力是零，張力就是 600 牛頓，繩子會斷。',b:'等速：$T=600$ N，**會斷**'},
 {k:'1',d:11,t:'所以要向下加速。取向下為正，600 減 480，等於 60 乘以加速度。',b:'$$mg-T=ma$$$600-480=60a$'},
 {k:'1',d:9,clr:1,t:'加速度至少是 2。滑得太慢，繩子反而會斷。',b:'$a=2.0$ m/s²，**向下**'}],
 tr:{init:{a:0},ctl:[{k:'a',n:'向下的加速度',min:0,max:10,step:.5,u:'',f:v=>v.toFixed(1)+' m/s²'}],task:[
  {t:'任務一：找出讓繩子不會斷的最小加速度。',say:'張力剛好 480 牛頓。',ok:s=>s.a===2,r:'$T=60\\times(10-2.0)=480$ N，**剛好不會斷**。'},
  {t:'任務二：讓張力變成 0。',say:'完全不靠繩子。',ok:s=>s.a===10,r:'加速度是 $g$，就是**自由落下**。'}]},
 ck:{say:'取向上為正。',q:'用繩子把 20 kg 的水桶往上拉，向上的加速度是 1.0 m/s²。張力是多少？',o:['180 N','200 N','220 N'],a:2,h:['向上加速，張力要比重力大。','等速時才等於重力。',''],r:'$T-200=20\\times 1.0$，$T=220$ N。'},
 draw({k,s}){const M=(t,a,o)=>fr(230,wal(120,4,120,12)+rope(180,16,180,222)+man(180,150,1.5)+(o?FF(180,96,180,96-t*.12,t>40?'{T}':'',10,8)+FF(180,110,180,110+72,'重力',10,0)+AA(270,90,270,90+a*8):'')+(t>480.5&&o>1?T(262,60,'繩子會斷','ca','start'):''),o>1?spn(['張力 T',t.toFixed(0)+' N'],['重力','600 N']):'');if(k==='try')return M(60*(10-s.a),s.a,2);if(k==='guess')return M(0,0,0);if(k==='check')return fr(200,rope(180,0,180,90)+`<path d="M150 90h60l-8 56h-44z" style="fill:light-dark(#aab6c4,#7c8a9c);stroke:currentColor"/>`+T(180,124,'20 kg','bd')+AA(260,120,260,80)+(s.ans?FF(180,90,180,28,'220 N',10,8):''));return M(k==='0'?600:480,k==='0'?0:2,1)}});
// 5-2 牛頓第二運動定律（後半）
LS.push(
{id:'b4a',sec:'b4',s:'連結體',title:'先看整體，再看一個',
 guess:{say:'兩個木塊靠在一起，放在光滑的平面上。從左邊推 A。',q:'A 推 B 的力，和手推 A 的力，哪一個大？',o:['手推 A 的力','A 推 B 的力','一樣大'],a:0},
 cues:[
 {k:'w',d:9,t:'兩個木塊一起運動，加速度相同，稱為連結體。先把它們看成一個大物體。',b:'先看整體，再看其中一個|H|1. **看整體**，求加速度'},
 {k:'w',d:10,t:'總質量 6 公斤，推力 30 牛頓，加速度是 5。木塊之間互推的力是內力，不必畫。',b:'$$F=(m_A+m_B)a$$$30=6.0a$，$a=5.0$ m/s²'},
 {k:'b',d:10,t:'再單獨看 B。水平方向只有 A 推它的力，等於 4 乘 5，是 20 牛頓。',b:'2. **看其中一個**：$$F_{AB}=m_Ba$$$4.0\\times 5.0=20$ N'},
 {k:'a',d:10,clr:1,t:'也可以看 A 來檢查。30 減 20，等於 2 乘 5，正確。',b:'檢查 A：$30-20=2.0\\times 5.0$'}],
 tr:{init:{g:0,F:12,A:3,B:3},ctl:[{k:'g',n:'看哪一個',min:0,max:2,step:1,u:'',f:SC(['看整體','只看 A','只看 B'])},{k:'F',n:'推力 $F$',min:10,max:40,step:1,u:' N'},{k:'A',n:'A 的質量',min:1,max:6,step:1,u:' kg'},{k:'B',n:'B 的質量',min:1,max:6,step:1,u:' kg'}],task:[
  {t:'任務一：推力 24 N，讓加速度是 3.0 m/s²。',say:'總質量要是多少？',ok:s=>s.F===24&&s.A+s.B===8,r:'總質量 $\\frac{24}{3.0}=8.0$ kg，**和怎麼分配無關**。'},
  {t:'任務二：推力 24 N、總質量不變，讓 A、B 之間的力是 18 N。',say:'兩個物體之間的力，負責推動 B。',ok:s=>s.F===24&&s.A===2&&s.B===6,r:'B 是 **6 kg**，$6.0\\times 3.0=18$ N。'}]},
 ck:{say:'先看整體求加速度。',q:'A 是 2.0 kg、B 是 3.0 kg，緊靠著放在光滑的平面。用 20 N 推 A，A 推 B 的力是多少？',o:['8.0 N','12 N','20 N'],a:1,h:['這是使 A 加速的合力。','','20 N 是推整體的力。'],r:'$a=\\frac{20}{5.0}=4.0$ m/s²，$F_{AB}=3.0\\times 4.0=12$ N。'},
 draw({k,s}){const S=(g,F=30,A=2,B=4,o=[0,1])=>so('link',{g,F,A,B},o);if(k==='try')return S('wab'[s.g],s.F,s.A,s.B);const two=(a,b,f)=>fr(160,gnd(130)+bxx(130,80,60,50,a)+bxx(190,70,80,60,b)+FF(70,105,128,105)+T(96,90,f,'cf'));if(k==='guess')return two('A','B','推力');if(k==='check')return two('2.0 kg','3.0 kg','20 N');return S(k,30,2,4,k==='w'?[0]:[0,1])}},
{id:'b4b',sec:'b4',s:'連成一串',title:'哪一段繩子最緊？',
 guess:{say:'三個物體用兩段輕繩連成一串，從最前面拉。',q:'哪一段繩子的張力比較大？',o:['靠近拉力的那一段','最後面的那一段','一樣大'],a:0},
 cues:[
 {k:'w',d:9,t:'先看整體。18 牛頓拉 6 公斤，加速度是 3。',b:'**用繩子連成一串**：$18=6.0a$，$a=3.0$ m/s²'},
 {k:'1',d:9,t:'由最後面開始看。第一段繩子只拉 A，張力是 1 乘 3，等於 3 牛頓。',b:'只拉 A：$T_1=1.0\\times 3.0=3.0$ N'},
 {k:'2',d:9,t:'第二段繩子要拉 A 和 B，張力是 3 乘 3，等於 9 牛頓。',b:'拉 A 和 B：$T_2=3.0\\times 3.0=9.0$ N'},
 {k:'2',d:8,clr:1,t:'愈靠近施力的地方，後面要拉的質量愈多，張力愈大。',b:'愈靠近施力的地方，張力**愈大**。'}],
 tr:{init:{F:6,C:1},ctl:[{k:'F',n:'拉 C 的力 $F$',min:6,max:36,step:3,u:' N'},{k:'C',n:'C 的質量',min:1,max:6,step:1,u:' kg'}],task:[
  {t:'任務一：A 是 1.0 kg、B 是 2.0 kg。讓加速度是 3.0 m/s²，第二段繩子的張力是 9.0 N。拉力用 24 N。',say:'總質量要是 8 公斤。',ok:s=>s.F===24&&s.C===5,r:'C 是 **5 kg**，總質量 8.0 kg，$a=3.0$ m/s²。'},
  {t:'任務二：C 的質量不變，讓第一段繩子的張力是 4.5 N。',say:'第一段繩子只拉 1 公斤的 A。',ok:s=>s.C===5&&s.F===36,r:'加速度 4.5 m/s²，拉力 $8.0\\times 4.5=36$ N。'}]},
 ck:{say:'兩段繩子各要拉多少質量？',q:'三個相同的物體連成一串，用 30 N 從最前面拉。最後一段繩子的張力是多少？',o:['10 N','20 N','30 N'],a:0,h:['','這是前面那一段，要拉兩個物體。','30 N 要拉三個物體。'],r:'最後一段只拉**一個**物體，是 $\\frac{30}{3}=10$ N。'},
 draw({k,s}){const R=(F,C,o,vals)=>{const a=F/(3+C),h=v=>24+v*4,w=[34,42,34+C*5],x=[24,98,180];return fr(170,gnd(120)+rope(x[0]+w[0],104,x[1],104)+rope(x[1]+w[1],104,x[2],104)+[['A',1],['B',2],['C',C]].map(([n,m],i)=>`<g style="opacity:${o==='1'&&i||o==='2'&&i>1?.3:1}">`+bxx(x[i],120-h(m),w[i],h(m),n)+'</g>').join('')+(o==='g'?FF(x[2]+w[2],104,x[2]+w[2]+50,104)+T(x[2]+w[2]+28,86,'拉力','cf'):o==='1'?FF(x[0]+w[0],104,x[0]+w[0]+30,104)+lab(x[0]+w[0]+8,90,'{T|1}','f'):o==='2'?FF(x[1]+w[1],104,x[1]+w[1]+34,104)+lab(x[1]+w[1]+8,90,'{T|2}','f'):FF(x[2]+w[2],104,x[2]+w[2]+20+F*1.6,104)+T(x[2]+w[2]+14+F*.8,86,F+' N','cf'))+(o!=='g'?AA(30,34,30+a*14,34):'')+(o==='1'||o==='2'?T(24,146,o==='1'?'只看 A':'看 A 和 B','bd','start'):''),vals?spn(['加速度 a',a.toFixed(1)+' m/s²'],['第一段 T₁'.replace(' T₁',''),(a).toFixed(1)+' N'],['第二段',(3*a).toFixed(1)+' N']):'')};if(k==='try')return R(s.F,s.C,'w',1);if(k==='guess')return R(18,3,'g');if(k==='check')return fr(150,gnd(120)+[0,1,2].map(i=>bxx(40+i*80,80,44,40)).join('')+rope(84,102,120,102)+rope(164,102,200,102)+FF(244,102,314,102)+T(280,88,'30 N','cf'));return R(18,3,k)}},
{id:'b5a',sec:'b5',s:'阿特午機',title:'滑輪兩邊，張力多大？',
 guess:{say:'輕繩繞過滑輪，兩邊掛著 6 公斤和 4 公斤的物體，放手以後開始加速。',q:'繩子的張力是多少？',o:['60 N','40 N','介於 40 N 和 60 N 之間'],a:2},
 cues:[
 {k:'6,4',d:10,t:'同一條輕繩，張力處處相同。兩個物體的加速度一樣大，一個向下，一個向上。',b:'掛在滑輪兩邊|H|張力相同，加速度一樣大。'},
 {k:'6,4',d:11,t:'分別列式。重的那一邊，60 減張力，等於 6 a。輕的那一邊，張力減 40，等於 4 a。',v:'分別列式。重的那一邊，六十減張力，等於六乘以加速度。輕的那一邊，張力減四十，等於四乘以加速度。',b:'$$m_1g-T=m_1a$$$$T-m_2g=m_2a$$'},
 {k:'6,4',d:9,t:'兩式相加，張力消去。20 除以 10，加速度是 2。',b:'$$a=\\frac{m_1-m_2}{m_1+m_2}g$$$a=\\frac{20}{10}=2.0$ m/s²'},
 {k:'6,4',d:10,clr:1,t:'代回去，張力是 48 牛頓，介於兩個重量之間，不等於任何一邊。',b:'$T=40+4.0\\times 2.0=48$ N<br>張力**介於兩個重量之間**。'}],
 tr:{init:{p:2,q:2},ctl:[{k:'p',n:'左邊的質量 $m_1$',min:1,max:8,step:.5,u:' kg'},{k:'q',n:'右邊的質量 $m_2$',min:1,max:8,step:.5,u:' kg'}],task:[
  {t:'任務一：右邊 2.0 kg，讓加速度是 5.0 m/s²，左邊往下。',say:'質量差除以總質量，等於二分之一。',ok:s=>s.q===2&&s.p===6,r:'$\\frac{6-2}{6+2}\\times 10=5.0$ m/s²。'},
  {t:'任務二：右邊的質量不變，讓張力等於右邊的重量。',say:'加速度要是多少？',ok:s=>s.q===2&&s.p===2,r:'兩邊一樣重，加速度是 0，**張力才等於重量**。'}]},
 ck:{say:'先求加速度，再看其中一個。',q:'滑輪兩邊掛 3.0 kg 和 2.0 kg。加速度是多少？',o:['2.0 m/s²','5.0 m/s²','10 m/s²'],a:0,h:['','兩邊的重量差是 10 N，要推動 5.0 kg。','只有自由落下才是 10。'],r:'$a=\\frac{30-20}{5.0}=2.0$ m/s²，張力是 24 N。'},
 draw({k,dt,s}){const S=(tag,p,q,o=[0,1])=>lw('atw',tag,{p,q},dt,o);if(k==='try')return S('t'+s.p+','+s.q,s.p,s.q);const st=(a,b)=>fr(210,wal(130,4,100,10)+ln1(180,14,180,40)+rope(140,46,140,120)+rope(220,46,220,120)+puy(180,46,40)+bxx(140-a*4-10,120,a*8+20,a*5+20,a+' kg')+bxx(220-b*4-10,120,b*8+20,b*5+20,b+' kg'));if(k==='guess')return st(6,4);if(k==='check')return fr(210,st(3,2).svg);return S('c',6,4,[0,1])}},
{id:'b5b',sec:'b5',s:'斜面和滑輪',title:'斜面上的往哪裡走？',
 guess:{say:'A 在光滑的斜面上，B 懸空，兩個一樣重，用繩子跨過滑輪連著。',q:'放手以後會怎樣？',o:['不動','B 往下掉','A 往下滑'],a:1},
 cues:[
 {k:'4,4,30',d:10,t:'A 沿著斜面的方向，只有重力的平行分量和張力。',b:'斜面和滑輪|H|A 的平行分量：$m_Ag\\sinθ$'},
 {k:'4,4,30',d:10,t:'比較 B 的重力和 A 的平行分量，大的那一邊往下走。40 大於 20，所以 B 往下。',b:'$m_Bg=40$ N，$m_Ag\\sin 30°=20$ N'},
 {k:'4,4,30',d:10,t:'相差的 20 牛頓，要推動兩個物體，總共 8 公斤。加速度是 2.5。',b:'$$m_Bg-m_Ag\\sinθ=(m_A+m_B)a$$$20=8.0a$，$a=2.5$ m/s²'},
 {k:'4,2,30',d:9,clr:1,t:'B 減成 2 公斤，兩邊剛好相等，就靜止或等速。',b:'$m_Bg=m_Ag\\sinθ$ 時，加速度是 **0**。'}],
 tr:{init:{A:3,B:3,q:20},ctl:[{k:'A',n:'A 的質量',min:1,max:6,step:.5,u:' kg'},{k:'B',n:'B 的質量',min:1,max:6,step:.5,u:' kg'},{k:'q',n:'斜面的角度 $θ$',min:0,max:50,step:1,u:'°'}],task:[
  {t:'任務一：斜面 30°、A 是 6.0 kg，讓兩個物體保持平衡。',say:'A 的平行分量是 30 牛頓。',ok:s=>s.q===30&&s.A===6&&s.B===3,r:'$60\\sin 30°=30$ N，B 要 **3.0 kg**。'},
  {t:'任務二：讓 A 沿著斜面往下滑。',say:'B 要更輕，或斜面更陡。',ok:s=>s.B*1000<s.A*1000*Math.sin(s.q*PI/180)-1,r:'$m_Ag\\sinθ$ 比 $m_Bg$ **大**，A 就往下。'}]},
 ck:{say:'哪一邊比較大？',q:'光滑斜面 30°，A 是 4.0 kg，B 懸空 6.0 kg。加速度是多少？',o:['2.0 m/s²','4.0 m/s²','6.0 m/s²'],a:1,h:['A 只有平行分量，不是全部的重量。','','還要減掉 A 的平行分量。'],r:'$60-20=10a$，$a=4.0$ m/s²，B 往下。'},
 draw({k,s}){const S=(A,B,q,o=[0,1])=>so('incl',{A,B,q},o);if(k==='try')return S(s.A,s.B,s.q);if(k==='guess')return bare(S(4,4,30,[]));if(k==='check')return bare(S(4,6,30,[]));return S(...k.split(',').map(Number))}},
{id:'b5c',sec:'b5',s:'桌上的滑車',title:'張力等於懸掛物的重量嗎？',
 guess:{say:'桌上 4 公斤的滑車，用繩子跨過滑輪，連著 1 公斤的懸掛物。',q:'放手以後，繩子的張力是多少？',o:['10 N','比 10 N 小','比 10 N 大'],a:1},
 cues:[
 {k:'0',d:10,t:'桌面光滑。讓整體加速的，只有懸掛物的重力 10 牛頓。',b:'**桌上的滑車**：$1.0\\times 10=(4.0+1.0)a$'},
 {k:'0',d:8,t:'總共 5 公斤，加速度是 2。',b:'$a=2.0$ m/s²'},
 {k:'1',d:9,t:'看滑車，拉它的是張力，等於 4 乘 2，是 8 牛頓。',b:'看滑車：$T=4.0\\times 2.0=8.0$ N'},
 {k:'2',d:10,clr:1,t:'張力比 10 牛頓小，因為懸掛物正在向下加速，重力要比張力大。',b:'懸掛物**向下加速**，所以 $T<m_Bg$。'}],
 tr:{init:{A:2,B:2},ctl:[{k:'A',n:'滑車的質量',min:1,max:9,step:1,u:' kg'},{k:'B',n:'懸掛物的質量',min:1,max:9,step:1,u:' kg'}],task:[
  {t:'任務一：懸掛物 1.0 kg，讓張力是 9.0 N。',say:'滑車愈重，張力愈接近懸掛物的重量。',ok:s=>s.B===1&&s.A===9,r:'$a=1.0$ m/s²，$T=9.0\\times 1.0=9.0$ N，還是**比 10 N 小**。'},
  {t:'任務二：讓加速度是 5.0 m/s²。',say:'兩個質量有什麼關係？',ok:s=>s.A===s.B,r:'質量**相同**，$a=\\frac{g}{2}$。'}]},
 ck:{say:'兩種情形的總質量一樣嗎？',q:'改用手直接以 10 N 拉 4.0 kg 的滑車，不掛東西。加速度和掛 1.0 kg 時比較，哪一個大？',o:['手拉的比較大','掛重物的比較大','一樣大'],a:0,h:['','掛重物時，還要推動懸掛物自己。','掛重物時，張力只有 8.0 N。'],r:'手拉是 $\\frac{10}{4.0}=2.5$ m/s²，掛重物只有 2.0 m/s²。'},
 draw({k,s}){const R=(A,B,o,vals)=>{const a=10*B/(A+B),t=A*a,z=36+A*2.4,b=34+B*2,q=1.1,x=110,L=(v)=>12+v*q*.9;return fr(240,rc_(20,100,230,12,WLL)+rc_(40,112,12,110,WLL)+rc_(216,112,12,110,WLL)+gnd(222)+rope(x+z,100-z/2,262,100-z/2)+rope(276,114-z/2,276,150)+puy(262,114-z/2,14)+ln1(250,106,262,114-z/2)+bxx(x,100-z,z,z,A+' kg')+bxx(276-b/2,150,b,b,B+' kg')+(o>0?FF(x+z,100-z/2,x+z+Math.min(74,L(t)),100-z/2)+lab(x+z+16,86-z/2,'{T}','f'):'')+(o>1?FF(276,150,276,150-Math.min(40,L(t)*.7),'{T}',8,8)+FF(276,150+b/2,276,150+b/2+Math.min(66,L(10*B)*1.6),'重力',8,2)+AA(326,140,326,140+a*8,'{a}',-6,16,'middle'):''),vals?spn(['加速度 a',a.toFixed(1)+' m/s²'],['張力 T',t.toFixed(1)+' N'],['懸掛物的重力',10*B+' N']):'')};if(k==='try')return R(s.A,s.B,1,1);if(k==='check')return fr(170,rc_(20,120,300,12,WLL)+bxx(80,76,54,44,'4 kg')+FF(134,98,214,98)+T(176,84,'10 N','cf'));return R(4,1,k==='guess'?0:+k)}},
{id:'b6a',sec:'b6',s:'視重',title:'搭電梯會變重嗎？',
 guess:{say:'站在電梯裡的磅秤上，電梯向上加速。',q:'磅秤的讀數會怎樣？',o:['變大','變小','不變'],a:0},
 cues:[
 {k:'0',d:10,t:'磅秤的讀數來自正向力，稱為視重。真正的重力稱為實重。靜止時，兩者相等。',b:'磅秤量到的是什麼|H|<div class="qty"><div class="sym">$N$</div><div><p class="qn"><b>視重</b><span>單位：牛頓 N</span></p><p>磅秤的讀數，也就是**正向力**的量值。真正的重力 $mg$ 稱為**實重**。</p></div></div>'},
 {k:'2',d:10,t:'電梯向上加速，合力要向上，所以正向力比重力大，覺得變重。',b:'$$N-mg=ma$$$$N=m(g+a)$$'},
 {k:'-2',d:9,t:'加速度向下，正向力比重力小，覺得變輕。',b:'向上：變重；向下：變輕'},
 {k:'-10',d:10,clr:1,t:'加速度向下，剛好是 g，正向力變成零，這就是失重。重力還在，沒有消失。',v:'加速度向下，剛好等於重力加速度，正向力變成零，這就是失重。重力還在，沒有消失。',b:'$a=-g$：視重是 0，**失重**。重力沒有改變。'}],
 tr:{init:{a:0},ctl:[{k:'a',n:'電梯的加速度（向上為正）',min:-10,max:5,step:.5,u:'',f:v=>vs(v)+' m/s²'}],task:[
  {t:'任務一：人的質量 50 kg，讓磅秤的讀數是 600 N。',say:'正向力比重力多 100 牛頓。',ok:s=>s.a===2,r:'$600-500=50a$，$a=+2.0$ m/s²，**向上**。'},
  {t:'任務二：讓視重變成實重的一半。',say:'加速度向下。',ok:s=>s.a===-5,r:'$a=-5.0$ m/s²，視重 250 N。'}]},
 ck:{say:'取向上為正。',q:'60 kg 的人在電梯裡，磅秤讀數是 480 N。電梯的加速度是什麼？',o:['2.0 m/s²，向上','2.0 m/s²，向下','8.0 m/s²，向下'],a:1,h:['視重比實重小。','','480 是正向力，不是合力。'],r:'$480-600=60a$，$a=-2.0$ m/s²，**向下**。'},
 draw({k,s}){const S=(a,o=[0,1])=>so('wap',{a},o);if(k==='try')return S(s.a);if(k==='guess'||k==='check')return hid(hid(S(0,[]),'f'),'a');return S(+k)}},
{id:'b6b',sec:'b6',s:'看加速度',title:'上升時一定變重嗎？',
 guess:{say:'電梯快要到高樓了，還在上升，正在減速。',q:'這時候覺得變重還是變輕？',o:['變重','變輕','正常'],a:1},
 cues:[
 {k:'1.5',d:9,t:'電梯剛起步，向上加速，視重比實重大。',b:'看加速度，不看速度|H|向上加速：視重 **550 N**'},
 {k:'5',d:8,t:'中間等速上升，加速度是零，視重等於實重。',b:'等速上升：視重 **500 N**'},
 {k:'9',d:10,t:'快到的時候還在上升，可是正在減速，加速度向下，視重比較小。',b:'上升減速：視重 **425 N**'},
 {k:'9',d:10,clr:1,t:'所以要看加速度的方向，不是看速度的方向。下降的電梯減速時，加速度向上，反而變重。',b:'下降減速時，加速度向上，**變重**。'}],
 tr:{init:{t:0},ctl:[{k:'t',n:'時刻 $t$',min:0,max:10,step:.5,u:'',f:v=>v.toFixed(1)+' s'}],task:[
  {t:'任務一：找出覺得變輕的時刻。',say:'看速度圖往下斜的那一段。',ok:s=>s.t>=8&&s.t<10,r:'8 到 10 秒，速度變小，加速度**向下**，視重 425 N。'},
  {t:'任務二：找出視重等於實重，而且電梯正在移動的時刻。',say:'速度不變的那一段。',ok:s=>s.t>=3&&s.t<8,r:'3 到 8 秒，**等速**上升，加速度是 0。'}]},
 ck:{say:'先找加速度的方向。',q:'電梯由高樓開始往下，剛起步的時候，視重和實重比較會怎樣？',o:['比較大','比較小','一樣大'],a:1,h:['剛開始往下，加速度是向下的。','','速度正在改變。'],r:'向下加速，加速度向下，視重**比較小**。'},
 draw({k,s}){const S=(t,o=[0,1])=>so('elev',{t},o);if(k==='try')return S(s.t);if(k==='guess'||k==='check')return hid(hid(so('wap',{a:0},[]),'f'),'a');return S(+k)}});
// 5-3 牛頓第三運動定律、5-4 有摩擦力的運動
LS.push(
{id:'c1a',sec:'c1',s:'作用與反作用',title:'互推時，誰的力比較大？',
 guess:{say:'大人和小孩站在光滑的冰面上，互相推開。',q:'誰受到的力比較大？',o:['大人','小孩','一樣大'],a:2},
 cues:[
 {k:'60,40',d:11,t:'甲推乙的時候，乙同時也推甲。兩個力量值相等、方向相反、在同一條直線上，稱為作用力與反作用力。',b:'力總是成對出現|H|$$\\vec{F}_{AB}=-\\vec{F}_{BA}$$'},
 {k:'60,40',d:9,t:'兩個力同時出現，同時消失，沒有先後。',b:'**同時**出現，同時消失。'},
 {k:'60,40',d:9,t:'兩個力作用在不同的物體上，所以不能互相抵消。',b:'作用在**不同的物體**上，不能抵消。'},
 {k:'90,30',d:9,clr:1,t:'受到的力一樣大，質量小的人，加速度比較大。',b:'$$m_1a_1=m_2a_2$$'}],
 tr:{init:{p:50,q:50},ctl:[{k:'p',n:'甲的質量 $m_1$',min:30,max:90,step:5,u:' kg'},{k:'q',n:'乙的質量 $m_2$',min:30,max:90,step:5,u:' kg'}],task:[
  {t:'任務一：讓乙的加速度是甲的 2 倍。',say:'力一樣大，加速度和質量成反比。',ok:s=>s.p===2*s.q,r:'乙的質量是甲的**一半**。'},
  {t:'任務二：讓甲的加速度是乙的 3 倍，再看兩人受的力。',say:'甲要比較輕。',ok:s=>s.q===3*s.p,r:'甲 30 kg、乙 90 kg。兩人受的力**還是一樣大**，都是 120 N。'}]},
 ck:{say:'力一樣大，為什麼結果不同？',q:'小車和卡車相撞，小車損壞比較嚴重。原因是什麼？',o:['小車受的力比較大','小車質量小，加速度大','卡車先撞小車'],a:1,h:['兩車受到的力一樣大。','','兩個力同時出現，沒有先後。'],r:'受力一樣大，小車**質量小、加速度大**。'},
 draw({k,s}){const S=(p,q,o=[0,1,2])=>so('push',{p,q},o);if(k==='try')return S(s.p,s.q);if(k==='guess')return hid(hid(S(90,30,[]),'f'),'a');if(k==='check')return fr(150,gnd(120)+`<path d="M70 104v-18h16l12 -18h40l14 18h22v18z" style="fill:#d9604a;stroke:#7a2a1c"/><path d="M186 104v-56h84v14h34l14 22v20z" style="fill:#7fa6d9;stroke:#28517a"/>`+[92,152,212,250,298].map(x=>`<circle cx="${x}" cy="107" r="12" style="fill:#4c5866"/>`).join(''));return S(...k.split(',').map(Number))}},
{id:'c1b',sec:'c1',s:'走路與火箭',title:'是誰推你往前走？',
 guess:{say:'人走路時，腳往後蹬地。',q:'推人前進的力，是誰給的？',o:['人自己','地面','空氣'],a:1},
 cues:[
 {k:'0',d:10,t:'走路時，腳把地面往後推，地面就把人往前推。推人前進的，是地面給的力。',b:'走路、划船、火箭|H|腳往後推地面，**地面往前推人**。'},
 {k:'1',d:9,t:'划船時，槳把水往後推，水就把船往前推。',b:'槳往後推水，**水往前推船**。'},
 {k:'2',d:10,t:'火箭把氣體往後噴，氣體就把火箭往前推。它不需要推空氣，所以在太空也能加速。',b:'火箭往後噴氣體，**氣體往前推火箭**。'},
 {k:'2',d:8,clr:1,t:'推動物體前進的，都是別的物體給它的反作用力。',b:'都是**別的物體給的反作用力**。'}],
 tr:{init:{g:0,w:0},ctl:[{k:'g',n:'情形',min:0,max:2,step:1,u:'',f:SC(['走路','划船','火箭'])},{k:'w',n:'畫出哪一個力',min:0,max:1,step:1,u:'',f:v=>v?'推物體前進的力':'物體往後推的力'}],task:[
  {t:'任務一：找出推船前進的力。',say:'水給船的力。',ok:s=>s.g===1&&s.w===1,r:'**水推船**，方向向前。'},
  {t:'任務二：找出火箭往後推的力。',say:'火箭給氣體的力。',ok:s=>s.g===2&&s.w===0,r:'**火箭推氣體**，方向向後。它的反作用力，讓火箭前進。'}]},
 ck:{say:'誰能給你向前的力？',q:'人站在完全光滑的冰面中央，怎麼離開？',o:['用力走路','把背包往後丟','用力往上跳'],a:1,h:['沒有摩擦力，地面不能往前推你。','','往上跳，只會落回原處。'],r:'把背包**往後推**，背包就把人**往前推**。'},
 draw({k,s}){const W=['腳推地面','槳推水','火箭推氣體'],F=['地面推人','水推船','氣體推火箭'],D=(g,w)=>{let e='';if(g===0)e=gnd(150)+man(180,150,1.7)+(w!==1?FF(166,160,96,160)+T(90,164,W[0],'cf','end'):'')+(w?FF(194,144,264,144)+T(272,148,F[0],'cf','start'):'');if(g===1)e=`<rect x="0" y="124" width="360" height="60" style="fill:light-dark(#bfe0ef,#1f4a5e)"/><path d="M110 108h150l-22 32h-108z" style="fill:#d9a45b;stroke:#7a4f1c;stroke-width:1.6"/>`+ln_(180,84,150,158,ROPE)+man(192,110,.95)+(w!==1?FF(148,160,84,160)+T(80,176,W[1],'cf'):'')+(w?FF(242,122,312,122)+T(280,108,F[1],'cf'):'');if(g===2)e=`<path d="M120 70h110l40 22l-40 22h-110z" style="fill:light-dark(#dfe5ec,#46556a);stroke:currentColor;stroke-width:1.6"/><path d="M120 70l-18 -18h30zM120 114l-18 18h30z" style="fill:#d9604a"/><path d="M118 80l-56 -8l14 12l-20 8l20 8l-14 12l56 -8z" style="fill:#f2b84b;opacity:.7"/>`+(w!==1?FF(118,150,58,150)+T(90,172,W[2],'cf'):'')+(w?FF(200,150,270,150)+T(236,172,F[2],'cf'):'');return fr(190,e)};if(k==='try')return D(s.g,s.w);if(k==='guess')return fr(180,gnd(150)+man(180,150,1.8));if(k==='check')return fr(180,rc_(0,150,360,9,'fill:light-dark(#cfe8f5,#2c5268)')+man(180,150,1.6)+(s.ans?bxx(110,86,24,28)+FF(110,100,60,100)+T(64,84,'人推背包','cf')+FF(196,100,256,100)+T(236,84,'背包推人','cf'):bxx(150,92,20,26)));return D(+k,2)}},
{id:'c2a',sec:'c2',s:'平衡力',title:'重力和正向力是一對嗎？',
 guess:{say:'書放在桌上，重力和正向力一樣大、方向相反。',q:'它們是作用力與反作用力嗎？',o:['是','不是'],a:1},
 cues:[
 {k:'b',d:10,t:'看作用在誰身上。重力和正向力，都作用在書上，是一對平衡力。',b:'看作用在誰身上|H|都作用在**書**上：平衡力'},
 {k:'t',d:9,t:'桌子撐書的反作用力，是書壓桌子。一個在書上，一個在桌子上。',b:'「桌子撐書」和「**書壓桌子**」是一對。'},
 {k:'e',d:9,t:'地球拉書的反作用力，是書拉地球。',b:'「地球拉書」和「**書拉地球**」是一對。'},
 {k:'e',d:9,clr:1,t:'把句子的主詞和受詞對調，就找到反作用力了。',b:'怎麼找反作用力|H|**主詞和受詞對調**。'}],
 tr:{init:{g:1},ctl:[{k:'g',n:'看哪一組力',min:0,max:2,step:1,u:'',f:SC(['書和桌子','重力和正向力','書和地球'])}],task:[
  {t:'任務一：找出重力的反作用力。',say:'地球拉書，對調以後是什麼？',ok:s=>s.g===2,r:'**書拉地球**，作用在地球上。'},
  {t:'任務二：找出正向力的反作用力。',say:'桌子撐書，對調以後是什麼？',ok:s=>s.g===0,r:'**書壓桌子**，作用在桌子上。'}]},
 ck:{say:'兩個力作用在同一個物體上嗎？',q:'用手推牆，牆沒有動。「手推牆」的反作用力是什麼？',o:['地面給牆的摩擦力','牆推手','牆的重力'],a:1,h:['這個力也作用在牆上，是用來平衡的。','','重力是地球給的。'],r:'主詞和受詞對調，是**牆推手**。'},
 draw({k,s}){const S=g=>so('pair',{g},[]);if(k==='try')return S('tbe'[s.g]);if(k==='guess')return fr(170,rc_(96,80,168,12,'fill:#d9a45b;stroke:#7a4f1c;stroke-width:1.6')+rc_(108,92,10,56,'fill:#d9a45b;stroke:#7a4f1c')+rc_(242,92,10,56,'fill:#d9a45b;stroke:#7a4f1c')+gnd(148)+rc_(136,60,88,20,'fill:light-dark(#8fb7dd,#3f6f9c);stroke:#28517a;stroke-width:1.6'));if(k==='check')return fr(170,gnd(150)+wal(210,10,26,140)+`<g transform="translate(150 150) scale(1.7)" style="stroke:currentColor;stroke-width:3;stroke-linecap:round;fill:none"><circle cx="0" cy="-46" r="7" style="fill:#f3c9a0"/><path d="M0 -39V-18M0 -18L-9 0M0 -18L8 0M0 -33L34 -33"/></g>`+FF(210,94,280,94)+T(290,98,'手推牆','cf','start')+(s.ans?FF(206,108,166,108)+T(186,132,'牆推手','cf'):''));return S(k)}},
{id:'c2b',sec:'c2',s:'吊燈受到的力',title:'四個力怎麼配對？',
 guess:{say:'吊燈用輕繩掛在天花板下，靜止不動。',q:'吊燈受到幾個力？',o:['一個','兩個','四個'],a:1},
 cues:[
 {k:'0',d:10,t:'先寫出每個力作用在誰身上。地球拉吊燈，繩子拉吊燈，這兩個都作用在吊燈上。',b:'**吊燈受到的力**：地球拉吊燈、繩子拉吊燈'},
 {k:'0',d:8,t:'吊燈靜止，所以這兩個是一對平衡力。',b:'同一個物體、合力是零：**平衡力**'},
 {k:'1',d:9,t:'繩子拉吊燈，和吊燈拉繩子，是一對作用力與反作用力。',b:'繩子拉吊燈、**吊燈拉繩子**：一對'},
 {k:'2',d:9,clr:1,t:'地球拉吊燈，和吊燈拉地球，也是一對。四個力的量值都是 20 牛頓。',b:'地球拉吊燈、**吊燈拉地球**：一對<br>量值都是 20 N'}],
 tr:{init:{a:0,b:0},ctl:[{k:'a',n:'第一個力',min:0,max:1,step:1,u:'',f:SC(['地球拉吊燈','繩子拉吊燈'])},{k:'b',n:'第二個力',min:0,max:2,step:1,u:'',f:SC(['吊燈拉繩子','吊燈拉地球','繩子拉吊燈'])}],task:[
  {t:'任務一：選出一對平衡力。',say:'兩個力都要作用在吊燈上。',ok:s=>s.a===0&&s.b===2,r:'**地球拉吊燈**和**繩子拉吊燈**，都作用在吊燈上。'},
  {t:'任務二：第一個力選「繩子拉吊燈」，找出它的反作用力。',say:'主詞和受詞對調。',ok:s=>s.a===1&&s.b===0,r:'**吊燈拉繩子**，作用在繩子上。'}]},
 ck:{say:'剪斷以後，哪些力還在？',q:'繩子突然剪斷，吊燈往下掉。哪一對力還存在？',o:['地球拉吊燈、吊燈拉地球','繩子拉吊燈、吊燈拉繩子','地球拉吊燈、繩子拉吊燈'],a:0,h:['','繩子已經不再拉吊燈了。','繩子已經不再拉吊燈了。'],r:'地球和吊燈**一直互拉**，作用力與反作用力永遠成立。'},
 draw({k,s}){const L=(f,cut)=>{const y=cut?120:104;let e=wal(110,6,140,12)+(cut?rope(180,18,180,52)+T(196,50,'剪斷','sm','start'):rope(180,18,180,y))+`<path d="M150 ${y+34}L168 ${y}h24l18 34z" style="fill:#f2c14e;stroke:#7a5a10;stroke-width:1.6"/>`+`<path d="M60 230Q180 200 300 230z" style="fill:light-dark(#bfe0ef,#1f4a5e);stroke:#5b93ab"/>`+T(180,228,'地球','sm');if(f.includes('e'))e+=FF(180,y+20,180,y+74)+T(190,y+66,'地球拉吊燈','cf','start');if(f.includes('r'))e+=FF(180,y,180,y-50)+T(190,y-34,'繩子拉吊燈','cf','start');if(f.includes('l'))e+=FF(172,y-52,172,y-2)+T(162,y-24,'吊燈拉繩子','cf','end');if(f.includes('g'))e+=FF(140,212,140,162)+T(130,186,'吊燈拉地球','cf','end');return fr(236,e)};if(k==='try')return L('er'[s.a]+'lgr'[s.b]);if(k==='guess')return L('');if(k==='check')return L(s.ans?'eg':'',1);return L(['er','rl','eg'][+k])}},
{id:'d1a',sec:'d1',s:'先判斷滑動',title:'推 70 牛頓，多快？',
 guess:{say:'箱子 10 公斤，最大靜摩擦力 50 牛頓，動摩擦力 40 牛頓。',q:'用 70 N 的水平力推，合力是多少？',o:['20 N','30 N','70 N'],a:1},
 cues:[
 {k:'40',d:9,t:'拿到題目，先比較推力和最大靜摩擦力。推力比較小，箱子不動。',b:'先判斷有沒有滑動|H|$$f_{s,\\text{max}}=μ_sN$$'},
 {k:'40',d:8,t:'不動的時候，靜摩擦力等於推力，加速度是零。',b:'不動：靜摩擦力**等於推力**'},
 {k:'70',d:10,t:'推力 70 牛頓，超過 50，箱子滑動，要改用動摩擦力 40 牛頓。',b:'滑動：改用 $f_k=μ_kN=40$ N'},
 {k:'70',d:9,clr:1,t:'合力 30 牛頓，除以 10 公斤，加速度是 3。',b:'$F-f_k=ma$<br>$70-40=10a$，$a=3.0$ m/s²'}],
 tr:{init:{F:20},ctl:[{k:'F',n:'推力 $F$',min:0,max:100,step:2,u:' N'}],task:[
  {t:'任務一：讓加速度是 5.0 m/s²。',say:'合力要 50 牛頓。',ok:s=>s.F===90,r:'$F=40+50=90$ N。'},
  {t:'任務二：找出能讓箱子開始滑動的最小推力（每格 2 N）。',say:'要超過最大靜摩擦力。',ok:s=>s.F===52,r:'超過 **50 N** 才會滑動。一滑動，加速度就有 1.2 m/s²。'}]},
 ck:{say:'先比較，再計算。',q:'5.0 kg 的箱子，$μ_s=0.60$、$μ_k=0.40$。用 25 N 水平推，加速度是多少？',o:['0','1.0 m/s²','5.0 m/s²'],a:0,h:['','先看 25 N 有沒有超過最大靜摩擦力。','還有摩擦力。'],r:'最大靜摩擦力 $0.60\\times 50=30$ N，25 N 推不動，**加速度是 0**。'},
 draw({k,dt,s}){const S=(tag,F,o=[0,1,2])=>lw('fra',tag,{F},dt,o);if(k==='try')return S('t'+s.F,s.F);if(k==='guess'||k==='check'){const g=k==='guess';return fr(150,gnd(120)+bxx(160,70,66,50,g?'10 kg':'5.0 kg')+FF(g?88:120,95,158,95)+T(g?122:138,80,g?'70 N':'25 N','cf'))}return S(k,+k)}},
{id:'d1b',sec:'d1',s:'煞車的距離',title:'大車煞車滑得比較遠嗎？',
 guess:{say:'兩輛車速度相同，輪胎鎖死滑行，動摩擦係數也相同。',q:'比較重的車，滑得比較遠嗎？',o:['比較遠','比較近','一樣遠'],a:2},
 cues:[
 {k:'0',d:10,t:'輪胎鎖死滑行，水平方向只剩動摩擦力。質量在兩邊消去，減速的快慢和質量無關。',b:'煞車的距離|H|$μ_kmg=ma$，所以<br>$a=μ_kg$'},
 {k:'8',d:10,t:'乾燥路面，係數 0.8，加速度是 8。每秒 20 公尺的車，要滑 25 公尺才停。',b:'$a=0.80\\times 10=8.0$ m/s²<br>$\\frac{20^2}{2\\times 8.0}=25$ m'},
 {k:'4',d:9,t:'下雨時係數減成一半，加速度也減半，距離變成 2 倍，50 公尺。',b:'下雨：$\\frac{20^2}{2\\times 4.0}=50$ m'},
 {k:'4',d:8,clr:1,t:'所以下雨天要開慢一點，車距也要拉長。',b:'係數減半，距離變成 **2 倍**。'}],
 tr:{init:{v:10,m:8},ctl:[{k:'v',n:'原來的速率',min:10,max:30,step:5,u:' m/s'},{k:'m',n:'動摩擦係數 $μ_k$',min:4,max:10,step:1,u:'',f:v=>(v/10).toFixed(2)}],task:[
  {t:'任務一：係數 0.80，讓滑行距離是 25 m。',say:'就是剛才的例題。',ok:s=>s.m===8&&s.v===20,r:'速率 **20 m/s**。'},
  {t:'任務二：係數變成 0.40，讓滑行距離比 15 m 短。',say:'要開慢一點。',ok:s=>s.m===4&&s.v===10,r:'速率減為 **10 m/s**，$\\frac{10^2}{2\\times 4.0}=13$ m。'}]},
 ck:{say:'距離和速率的平方成正比。',q:'路面相同，車速變成 2 倍，滑行距離變成幾倍？',o:['2 倍','4 倍','不變'],a:1,h:['公式裡是速率的平方。','','速率愈快，滑得愈遠。'],r:'$Δx=\\frac{v^2}{2μ_kg}$，變成 **4 倍**。'},
 draw({k,s}){const C=(x,y,c='#d9604a',z=1)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-44 -8v-14h12l10 -14h30l12 14h20v14z" style="fill:${c};stroke:currentColor;stroke-width:1.2"/><circle cx="-26" cy="-6" r="6" style="fill:#4c5866"/><circle cx="22" cy="-6" r="6" style="fill:#4c5866"/></g>`,B=(v,m,vals)=>{const d=v*v/(2*m),X=x=>50+x*280/(vals?116:60),Z=vals?.55:1,dd=Math.min(X(d),332);return fr(170,gnd(110)+C(50,110,'#d9604a',Z)+`<g style="opacity:.55">${C(dd,110,'#d9604a',Z)}</g>`+(dd-50>26?gln(50,132,dd,132)+hd(dd-5,132,1,0,'var(--x)')+hd(55,132,-1,0,'var(--x)'):'')+T((50+dd)/2,152,'滑行 '+d.toFixed(0)+' m','cx'),vals?spn(['加速度的量值',m.toFixed(1)+' m/s²'],['滑行距離',d.toFixed(0)+' m']):'')};if(k==='try')return B(s.v,s.m,1);if(k==='guess')return fr(160,gnd(120)+C(90,120)+C(250,120,'#7fa6d9',1.6));if(k==='check')return fr(130,gnd(100)+C(120,100));if(k==='0')return fr(170,gnd(120)+C(190,120,'#d9604a',1.5)+FF(230,126,150,126)+T(140,146,'動摩擦力','cf','end')+AA(230,44,160,44,'{a}',-8,5,'end')+T(190,30,'車子往右滑行','bd'));return B(20,+k)}},
{id:'d2a',sec:'d2',s:'斜面的摩擦',title:'摩擦力沿斜面往哪裡？',
 guess:{say:'木塊沿著粗糙的斜面往上滑。',q:'動摩擦力的方向是什麼？',o:['沿斜面向上','沿斜面向下','垂直斜面'],a:1},
 cues:[
 {k:'d',d:10,t:'動摩擦力的方向，和相對滑動的方向相反。往下滑，摩擦力沿斜面向上。',b:'方向和相對滑動相反|H|往下滑：摩擦力**向上**'},
 {k:'d',d:9,t:'兩個力方向相反，要相減，加速度比較小。',b:'$$a=g\\sinθ-μ_kg\\cosθ$$'},
 {k:'u',d:10,t:'往上滑，摩擦力沿斜面向下，和重力的分量同方向，要相加，減速得比較快。',b:'往上滑：摩擦力**向下**$$a=g\\sinθ+μ_kg\\cosθ$$'},
 {k:'e',d:10,clr:1,t:'斜面剛好讓物體等速下滑時，兩個力抵消，動摩擦係數就等於傾斜角的正切值。',b:'等速下滑：$μ_k=\\tanθ$'}],
 tr:{init:{g:0,q:20,m:0.4},ctl:[{k:'g',n:'滑動的方向',min:0,max:1,step:1,u:'',f:v=>v?'往上滑':'往下滑'},{k:'q',n:'斜面的傾斜角 $θ$',min:15,max:45,step:1,u:'°'},{k:'m',n:'動摩擦係數 $μ_k$',min:0,max:.8,step:.05,u:'',f:v=>v.toFixed(2)}],task:[
  {t:'任務一：往下滑、傾斜角 37°，讓木塊等速下滑。',say:'係數等於 tan 37°。',ok:s=>s.g===0&&s.q===37&&Math.abs(s.m-.75)<.001,r:'$μ_k=\\tan 37°=0.75$。'},
  {t:'任務二：係數和角度不變，改成往上滑。',say:'兩個力變成同方向。',ok:s=>s.g===1&&s.q===37&&Math.abs(s.m-.75)<.001,r:'加速度的量值變成 **12 m/s²**，很快就停下來。'}]},
 ck:{say:'往下滑時相減。',q:'木塊沿 37° 斜面往下滑，動摩擦係數是 0.50。加速度是多少？',o:['2.0 m/s²','6.0 m/s²','10 m/s²'],a:0,h:['','還有摩擦力。','往下滑時，摩擦力是向上的，要相減。'],r:'$10\\times 0.60-0.50\\times 10\\times 0.80=2.0$ m/s²。'},
 draw({k,s}){const S=(g,q=37,m=.25,o=[0])=>so('slid',{g,q,m},o);if(k==='try')return S('du'[s.g],s.q,s.m);if(k==='guess'||k==='check'){const q=37,U=k==='guess'?1:-1,P=[60+130*cn(q)+34*-sn(q)*1.6,190-130*sn(q)-34*cn(q)*1.6];return fr(210,inc(60,190,230,q)+arr(P[0]-U*28*cn(q),P[1]+U*28*sn(q),P[0]+U*28*cn(q),P[1]-U*28*sn(q),'v')+T(P[0]-26,P[1]-22,U>0?'往上滑':'往下滑','cv','end'))}return k==='e'?S('d',37,.75):S(k)}},
{id:'d2b',sec:'d2',s:'衝上再滑下來',title:'停住以後，還會滑下來嗎？',
 guess:{say:'木塊衝上斜面，停住了。',q:'停住以後會怎樣？',o:['一定會滑下來','一定停在那裡','要看重力的分量和最大靜摩擦力'],a:2},
 cues:[
 {k:'u',d:11,t:'以每秒 10 公尺衝上 37 度的斜面，係數 0.25。上滑時兩個力都向下，加速度的量值是 6 加 2，等於 8。',b:'**衝上斜面再滑下來**：$6.0+2.0=8.0$ m/s²'},
 {k:'u',d:9,t:'距離是 100 除以 16，約 6.3 公尺。',b:'$\\frac{10^2}{2\\times 8.0}=6.3$ m'},
 {k:'s',d:11,t:'停住的時候，每公斤的重力分量是 6 牛頓，最大靜摩擦力只有 2 牛頓，擋不住，會滑下來。',b:'停住時：6.0 N > 2.0 N，**擋不住**'},
 {k:'d',d:9,clr:1,t:'往下滑，兩個力相減，加速度是 4，比上滑時小。',b:'下滑：$6.0-2.0=4.0$ m/s²'}],
 tr:{init:{q:37,m:.25},ctl:[{k:'q',n:'斜面的傾斜角',min:15,max:45,step:1,u:'°'},{k:'m',n:'摩擦係數（靜、動相同）',min:0,max:.8,step:.05,u:'',f:v=>v.toFixed(2)}],task:[
  {t:'任務一：傾斜角 37°，讓木塊停在斜面上，不滑下來。',say:'最大靜摩擦力要比重力的分量大。',ok:s=>s.q===37&&s.m>.76,r:'係數要大於 $\\tan 37°=0.75$，才**停得住**。'},
  {t:'任務二：係數是 0.50，找出停得住的最大整數角度。',say:'正切值不可以超過 0.5。',ok:s=>Math.abs(s.m-.5)<.001&&s.q===26,r:'$\\tan 26°=0.49$，**26°** 還停得住，27° 就滑下來了。'}]},
 ck:{say:'上滑比較快停，下滑比較慢加速。',q:'木塊衝上斜面，又滑回原處。上滑和下滑，哪一段花的時間長？',o:['上滑','下滑','一樣長'],a:1,h:['上滑的加速度量值比較大，很快就停了。','','兩段的加速度不同。'],r:'距離相同，**下滑**的加速度小，花的時間比較長。'},
 draw({k,s}){const D=(q,m,o)=>{const p=10*sn(q),f=10*m*cn(q),hold=f>=p-1e-9,fs=o==='s'?Math.min(p,f):f,l=240,x=50,y=200,t=.55,P=[x+t*l*cn(q),y-t*l*sn(q)],C=[P[0]-18*sn(q),P[1]-18*cn(q)],u=[cn(q),-sn(q)],k=8,A=(b,L,c)=>arr(b[0],b[1],b[0]+u[0]*L,b[1]+u[1]*L,c),g=inc(x,y,l,q,t)+arcA(x,y,34,0,q)+T(x+48,y-6,q+'°','sm','start')+A([C[0]-u[0]*2,C[1]-u[1]*2],-p*k,'fc')+T(C[0]-u[0]*p*k-8,C[1]-u[1]*p*k-10,'重力的分量','sm','end')+(fs>.3?A([P[0]+(o==='u'?-1:1)*u[0]*25,P[1]+(o==='u'?-1:1)*u[1]*25],(o==='u'?-1:1)*fs*k,'f')+(o==='u'?T(P[0]-u[0]*30+8,P[1]-u[1]*30+26,'動摩擦力','cf','start'):T(P[0]+u[0]*36+12,P[1]+u[1]*36+22,o==='s'?'靜摩擦力':'動摩擦力','cf','start')):'');return fr(222,g,o==='s'?spn(['重力的分量（每公斤）',p.toFixed(1)+' N'],['最大靜摩擦力',f.toFixed(1)+' N'],['結果',hold?'停得住':'滑下來']):spn(['加速度的量值',(o==='u'?p+f:p-f).toFixed(1)+' m/s²']))};if(k==='try')return D(s.q,s.m,'s');if(k==='guess'||k==='check')return fr(210,inc(60,190,230,37)+T(k==='guess'?120:110,70,k==='guess'?'停住的瞬間':'衝上去，再滑下來','bd'));return D(37,.25,k)}},
{id:'d3a',sec:'d3',s:'摩擦力帶著走',title:'摩擦力也能讓物體加速',
 guess:{say:'貨車加速前進，車上的箱子跟著一起走，沒有滑動。',q:'箱子受到的摩擦力，朝哪個方向？',o:['向前','向後','沒有摩擦力'],a:0},
 cues:[
 {k:'tr',d:11,t:'箱子在水平方向，只碰到車斗。能讓它加速的，只有靜摩擦力，所以方向向前。',b:'摩擦力也可以是動力|H|靜摩擦力**向前**，帶著箱子加速。'},
 {k:'40',d:10,t:'A 疊在 B 上，拉 B。A 靠 B 給它的靜摩擦力加速。',b:'疊在一起的兩個物體|H|$$f_s=m_Aa$$'},
 {k:'40',d:10,t:'靜摩擦力有上限，所以 A 的加速度也有上限，等於靜摩擦係數乘以 g。',v:'靜摩擦力有上限，所以上面物體的加速度也有上限，等於靜摩擦係數乘以重力加速度。',b:'$$a_{\\text{max}}=μ_sg$$'},
 {k:'80',d:10,clr:1,t:'拉力太大，B 的加速度超過這個上限，A 就跟不上，相對於 B 往後滑。',b:'超過 $μ_sg$，A **跟不上**，往後滑。'}],
 tr:{init:{F:20,A:2},ctl:[{k:'F',n:'拉 B 的力 $F$',min:10,max:100,step:2,u:' N'},{k:'A',n:'A 的質量',min:2,max:6,step:.5,u:' kg'}],task:[
  {t:'任務一：A 是 4.0 kg、B 是 8.0 kg，$μ_s=0.50$。找出兩個一起前進的最大拉力。',say:'最大的加速度是 5，總質量 12 公斤。',ok:s=>s.A===4&&s.F===60,r:'$F=(4.0+8.0)\\times 5.0=60$ N。'},
  {t:'任務二：A 的質量不變，讓 A 跟不上 B。',say:'超過剛才的最大拉力。',ok:s=>s.A===4&&s.F>60,r:'A 的加速度降為 $0.40\\times 10=4.0$ m/s²，**B 比較快**。'}]},
 ck:{say:'先看 A，再看整體。',q:'A 是 2.0 kg，疊在 6.0 kg 的 B 上，B 放在光滑的地面，A、B 之間 $μ_s=0.40$。要一起前進，拉 B 的力最大是多少？',o:['8.0 N','24 N','32 N'],a:2,h:['這是 A 受到的最大靜摩擦力。','還要帶著 A 一起加速。',''],r:'$a_{\\text{max}}=4.0$ m/s²，$F=(2.0+6.0)\\times 4.0=32$ N。'},
 draw({k,dt,s}){const S=(tag,F,A,o=[0,1])=>lw('stack',tag,{F,A},dt,o);if(k==='try')return S('t'+s.F+','+s.A,s.F,s.A);if(k==='guess'||k==='tr')return fr(170,gnd(140)+rc_(60,96,170,12,WLL)+`<path d="M236 108v-52h40l24 28v24z" style="fill:#7fa6d9;stroke:#28517a;stroke-width:1.4"/>`+rc_(60,108,240,14,'fill:#5d667c')+[96,150,268].map(x=>`<circle cx="${x}" cy="128" r="13" style="fill:#4c5866;stroke:currentColor"/>`).join('')+bxx(110,48,56,48,'箱子')+(k==='tr'?FF(166,90,222,90)+T(166,34,'靜摩擦力（車斗給箱子）','cf')+AA(290,34,336,34):''));if(k==='check')return fr(150,gnd(120)+bxx(90,76,130,44,'B 6.0 kg')+bxx(112,38,86,38,'A 2.0 kg')+FF(220,98,300,98,'',0,0)+T(262,84,'拉力','cf'));return S(k,+k,4)}});
const GO={"a1a":[[[0,2]],[[0,3]]],"a1b":[[[0,60]],[[0,10]]],"a2a":[[[0,2]],[[0,0]]],"a2b":[[[0,1],[1,2]],[[1,0]]],"b1a":[[[1,4],[0,12]],[[1,2]]],"b1b":[[[2,1]],[[0,2],[1,8]]],"b2a":[[[0,1],[1,5]],[[0,0]]],"b3a":[[[0,50],[1,37]],[[1,0]]],"b3b":[[[0,2]],[[0,10]]],"b4a":[[[1,24],[2,4],[3,4]],[[2,2],[3,6]]],"b4b":[[[0,24],[1,5]],[[0,36]]],"b5a":[[[0,6]],[[0,2]]],"b5b":[[[2,30],[0,6]],[[1,2]]],"b5c":[[[1,1],[0,9]],[[0,1]]],"b6a":[[[0,2]],[[0,-5]]],"b6b":[[[0,9]],[[0,5]]],"c1a":[[[0,80],[1,40]],[[0,30],[1,90]]],"c1b":[[[0,1],[1,1]],[[0,2],[1,0]]],"c2a":[[[0,2]],[[0,0]]],"c2b":[[[1,2]],[[0,1],[1,0]]],"d1a":[[[0,90]],[[0,52]]],"d1b":[[[0,20]],[[1,4],[0,10]]],"d2a":[[[1,37],[2,0.75]],[[0,1]]],"d2b":[[[1,0.8]],[[1,0.5],[0,26]]],"d3a":[[[1,4],[0,60]],[[0,80]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'nt',book:'index.html',secs:{"a1":{"no":"一","t":"慣性","p":"5-1 牛頓第一運動定律","hue":0},"a2":{"no":"二","t":"牛頓第一運動定律","p":"5-1 牛頓第一運動定律","hue":0},"b1":{"no":"一","t":"力與加速度","p":"5-2 牛頓第二運動定律","hue":0},"b2":{"no":"二","t":"質量與重量","p":"5-2 牛頓第二運動定律","hue":0},"b3":{"no":"三","t":"用受力圖解題","p":"5-2 牛頓第二運動定律","hue":0},"b4":{"no":"四","t":"連在一起的物體","p":"5-2 牛頓第二運動定律","hue":0},"b5":{"no":"五","t":"滑輪與斜面","p":"5-2 牛頓第二運動定律","hue":0},"b6":{"no":"六","t":"視重","p":"5-2 牛頓第二運動定律","hue":0},"c1":{"no":"一","t":"作用力與反作用力","p":"5-3 牛頓第三運動定律","hue":0},"c2":{"no":"二","t":"和平衡力有什麼不同","p":"5-3 牛頓第三運動定律","hue":0},"d1":{"no":"一","t":"水平面上的摩擦力","p":"5-4 有摩擦力的運動","hue":0},"d2":{"no":"二","t":"斜面上的摩擦力","p":"5-4 有摩擦力的運動","hue":0},"d3":{"no":"三","t":"摩擦力帶著走","p":"5-4 有摩擦力的運動","hue":0}},lessons:LS});
