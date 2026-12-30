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
// 選修 V 第 3 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-at.js）
// 下面這一段和 sims-tq.js 開頭相同（sims-nt.js 裡的沒有放到外面）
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
const HB={E:'a',K:'v',U:'x',F:'f',v:'v'};
let CP=0;const clp=(g,vb)=>{if(!vb)return g;const [x,y,w,h]=vb.split(' '),id='gc'+(CP=(CP+1)%4000);return`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`};
const so=(key,s,pk=[],vb)=>{const r=SIMS[key].draw(s);return{svg:clp(r.svg,vb),vb:vb||`0 0 360 ${SIMS[key].h}`,out:pk.filter(i=>r.out[i]).map(i=>`<span>${tint(r.out[i][0].replace('<sub>g</sub>',''),HB)} <b>${String(r.out[i][1]).replace(/<svg[^]*?<\/svg>/g,'').trim()}</b></span>`).join(' ')}};
// 會自己動的圖：同一句話裡接著跑，換一句（tag 不同）就從頭開始
let LV={};const lv=(key,tag,init,dt,pk,vb)=>{if(LV.k!==key+tag){LV={k:key+tag,s:{...init}};if(init.go)SIMS[key].on('go',LV.s)}if(SIMS[key].step)SIMS[key].step(LV.s,Math.max(0,dt||0));return so(key,LV.s,pk,vb)};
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
const lw=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0}};Object.assign(LV.s,ov);SIMS[key].step(LV.s,Math.max(0,dt||0));return so(key,LV.s,pk,vb)};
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
// 要從某個初值開始跑的圖：init 只在換圖時放進去一次
const li=(key,tag,init,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{...init}};SIMS[key].step(LV.s,Math.max(0,dt||0));return so(key,LV.s,pk,vb)};
// 原子核的寫法：左上質量數、左下原子序
const nu=(x,y,A,Z,S,z=24,c='')=>{const w=S.length>1?z*.68:z*.42;return`<text x="${x}" y="${y}" text-anchor="middle" class="tx bd ${c}" style="font-size:${z}px">${S}</text><text x="${x-w}" y="${y-z*.55}" text-anchor="end" class="tx cv" style="font-size:${z*.6}px">${A}</text><text x="${x-w}" y="${y+z*.25}" text-anchor="end" class="tx ca" style="font-size:${z*.6}px">${Z}</text>`};
// 簡單的能階圖：N 是最高畫到第幾階
const LY=[0,168,92,58,38],lvs=(N,on=[],x=100,w=160)=>Array.from({length:N},(_,i)=>i+1).map(n=>ln_(x,LY[n],x+w,LY[n],`stroke:currentColor;stroke-width:${on.includes(n)?3.4:1.8}`)+T(x-10,LY[n]+5,'n='+n,'sm','end')).join('');
const orb=(x,y,r,a=40,R=9)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:currentColor;stroke-width:1.4;stroke-dasharray:4 5"/>`+cor(x,y,R)+el_(x+r*cn(a),y-r*sn(a),7);
// 3-1 原子結構的發現
const strp=(a,b,m1,m2,L1,L2,q='')=>T(20,20,a,'bd','start')+spec(20,28,320,46,m1,L1)+T(20,104,b,'bd','start')+(q?rc_(20,112,320,46,'fill:none;stroke:currentColor;stroke-width:1.6;stroke-dasharray:6 5')+T(180,142,q,'bd'):spec(20,112,320,46,m2,L2));
const foil=(back)=>rc_(8,58,40,26,'fill:#5d667c')+T(28,104,'放射源','sm')+rc_(214,20,5,104,'fill:#e0a800')+T(216,144,'金箔','sm')+alp(74,71,6)+A_(84,71,150,71,'dkl')+T(112,56,'α 粒子','sm')+(back?pa_('M150 71L208 71L130 26','stroke:#e8590c;stroke-width:2.4;stroke-dasharray:6 5')+hd(130,26,-.866,-.5,'#e8590c',6):'');
LS.push(
{id:'a1a',sec:'a1',s:'三種光譜',title:'氫氣燈管的光，分開以後是什麼樣子？',
 guess:{say:'白熾燈的光通過三稜鏡，會排成一整條彩色的光帶。換成高溫的氫氣燈管。',q:'會看到什麼？',o:['一樣是整條彩色光帶','只有幾條分開的亮線','什麼都沒有'],a:1},
 cues:[
 {k:'c',d:11,t:'把光依照波長排開，得到的圖案稱為光譜。熱的固體放出的光，各種顏色連在一起，是連續光譜。',b:'把光依照波長排開|H|熱的固體、液體、高密度氣體：**連續光譜**'},
 {k:'e',d:12,t:'高溫、低密度的氣體，只有幾條分開的亮線，稱為發射光譜。氣體很稀薄，每個原子各自放出自己的光。',b:'高溫、低密度的氣體：**發射光譜**（亮線）'},
 {k:'a',d:12,t:'白光通過低溫、低密度的氣體，某幾種波長被吸收，連續光譜上留下暗線，稱為吸收光譜。',b:'白光通過低溫的氣體：**吸收光譜**（暗線）'},
 {k:'e',d:12,clr:1,t:'亮線的位置只由元素決定，像原子的身分證。要整組亮線都對上，才能判斷有這種元素。',b:'不同的元素，亮線的位置不同|H|整組都對上，才能**確定元素**'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'光源',min:0,max:2,step:1,u:'',f:SC(['白熾燈','高溫的氫氣','白光通過低溫氫氣'])}],task:[
  {t:'任務一：讓光譜只剩下幾條亮線。',say:'要用高溫、低密度的氣體。',ok:s=>s.m===1,r:'高溫的氫氣放出**發射光譜**，只有幾條亮線。'},
  {t:'任務二：讓彩色光帶上出現暗線。',say:'讓白光先通過低溫的氣體。',ok:s=>s.m===2,r:'低溫的氫氣吸收了幾種波長，成為**吸收光譜**。'}]},
 ck:{say:'看看是不是整組亮線都對上。',q:'燈管的光譜裡，只有一條亮線和鈉相同。可以確定燈管裡有鈉嗎？',o:['可以，有一條就夠了','不可以，要整組都對上'],a:1,h:['別的元素可能剛好有波長相近的亮線。',''],r:'鈉的亮線要**全部**出現，才能判斷有鈉。'},
 draw({k,s}){if(k==='guess')return so('spt',{m:'c'});if(k==='check')return fr(172,strp('鈉的亮線','燈管的亮線','e','e',[589,569,498],[589,640,460]));return so('spt',{m:k==='try'?['c','e','a'][s.m]:k},[0])}},
{id:'a2a',sec:'a2',s:'暗線的位置',title:'暗線會出現在哪裡？',
 guess:{say:'上面是高溫氫氣的亮線。現在讓白光通過低溫的氫氣。',q:'暗線的位置和亮線比起來如何？',o:['位置相同','剛好在亮線的中間','完全沒有關係'],a:0},
 cues:[
 {k:'2',d:11,t:'低溫的氣體只吸收某幾種波長的光。同一種元素，暗線的位置和它的亮線相同。',b:'原子只拿走特定的波長|H|同一元素：暗線的位置 ＝ **亮線的位置**'},
 {k:'r',d:14,t:'原子吸收以後，很快會放出相同波長的光。但是再放出的光往四面八方，留在原方向的很少，所以看起來是暗線。',b:'再放出的光往**四面八方**，原方向變暗'},
 {k:'a',d:13,clr:1,t:'恆星內部放出連續光譜，光穿過外面較冷的大氣時，某些波長被吸收。所以恆星的光譜是吸收光譜。',b:'由星光知道星星的成分|H|恆星的大氣吸收了特定的波長'},
 {k:'a',d:13,t:'把暗線和實驗室量到的亮線比對，就知道恆星的大氣裡有哪些元素。氦就是先在太陽的光譜裡發現的。',b:'比對暗線和亮線，就知道**有哪些元素**'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'恆星',min:0,max:2,step:1,u:'',f:SC(['恆星甲','恆星乙','恆星丙'])}],task:[
  {t:'任務一：找出大氣裡有鈉和鈣的恆星。',say:'鈉和鈣的亮線，都要對到暗線。',ok:s=>s.m===1,r:'**恆星乙**的大氣裡有氫、鈉、鈣。'},
  {t:'任務二：找出大氣裡沒有氫的恆星。',say:'氫的亮線對不到暗線。',ok:s=>s.m===2,r:'**恆星丙**的大氣裡是氦和鈣，沒有氫的暗線。'}]},
 ck:{say:'想一想，光在哪裡被吸收。',q:'太陽光譜裡的暗線，是在哪裡形成的？',o:['太陽內部的高密度氣體','太陽外面較冷的大氣','分光用的三稜鏡'],a:1,h:['高密度的氣體放出連續光譜。','','三稜鏡只把光分開，不會產生暗線。'],r:'光穿過太陽外面**較冷、較稀薄的大氣**時，某些波長被吸收。'},
 draw({k,s}){if(k==='guess')return fr(172,strp('高溫氫氣的亮線','白光通過低溫氫氣','e','',HL,[],'暗線在哪裡？'));if(k==='2')return fr(172,strp('高溫氫氣的亮線','白光通過低溫氫氣','e','a',HL,HL));
 if(k==='r'){const x=190,y=84;let g=[-26,0,26].map(d=>pho(40,y+d,0,'#2f8fc0',34)+pho(92,y+d,0,'#2f8fc0',34)).join('')+B_(x,y,13,'dkf')+T(x,y+32,'','sm');for(let i=0;i<8;i++)g+=pho(x+42*cn(i*45),y-42*sn(i*45),-i*45*D2,'#2f8fc0',34);return fr(180,g+pho(300,y,0,'#2f8fc0',34)+T(60,150,'射入的光','sm')+T(x,170,'原子把光放向四面八方','sm')+T(306,118,'原方向變少','ca'))}
 if(k==='check')return fr(150,`<circle cx="90" cy="70" r="58" style="fill:#ffd43b;opacity:.35"/><circle cx="90" cy="70" r="44" style="fill:#f5a623"/>`+A_(156,70,262,70,'dkl')+`<path d="M272 98L300 38L328 98z" style="fill:light-dark(#cfe4f2,#33566e);stroke:#8a93a5;stroke-width:2"/>`+T(90,146,'太陽','sm')+T(300,120,'三稜鏡','sm')+T(206,58,'太陽光','sm'));
 return so('elem',{m:k==='try'?['a','b','c'][s.m]:k},k==='try'?[0]:[])}},
{id:'a3a',sec:'a3',s:'氫的四條亮線',title:'氫的亮線，排列有規律嗎？',
 guess:{say:'氫原子在可見光區有四條亮線。先看波長最長的兩條，左邊的波長比較短。',q:'再往短波長，亮線的間隔會怎麼樣？',o:['愈來愈近','保持一樣','愈來愈遠'],a:0},
 cues:[
 {k:'4',d:12,t:'四條亮線的波長是 656、486、434、410 奈米。愈往短波長，線靠得愈近。',b:'可見光裡的四條亮線|H|656、486、434、410 nm<br>愈往短波長：**愈靠近**'},
 {k:'1',d:13,t:'1884 年，中學教師巴耳末找到一條式子。n 用 3 代入，得到 656 奈米的紅線。',b:'$$\\frac{1}{λ}=R_H(\\frac{1}{2^2}-\\frac{1}{n^2})$$$n=3,4,5,\\cdots$'},
 {k:'1>4',d:10,t:'n 換成 4、5、6，就得到其他三條。一條式子全部對上。',b:'$R_H=1.097\\times 10^7\\text{ m}^{-1}$：**芮得柏常數**'},
 {k:'8',d:12,t:'n 愈大，線愈擠，最後擠到一個極限，稱為系限，是這個系的最短波長。算系限時，n 分之一的平方當成 0。',b:'$n\\to\\infty$：**系限**，波長最短'}],
 tr:{init:{j:1},ctl:[{k:'j',n:'改變 $n$',min:1,max:8,step:1,u:'',f:v=>'n＝'+(v+2)}],task:[
  {t:'任務一：找出 486 nm 的藍綠色亮線。',say:'把 n 加大一點，看波長。',ok:s=>s.j===2,r:'**$n=4$**，波長是 486 nm。'},
  {t:'任務二：讓亮線最靠近系限。',say:'n 要愈大愈好。',ok:s=>s.j===8,r:'$n$ 愈大，波長愈接近最短的 **365 nm**。'}]},
 ck:{say:'波長最長，波長的倒數就要最小。',q:'巴耳末系裡，波長最長的亮線，$n$ 是多少？',o:['3','6','無限大'],a:0,h:['','$n=6$ 是 410 nm，比較短。','$n$ 無限大是系限，波長最短。'],r:'**$n=3$** 時 $\\frac{1}{λ}$ 最小，波長最長，是 656 nm。'},
 draw({k,s,u}){if(k==='guess')return fr(120,spec(20,24,320,54,'e',[656,486])+T(20,102,'波長短','sm','start')+T(340,102,'波長長','sm','end'));if(k==='4')return fr(130,spec(20,24,320,54,'e',HL)+HL.map(l=>T(20+320*(l-390)/320+(l===410?-6:l===434?6:0),l===434?122:100,l,'sm')).join('')+T(340,122,'nm','sm','end'));if(k==='check')return fr(100,spec(20,24,320,54,'e',HL));const j=k==='try'?s.j:k.includes('>')?step5(u,1,4,1):+k;return so('hser',{m:'2',j},[0,1])}},
{id:'a3b',sec:'a3',s:'其他的譜線系',title:'把式子裡的 2 換掉，會得到什麼？',
 guess:{say:'巴耳末系的式子裡有一個 2 的平方。把 2 換成 1，算出來的波長會變短很多。',q:'這些光譜線落在哪裡？',o:['紅外光','可見光','紫外光'],a:2},
 cues:[
 {k:'2,1',d:10,t:'巴耳末系的式子裡是 2 的平方，亮線在可見光到近紫外光。',b:'換掉一個數字，就是另一組|H|$$\\frac{1}{λ}=R_H(\\frac{1}{m^2}-\\frac{1}{n^2})$$'},
 {k:'1,1',d:11,t:'把 2 換成 1，是來曼系，波長 91 到 122 奈米，都在紫外光。',b:'$m=1$：來曼系，**紫外光**<br>$m=2$：巴耳末系，**可見光、近紫外光**'},
 {k:'3,1',d:11,t:'換成 3，是帕申系，波長 820 到 1875 奈米，都在紅外光。',b:'$m=3$：帕申系，**紅外光**'},
 {k:'3,1',d:12,t:'這條式子非常準，可是當時沒有人知道為什麼。答案要等波耳的氫原子模型。',b:'由實驗湊出來的式子，還不知道**為什麼**'}],
 tr:{init:{m:2,j:3},ctl:[{k:'m',n:'譜線系',min:1,max:3,step:1,u:'',f:v=>['','來曼系','巴耳末系','帕申系'][v]},{k:'j',n:'$n$ 比 $m$ 大多少',min:1,max:8,step:1,u:''}],task:[
  {t:'任務一：找出來曼系裡波長最長的線。',say:'先選來曼系，再讓 n 最靠近 m。',ok:s=>s.m===1&&s.j===1,r:'$m=1$、**$n=2$**，波長大約 122 nm。'},
  {t:'任務二：找出帕申系裡 n＝5 的線。',say:'帕申系的 m 是 3。',ok:s=>s.m===3&&s.j===2,r:'$m=3$、$n=5$，波長大約 **1280 nm**，是紅外光。'}]},
 ck:{say:'算系限時，後面那一項當成 0。',q:'來曼系的系限，波長的倒數是多少？',o:['$R_H$','$\\frac{3}{4}R_H$','$\\frac{1}{4}R_H$'],a:0,h:['','這是 $n=2$ 的線，波長最長。','這是巴耳末系的系限。'],r:'$\\frac{1}{λ}=R_H(\\frac{1}{1^2}-0)=$ **$R_H$**，波長大約 91 nm。'},
 draw({k,s}){const S=(m,j,o=[0,1])=>so('hser',{m:m+'',j},o);if(k==='try')return S(s.m,s.j);if(k==='guess')return S(2,1,[]);if(k==='check'){let g=rc_(20,24,320,54,'fill:'+DK);for(let n=2;n<16;n++){const l=91.13/(1-1/n/n);g+=rc_(20+320*(l-86)/42,24,2.4,54,'fill:#a98bf0')}return fr(110,g+T(58,100,'系限','bd')+T(300,100,'波長長','sm'))}const[m,j]=k.split(',');return S(m,+j)}},
{id:'a4a',sec:'a4',s:'用 α 粒子去撞',title:'把粒子射向金箔，會怎麼樣？',
 guess:{say:'拉塞福請人用高速的 α 粒子，射向很薄的金箔。',q:'大部分的 α 粒子會怎麼樣？',o:['被金箔彈回來','幾乎直直通過','停在金箔裡'],a:1},
 cues:[
 {k:'u',d:12,t:'湯姆森認為，正電均勻分布在整個原子裡，電子像西瓜子鑲在裡面，稱為西瓜模型。',b:'湯姆森的模型|H|正電**均勻**分布，稱為西瓜模型'},
 {k:'30',d:11,t:'α 粒子是氦的原子核，帶正電，質量大約是電子的 7300 倍。拉塞福用它去撞金箔。',b:'<div class="qty"><div class="sym">$α$</div><div><p class="qn"><b>α 粒子</b><span>單位：質量約 6.6×10⁻²⁷ kg</span></p><p>氦的原子核，帶正電 $+2e$，由放射性元素高速射出。質量大約是電子的 7300 倍。</p></div></div>'},
 {k:'10>60',d:13,clr:1,t:'粒子前後行進方向的夾角，稱為散射角。絕大多數的粒子幾乎直直通過，散射角很小。',b:'預測和結果|H|絕大多數：**幾乎直直通過**'},
 {k:'60>150',d:14,t:'可是大約每 8000 個，就有 1 個散射角超過 90 度，被彈了回來。如果正電散得很開，不可能發生這種事。',b:'約 $\\frac{1}{8000}$：散射角超過 90°，**被彈回來**'}],
 tr:{init:{q:60},ctl:[{k:'q',n:'散射角 $θ$',min:10,max:150,step:5,u:'°'}],task:[
  {t:'任務一：把探測器移到數到最多粒子的地方。',say:'大部分的粒子幾乎直直通過。',ok:s=>s.q===10,r:'散射角**最小**的地方，數到的粒子最多。'},
  {t:'任務二：把探測器移到能數到彈回來的粒子的地方。',say:'散射角要超過 90 度。',ok:s=>s.q>90,r:'數量很少，但**不是零**。這就是最讓人意外的結果。'}]},
 ck:{say:'比較 α 粒子和電子的質量。',q:'原子裡的電子，為什麼擋不住 α 粒子？',o:['電子太輕','電子帶負電','電子太少'],a:0,h:['','帶負電只會互相吸引，和擋不擋得住無關。','金原子有 79 個電子，不算少。'],r:'$α$ 粒子的質量大約是電子的 7300 倍，**電子太輕**，擋不住。'},
 draw({k,s,u,dt}){if(k==='guess')return fr(156,foil());if(k==='u')return so('scat',{m:'u',b:20},[]);if(k==='check')return fr(130,alp(90,50,20)+T(90,96,'α 粒子','sm')+A_(116,50,176,50,'v')+el_(250,50,6)+T(250,96,'電子','sm'));const q=k==='try'?s.q:k.includes('>')?step5(u,...k.split('>').map(Number),10):+k;return la('ruth','r',{q},dt,[0,1])}},
{id:'a5a',sec:'a5',s:'正電集中在哪裡',title:'什麼樣的原子，能把 α 粒子彈回去？',
 guess:{say:'有極少數的 α 粒子被彈回來，其他的幾乎直直通過。',q:'原子裡的正電應該怎麼分布？',o:['均勻散在整個原子裡','集中在很小的地方','分布在原子的表面'],a:1},
 cues:[
 {k:'u,0',d:11,t:'如果正電散得很開，哪裡的排斥力都很弱，粒子怎麼瞄都不會大角度偏折。',b:'西瓜模型：**不會**大角度偏折'},
 {k:'n,0',d:12,t:'要彈回這麼快的粒子，必須有一團又重、又小、帶正電的東西。拉塞福把它稱為原子核。',b:'正電集中在很小的地方|H|又重、又小、帶正電：**原子核**'},
 {k:'n,80>12',d:13,t:'離原子核很遠的粒子，幾乎不偏折。愈靠近，排斥力愈大，彎得愈多，而且是向遠離原子核的方向彎。',b:'離原子核**愈近**：偏折**愈大**'},
 {k:'n,80',d:10,t:'絕大多數粒子幾乎直直通過，所以原子裡大部分是空的。',b:'絕大多數直直通過：原子**大部分是空的**'}],
 tr:{init:{m:0,b:40},ctl:[{k:'m',n:'模型',min:0,max:1,step:1,u:'',f:SC(['拉塞福模型','西瓜模型'])},{k:'b',n:'離中心多遠',min:0,max:80,step:4,u:'',f:v=>v?'偏 '+v:'正對中心'}],task:[
  {t:'任務一：用拉塞福模型，讓 α 粒子原路彈回。',say:'要正對著原子核射去。',ok:s=>s.m===0&&s.b===0,r:'**正對著原子核**射去，停下來以後原路彈回。'},
  {t:'任務二：換成西瓜模型，看看正對中心時會不會彈回。',say:'瞄準的位置不要改。',ok:s=>s.m===1&&s.b===0,r:'直直穿過去了。西瓜模型**不能解釋**彈回來的粒子。'}]},
 ck:{say:'原子核帶正電，α 粒子也帶正電。',q:'哪一顆 $α$ 粒子的偏折比較大？',o:['甲，離原子核比較近','乙，離原子核比較遠','兩顆一樣'],a:0,h:['','離得遠，排斥力小。','距離不同，排斥力就不同。'],r:'**離原子核愈近**，受到的排斥力愈大，偏折也愈大。'},
 draw({k,s,u}){if(k==='guess')return fr(156,foil(1));if(k==='check')return fr(160,cor(230,130,8)+T(262,135,'原子核','sm','start')+alp(40,100,7)+A_(52,100,130,100,'dkl')+T(40,84,'甲','bd')+alp(40,36,7)+A_(52,36,130,36,'dkl')+T(40,20,'乙','bd'));const[m,b]=k==='try'?['nu'[s.m],s.b]:k.split(',');return so('scat',{m,b:(b+'').includes('>')?step5(u,80,12,4):+b},[0])}},
{id:'a5b',sec:'a5',s:'原子核有多小',title:'把原子放大成操場，原子核有多大？',
 guess:{say:'想像把一個原子放大，變得像操場那麼大。',q:'原子核大約和什麼一樣大？',o:['一間教室','一顆籃球','一顆彈珠'],a:2},
 cues:[
 {k:'0',d:10,t:'這是整個原子，直徑大約 10 的負 10 次方公尺。原子核在正中央，小到畫不出來。',b:'原子核有多小|H|原子：約 $10^{-10}$ m'},
 {k:'1>4',d:12,t:'一次放大 10 倍。要放大一萬倍左右，才看得清楚原子核。它只有 10 的負 14 到負 15 次方公尺。',b:'原子核：約 $10^{-14}$ 到 $10^{-15}$ m<br>小了**一萬倍以上**'},
 {k:'5',d:10,t:'這麼小的地方，卻占了整個原子 99.9% 以上的質量。',b:'占了 **99.9% 以上**的質量'},
 {k:'p',d:13,clr:1,t:'1911 年，拉塞福提出行星模型：電子繞著原子核運行，靜電力就是需要的向心力。',b:'行星模型|H|電子繞著原子核運行<br>**靜電力**就是需要的向心力'}],
 tr:{init:{z:0},ctl:[{k:'z',n:'放大',min:0,max:5,step:1,u:'',f:v=>v?'10'+['','','²','³','⁴','⁵'][v]+' 倍':'整個原子'}],task:[
  {t:'任務一：放大到原子核占滿畫面的中間。',say:'一次加一格，注意裡面有多空。',ok:s=>s.z===4,r:'要放大 **$10^4$ 倍**。原子裡面真的非常空。'},
  {t:'任務二：放大到看得到一顆一顆的核子。',say:'再放大 10 倍。',ok:s=>s.z===5,r:'放大 **$10^5$ 倍**，看得到質子和中子。'}]},
 ck:{say:'電子的質量非常小。',q:'原子的質量，主要集中在哪裡？',o:['電子','原子核','平均分布在整個原子'],a:1,h:['電子的質量不到全部的 0.1%。','','這是西瓜模型的想法。'],r:'**原子核**占了 99.9% 以上的質量。'},
 draw({k,s,u}){if(k==='guess')return so('zoom',{z:0});if(k==='p'||k==='check')return fr(180,orb(180,90,70,40)+(k==='p'?A_(180+61*cn(40),90-61*sn(40),180+30*cn(40),90-30*sn(40),'f'):'')+(k==='p'?T(180,118,'原子核','sm')+T(268,44,'電子','sm')+T(222,82,'靜電力','cf','start'):''));return so('zoom',{z:k==='try'?s.z:k.includes('>')?step5(u,1,4,1):+k},[0])}},
{id:'a6a',sec:'a6',s:'行星模型的困難',title:'電子一直繞圈，會發生什麼事？',
 guess:{say:'電子繞圈有加速度。照當時的理論，加速的電荷會一直放出電磁波，把能量帶走。',q:'照這個理論，原子會怎麼樣？',o:['電子掉進原子核','電子愈飛愈遠','完全不變'],a:0},
 cues:[
 {k:'0',d:11,t:'電子繞圈，速度的方向一直改變，有加速度。照當時的理論，會放出電磁波，能量愈來愈少。',b:'困難一：原子應該會垮掉|H|加速的電荷會**放出電磁波**'},
 {k:'0>0.95',d:12,t:'能量愈來愈少，軌道愈來愈小，只要大約 10 的負 11 次方秒，電子就會掉進原子核。',b:'約 $10^{-11}$ 秒，電子就掉進原子核'},
 {k:'1',d:9,t:'可是真正的原子很穩定。這是第一個困難。',b:'真正的原子卻**很穩定**'},
 {k:'0.9',d:14,clr:1,t:'第二個困難：電子愈繞愈快，放出的光應該各種頻率都有，是連續光譜。實驗看到的卻是一條一條的線。',b:'困難二：光譜應該是連續的|H|理論：連續光譜<br>實驗：**一條一條的線**'}],
 tr:{init:{u:0},ctl:[{k:'u',n:'放出的能量',min:0,max:1,step:.05,u:'',f:v=>v===0?'還沒放出':v>=1?'電子掉進去了':'愈來愈多（'+Math.round(v*20)+' 格）'}],task:[
  {t:'任務一：讓軌道半徑剩下原來的一半以下。',say:'繼續放出能量，注意右邊的光譜。',ok:s=>s.u>=.875&&s.u<1,r:'軌道**變小**，繞行的頻率**變高**，光譜連成一片。'},
  {t:'任務二：看看最後會怎麼樣。',say:'一直放到底。',ok:s=>s.u>=1,r:'電子**掉進原子核**。真正的原子不會這樣，理論一定缺了什麼。'}]},
 ck:{say:'哪一件事和行星模型的預測不合？',q:'哪一件事，行星模型無法解釋？',o:['少數 α 粒子被彈回來','氫原子放出不連續的光譜','原子大部分是空的'],a:1,h:['這正是行星模型能解釋的。','','原子核很小，剛好可以解釋。'],r:'行星模型預測**連續光譜**，和實驗不合。'},
 draw({k,s,u,dt}){if(k==='guess'||k==='check')return fr(180,orb(180,90,70,40)+(k==='guess'?arcA(180,90,70,55,110,'stroke:var(--v);stroke-width:3')+hd(180+70*cn(112),90-70*sn(112),-cn(22),sn(22),'var(--v)',6):''));const q=k==='try'?s.u:k.includes('>')?step5(u,0,.95,.05):+k;return la('coll','c',{go:q>0,u:q},dt,[0,1])}});
// 3-2 波耳氫原子模型
const JR=[0,20,52,92],JY=[0,206,92,48];
const JP=(a,b)=>{const x=108,y=112;let g=[1,2,3].map(i=>ringd(x,y,JR[i],i===b)).join('')+cor(x,y,7)+[1,2,3].map(i=>lbW(x,y+JR[i]+(i===3?17:14),'n='+i,'sm')).join('')+el_(x+JR[b]*cn(35),y-JR[b]*sn(35),7);if(a!==b)g+=`<circle cx="${f1_(x+JR[a]*cn(35))}" cy="${f1_(y-JR[a]*sn(35))}" r="7" style="fill:none;stroke:currentColor;stroke-dasharray:3 3;stroke-width:1.6"/>`;
 g+=A_(236,226,236,20,'dkl')+T(236,14,'能量','ca')+[1,2,3].map(i=>lev(246,66,JY[i],['','E₁','E₂','E₃'][i],i===a||i===b)).join('');if(a!==b)g+=A_(279,JY[a],279,JY[b],'a');return fr(240,g+T(279,234,'能階','bd'),a===b?'沒有躍遷':a>b?spn(['放出光子，能量',`E${'₀₁₂₃'[a]} − E${'₀₁₂₃'[b]}`]):spn(['吸收光子，能量',`E${'₀₁₂₃'[b]} − E${'₀₁₂₃'[a]}`]))};
const FR=(n,E)=>{const Y=e=>40-e*12.4,e0=-13.6/n/n,e=e0+E,x=110,w=130;let g=rc_(x,12,w,28,'fill:var(--v);opacity:.18')+ln_(x,40,x+w,40,'stroke:var(--v);stroke-width:2')+T(x+w+8,45,'0，離開原子核','cv','start')+[1,2,3].map(i=>ln_(x,Y(-13.6/i/i),x+w,Y(-13.6/i/i),`stroke:currentColor;stroke-width:${i===n?3.4:1.6}`)+T(x-8,Y(-13.6/i/i)+(i===3?9:5),'n='+i,'sm','end')+T(x+w+8,Y(-13.6/i/i)+(i===3?10:5),sg(-13.6/i/i,2)+' eV',i===n?'ca':'sm','start')).join('');if(E>.3)g+=A_(x+65,Y(e0),x+65,Math.max(8,Y(e)),'a');g+=el_(x+65,Math.max(8,Y(e)),7);return{svg:g,vb:'0 0 360 226',out:spn(['給的能量',E.toFixed(1)+' eV'],[e>=-.01?'離開後的動能':'還差',Math.abs(e).toFixed(1)+' eV'])}};
const arA=(a,b,x)=>A_(x,LY[a],x,LY[b],'a');
LS.push(
{id:'b1a',sec:'b1',s:'兩個假設',title:'怎麼讓電子不掉進原子核？',
 guess:{say:'行星模型裡，電子會一直放出能量，最後掉進原子核。波耳提出新的規定。',q:'你猜，波耳規定了什麼？',o:['電子不帶電','電子只能在某些軌道上','電子可以停在任何地方不動'],a:1},
 cues:[
 {k:'L',d:13,t:'第一個假設：電子只能在某些軌道上運行，在這些軌道上不會放出電磁波，稱為穩定態。',b:'假設一：電子只能在特定的軌道上|H|這些軌道稱為**穩定態**，不放出電磁波'},
 {k:'L',d:13,t:'哪些軌道可以存在，由角動量決定。角動量是質量乘以速率再乘以半徑，只能是 2π 分之 h 的整數倍。',b:'$$L=mvr=n\\frac{h}{2\\pi}$$$n=1,2,3,\\cdots$：**主量子數**'},
 {k:'3,1',d:13,clr:1,t:'第二個假設：電子換軌道稱為躍遷。由高能階到低能階，放出一個光子，能量等於兩個能階的差。',b:'假設二：換軌道時，才吸收或放出光子|H|$$hf=E_{\\text{高}}-E_{\\text{低}}$$'},
 {k:'1,3',d:10,t:'反過來，由低能階到高能階，要吸收一個光子。',b:'高 → 低：**放出**光子<br>低 → 高：**吸收**光子'},
 {k:'3,1',d:13,clr:1,t:'電子最低只能到 n 等於 1，不會掉進原子核。能階是分開的，所以只放出某幾種顏色的光。',b:'兩個困難都解決了|H|最低只到 $n=1$：**原子穩定**<br>能階分開：**光譜不連續**'}],
 tr:{init:{a:2,b:2},ctl:[{k:'a',n:'起點的能階',min:1,max:3,step:1,u:'',f:v=>'n＝'+v},{k:'b',n:'終點的能階',min:1,max:3,step:1,u:'',f:v=>'n＝'+v}],task:[
  {t:'任務一：讓電子由 n＝2 躍遷，放出一個光子。',say:'終點的能階要比起點低。',ok:s=>s.a===2&&s.b===1,r:'由高能階到低能階，**放出**光子。'},
  {t:'任務二：讓原子吸收能量最大的光子。',say:'要由最低的能階，跳到最高的能階。',ok:s=>s.a===1&&s.b===3,r:'能階差最大，**吸收**的光子能量也最大。'}]},
 ck:{say:'光子的能量是 hf。',q:'氫原子放出的光，頻率由什麼決定？',o:['電子繞圈的頻率','兩個能階的能量差','起點能階的能量'],a:1,h:['這是行星模型的想法。','','只看一個能階不夠。'],r:'$hf=E_{\\text{高}}-E_{\\text{低}}$，由**兩個能階的差**決定。'},
 draw({k,s}){if(k==='guess')return fr(180,orb(180,90,70,40));if(k==='L'){const x=180,y=104;return fr(212,[1,2,3].map(i=>ringd(x,y,JR[i],1)).join('')+cor(x,y,7)+[1,2,3].map(i=>lbW(x,y+JR[i]+(i===3?14:14),'n='+i,'sm')).join('')+el_(x+52*cn(35),y-52*sn(35),7)+T(284,60,'只有這幾條','sm','start'))}
 if(k==='check'){const r=JP(3,1);return{...r,out:''}}const[a,b]=k==='try'?[s.a,s.b]:k.split(',').map(Number);return JP(a,b)}},
{id:'b2a',sec:'b2',s:'軌道有多大',title:'n 變成 2 倍，軌道變成幾倍大？',
 guess:{say:'這是氫原子最小的軌道，n 等於 1。現在讓 n 變成 2。',q:'軌道半徑變成幾倍？',o:['2 倍','4 倍','8 倍'],a:1},
 cues:[
 {k:'F',d:12,t:'原子核帶正電，電子帶負電。靜電力提供電子繞圈需要的向心力。',b:'兩個式子，解出兩個未知數|H|$$\\frac{ke^2}{r^2}=\\frac{mv^2}{r}$$'},
 {k:'F',d:13,t:'再加上波耳的條件，兩個式子一起解。算出來，半徑和 n 的平方成正比。',b:'$$mvr=\\frac{nh}{2\\pi}$$$$r_n=a_0n^2$$'},
 {k:'1',d:11,t:'n 等於 1 的半徑稱為波耳半徑，是 0.053 奈米。這就是原子的大小。',b:'波耳半徑：$a_0=0.053$ nm'},
 {k:'1>3',d:14,clr:1,t:'n 愈大，軌道愈大，電子愈慢，繞一圈的時間也愈長。先找出 n，其他的量都跟著 n 走。',b:'各個量和 n 的關係|H|半徑 $r\\propto n^2$<br>速率 $v\\propto\\frac{1}{n}$<br>週期 $T\\propto n^3$'}],
 tr:{init:{n:1},ctl:[{k:'n',n:'主量子數 $n$',min:1,max:5,step:1,u:''}],task:[
  {t:'任務一：讓軌道半徑變成最小軌道的 9 倍。',say:'n 的平方等於 9。',ok:s=>s.n===3,r:'**$n=3$**，$3^2=9$。速率變成 $\\frac{1}{3}$。'},
  {t:'任務二：讓繞一圈的時間變成 125 倍。',say:'n 的三次方等於 125。',ok:s=>s.n===5,r:'**$n=5$**，$5^3=125$。'}]},
 ck:{say:'先由速率找出 n。',q:'電子的速率是 $n=1$ 的 $\\frac{1}{4}$。軌道半徑是幾個 $a_0$？',o:['4 個','8 個','16 個'],a:2,h:['半徑和 $n$ 的平方成正比。','再算一次 $4^2$。',''],r:'$v\\propto\\frac{1}{n}$，所以 $n=4$，半徑是 $4^2a_0=$ **$16a_0$**。'},
 draw({k,s,u,dt}){if(k==='guess')return fr(130,orb(180,64,30,40)+T(180,120,'n=1','sm'));if(k==='check')return fr(150,orb(180,74,62,40));if(k==='F'){const x=180,y=94,a=35;return fr(190,ringd(x,y,74,1)+cor(x,y,10)+el_(x+74*cn(a),y-74*sn(a),8)+A_(x+64*cn(a),y-64*sn(a),x+32*cn(a),y-32*sn(a),'f')+T(222,92,'靜電力','cf','start')+T(x,y+30,'+e','sm')+T(258,48,'−e','sm','start'))}return la('orbn','o',{n:k==='try'?s.n:k.includes('>')?step5(u,1,3,1):+k},dt,[0,1,2])}},
{id:'b3a',sec:'b3',s:'動能、位能、總能量',title:'電子離原子核愈遠，能量怎麼變？',
 guess:{say:'讓電子由 n 等於 1 的軌道，換到比較遠的軌道。',q:'電子的動能會怎麼變？',o:['變大','變小','不變'],a:1},
 cues:[
 {k:'1',d:13,t:'把很遠的地方當成位能零點。電子的動能是正的，位能是負的，總能量也是負的。',b:'動能、位能、總能量|H|$$K=\\frac{ke^2}{2r}$$$$U=-\\frac{ke^2}{r}$$'},
 {k:'1',d:12,t:'三個能量的比永遠是 1 比負 2 比負 1，和衛星繞地球的結果一樣。',b:'$$K:U:E=1:(-2):(-1)$$'},
 {k:'1>5',d:13,clr:1,t:'n 變大，電子變慢，動能減少。位能增加得更多，所以總能量增加，愈來愈接近 0。',b:'代入半徑，得到能階|H|$$E_n=-\\frac{13.6}{n^2}\\text{ eV}$$'},
 {k:'2',d:13,t:'n 等於 1 稱為基態。n 等於 2 才是第一激發態，n 等於 3 是第二激發態，要多加 1。',b:'$n=1$：**基態**<br>$n=2$：**第一激發態**'}],
 tr:{init:{n:1},ctl:[{k:'n',n:'主量子數 $n$',min:1,max:5,step:1,u:''}],task:[
  {t:'任務一：讓原子在第一激發態。',say:'第幾激發態，要再加 1 才是 n。',ok:s=>s.n===2,r:'第一激發態是 **$n=2$**，總能量 −3.40 eV。'},
  {t:'任務二：讓電子的動能最小。',say:'電子離原子核愈遠，跑得愈慢。',ok:s=>s.n===5,r:'$n$ 愈大，動能**愈小**，總能量反而**愈大**。'}]},
 ck:{say:'第幾激發態的數字，要再加 1。',q:'第二激發態的總能量是多少？',o:['−3.40 eV','−1.51 eV','−0.85 eV'],a:1,h:['這是 $n=2$，第一激發態。','','這是 $n=4$，第三激發態。'],r:'第二激發態是 $n=3$，$-\\frac{13.6}{9}=$ **−1.51 eV**。'},
 draw({k,s,u}){if(k==='guess')return fr(190,ringd(180,92,30,1)+ringd(180,92,82,0)+cor(180,92,8)+el_(180+30*cn(35),92-30*sn(35),7)+T(180,140,'n=1','sm'));if(k==='check')return fr(190,lvs(4));return so('ekn',{n:k==='try'?s.n:k.includes('>')?step5(u,1,5,1):+k},[0,1,2])}},
{id:'b3b',sec:'b3',s:'游離能',title:'要多少能量，才能讓電子離開？',
 guess:{say:'基態的電子，總能量是負 13.6 電子伏特。電子要離開原子核，總能量至少要補到 0。',q:'電子在 n＝2 時，總能量是 −3.4 eV。至少要給它多少能量才會離開？',o:['3.4 eV','10.2 eV','13.6 eV'],a:0},
 cues:[
 {k:'1,0',d:11,t:'總能量是負的，表示電子被原子核束縛住，離不開。',b:'能量為什麼是負的|H|負的總能量：電子**被束縛住**'},
 {k:'1,0>13.6',d:12,t:'要讓電子離開，總能量至少要補到 0。需要的能量稱為游離能。基態氫原子是 13.6 電子伏特。',b:'補到 0 需要的能量：**游離能**<br>基態氫原子：**13.6 eV**'},
 {k:'2,0>3.4',d:10,t:'電子在 n 等於 2 時，已經比較高，只要再補 3.4 電子伏特就能離開。',b:'$n=2$：只要 3.4 eV'},
 {k:'1,15',d:10,t:'給的能量更多，多出來的就是電子離開以後的動能。',b:'多出來的能量：電子離開後的**動能**'}],
 tr:{init:{n:1,E:5},ctl:[{k:'n',n:'電子在哪個能階',min:1,max:3,step:1,u:'',f:v=>'n＝'+v},{k:'E',n:'給電子的能量',min:0,max:15,step:.2,u:' eV',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：讓基態的電子剛好離開。',say:'總能量要由負 13.6 補到 0。',ok:s=>s.n===1&&Math.abs(s.E-13.6)<.05,r:'基態氫原子的游離能是 **13.6 eV**。'},
  {t:'任務二：讓 n＝2 的電子剛好離開。',say:'n 等於 2 的總能量是負 3.4。',ok:s=>s.n===2&&Math.abs(s.E-3.4)<.05,r:'只要 **3.4 eV**。能階愈高，愈容易離開。'}]},
 ck:{say:'先補到 0，剩下的才是動能。',q:'給基態的電子 15.0 eV，電子離開以後的動能是多少？',o:['15.0 eV','1.4 eV','0'],a:1,h:['要先用掉 13.6 eV 才能離開。','','15.0 比 13.6 多。'],r:'$15.0-13.6=$ **1.4 eV**。'},
 draw({k,s,u}){if(k==='guess')return{...FR(2,0),out:''};if(k==='check')return{...FR(1,0),out:''};if(k==='try')return FR(s.n,s.E);const[n,e]=k.split(',');if(e.includes('>')){const E=+e.split('>')[1];return FR(+n,u>=99?E:E*Math.min(1,Math.max(0,(u-1)/4)))}return FR(+n,+e)}},
{id:'b4a',sec:'b4',s:'光子的波長',title:'哪一種躍遷，放出的光波長比較短？',
 guess:{say:'電子可以由 n 等於 3 跳到 2，也可以由 2 跳到 1。',q:'哪一個放出的光，波長比較短？',o:['3 到 2','2 到 1','兩個一樣'],a:1},
 cues:[
 {k:'3,2',d:12,t:'由 n 等於 3 跳到 2，能階差是 1.89 電子伏特。放出的光子是 656 奈米的紅光。',b:'由能階差算出波長|H|$$λ=\\frac{hc}{ΔE}=\\frac{1240}{ΔE}\\text{ nm}$$'},
 {k:'2,1',d:11,t:'由 2 跳到 1，能階差是 10.2 電子伏特，大得多。波長只有 122 奈米，是紫外光。',b:'能階差**愈大**：波長**愈短**'},
 {k:'5,2',d:10,t:'能階差用電子伏特代入，算出來的波長就是奈米。',b:'$ΔE$ 用 **eV**，$λ$ 就是 **nm**'},
 {k:'1,3',d:10,t:'往上跳時相反，要吸收一個能量剛好的光子。',b:'往下跳：放出光子<br>往上跳：吸收光子'}],
 tr:{init:{a:3,b:2},ctl:[{k:'a',n:'起點的能階',min:1,max:6,step:1,u:'',f:v=>'n＝'+v},{k:'b',n:'終點的能階',min:1,max:6,step:1,u:'',f:v=>'n＝'+v}],task:[
  {t:'任務一：放出 486 nm 的藍綠色光。',say:'終點還是 n 等於 2，換一個起點。',ok:s=>s.a===4&&s.b===2,r:'由 **$n=4$ 到 $n=2$**，能階差 2.55 eV。'},
  {t:'任務二：放出波長最短的光。',say:'能階差要最大。',ok:s=>s.a===6&&s.b===1,r:'由 **$n=6$ 到 $n=1$**，能階差最大，波長最短。'}]},
 ck:{say:'用 1240 除以能階差。',q:'能階差是 2.48 eV，放出的光波長是多少？',o:['500 nm','248 nm','3075 nm'],a:0,h:['','要用 1240 去除。','不是相乘，要相除。'],r:'$\\frac{1240}{2.48}=$ **500 nm**，是可見光。'},
 draw({k,s}){if(k==='guess')return fr(190,lvs(3)+arA(3,2,150)+arA(2,1,210));if(k==='check')return fr(130,ln_(100,30,260,30,WIR)+ln_(100,104,260,104,WIR)+A_(180,30,180,104,'a')+T(196,72,'2.48 eV','ca','start'));const[a,b]=k==='try'?[s.a,s.b]:k.split(',').map(Number);return so('trn',{a,b},[0,1])}},
{id:'b4b',sec:'b4',s:'最多有幾種光',title:'一大群原子在 n＝3，會放出幾種光？',
 guess:{say:'一大群氫原子都在 n 等於 3。它們可以直接跳到基態，也可以分兩次跳。',q:'最多會放出幾種光？',o:['2 種','3 種','6 種'],a:1},
 cues:[
 {k:'d',d:12,t:'由 3 到 1，可以一次跳到底，也可以先到 2 再到 1。放出的能量總和相同。',b:'一次跳到底，或分幾次跳|H|$$E_{31}=E_{32}+E_{21}$$'},
 {k:'d',d:13,t:'頻率和能量成正比，所以頻率也能相加。但是波長不能相加，要寫成倒數。',b:'$$f_{31}=f_{32}+f_{21}$$$$\\frac{1}{λ_{31}}=\\frac{1}{λ_{32}}+\\frac{1}{λ_{21}}$$'},
 {k:'4',d:13,clr:1,t:'任選兩個能階，就是一種光。一大群原子在 n 等於 4，最多有 6 種。',b:'最多有幾種光|H|一大群原子：$$\\frac{n(n-1)}{2}\\text{ 種}$$'},
 {k:'1',d:12,t:'如果只有一個原子，一次只走一條路。由 n 等於 4 一階一階往下，最多放出 3 個光子。',b:'只有**一個**原子，$n=4$：最多 3 個光子'}],
 tr:{init:{n:2},ctl:[{k:'n',n:'最高的能階 $n$',min:2,max:6,step:1,u:''}],task:[
  {t:'任務一：讓一大群原子最多放出 3 種光。',say:'數一數圖上的箭頭。',ok:s=>s.n===3,r:'**$n=3$**，$\\frac{3\\times 2}{2}=3$ 種。'},
  {t:'任務二：讓一大群原子最多放出 10 種光。',say:'n 乘以 n 減 1，要等於 20。',ok:s=>s.n===5,r:'**$n=5$**，$\\frac{5\\times 4}{2}=10$ 種。'}]},
 ck:{say:'只有一個原子，一次只走一條路。',q:'只有一個氫原子在 $n=3$，回到基態時最多放出幾個光子？',o:['1 個','2 個','3 個'],a:1,h:['也可以分兩次跳。','','三種光要有很多原子才看得到。'],r:'先到 $n=2$ 再到 $n=1$，最多 **2 個**光子。'},
 draw({k,s}){if(k==='guess')return fr(190,lvs(3)+[0,1,2,3].map(i=>el_(130+i*34,LY[3],6)).join(''));if(k==='check')return fr(190,lvs(3)+el_(180,LY[3],7));if(k==='d')return fr(200,lvs(3)+arA(3,1,140)+arA(3,2,214)+arA(2,1,214)+T(140,192,'一次','sm')+T(214,192,'分兩次','sm'));if(k==='1')return fr(200,lvs(4)+arA(4,3,150)+arA(3,2,180)+arA(2,1,210));return so('serl',{n:k==='try'?s.n:+k},[0])}},
{id:'b5a',sec:'b5',s:'光譜的規律',title:'氫原子光譜的規律，從哪裡來？',
 guess:{say:'圖上這些躍遷，終點都是 n 等於 2。',q:'放出的光屬於哪一個譜線系？',o:['來曼系','巴耳末系','帕申系'],a:1},
 cues:[
 {k:'3',d:13,t:'把能階的式子代入，得到的結果和巴耳末、芮得柏的經驗公式一模一樣。',b:'終點相同的，就是同一個譜線系|H|$$\\frac{1}{λ}=\\frac{13.6}{hc}(\\frac{1}{m^2}-\\frac{1}{n^2})$$'},
 {k:'6',d:13,t:'終點是 1，是來曼系。終點是 2，是巴耳末系。終點是 3，是帕申系。',b:'終點 $n=1$：**來曼系**<br>終點 $n=2$：**巴耳末系**<br>終點 $n=3$：**帕申系**'},
 {k:'6',d:11,t:'由實驗湊出來的芮得柏常數，現在可以算出來了。這是波耳理論最大的成功。',b:'芮得柏常數可以**算出來**'},
 {k:'ab',d:14,clr:1,t:'室溫的氫原子幾乎都在基態，只能由 n 等於 1 往上跳。所以低溫氫氣的吸收光譜，只有來曼系。',b:'為什麼吸收光譜的線比較少|H|低溫的氫都在**基態**<br>只吸收**來曼系**'}],
 tr:{init:{a:3,b:2},ctl:[{k:'a',n:'起點的能階',min:1,max:6,step:1,u:'',f:v=>'n＝'+v},{k:'b',n:'終點的能階',min:1,max:6,step:1,u:'',f:v=>'n＝'+v}],task:[
  {t:'任務一：放出一條帕申系的光。',say:'終點是 n 等於 3，起點要更高。',ok:s=>s.b===3&&s.a>3,r:'終點是 **$n=3$**，放出紅外光。'},
  {t:'任務二：放出來曼系裡波長最長的光。',say:'終點是 n 等於 1，能階差要最小。',ok:s=>s.a===2&&s.b===1,r:'由 **$n=2$ 到 $n=1$**，波長 122 nm，是紫外光。'}]},
 ck:{say:'室溫的氫原子，電子在哪一個能階？',q:'室溫的氫氣，吸收光譜會看到哪些暗線？',o:['只有來曼系','只有巴耳末系','三種都有'],a:0,h:['','要先有電子在 $n=2$，才能吸收巴耳末系。','電子幾乎都在基態。'],r:'電子都由基態往上跳，**只有來曼系**。'},
 draw({k,s}){if(k==='guess')return fr(190,lvs(4)+arA(3,2,140)+arA(4,2,190));if(k==='check')return fr(190,lvs(4)+[0,1,2,3].map(i=>el_(130+i*34,LY[1],6)).join(''));if(k==='ab')return fr(190,lvs(4)+[2,3,4].map((n,i)=>arA(1,n,140+i*40)).join(''));if(k==='try')return so('trn',{a:s.a,b:s.b},[1,2]);return so('serl',{n:+k},[1])}},
{id:'b6a',sec:'b6',s:'用光子激發',title:'能量稍微多一點的光子，會被吸收嗎？',
 guess:{say:'基態的氫原子跳到 n 等於 3，需要 12.09 電子伏特。用 12.5 電子伏特的光子去照。',q:'會發生什麼事？',o:['跳到 n＝3，多的能量留下來','光子不被吸收，直接通過','電子離開原子'],a:1},
 cues:[
 {k:'12.5',d:12,t:'光子不能分割，原子要就把整個光子吸收。12.5 沒有剛好的能階差，所以不吸收。',b:'光子：全拿，或全不拿|H|能量要**剛好等於**能階差'},
 {k:'10.2',d:10,t:'10.2 電子伏特剛好等於到 n 等於 2 的能階差，光子就被吸收了。',b:'10.2 eV：激發到 $n=2$'},
 {k:'14.6',d:13,t:'例外是能量超過 13.6。電子直接離開，多出來的變成電子的動能，任何能量都可以吸收。',b:'超過 13.6 eV：**游離**<br>多出來的是電子的動能'}],
 tr:{init:{E:11},ctl:[{k:'E',n:'光子的能量',min:9,max:15,step:.05,u:' eV',f:v=>v.toFixed(2)}],task:[
  {t:'任務一：讓原子激發到 n＝2。',say:'光子的能量要剛好等於能階差。',ok:s=>Math.abs(s.E-10.2)<.01,r:'要**剛好 10.2 eV**，多一點、少一點都不行。'},
  {t:'任務二：讓電子離開，動能是 1.0 eV。',say:'先用掉 13.6，再剩下 1.0。',ok:s=>Math.abs(s.E-14.6)<.01,r:'$13.6+1.0=$ **14.6 eV**。'}]},
 ck:{say:'先看有沒有超過 13.6。',q:'用 14.0 eV 的光子照射基態的氫原子，會怎麼樣？',o:['不吸收','游離，電子動能 0.4 eV','激發到很高的能階'],a:1,h:['超過游離能，任何能量都可以吸收。','','能量已經超過所有的能階。'],r:'$14.0-13.6=$ **0.4 eV**，是電子離開後的動能。'},
 draw({k,s}){if(k==='guess'||k==='check')return fr(200,lvs(3)+T(270,LY[3]+5,'12.09 eV','sm','start')+T(270,LY[2]+5,'10.2 eV','sm','start')+T(270,LY[1]+5,'基態','sm','start')+pho(40,LY[1],0,'#8f5bd6',34)+T(40,LY[1]+24,k==='guess'?'12.5 eV':'14.0 eV','ca')+(k==='check'?ln_(100,16,260,16,'stroke:var(--v);stroke-width:2')+T(270,21,'13.6 eV','cv','start'):''));return so('exg',{m:'p',E:k==='try'?s.E:+k},[0,1].slice(0,(k==='try'?s.E:+k)>=13.6?2:1))}},
{id:'b6b',sec:'b6',s:'用電子激發',title:'換成電子去撞，結果一樣嗎？',
 guess:{say:'剛才 12.5 電子伏特的光子不被吸收。改用動能 12.5 電子伏特的電子去撞。',q:'原子會不會被激發？',o:['不會，能量沒有剛好','會，電子帶著剩下的動能離開'],a:1},
 cues:[
 {k:'9',d:11,t:'電子撞擊原子時，可以只交出一部分動能。但是 9 電子伏特太小，連第一激發態都到不了。',b:'電子：可以只拿一部分|H|9 eV：小於 10.2，**不能激發**'},
 {k:'12.5',d:13,t:'12.5 就夠了。交出 10.2，剩下 2.3；或者交出 12.09，剩下 0.41。',b:'12.5 eV：可以到 $n=2$ 或 $n=3$<br>剩下 2.3 eV 或 0.41 eV'},
 {k:'12.5',d:11,t:'所以電子的動能，只要大於或等於能階差，就能激發原子。',b:'電子的動能 **$\\ge$ 能階差**，就能激發'},
 {k:'p12.5',d:10,t:'記得兩種方法的差別：光子要剛好，電子要夠大。',b:'光子：**剛好**<br>電子：**夠大**'}],
 tr:{init:{E:9.5},ctl:[{k:'E',n:'電子的動能',min:9,max:15,step:.05,u:' eV',f:v=>v.toFixed(2)}],task:[
  {t:'任務一：用最小的動能，讓原子激發到 n＝2。',say:'剛好等於能階差就可以。',ok:s=>Math.abs(s.E-10.2)<.01,r:'至少要 **10.2 eV**，撞完以後電子剩下 0。'},
  {t:'任務二：讓原子最高可以到 n＝4，但到不了 n＝5。',say:'動能要在 12.75 和 13.06 之間。',ok:s=>s.E>=12.749&&s.E<13.05,r:'動能 **12.75 eV 以上**就到得了 $n=4$，不必剛好。'}]},
 ck:{say:'用掉一部分，剩下的還是電子的動能。',q:'動能 11.0 eV 的電子，把基態的氫原子激發到 $n=2$。電子剩下多少動能？',o:['0.8 eV','0','10.2 eV'],a:0,h:['','電子不必把能量全部交出去。','這是交給原子的能量。'],r:'$11.0-10.2=$ **0.8 eV**。'},
 draw({k,s}){if(k==='guess'||k==='check')return fr(200,lvs(3)+T(270,LY[3]+5,'12.09 eV','sm','start')+T(270,LY[2]+5,'10.2 eV','sm','start')+T(270,LY[1]+5,'基態','sm','start')+el_(40,LY[1],8)+T(40,LY[1]+26,k==='guess'?'12.5 eV':'11.0 eV','ca'));return so('exg',{m:k[0]==='p'?'p':'e',E:k==='try'?s.E:+k.replace('p','')},[0])}},
{id:'b7a',sec:'b7',s:'只剩一個電子的離子',title:'氦離子的電子，比氫的難拿走嗎？',
 guess:{say:'氦離子只剩一個電子，原子核的電量是氫的 2 倍。',q:'基態的游離能是氫原子的幾倍？',o:['一樣','2 倍','4 倍'],a:2},
 cues:[
 {k:'1,1',d:11,t:'這是氫原子的基態，原子核帶一個正電，總能量負 13.6 電子伏特。',b:'只剩一個電子的離子|H|H：$E_1=-13.6$ eV'},
 {k:'2,1',d:13,t:'氦離子的原子核帶兩個正電，把電子拉得更近，軌道縮成一半。',b:'$$r_n=\\frac{a_0n^2}{Z}$$'},
 {k:'2,1',d:12,t:'能量和原子序 Z 的平方成正比，變成負 54.4 電子伏特，所以更難游離。',b:'$$E_n=-\\frac{13.6Z^2}{n^2}\\text{ eV}$$'},
 {k:'2,2',d:14,t:'小心，氦原子有兩個電子，電子之間會互相排斥，不能用這個式子。只剩一個電子的離子才行。',b:'只剩**一個電子**才能用'}],
 tr:{init:{Z:1,n:1},ctl:[{k:'Z',n:'原子序 $Z$',min:1,max:3,step:1,u:'',f:v=>v+['','（H）','（He⁺）','（Li²⁺）'][v]},{k:'n',n:'主量子數 $n$',min:1,max:3,step:1,u:''}],task:[
  {t:'任務一：找出最難游離的狀態。',say:'電量要最大，n 要最小。',ok:s=>s.Z===3&&s.n===1,r:'**Li²⁺ 的基態**，要 122.4 eV，是氫的 9 倍。'},
  {t:'任務二：找出 He⁺ 的哪個能階，能量和氫的基態相同。',say:'n 和 Z 相同時，分數就等於 1。',ok:s=>s.Z===2&&s.n===2,r:'He⁺ 的 **$n=2$**，$\\frac{Z^2}{n^2}=1$，也是 −13.6 eV。'}]},
 ck:{say:'數一數還剩幾個電子。',q:'哪一個可以用類氫離子的式子？',o:['He','Li⁺','Be³⁺'],a:2,h:['He 有兩個電子。','Li⁺ 還有兩個電子。',''],r:'**Be³⁺** 只剩一個電子。'},
 draw({k,s,dt}){if(k==='guess')return fr(170,orb(95,72,46,40)+T(95,142,'氫原子','sm')+T(95,162,'原子核 +e','sm')+orb(265,72,46,40)+T(265,142,'氦離子 He⁺','sm')+T(265,162,'原子核 +2e','sm'));if(k==='check')return fr(110,cor(180,50,16)+T(180,94,'只剩幾個電子？','sm'));const[Z,n]=k==='try'?[s.Z,s.n]:k.split(',').map(Number);return la('hyd','h',{Z,n},dt,[0,1])}},
{id:'b8a',sec:'b8',s:'繞一圈的物質波',title:'為什麼只有某些軌道可以存在？',
 guess:{say:'電子也是波。讓電子的物質波沿著軌道繞一圈，剛好放得下 3 個半的波長。',q:'這個波能不能穩定存在？',o:['可以','不行，頭尾接不上'],a:1},
 cues:[
 {k:'3.5',d:11,t:'繞一圈回來，頭尾接不上。繞愈多圈，波就互相抵消，不能存在。',b:'物質波要能頭尾相接|H|3.5 個波長：**接不上**'},
 {k:'3',d:11,t:'剛好 3 個波長，頭尾接上，形成駐波，可以一直存在。這就是 n 等於 3 的軌道。',b:'3 個波長：形成**駐波**，$n=3$'},
 {k:'3',d:13,t:'圓周要是波長的整數倍。把波長換成 h 除以 mv，就得到波耳的角動量條件。',b:'$$2\\pi r=nλ=n\\frac{h}{mv}$$$$mvr=n\\frac{h}{2\\pi}$$'},
 {k:'1>5',d:9,t:'原來 n 就是軌道上波長的個數。波耳說不出來的理由，由物質波說明了。',b:'$n$ 就是圓周上**波長的個數**'}],
 tr:{init:{n:2.5},ctl:[{k:'n',n:'圓周放得下幾個波長',min:1,max:6,step:.25,u:' 個'}],task:[
  {t:'任務一：讓波形成 n＝4 的駐波。',say:'圓周剛好放得下 4 個波長。',ok:s=>s.n===4,r:'剛好 **4 個波長**，頭尾接上，就是 $n=4$。'},
  {t:'任務二：讓波接不上。',say:'讓個數不是整數。',ok:s=>!Number.isInteger(s.n),r:'個數**不是整數**，頭尾接不上，這種軌道不能存在。'}]},
 ck:{say:'n 就是波長的個數。',q:'電子在第一激發態。軌道的圓周是幾個物質波波長？',o:['1 個','2 個','3 個'],a:1,h:['第一激發態不是 $n=1$。','','再想想第一激發態的 $n$。'],r:'第一激發態是 $n=2$，圓周是 **2 個**波長。'},
 draw({k,s,u,dt}){if(k==='guess')return fr(180,ringd(180,90,70,0)+cor(180,90,8)+T(180,126,'原子核','sm'));if(k==='check')return fr(180,orb(180,90,70,40));return la('swv','s',{n:k==='try'?s.n:k.includes('>')?step5(u,1,5,1):+k},dt,[0,1])}},
{id:'b8b',sec:'b8',s:'電子雲',title:'電子真的沿著圓形軌道跑嗎？',
 guess:{say:'後來的實驗和理論，對電子的位置有不同的說法。',q:'現在認為，電子在原子裡是什麼樣子？',o:['沿著固定的圓形軌道','沒有固定路線，只能說機率','停在原子核旁邊不動'],a:1},
 cues:[
 {k:'1,50',d:11,t:'後來的量子力學指出，物質波代表出現的機率。每一個點，是一次測量找到電子的位置。',b:'其實沒有軌道|H|物質波代表**出現的機率**'},
 {k:'1,50>1600',d:12,t:'測量很多次，點密的地方，就是電子常出現的地方。畫起來像一團雲，稱為電子雲。',b:'點愈密：機率愈大，稱為**電子雲**'},
 {k:'1,1600',d:11,t:'虛線是波耳模型的軌道。電子不是只在虛線上，附近各處都可能出現。',b:'電子**沒有**固定的軌道'},
 {k:'2,1600',d:14,t:'波耳模型裡，能階和躍遷的說法現在仍然正確，圓形軌道的說法已經被取代了。',b:'能階、躍遷：仍然**正確**<br>圓形軌道：**不正確**'}],
 tr:{init:{m:1,t:100},ctl:[{k:'m',n:'狀態',min:1,max:2,step:1,u:'',f:v=>v===1?'基態 n＝1':'n＝2'},{k:'t',n:'測量的次數',min:50,max:1600,step:50,u:' 次'}],task:[
  {t:'任務一：測量 1500 次以上，看出規律。',say:'次數愈多，點分布得愈清楚。',ok:s=>s.t>=1500,r:'點密的地方，電子**常出現**；點疏的地方，很少出現。'},
  {t:'任務二：看看 n＝2 的電子雲。',say:'換成 n 等於 2 的狀態。',ok:s=>s.m===2&&s.t>=1500,r:'電子雲**變大**，中間還有一圈幾乎找不到電子。'}]},
 ck:{say:'想一想，每個點是怎麼來的。',q:'電子雲圖上的每一個點，代表什麼？',o:['一顆電子','一次測量找到電子的位置','電子停留的地方'],a:1,h:['氫原子只有一顆電子。','','電子不會停在那裡。'],r:'每個點是**一次測量**找到電子的位置。'},
 draw({k,s,u}){if(k==='guess')return fr(180,cor(180,90,8)+T(180,126,'原子核','sm')+T(262,60,'電子？','sm'));if(k==='check')return so('cld',{m:'1',t:400});let[m,t]=k==='try'?[s.m,s.t]:k.split(',');if((t+'').includes('>'))t=step5(u,50,1600,50);return so('cld',{m:m+'',t:+t},[0])}});
// 3-3 原子核
const DEC=(a,b)=>{const A=238-4*a,Z=92-2*a+b,oa=A===206,oz=Z===82;return fr(176,nu(70,64,238,92,'U',34)+T(70,112,'鈾 238','sm')+A_(112,54,172,54,'dkl')+T(142,40,a+' 次 α','sm')+T(142,78,b+' 次 β','cv')+nu(238,64,A,Z,oa&&oz?'Pb':'?',34)+T(300,46,oa?'質量數對了':'要變成 206',oa?'cx':'sm','middle')+T(300,76,oz?'原子序對了':'要變成 82',oz?'cx':'sm','middle')+T(238,112,oa&&oz?'鉛 206':'現在','sm')+T(180,150,'目標：質量數 206，原子序 82','bd'),spn(['質量數','238 − 4×'+a+' ＝ '+A],['原子序','92 − 2×'+a+' ＋ '+b+' ＝ '+Z]))};
const FU=q=>{const x=180,y=76,d=100*(1-Math.min(1,q/.6)),m=q>=.6,e=Math.max(0,(q-.6)/.4);let g='';if(!m){g+=nucl(x-d/2-14,y,1,1,11)+nucl(x+d/2+14,y,1,2,11);if(d>12)g+=A_(x-d/2-42,y,x-d/2-42-(14+14*(1-d/100)),y,'f')+A_(x+d/2+46,y,x+d/2+46+(14+14*(1-d/100)),y,'f')+T(x,140,'都帶正電，互相排斥','cf')}else g+=`<circle cx="${x}" cy="${y}" r="${f1_(24+34*e)}" style="fill:#ffd43b;opacity:${f1_(.75-.6*e)}"/>`+nucl(x,y,2,2,11)+neut(x+34+70*e,y-10-40*e,11)+T(x,140,'合成氦，再放出一個中子','sm');return fr(156,g)};
const EMC=(n,m)=>{const E=9*m;return fr(180,(n?nucl(60,60,1,1,10)+nucl(110,60,1,2,10)+T(86,104,'輕的原子核合成','sm'):`<circle cx="70" cy="60" r="24" style="fill:#c0763a"/><circle cx="112" cy="60" r="20" style="fill:#5b8ab0"/>`+T(90,104,'重的原子核分裂','sm'))+A_(150,60,194,60,'dkl')+T(272,40,'放出的能量','ca')+bar(204,52,136*E/45,18,'var(--a)')+rc_(204,52,136,18,'fill:none;stroke:currentColor;stroke-width:1.2')+T(272,96,(E/10).toFixed(1)+'×10¹⁴ J','bd')+T(180,150,'減少的質量愈多，放出的能量愈多','sm'),spn(['減少的質量',m+' g'],['能量 E',(E/10).toFixed(1)+'×10¹⁴ J']))};
const dots=(f,x0=100,y0=20)=>{const R=rnd(9);let g='';for(let i=0;i<64;i++)g+=`<circle cx="${x0+(i%16)*11}" cy="${y0+(i/16|0)*13}" r="4.4" style="fill:${R()<f?POS:'#8a93a5'}"/>`;return g};
LS.push(
{id:'c1a',sec:'c1',s:'質子和中子',title:'碳 12 和碳 14，差在哪裡？',
 guess:{say:'碳 12 和碳 14 都是碳，化學性質也相同。',q:'它們的原子核哪裡不一樣？',o:['質子的數目','中子的數目','電子的數目'],a:1},
 cues:[
 {k:'6,6',d:11,t:'原子核由質子和中子組成。質子帶正電，中子不帶電，合稱核子。',b:'質子和中子|H|質子：帶 $+e$<br>中子：**不帶電**'},
 {k:'6,6',d:13,t:'左下角是原子序 Z，等於質子數，決定是哪一種元素。左上角是質量數 A，等於質子數加中子數。',b:'怎麼寫一個原子核|H|$$^{A}_{Z}\\text{X}$$$Z$：質子數<br>$A$：質子數 ＋ 中子數'},
 {k:'6,8',d:12,clr:1,t:'質子數一樣，中子多了 2 個，就成為碳 14。這兩種原子稱為同位素。',b:'同位素|H|**質子數相同、中子數不同**'},
 {k:'7,7',d:9,t:'如果改變質子數，就變成另一種元素。質子 7 個是氮。',b:'改變質子數：變成**別的元素**'}],
 tr:{init:{Z:6,N:6},ctl:[{k:'Z',n:'質子數 $Z$',min:1,max:8,step:1,u:''},{k:'N',n:'中子數',min:0,max:10,step:1,u:''}],task:[
  {t:'任務一：把碳 12 變成碳 14。',say:'還是碳，所以質子數不能改。',ok:s=>s.Z===6&&s.N===8,r:'中子由 6 個變成 **8 個**，質量數是 14。'},
  {t:'任務二：做出氦 4 的原子核。',say:'氦的原子序是 2，質量數是 4。',ok:s=>s.Z===2&&s.N===2,r:'**2 個質子、2 個中子**，這也就是 $α$ 粒子。'}]},
 ck:{say:'質量數減掉原子序，就是中子數。',q:'$^{235}_{92}\\text{U}$ 的原子核裡有幾個中子？',o:['92 個','143 個','235 個'],a:1,h:['92 是質子數。','','235 是全部的核子數。'],r:'$235-92=$ **143 個**。'},
 draw({k,s}){if(k==='guess')return fr(130,nu(110,76,12,6,'C',46)+nu(260,76,14,6,'C',46)+T(110,116,'碳 12','sm')+T(260,116,'碳 14','sm'));if(k==='check')return fr(110,nu(190,72,235,92,'U',50));const[Z,N]=k==='try'?[s.Z,s.N]:k.split(',').map(Number);return so('nuc',{Z,N},[0,1])}},
{id:'c2a',sec:'c2',s:'抓住核子的力',title:'質子互相排斥，原子核為什麼不散開？',
 guess:{say:'原子核裡的質子都帶正電，擠在很小的地方，會互相排斥。',q:'原子核為什麼不會散開？',o:['電子把它們包住','靠得很近時，有更強的吸引力','質子其實不會互相排斥'],a:1},
 cues:[
 {k:'1.5',d:12,t:'把核子抓在一起的力，稱為強核力。靠得夠近的時候，它比靜電力強大約一百倍。',b:'比靜電力更強的吸引力|H|**強核力**：比靜電力強約一百倍'},
 {k:'1>5',d:12,t:'可是它只在大約 10 的負 15 次方公尺的距離內有作用。再遠一點，就只剩下靜電力。',b:'作用範圍：約 $10^{-15}$ m'},
 {k:'1.5',d:11,t:'質子和質子、質子和中子、中子和中子之間，都有強核力。',b:'質子、中子之間**都有**強核力'},
 {k:'big',d:15,clr:1,t:'靜電力傳得很遠，每個質子都被所有的質子排斥。強核力只拉得到隔壁的核子。所以大的原子核，需要比較多的中子幫忙。',b:'為什麼大的原子核需要比較多中子|H|中子**不帶電**，只幫忙吸引'}],
 tr:{init:{d:2},ctl:[{k:'d',n:'兩個質子的距離',min:1,max:6,step:.25,u:'',f:v=>v.toFixed(2)+' ×10⁻¹⁵ m'}],task:[
  {t:'任務一：讓兩個質子變成互相排斥。',say:'把距離拉遠，強核力就很快變小。',ok:s=>s.d>=3.75,r:'距離超過大約 **$4\\times 10^{-15}$ m**，強核力幾乎沒有了。'},
  {t:'任務二：讓強核力最大。',say:'要靠得最近。',ok:s=>s.d===1,r:'靠得**最近**，強核力遠大於靜電力。'}]},
 ck:{say:'想一想，中子帶不帶電。',q:'很重的原子核，為什麼需要比較多的中子？',o:['中子有吸引力，又不會互相排斥','中子帶負電，抵消質子','中子比較輕'],a:0,h:['','中子不帶電。','中子還比質子重一點點。'],r:'中子**不帶電**，增加強核力，又不增加靜電的排斥。'},
 draw({k,s,u}){if(k==='guess')return fr(130,prot(150,58,22)+prot(210,58,22)+T(150,64,'+','bd')+T(210,64,'+','bd')+A_(124,58,84,58,'f')+A_(236,58,276,58,'f')+T(180,112,'靜電力（互相排斥）','cf'));if(k==='big'||k==='check')return fr(180,nucl(180,78,82,126,4.6)+T(180,170,'橘色：質子　灰色：中子','sm'));return so('nfc',{d:k==='try'?s.d:k.includes('>')?step5(u,1,5,.25):+k},[0,1])}},
{id:'c3a',sec:'c3',s:'用電場或磁場分開',title:'三種射線，怎麼分得開？',
 guess:{say:'放射源射出三種射線。通過電場時，一種偏左、一種偏右、一種直直前進。',q:'直直前進的那一種，有什麼特性？',o:['帶正電','帶負電','不帶電'],a:2},
 cues:[
 {k:'n',d:11,t:'不穩定的原子核會自己放出射線，稱為衰變。這種性質稱為放射性。',b:'不穩定的原子核放出射線：**衰變**'},
 {k:'e',d:13,t:'加上電場。α 射線是氦原子核，帶正電，偏向負極。β 射線是高速的電子，偏向正極。',b:'用電場或磁場分開|H|$α$：氦原子核，$+2e$<br>$β$：高速的電子，$-e$'},
 {k:'e',d:11,t:'γ 射線是波長極短的電磁波，不帶電，所以不偏折。',b:'$γ$：電磁波，**不帶電，不偏折**'},
 {k:'b',d:11,t:'換成磁場，α 和 β 的偏向還是相反，γ 還是直直前進。',b:'磁場中：$α$ 和 $β$ 的偏向**相反**'},
 {k:'e',d:11,t:'β 射線的電子來自原子核裡面，不是原子核外面原有的電子。',b:'$β$ 的電子來自**原子核裡面**'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'加上什麼',min:0,max:2,step:1,u:'',f:SC(['都不加','電場','磁場'])}],task:[
  {t:'任務一：讓 α 射線偏向負極。',say:'要有正極和負極。',ok:s=>s.m===1,r:'加上**電場**，$α$ 帶正電，偏向負極。'},
  {t:'任務二：不用電極，也讓三種射線分開。',say:'還有什麼能讓運動的電荷轉彎？',ok:s=>s.m===2,r:'加上**磁場**，運動的電荷受到磁力，也會偏折。'}]},
 ck:{say:'比較粒子的質量。',q:'$β$ 射線偏折得比 $α$ 射線明顯，主要是因為什麼？',o:['β 粒子的電量比較大','β 粒子的質量很小','β 粒子不帶電'],a:1,h:['$α$ 的電量是 $2e$，比較大。','','不帶電就不會偏折。'],r:'電子的質量大約是 $α$ 粒子的 $\\frac{1}{7300}$，**很輕，容易偏折**。'},
 draw({k,s,dt}){if(k==='guess')return fr(200,rc_(40,20,10,130,'fill:var(--a)')+rc_(310,20,10,130,'fill:#2b4a9b')+T(45,168,'正極','sm')+T(315,168,'負極','sm')+rc_(160,164,40,26,'fill:#5d667c')+T(208,184,'放射源','sm','start')+pa_('M180 160V24','stroke:currentColor;stroke-width:2.6')+pa_('M180 160Q182 90 214 26','stroke:currentColor;stroke-width:2.6')+pa_('M180 160Q170 90 78 44','stroke:currentColor;stroke-width:2.6')+hd(180,22,0,-1,'currentColor',6)+hd(216,22,.42,-.9,'currentColor',6)+hd(74,41,-.9,-.42,'currentColor',6));if(k==='check')return fr(110,alp(110,44,18)+T(110,92,'α 粒子','sm')+el_(250,44,5)+T(250,92,'β 粒子（電子）','sm'));return la('abg','g',{m:k==='try'?['n','e','b'][s.m]:k},dt,[0,1,2])}},
{id:'c3b',sec:'c3',s:'穿透能力',title:'一張紙，擋得住哪一種射線？',
 guess:{say:'α、β、γ 三種射線，都射向一張薄薄的紙。',q:'哪一種會被紙擋住？',o:['α 射線','β 射線','γ 射線'],a:0},
 cues:[
 {k:'p',d:10,t:'一張紙就能擋住 α 射線。人的皮膚也擋得住，但吃進身體就很危險。',b:'用不同的材料擋住|H|$α$：**一張紙**就擋住'},
 {k:'a',d:9,t:'β 射線要用幾毫米的鋁板才擋得住。',b:'$β$：幾毫米的**鋁板**'},
 {k:'l',d:10,t:'γ 射線的穿透能力最強，要厚的鉛板才能減弱，沒辦法完全擋住。',b:'$γ$：厚的**鉛板**才能減弱'},
 {k:'n',d:13,t:'穿透能力愈弱，在路上把愈多能量交給原子，讓原子游離的能力反而愈強。',b:'穿透能力：$γ$ > $β$ > $α$<br>游離能力：$α$ > $β$ > $γ$'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'擋板',min:0,max:3,step:1,u:'',f:SC(['沒有','一張紙','鋁板','鉛板'])}],task:[
  {t:'任務一：只擋住 α 射線，讓另外兩種通過。',say:'選最薄的那一種。',ok:s=>s.m===1,r:'**一張紙**就擋住 $α$ 射線。'},
  {t:'任務二：讓 γ 射線也減弱。',say:'要用又厚又重的材料。',ok:s=>s.m===3,r:'**鉛板**能減弱 $γ$ 射線，但沒辦法完全擋住。'}]},
 ck:{say:'游離能力和穿透能力的順序相反。',q:'哪一種射線讓原子游離的能力最強？',o:['α 射線','β 射線','γ 射線'],a:0,h:['','$β$ 在中間。','$γ$ 的穿透能力最強，游離能力最弱。'],r:'**$α$ 射線**在很短的距離內，就把能量交給碰到的原子。'},
 draw({k,s,dt}){if(k==='guess')return fr(190,rc_(8,16,30,160,'fill:#5d667c')+rc_(210,12,3,168,'fill:#c9b98f')+T(224,30,'紙','sm','start')+[['α',40],['β',96],['γ',152]].map(([n,y],i)=>A_(46,y,176,y,'dkl')+T(110,y-10,n,'bd')).join(''));return la('pen','p',{m:k==='try'?'npal'[s.m]:k==='check'?'n':k},dt,k==='check'?[]:[0])}},
{id:'c4a',sec:'c4',s:'三種衰變',title:'放出射線以後，原子核變成什麼？',
 guess:{say:'鈾 238 放出一個 α 粒子，也就是兩個質子和兩個中子。',q:'剩下的原子核，原子序怎麼變？',o:['減少 2','減少 4','不變'],a:0},
 cues:[
 {k:'1',d:13,t:'α 衰變放出一個氦原子核。質量數減 4，原子序減 2。鈾 238 變成釷 234。',b:'三種衰變|H|$$^{A}_{Z}\\text{X}\\to{}^{A-4}_{Z-2}\\text{Y}+{}^{4}_{2}\\text{He}$$'},
 {k:'2',d:14,t:'β 衰變時，核裡的一個中子變成質子，放出電子和反微中子。質量數不變，原子序加 1。',b:'$$^{A}_{Z}\\text{X}\\to{}^{A}_{Z+1}\\text{Y}+{}^{0}_{-1}\\text{e}+\\bar{ν}$$'},
 {k:'2',d:12,t:'γ 衰變時，原子核由激發態回到較低的能階，放出光子。質量數和原子序都不變。',b:'$γ$ 衰變：$A$ 和 $Z$ **都不變**'},
 {k:'2>14',d:14,clr:1,t:'鈾 238 經過一連串的衰變，最後變成穩定的鉛 206。橘色往左下的是 α，藍色往右的是 β。',b:'$α$：$A$ 減 4，$Z$ 減 2<br>$β$：$A$ 不變，$Z$ 加 1<br>$γ$：都不變'}],
 tr:{init:{t:0},ctl:[{k:'t',n:'經過幾次衰變',min:0,max:14,step:1,u:' 次'}],task:[
  {t:'任務一：讓鈾 238 剛好經過第一次 β 衰變。',say:'看哪一步的質量數沒有改變。',ok:s=>s.t===2,r:'第 2 次是 **$β$ 衰變**：質量數不變，原子序加 1。'},
  {t:'任務二：讓它變成穩定的鉛 206。',say:'一直走到最後。',ok:s=>s.t===14,r:'一共 **14 次**衰變：8 次 $α$、6 次 $β$。'}]},
 ck:{say:'一個中子變成了一個質子。',q:'$^{14}_{6}\\text{C}$ 發生 $β$ 衰變，變成什麼？',o:['$^{14}_{7}\\text{N}$','$^{14}_{5}\\text{B}$','$^{10}_{4}\\text{Be}$'],a:0,h:['','原子序是加 1，不是減 1。','這是 $α$ 衰變的結果。'],r:'質量數不變，原子序加 1，變成 **$^{14}_{7}\\text{N}$**。'},
 draw({k,s,u}){if(k==='guess')return fr(120,nu(70,72,238,92,'U',38)+A_(110,60,160,60,'dkl')+nu(212,72,'？','？','X',38)+T(256,68,'+','bd')+nu(314,72,4,2,'He',38));if(k==='check')return fr(110,nu(190,72,14,6,'C',50));return so('chain',{t:k==='try'?s.t:k.includes('>')?step5(u,2,14,1):+k},[0,1,2])}},
{id:'c4b',sec:'c4',s:'算出衰變幾次',title:'鈾 238 變成鉛 206，經過幾次衰變？',
 guess:{say:'鈾 238 的原子序是 92，鉛 206 的原子序是 82。每次 α 衰變，質量數減 4。',q:'一共經過幾次 α 衰變？',o:['5 次','6 次','8 次'],a:2},
 cues:[
 {k:'0,0',d:11,t:'只有 α 衰變會改變質量數，所以先用質量數求 α 的次數。',b:'算出衰變幾次|H|先用**質量數**求 $α$ 的次數'},
 {k:'0>8,0',d:11,t:'238 減 206 是 32，每次減 4，所以是 8 次 α 衰變。',b:'$\\frac{238-206}{4}=$ **8 次 $α$**'},
 {k:'8,0',d:10,t:'8 次 α 讓原子序減 16，變成 76。可是鉛是 82。',b:'$92-16=76$，還差 6'},
 {k:'8,0>6',d:10,t:'每次 β 衰變，原子序加 1，所以還要 6 次 β 衰變。',b:'再用**原子序**求 $β$ 的次數<br>$82-76=$ **6 次 $β$**'}],
 tr:{init:{a:2,b:2},ctl:[{k:'a',n:'$α$ 衰變',min:0,max:10,step:1,u:' 次'},{k:'b',n:'$β$ 衰變',min:0,max:10,step:1,u:' 次'}],task:[
  {t:'任務一：先讓質量數變成 206。',say:'只有 α 衰變會改變質量數。',ok:s=>s.a===8,r:'**8 次 $α$**，質量數減 32。'},
  {t:'任務二：再讓原子序變成 82。',say:'β 衰變一次，原子序加 1。',ok:s=>s.a===8&&s.b===6,r:'再加 **6 次 $β$**，就變成鉛 206。'}]},
 ck:{say:'先看質量數差多少。',q:'$^{232}_{90}\\text{Th}$ 變成 $^{208}_{82}\\text{Pb}$，經過幾次 $α$ 衰變？',o:['4 次','6 次','8 次'],a:1,h:['要用質量數來算。','','原子序差 8，但是 $β$ 衰變也會改變原子序。'],r:'$\\frac{232-208}{4}=$ **6 次**。原子序 $90-12=78$，還要 4 次 $β$。'},
 draw({k,s,u}){if(k==='guess')return fr(120,nu(90,72,238,92,'U',42)+A_(140,60,210,60,'dkl')+nu(284,72,206,82,'Pb',42));if(k==='check')return fr(120,nu(90,72,232,90,'Th',42)+A_(140,60,210,60,'dkl')+nu(284,72,208,82,'Pb',42));if(k==='try')return DEC(s.a,s.b);const[a,b]=k.split(',').map(v=>v.includes('>')?step5(u,...v.split('>').map(Number),1):+v);return DEC(a,b)}},
{id:'c5a',sec:'c5',s:'兩件事一定守恆',title:'核反應裡看不到的粒子，怎麼找出來？',
 guess:{say:'α 粒子撞擊氮，變成氧 17，再放出一個粒子 X。',q:'X 是什麼？',o:['質子','中子','電子'],a:0},
 cues:[
 {k:'0',d:13,t:'反應前後，左上角的質量數總和相同，左下角的電荷總和也相同。兩邊一減，X 就是質子。',b:'兩件事一定守恆|H|**質量數守恆**：左上角<br>**電荷守恆**：左下角'},
 {k:'1',d:11,t:'α 粒子撞擊鈹，剩下的質量數是 1、電荷是 0，就是中子。中子是這樣發現的。',b:'質量數 1、電荷 0：**中子**'},
 {k:'3',d:12,t:'鈾分裂時，質量數剩下 3，電荷剩下 0，所以是三個中子。',b:'質量數 3、電荷 0：**三個中子**'},
 {k:'0',d:12,clr:1,t:'小心，守恆的是質量數，不是質量。反應前後的質量會差一點點，變成了能量。',b:'守恆的是質量**數**，不是質量'}],
 tr:{init:{m:0},ctl:[{k:'m',n:'核反應',min:0,max:3,step:1,u:'',f:SC(['發現質子','發現中子','中子撞硼','鈾分裂'])}],task:[
  {t:'任務一：找出放出 α 粒子的反應。',say:'剩下的質量數要是 4，電荷要是 2。',ok:s=>s.m===2,r:'**中子撞硼**，剩下的質量數是 4、電荷是 2。'},
  {t:'任務二：找出一次放出三個中子的反應。',say:'剩下的電荷是 0。',ok:s=>s.m===3,r:'**鈾分裂**，放出的中子還能再引起別的分裂。'}]},
 ck:{say:'兩邊的質量數和電荷，分別相減。',q:'$^{4}_{2}\\text{He}+{}^{27}_{13}\\text{Al}\\to{}^{30}_{15}\\text{P}+\\text{X}$，X 是什麼？',o:['質子','中子','電子'],a:1,h:['電荷兩邊已經相同了。','','質量數還差 1，不是電子。'],r:'質量數 $4+27-30=1$，電荷 $2+13-15=0$，是**中子**。'},
 draw({k,s}){const R=(A,B,C)=>nu(46,70,...A,30)+T(80,66,'+','bd')+nu(130,70,...B,30)+A_(160,60,192,60,'dkl')+nu(238,70,...C,30)+T(272,66,'+','bd')+nu(326,70,'？','？','X',30);if(k==='guess')return fr(110,R([4,2,'He'],[14,7,'N'],[17,8,'O']));if(k==='check')return fr(110,R([4,2,'He'],[27,13,'Al'],[30,15,'P']));return so('eqb',{m:k==='try'?s.m:+k},[0,1,2])}},
{id:'c6a',sec:'c6',s:'剩下多少',title:'過了兩個半衰期，還剩多少？',
 guess:{say:'放射性原子核的數量，每過一個半衰期就剩下一半。',q:'過了兩個半衰期，剩下多少？',o:['全部衰變完了','剩下四分之一','剩下一半'],a:1},
 cues:[
 {k:'0>4',d:12,t:'數量剩下一半所需要的時間，稱為半衰期。這種原子核的半衰期是 4 天，4 天後剩下一半。',b:'<div class="qty"><div class="sym">$τ$</div><div><p class="qn"><b>半衰期</b><span>單位：s、天、年</span></p><p>一群放射性原子核，數量剩下**一半**所需要的時間。每一種原子核有自己固定的半衰期。有些課本把半衰期寫成 $T_{1/2}$。</p></div></div>'},
 {k:'4>8',d:11,t:'再過 4 天，剩下的又少一半，變成四分之一，不是全部衰變完。',b:'兩個半衰期：剩下 **$\\frac{1}{4}$**'},
 {k:'8>16',d:12,clr:1,t:'經過幾個半衰期，就乘上幾次二分之一。4 個半衰期，剩下十六分之一。',b:'每過一段時間，剩下一半|H|$$N=N_0(\\frac{1}{2})^{t/τ}$$'},
 {k:'16',d:14,t:'加熱、加壓、和其他元素化合，都不會改變半衰期。單一個原子核什麼時候衰變，沒有人能預測。',b:'不受外界影響|H|加熱、加壓都**不會改變**半衰期'}],
 tr:{init:{t:0,T:4},ctl:[{k:'t',n:'經過的時間',min:0,max:24,step:1,u:' 天'},{k:'T',n:'半衰期 $τ$',min:2,max:8,step:1,u:' 天'}],task:[
  {t:'任務一：半衰期 4 天，讓數量剩下大約四分之一。',say:'要經過兩個半衰期。',ok:s=>s.T===4&&s.t===8,r:'2 個半衰期是 **8 天**，剩下大約 $\\frac{1}{4}$。'},
  {t:'任務二：時間還是 8 天，改變半衰期，讓數量剩下大約一半。',say:'8 天要剛好是一個半衰期。',ok:s=>s.T===8&&s.t===8,r:'半衰期 **8 天**，8 天後剩下大約一半。'}]},
 ck:{say:'十六分之一，是幾個二分之一相乘？',q:'某元素 12 天後剩下 $\\frac{1}{16}$。半衰期是多少？',o:['3 天','4 天','6 天'],a:0,h:['','$\\frac{1}{16}$ 是 4 個半衰期，再除一次。','$\\frac{1}{4}$ 才是 2 個半衰期。'],r:'$\\frac{1}{16}=(\\frac{1}{2})^4$，$12\\div 4=$ **3 天**。'},
 draw({k,s,u}){if(k==='guess')return fr(110,dots(1)+T(180,98,'一開始','sm'));if(k==='check')return fr(110,dots(1/16)+T(180,98,'12 天後','sm'));if(k==='try')return so('half',{go:true,t:s.t,T:s.T},[1,2]);let t=+k;if(k.includes('>')){const[a,b]=k.split('>').map(Number);t=u>=99?b:a+(b-a)*Math.min(1,Math.max(0,(u-2)/6))}return so('half',{go:true,t,T:4},[1,2])}},
{id:'c7a',sec:'c7',s:'碳 14 的時鐘',title:'古代的木頭，怎麼知道有多久了？',
 guess:{say:'樹活著的時候，會和大氣交換碳，體內碳 14 和碳 12 的比值固定。樹死了以後，不再補充。',q:'死了以後，這個比值會怎麼變？',o:['愈來愈大','愈來愈小','不變'],a:1},
 cues:[
 {k:'1.2',d:13,t:'宇宙射線不斷製造碳 14，碳 14 又不斷衰變，兩者平衡。活著的生物，比值是 1.2 乘以 10 的負 12 次方。',b:'活著的時候，比值固定|H|比值：$1.2\\times 10^{-12}$'},
 {k:'1.2>0.6',d:13,t:'死亡以後，碳 12 不變，碳 14 愈來愈少。過了 5730 年，比值剩下一半。',b:'死了以後，時鐘開始走|H|碳 14 的半衰期：**5730 年**'},
 {k:'0.6>0.15',d:13,clr:1,t:'比值是原來的八分之一，就是經過 3 個半衰期，大約 17190 年。',b:'剩下 $\\frac{1}{8}=(\\frac{1}{2})^3$<br>$3\\times 5730=$ **17190 年**'},
 {k:'0.15',d:13,t:'碳 14 大約只能用到五萬年，再久就剩太少。岩石的年代，要用鈾 238 這類半衰期很長的原子核。',b:'碳 14：大約只能用到**五萬年**'}],
 tr:{init:{r:1.2},ctl:[{k:'r',n:'碳 14 和碳 12 的比值',min:.05,max:1.2,step:.05,u:'',f:v=>v.toFixed(2)+' ×10⁻¹²'}],task:[
  {t:'任務一：找出 5730 年前的樣品。',say:'剛好經過一個半衰期。',ok:s=>Math.abs(s.r-.6)<.01,r:'比值剩下一半，是 **$0.60\\times 10^{-12}$**。'},
  {t:'任務二：找出 11460 年前的樣品。',say:'5730 的兩倍，是兩個半衰期。',ok:s=>Math.abs(s.r-.3)<.01,r:'比值剩下 $\\frac{1}{4}$，是 **$0.30\\times 10^{-12}$**。'}]},
 ck:{say:'碳 14 大約只能用到五萬年。',q:'恐龍的化石大約有 6600 萬年以上。能不能用碳 14 測年代？',o:['可以','不行，碳 14 早就剩太少了','不行，恐龍的身體沒有碳'],a:1,h:['6600 萬年是一萬多個半衰期。','','生物的身體都有碳。'],r:'時間太久，碳 14 **幾乎沒有了**。要改用半衰期更長的原子核。'},
 draw({k,s,u}){if(k==='guess'||k==='check')return fr(140,k==='guess'?rc_(70,48,220,40,'fill:#a9743b;stroke:#6b4520;stroke-width:2;rx:18')+pa_('M96 60H262M104 74H250','stroke:#6b4520;stroke-width:1.6;opacity:.6')+`<ellipse cx="288" cy="68" rx="10" ry="20" style="fill:#e0b47a;stroke:#6b4520;stroke-width:2"/><ellipse cx="288" cy="68" rx="5" ry="10" style="fill:none;stroke:#6b4520;stroke-width:1.4"/>`+T(180,122,'古代的木頭','sm'):`<g style="fill:light-dark(#e9dfc7,#cbbf9f);stroke:#7a6a48;stroke-width:2">`+'<path d="M96 62a13 13 0 1 1 14 -14a13 13 0 0 1 10 12h120a13 13 0 0 1 10 -12a13 13 0 1 1 14 14a13 13 0 1 1 -14 16a13 13 0 0 1 -10 -8h-120a13 13 0 0 1 -10 8a13 13 0 1 1 -14 -16z"/></g>'+T(180,122,'恐龍的骨頭化石','sm'));let r=k==='try'?s.r:+k;if(k.includes('>')){const[a,b]=k.split('>').map(Number);r=step5(u,a,b,.05)}return so('dat',{r},[1,2])}},
{id:'c8a',sec:'c8',s:'核分裂',title:'一次分裂，怎麼引起更多次分裂？',
 guess:{say:'一個中子讓鈾核分裂，放出的中子又去撞別的鈾核。假設每次分裂，都引起下一代 2 次分裂。',q:'第 4 代有幾次分裂？',o:['4 次','6 次','8 次'],a:2},
 cues:[
 {k:'E',d:14,t:'核反應以後，質量減少一點點，變成很大的能量。減少 1 公克，就放出 9 乘以 10 的 13 次方焦耳。',b:'質量變成能量|H|$$E=mc^2$$$m$：**減少的質量**'},
 {k:'2',d:14,clr:1,t:'慢中子撞擊鈾 235，鈾核分成兩個中等的原子核，再放出 2 到 3 個中子，又去撞別的鈾核。這稱為連鎖反應。',b:'核分裂：大的變小|H|慢中子撞擊鈾 235<br>放出 2 到 3 個中子：**連鎖反應**'},
 {k:'3',d:11,t:'每次引起 3 次分裂，一代就變成 3 倍，很短的時間就放出巨大的能量。',b:'每一代變成好幾倍：很快失去控制'},
 {k:'1',d:12,t:'核電廠用控制棒吸收多餘的中子，讓每次分裂剛好引起一次分裂，反應就保持穩定。',b:'剛好引起一次：反應**穩定**'}],
 tr:{init:{k:2},ctl:[{k:'k',n:'引起下一次分裂的中子',min:1,max:3,step:1,u:' 個'}],task:[
  {t:'任務一：讓反應保持穩定，像核電廠一樣。',say:'每次分裂，剛好引起一次分裂。',ok:s=>s.k===1,r:'每一代都是 1 次，反應**穩定進行**。'},
  {t:'任務二：讓第 4 代有 27 次分裂。',say:'27 等於幾的三次方？',ok:s=>s.k===3,r:'每次引起 **3 次**，$1、3、9、27$。'}]},
 ck:{say:'要減少會引起分裂的中子。',q:'核電廠的控制棒，作用是什麼？',o:['吸收中子','放出中子','讓中子變快'],a:0,h:['','中子變多，反應會愈來愈快。','控制棒的工作是減少中子。'],r:'控制棒**吸收中子**，調整連鎖反應的快慢。'},
 draw({k,s,dt}){if(k==='guess'||k==='check')return fr(130,neut(60,58,6)+A_(72,58,128,58,'dkl')+T(62,86,'中子','sm')+`<circle cx="180" cy="58" r="30" style="fill:#7a9a4a;stroke:#fff;stroke-width:1.5"/><text x="180" y="64" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:17px">U</text>`+T(180,112,'鈾 235','sm')+(k==='check'?rc_(276,14,14,92,'fill:#4a5568')+T(283,124,'控制棒','sm'):''));if(k==='E')return EMC(0,1);const q=k==='try'?s.k:+k;return li('fis',k+q,{go:true,t:0,k:q},dt,[0,1])}},
{id:'c8b',sec:'c8',s:'核融合',title:'太陽的能量，從哪裡來？',
 guess:{say:'太陽已經發光大約 46 億年。',q:'太陽靠什麼發光？',o:['燃燒氫氣','很輕的原子核合成較重的','很重的原子核分裂'],a:1},
 cues:[
 {k:'0>0.5',d:13,t:'兩個很輕的原子核都帶正電，會互相排斥。要在幾千萬度以上的高溫，才快到能靠近。',b:'核融合：小的變大|H|要有**極高的溫度**，才能靠近'},
 {k:'0.5>1',d:11,t:'靠近到強核力抓得住的距離，就合成較重的原子核，放出能量。',b:'合成較重的原子核，**放出能量**'},
 {k:'1',d:14,t:'太陽裡，四個氫原子核經過幾個步驟，合成一個氦原子核。太陽每秒大約減少 40 億公斤的質量。',b:'太陽：四個氫原子核 → 一個氦原子核'},
 {k:'e',d:12,clr:1,t:'分裂和融合都會讓質量減少一點點，減少的質量變成能量。',b:'分裂：很**重**的原子核<br>融合：很**輕**的原子核<br>能量都是 $E=mc^2$'}],
 tr:{init:{n:0,m:1},ctl:[{k:'n',n:'核反應',min:0,max:1,step:1,u:'',f:SC(['核分裂','核融合'])},{k:'m',n:'減少的質量',min:1,max:5,step:1,u:' g'}],task:[
  {t:'任務一：讓核分裂放出 1.8×10¹⁴ J 的能量。',say:'減少 1 公克，是 0.9 乘以 10 的 14 次方焦耳。',ok:s=>s.n===0&&s.m===2,r:'減少 **2 g** 的質量。能量和減少的質量成正比。'},
  {t:'任務二：換成核融合，減少的質量不變，能量會不會一樣？',say:'只換核反應，質量不要動。',ok:s=>s.n===1&&s.m===2,r:'**一樣**。放出多少能量，只看減少多少質量。'}]},
 ck:{say:'兩個原子核都帶正電。',q:'核融合為什麼需要極高的溫度？',o:['這樣原子核才夠快，能克服排斥、互相靠近','這樣質量才會變多','這樣才能產生電子'],a:0,h:['','反應後質量是減少的。','融合不需要產生電子。'],r:'原子核都帶正電，要**跑得夠快**，才能克服靜電的排斥。'},
 draw({k,s,u}){if(k==='guess')return fr(150,`<circle cx="180" cy="70" r="62" style="fill:#ffd43b;opacity:.35"/><circle cx="180" cy="70" r="46" style="fill:#f5a623"/>`+T(180,146,'太陽','sm'));if(k==='check')return FU(0);if(k==='try')return EMC(s.n,s.m);if(k==='e')return EMC(1,1);let q=+k;if(k.includes('>')){const[a,b]=k.split('>').map(Number);q=u>=99?b:a+(b-a)*Math.min(1,Math.max(0,(u-1.5)/6))}return FU(q)}});
// 3-4 無所不在的守恆律
LS.push(
{id:'d1a',sec:'d1',s:'同時用兩個守恆',title:'一顆球撞上來，右邊會彈起幾顆？',
 guess:{say:'五顆相同的鋼球掛成一排。拉起左邊一顆，放手讓它撞上去。',q:'右邊會怎麼彈起？',o:['兩顆，速率各一半','一顆，速率相同','四顆一起彈起'],a:1},
 cues:[
 {k:'a',d:12,t:'先猜兩顆、速率各一半。動量守恆，可是動能只剩一半，所以不會發生。',b:'同時用兩個守恆，才能決定結果|H|兩顆、各 $0.5v$：動能**不守恆**'},
 {k:'b',d:11,t:'換成兩顆，速率各 0.71 倍。動能守恆了，動量卻變大，也不可能。',b:'兩顆、各 $0.71v$：動量**不守恆**'},
 {k:'c',d:11,t:'只有一顆球、以相同的速率彈起，兩個都守恆。這就是實際看到的結果。',b:'一顆、速率 $v$：**兩個都守恆**'},
 {k:'c',d:15,clr:1,t:'守恆律最好用的地方，是不必知道中間的細節。動量、角動量、電荷和能量守恆，由行星到原子核都成立。',b:'換了理論，守恆律還在|H|動量、角動量、電荷、能量<br>由行星到原子核**都成立**'}],
 tr:{init:{m:1},ctl:[{k:'m',n:'猜測',min:0,max:2,step:1,u:'',f:SC(['兩顆，各 0.5v','兩顆，各 0.71v','一顆，速率 v'])}],task:[
  {t:'任務一：找出動量守恆，動能卻不守恆的猜測。',say:'看下面兩組長條。',ok:s=>s.m===0,r:'**兩顆、各 $0.5v$**，動能只剩一半。'},
  {t:'任務二：找出兩個都守恆的猜測。',say:'兩組長條，撞之前和撞之後都要一樣長。',ok:s=>s.m===2,r:'**一顆、速率 $v$**，就是實際看到的結果。'}]},
 ck:{say:'比較質量數和電荷。',q:'鉀 40（$^{40}_{19}\\text{K}$）會變成氬 40（$^{40}_{18}\\text{Ar}$）。這是哪一種？',o:['$α$ 衰變','$β$ 衰變','兩種都不是'],a:2,h:['質量數沒有減 4。','$β$ 衰變的原子序是加 1。',''],r:'原子序**減 1**，兩種都不是。後來發現是原子核抓進一個內層的電子。'},
 draw({k,s,dt}){if(k==='guess')return so('crad',{m:'c',t:0,go:false},[],'0 0 360 146');if(k==='check')return fr(120,nu(90,72,40,19,'K',42)+A_(140,60,210,60,'dkl')+nu(284,72,40,18,'Ar',42));const m=k==='try'?'abc'[s.m]:k;return li('crad',k+m,{go:true,t:0,m},dt,[0,1])}},
{id:'d2a',sec:'d2',s:'不見的能量',title:'衰變以後，能量怎麼少了一些？',
 guess:{say:'β 衰變放出的能量是固定的。可是每次量到的電子動能，大多比較少，而且有大有小。',q:'少掉的能量到哪裡去了？',o:['能量真的不見了','被另一個看不到的粒子帶走','電子把它藏起來了'],a:1},
 cues:[
 {k:'1.16',d:12,t:'如果只放出一個電子，每個電子的動能應該都一樣，全部在紅線的位置。',b:'能量不見了？|H|只放出電子：動能應該**都一樣**'},
 {k:'0>1',d:12,t:'實驗卻發現，電子的動能由零到最大值都有，是連續分布。大部分的電子都少了一些能量。',b:'實驗：動能**連續分布**'},
 {k:'0.4',d:14,t:'波耳認為能量可能不守恆。包立相信能量守恆，他在 1930 年提出，有一個沒被看到的粒子帶走了能量。',b:'兩種想法|H|包立：另一個粒子帶走了能量'},
 {k:'0.4',d:14,clr:1,t:'這個粒子不帶電，質量極小，後來稱為微中子。直到 1956 年，實驗才真正偵測到它。',b:'**微中子**：不帶電，質量極小<br>1956 年才偵測到<br>能量守恆**沒有被推翻**'}],
 tr:{init:{e:.2},ctl:[{k:'e',n:'電子帶走的動能',min:0,max:1.16,step:.02,u:' MeV',f:v=>v.toFixed(2)}],task:[
  {t:'任務一：讓電子和反微中子平分能量。',say:'總共是 1.16，各拿一半。',ok:s=>Math.abs(s.e-.58)<.005,r:'各 **0.58 MeV**，加起來還是 1.16 MeV。'},
  {t:'任務二：讓反微中子拿走全部的能量。',say:'電子的動能要是零。',ok:s=>s.e===0,r:'電子拿 0，反微中子拿 **1.16 MeV**。總和**永遠相同**。'}]},
 ck:{say:'看看電荷是不是已經平衡了。',q:'$^{14}_{6}\\text{C}\\to{}^{14}_{7}\\text{N}+{}^{0}_{-1}\\text{e}+\\text{X}$。由電荷守恆，X 帶多少電？',o:['$+e$','$-e$','不帶電'],a:2,h:['先算右邊 $7-1$ 是多少。','先算右邊 $7-1$ 是多少。',''],r:'右邊 $7-1=6$，已經和左邊相同，X **不帶電**。'},
 draw({k,s,u}){if(k==='guess')return fr(130,nucl(120,58,7,7,8)+T(120,112,'原子核','sm')+el_(200,58,8)+A_(214,58,280,58,'v')+T(240,90,'電子','sm'));if(k==='check')return fr(110,nu(50,68,14,6,'C',32)+A_(82,58,118,58,'dkl')+nu(166,68,14,7,'N',32)+T(200,64,'+','bd')+nu(246,68,0,'−1','e',32)+T(280,64,'+','bd')+nu(326,68,'','','X',32));let e=k==='try'?s.e:+k;if(k.includes('>'))e=step5(u,0,1,.04);return so('bspec',{e},[0,1])}},
{id:'d3a',sec:'d3',s:'碎片的速率和動能',title:'原子核放出 α 粒子，自己會動嗎？',
 guess:{say:'一個靜止的原子核，向右放出一個 α 粒子。',q:'剩下的原子核會怎麼樣？',o:['停在原地','慢慢向左退','跟著向右走'],a:1},
 cues:[
 {k:'208',d:13,t:'原本靜止，總動量是零。分開以後，兩塊的動量大小相同、方向相反，所以剩下的原子核向後退。',b:'靜止的原子核分成兩塊|H|$$m_αv_α=Mv$$'},
 {k:'208',d:12,t:'速率和質量成反比。質量數 4 和 208，差 52 倍，α 粒子的速率就是 52 倍。',b:'速率和質量成**反比**<br>$v_α:v=52:1$'},
 {k:'208',d:13,clr:1,t:'動量相同時，動能也和質量成反比。α 粒子輕很多，幾乎帶走全部的動能。',b:'$$\\frac{K_α}{K}=\\frac{M}{m_α}$$$α$ 粒子帶走**大部分**的動能'},
 {k:'208',d:13,t:'衰變以後的總動能比原來大，因為有一部分質量變成了能量。動量守恆，動能不守恆。',b:'動量守恆，**動能不守恆**<br>把質量算進去，能量才守恆'}],
 tr:{init:{M:208},ctl:[{k:'M',n:'剩下的原子核的質量數',min:4,max:236,step:4,u:''}],task:[
  {t:'任務一：讓 α 粒子的速率是另一塊的 50 倍。',say:'質量數也要差 50 倍。',ok:s=>s.M===200,r:'質量數 **200**，$200\\div 4=50$。'},
  {t:'任務二：讓兩塊平分動能。',say:'兩塊要一樣重。',ok:s=>s.M===4,r:'質量數**都是 4**，速率和動能都一樣。'}]},
 ck:{say:'動量大小相同，再比質量。',q:'靜止的原子核放出 $α$ 粒子以後，哪一塊的動能比較大？',o:['$α$ 粒子','剩下的原子核','一樣大'],a:0,h:['','它重得多，跑得很慢。','一樣大的是動量。'],r:'動量相同，**質量小的動能大**，所以是 $α$ 粒子。'},
 draw({k,s,dt}){if(k==='guess'||k==='check')return fr(120,`<circle cx="160" cy="54" r="26" style="fill:#7a9a4a;stroke:#fff;stroke-width:1.5"/>`+alp(210,54,9)+(k==='guess'?A_(224,54,286,54,'v'):'')+T(150,104,'剩下的原子核','sm')+T(k==='guess'?250:232,k==='guess'?84:84,'α 粒子','sm'));return la('rec','r',{M:k==='try'?s.M:+k},dt,[0,1])}});
const GO={"a1a":[[[0,1]],[[0,2]]],"a2a":[[[0,1]],[[0,2]]],"a3a":[[[0,2]],[[0,8]]],"a3b":[[[0,1],[1,1]],[[0,3],[1,2]]],"a4a":[[[0,10]],[[0,120]]],"a5a":[[[1,0]],[[0,1]]],"a5b":[[[0,4]],[[0,5]]],"a6a":[[[0,0.9]],[[0,1]]],"b1a":[[[1,1]],[[0,1],[1,3]]],"b2a":[[[0,3]],[[0,5]]],"b3a":[[[0,2]],[[0,5]]],"b3b":[[[1,13.6]],[[0,2],[1,3.4]]],"b4a":[[[0,4]],[[0,6],[1,1]]],"b4b":[[[0,3]],[[0,5]]],"b5a":[[[0,4],[1,3]],[[1,1],[0,2]]],"b6a":[[[0,10.2]],[[0,14.6]]],"b6b":[[[0,10.2]],[[0,12.9]]],"b7a":[[[0,3]],[[0,2],[1,2]]],"b8a":[[[0,4]],[[0,4.5]]],"b8b":[[[1,1600]],[[0,2]]],"c1a":[[[1,8]],[[0,2],[1,2]]],"c2a":[[[0,5]],[[0,1]]],"c3a":[[[0,1]],[[0,2]]],"c3b":[[[0,1]],[[0,3]]],"c4a":[[[0,2]],[[0,14]]],"c4b":[[[0,8]],[[1,6]]],"c5a":[[[0,2]],[[0,3]]],"c6a":[[[0,8]],[[1,8]]],"c7a":[[[0,0.6]],[[0,0.3]]],"c8a":[[[0,1]],[[0,3]]],"c8b":[[[1,2]],[[0,1]]],"d1a":[[[0,0]],[[0,2]]],"d2a":[[[0,0.58]],[[0,0]]],"d3a":[[[0,200]],[[0,4]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'at',book:'index.html',secs:{"a1":{"no":"一","t":"光譜的種類","p":"3-1 原子光譜與拉塞福原子模型","hue":0},"a2":{"no":"二","t":"吸收光譜","p":"3-1 原子光譜與拉塞福原子模型","hue":0},"a3":{"no":"三","t":"氫原子光譜","p":"3-1 原子光譜與拉塞福原子模型","hue":0},"a4":{"no":"四","t":"α 粒子散射實驗","p":"3-1 原子光譜與拉塞福原子模型","hue":0},"a5":{"no":"五","t":"原子核的發現","p":"3-1 原子光譜與拉塞福原子模型","hue":0},"a6":{"no":"六","t":"行星模型的困難","p":"3-1 原子光譜與拉塞福原子模型","hue":0},"b1":{"no":"一","t":"波耳的兩個假設","p":"3-2 波耳氫原子模型","hue":0},"b2":{"no":"二","t":"軌道半徑與速率","p":"3-2 波耳氫原子模型","hue":0},"b3":{"no":"三","t":"氫原子的能階","p":"3-2 波耳氫原子模型","hue":0},"b4":{"no":"四","t":"躍遷與光子","p":"3-2 波耳氫原子模型","hue":0},"b5":{"no":"五","t":"解釋氫原子光譜","p":"3-2 波耳氫原子模型","hue":0},"b6":{"no":"六","t":"光子激發與電子激發","p":"3-2 波耳氫原子模型","hue":0},"b7":{"no":"七","t":"類氫離子","p":"3-2 波耳氫原子模型","hue":0},"b8":{"no":"八","t":"駐波與電子雲","p":"3-2 波耳氫原子模型","hue":0},"c1":{"no":"一","t":"原子核的組成","p":"3-3 原子核","hue":0},"c2":{"no":"二","t":"核力","p":"3-3 原子核","hue":0},"c3":{"no":"三","t":"三種射線","p":"3-3 原子核","hue":0},"c4":{"no":"四","t":"原子核的衰變","p":"3-3 原子核","hue":0},"c5":{"no":"五","t":"核反應式的平衡","p":"3-3 原子核","hue":0},"c6":{"no":"六","t":"半衰期","p":"3-3 原子核","hue":0},"c7":{"no":"七","t":"用放射性測年代","p":"3-3 原子核","hue":0},"c8":{"no":"八","t":"核分裂與核融合","p":"3-3 原子核","hue":0},"d1":{"no":"一","t":"四個守恆律","p":"3-4 無所不在的守恆律","hue":0},"d2":{"no":"二","t":"微中子的發現","p":"3-4 無所不在的守恆律","hue":0},"d3":{"no":"三","t":"衰變後的速率與動能","p":"3-4 無所不在的守恆律","hue":0}},lessons:LS});
