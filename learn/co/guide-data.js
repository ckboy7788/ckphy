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
// 選修 II 第 4 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-co.js）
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
const HB={K:'v',v:'v',p:'x',U:'x',E:'r',F:'f',g:'a',x:'x',h:'x'};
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
// 第 4 章：動量（綠）、速度（藍）的箭頭；會自己動的圖從頭開始
const PP=(x1,y1,x2,y2,l='{p}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'x')+(l?lab(x2+lx,y2+ly,l,'x',an):'');
const VV=(x1,y1,x2,y2,l='{v}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'v')+(l?lab(x2+lx,y2+ly,l,'v',an):'');
const la=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0,ph:PI*1.5}};Object.assign(LV.s,ov);if(SIMS[key].step)SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
const bl=(x,y,r=11,c='#d9604a',t='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${c};stroke:currentColor;stroke-width:1.3"/>`+(t?`<text x="${(+x).toFixed(1)}" y="${(+y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:13px">${t}</text>`:'');
const ice=(y,h=30)=>`<rect x="0" y="${y}" width="360" height="${h}" class="sky"/>`+ln1(0,y,360,y,1.4);
const NS=' N·s',KG=' kg·m/s';
// 4-1 碰撞前後的守恆定律、4-2 一維彈性碰撞
LS.push(
{id:'a1a',sec:'a1',s:'質心不受影響',title:'撞了以後，什麼沒有改變？',
 guess:{say:'兩輛車在光滑的水平面上相撞。',q:'碰撞前後，哪一個量一定不變？',o:['每輛車的速度','每輛車的動量','兩輛車的總動量'],a:2},
 cues:[
 {k:'2,5,1,-2',d:10,t:'兩個物體在很短的時間內，以很大的力互相作用，就稱為碰撞。',b:'什麼是碰撞|H|時間**極短**，力**很大**'},
 {k:'2,5,1,-2',d:10,t:'互相施加的撞擊力是內力，只會把動量從一個傳給另一個，總動量不變。',b:'內力不會改變總動量|H|$$m_1v_1+m_2v_2=m_1v_1\'+m_2v_2\'$$'},
 {k:'2,5,1,-2',d:10,t:'看橘色三角形，它是質心。碰撞前、碰撞中、碰撞後，都用一樣的速度前進。',b:'質心照原來的速度前進|H|$$v_C=\\frac{m_1v_1+m_2v_2}{m_1+m_2}$$'},
 {k:'2,5,1,-2',d:9,clr:1,t:'撞擊力一樣大，質量小的那一輛，速度改變得比較多。',b:'撞擊力**一樣大**<br>質量小的，速度變化**比較大**'}],
 tr:{init:{m1:2,v1:5,m2:1,v2:-1},ctl:[{k:'m1',n:'甲的質量 $m_1$',min:1,max:4,step:1,u:' kg'},{k:'v1',n:'甲的速度 $v_1$',min:1,max:6,step:1,u:' m/s'},{k:'m2',n:'乙的質量 $m_2$',min:1,max:4,step:1,u:' kg'},{k:'v2',n:'乙的速度 $v_2$',min:-4,max:0,step:1,u:'',f:v=>sgn(v)+' m/s'}],task:[
  {t:'任務一：讓質心停在原地不動。',say:'總動量要是零。',ok:s=>s.m1*s.v1+s.m2*s.v2===0,r:'兩車的動量**大小相等、方向相反**，質心就不動。'},
  {t:'任務二：乙原來靜止，讓質心速度是 +4.0 m/s。',say:'甲要比較重，或是比較快。',ok:s=>s.v2===0&&Math.abs(s.m1*s.v1/(s.m1+s.m2)-4)<.01,r:'碰撞後，質心**還是** 4.0 m/s。'}]},
 ck:{say:'撞擊力是一對作用力與反作用力。',q:'大卡車和小車相撞。哪一個量，兩輛車的大小相同？',o:['速度的變化量','動量的變化量','動能的變化量'],a:1,h:['質量小的，速度變得比較多。','','動能沒有這個規律。'],r:'力一樣大、時間也一樣，所以**動量變化量**的大小相同。'},
 draw({k,s,dt}){const S=(a,b,c,d,o=[0,1])=>la('hit',k+[a,b,c,d],{m1:a,v1:b,m2:c,v2:d,e:'1'},dt,o);if(k==='try')return S(s.m1,s.v1,s.m2,s.v2);const D=(a,b,A,B,v=1)=>fr(140,gnd(110)+cart(50,110,a,a*.4+10,'b1',A)+cart(300-b,110,b,b*.4+10,'b2',B)+VV(56+a,60,56+a+46,60,'')+(v?VV(294-b,60,294-b-46,60,''):''));if(k==='guess')return D(60,60,'甲','乙');if(k==='check')return D(100,44,'卡車','小車');return S(...k.split(',').map(Number))}},
{id:'a2a',sec:'a2',s:'碰撞的種類',title:'動量守恆，動能也一定相等嗎？',
 guess:{say:'兩輛車相撞，總動量守恆。',q:'總動能也一定和原來相等嗎？',o:['一定相等','不一定，可能變少'],a:1},
 cues:[
 {k:'x',d:10,t:'三組車子開始的條件完全一樣，總動量也都一樣，碰撞後的結果卻不同。',b:'總動量都是 **12**'+KG},
 {k:'x',d:9,t:'總動能前後相等，稱為彈性碰撞。',b:'用動能來分類|H|總動能相等：**彈性碰撞**'},
 {k:'x',d:9,t:'總動能變少，稱為非彈性碰撞。變少的部分，變成熱、聲音和形變。',b:'總動能變少：**非彈性碰撞**'},
 {k:'x',d:9,t:'兩輛車黏在一起，動能減少得最多，稱為完全非彈性碰撞。',b:'合為一體、減少最多：**完全非彈性碰撞**'}],
 tr:{init:{a:3},ctl:[{k:'a',n:'碰撞後甲的速度',min:1,max:4,step:.5,u:'',f:v=>v.toFixed(1)+' m/s'}],task:[
  {t:'任務一：甲 2.0 kg、6.0 m/s，撞上靜止的乙 1.0 kg。讓它變成彈性碰撞。',say:'總動能要等於原來的 36 焦耳。',ok:s=>s.a===2,r:'甲 2.0、乙 8.0 m/s，總動能 $4+32=36$ J。'},
  {t:'任務二：讓總動能減少最多。',say:'兩輛車的速度會變成一樣。',ok:s=>s.a===4,r:'兩車都是 4.0 m/s，**合為一體**，還剩 24 J。'}]},
 ck:{say:'總動能有可能變多嗎？',q:'上面的甲車撞乙車，如果有人說「撞後甲 1.0 m/s、乙 10 m/s，總動量還是 12」，這可能嗎？',o:['可能，動量有守恆','不可能，動能變多了'],a:1,h:['再算一次總動能。',''],r:'總動能 $1+50=51$ J，比原來的 36 J 還多，沒有額外的能量就**不可能**。'},
 draw({k,s,dt}){const D=(a,q=1)=>{const b=12-2*a,K=a*a+b*b/2;return gnd(96)+cart(70,96,60,30,'b1','甲')+cart(200,96,40,26,'b2','乙')+va(100,42,a,8)+va(220,42,b,8)+(q?T(16,140,'原來 36 J','sm','start')+hb(90,128,36*4.6,14,'#8b949e',.5)+T(16,168,'後來','sm','start')+hb(90,156,K*4.6,14,'v',.65)+T(96+K*4.6,169,+K.toFixed(1)+' J','bd','start'):'')};if(k==='try'){const b=12-2*s.a,K=s.a*s.a+b*b/2;return fr(184,D(s.a),spn(['總動量','12'+KG],['這是',K>36.01?'不可能發生':K>35.9?'彈性碰撞':s.a===4?'完全非彈性碰撞':'非彈性碰撞']))}if(k==='guess')return fr(130,gnd(96)+cart(60,96,60,30,'b1','甲')+cart(220,96,40,26,'b2','乙')+VV(126,60,180,60,''));if(k==='check')return fr(130,D(1,0));return la('types',k,{},dt,[])}},
{id:'a3a',sec:'a3',s:'最接近的瞬間',title:'兩車最接近時，誰比較快？',
 guess:{say:'後面的甲車追撞前面的乙車，中間有緩衝墊。',q:'緩衝墊壓得最扁的那一瞬間，兩車的速度怎麼樣？',o:['甲比較快','兩車一樣快','兩車都停下來'],a:1},
 cues:[
 {k:'.3',d:10,t:'開始接觸以後，甲減速、乙加速。只要甲還比乙快，就會壓得更緊。',b:'用速度和時間的關係圖來看|H|甲比乙快：**愈來愈近**'},
 {k:'.4',d:10,t:'兩車速度相同的時候，距離最近。這時的速度，剛好就是質心速度。',b:'最接近時，速度就是質心速度|H|速度相同：**最接近**<br>$$v_{\\text{共同}}=v_C$$'},
 {k:'.4',d:9,t:'這個時候總動能最小。少掉的部分，暫時存在形變裡。',b:'總動能**最小**'},
 {k:'.7',d:10,clr:1,t:'形變完全恢復，動能就全部還回來，這是彈性碰撞。如果只恢復一部分，就是非彈性碰撞。',b:'形變完全恢復：**彈性碰撞**'}],
 tr:{init:{t:.1},ctl:[{k:'t',n:'時間 $t$',min:0,max:.8,step:.02,u:'',f:v=>v.toFixed(2)+' s'}],task:[
  {t:'任務一：找出兩車最接近的時刻。',say:'看兩條速度線的交點。',ok:s=>Math.abs(s.t-.4)<.011,r:'兩條線**相交**，速度都是 2.0 m/s，總動能最小。'},
  {t:'任務二：找出兩車剛好分開以後的時刻。',say:'緩衝墊恢復原狀，速度不再改變。',ok:s=>s.t>=.6,r:'0.60 s 以後，總動能恢復成 18 J，是**彈性碰撞**。'}]},
 ck:{say:'共同速度就是質心速度。',q:'2.0 kg 的甲車以 6.0 m/s 追撞靜止的 4.0 kg 乙車。最接近的瞬間，速度是多少？',o:['0','2.0 m/s','3.0 m/s'],a:1,h:['總動量不是零，不會同時停下來。','','兩車質量不同，不是一半。'],r:'$\\frac{2.0×6.0}{2.0+4.0}=2.0$ m/s。'},
 draw({k,s}){const S=(t,o=[0,1,2])=>so('vt',{t},o);if(k==='try')return S(s.t);const D=(z,A,B)=>fr(140,gnd(110)+cart(70,110,70,34,'b1',A)+cart(220,110,70,34,'b2',B)+rc_(140,72,z,30,'fill:#f2b84b;opacity:.7;stroke:#8a5a2b')+(k==='check'?T(105,56,'2.0 kg','bd')+T(255,56,'4.0 kg','bd'):VV(76,52,136,52,'')+VV(226,52,256,52,'')));if(k==='guess'||k==='check')return D(24,'甲','乙');return S(+k)}},
{id:'b1a',sec:'b1',s:'彈性碰撞公式',title:'靠近多快，分開就多快？',
 guess:{say:'兩輛車發生彈性碰撞。撞前以每秒 9 公尺互相靠近。',q:'撞後以多快的速率分開？',o:['每秒 9 公尺','比 9 小','要看質量'],a:0},
 cues:[
 {k:'2,4,1,-5',d:10,t:'彈性碰撞要同時滿足兩個條件，動量守恆，總動能也相等。',b:'兩個條件，解兩個速度|H|動量守恆＋總動能相等'},
 {k:'2,4,1,-5',d:10,t:'把兩個式子相除，得到一個很簡單的結果。靠近的速率，等於分開的速率。',b:'接近速率等於分離速率|H|$$v_1-v_2=v_2\'-v_1\'$$'},
 {k:'2,4,1,-5',d:11,t:'碰撞後的速度，可以用質心速度來記。兩倍的質心速度，減掉原來的速度。',b:'碰撞後的速度|H|$$v\'=2v_C-v$$'},
 {k:'2,4,1,-5',d:12,clr:1,t:'這裡質心速度是 1。甲是 2 減 4，等於負 2。乙是 2 加 5，等於 7。分開的速率是 9，和靠近的一樣。',b:'甲：$2×1-4=-2$<br>乙：$2×1-(-5)=7$<br>分離速率 $7-(-2)=9$'}],
 tr:{init:{m1:3,v1:3,m2:1,v2:-2},ctl:[{k:'m1',n:'甲的質量 $m_1$',min:1,max:5,step:1,u:' kg'},{k:'v1',n:'甲的速度 $v_1$',min:2,max:6,step:1,u:' m/s'},{k:'m2',n:'乙的質量 $m_2$',min:1,max:5,step:1,u:' kg'},{k:'v2',n:'乙的速度 $v_2$',min:-5,max:1,step:1,u:'',f:v=>sgn(v)+' m/s'}],task:[
  {t:'任務一：讓分離速率是 8.0 m/s。',say:'只要看靠近的速率。',ok:s=>s.v1-s.v2===8,r:'接近速率是 8，分離速率就是 8，**和質量無關**。'},
  {t:'任務二：乙原來靜止，讓甲碰撞後停下來。',say:'兩輛車的質量要怎麼配？',ok:s=>s.v2===0&&s.m1===s.m2,r:'**質量相等**時，甲停下來，乙帶走全部的速度。'}]},
 ck:{say:'先求質心速度。',q:'甲球 3.0 m/s，質心速度是 1.0 m/s，發生彈性碰撞。甲球碰撞後的速度是多少？',o:['−1.0 m/s','1.0 m/s','2.0 m/s'],a:0,h:['','這是質心速度。','用 $2v_C-v$ 再算一次。'],r:'$2×1.0-3.0=-1.0$ m/s，**反彈**。'},
 draw({k,s,dt}){const S=(a,b,c,d,o=[0,1,2,3])=>la('elastic',k+[a,b,c,d],{m1:a,v1:b,m2:c,v2:d},dt,o);if(k==='try')return S(s.m1,s.v1,s.m2,s.v2);if(k==='guess')return fr(140,gnd(110)+cart(50,110,60,32,'b1','甲')+cart(250,110,44,28,'b2','乙')+VV(116,64,160,64,'')+VV(244,64,190,64,'')+T(180,36,'以 9 m/s 靠近','bd'));if(k==='check')return fr(140,gnd(110)+bl(90,96,14,'#d9604a','甲')+bl(250,92,18,'#2f6fe4','乙')+VV(110,96,170,96,'')+T(140,82,'3.0 m/s','cv'));return S(...k.split(',').map(Number),[0,3])}},
{id:'b2a',sec:'b2',s:'質量相等時',title:'拉起兩顆，另一邊飛起幾顆？',
 guess:{say:'五顆相同的鋼球排成一排。拉起兩顆，放開。',q:'另一邊會怎麼樣？',o:['一顆飛起，速率 2 倍','兩顆飛起，速率相同','五顆一起動'],a:1},
 cues:[
 {k:'1',d:10,t:'質量相等的彈性碰撞，兩個物體的速度會互換。撞上去的停下來，被撞的用原來的速度離開。',b:'兩個物體交換速度|H|$$v_1\'=v_2$$$$v_2\'=v_1$$'},
 {k:'2',d:9,t:'拉起兩顆，另一邊就飛起兩顆。',b:'牛頓擺|H|拉起兩顆，飛起**兩顆**'},
 {k:'2',d:11,t:'為什麼不是一顆用兩倍的速率飛出去？動量雖然一樣，動能卻會變成兩倍，所以不可能。',b:'一顆 $2v$：動量 $2mv$，相同<br>動能 $2mv^2$，**變 2 倍，不可能**'}],
 tr:{init:{n:2},ctl:[{k:'n',n:'拉起的球數',min:1,max:4,step:1,u:' 顆'}],task:[
  {t:'任務一：讓右邊飛起 3 顆。',say:'進來幾顆，出去就幾顆。',ok:s=>s.n===3,r:'拉起 **3 顆**，正中間那一顆兩邊都參加。'},
  {t:'任務二：讓總動能最小。',say:'球數愈少，動能愈小。',ok:s=>s.n===1,r:'只拉一顆，速度一路傳過去，中間的球**幾乎不動**。'}]},
 ck:{say:'每碰一次就交換一次速度。',q:'三顆相同的球排在光滑的直線上，乙、丙靜止。甲以 3.0 m/s 撞乙，全部都是彈性碰撞。最後誰在動？',o:['只有丙，3.0 m/s','三顆都動，各 1.0 m/s','乙和丙，各 1.5 m/s'],a:0,h:['','動量雖然對，動能卻不相等。','乙撞丙以後，會停下來。'],r:'甲傳給乙，乙再傳給丙，最後**只有丙**在動。'},
 draw({k,s,dt}){const S=(n,o=[0,1])=>{const r=la('cradle',k+n,{n},dt,o);return r};if(k==='try')return S(s.n);if(k==='guess'){const x0=130,L=110,q=34;return fr(190,rc_(100,14,160,10,'fill:#4c5866')+[0,1,2,3,4].map(i=>{const x=x0+i*26,a=i<2?q:0,X=x-L*sn(a),Y=24+L*cn(a);return ln1(x,24,X,Y,1.5)+bl(X,Y,13,'#8b949e')}).join(''))}if(k==='check')return fr(120,gnd(90)+['甲','乙','丙'].map((t,i)=>bl([60,180,290][i],76,14,'#d9604a',t)).join('')+VV(80,76,140,76,'')+T(110,60,'3.0 m/s','cv'));return S(+k,[])}},
{id:'b3a',sec:'b3',s:'撞上靜止的物體',title:'會前進、停下，還是反彈？',
 guess:{say:'很輕的球撞上很重、靜止的球，彈性碰撞。',q:'輕的球會怎麼樣？',o:['繼續前進','停下來','反彈'],a:2},
 cues:[
 {k:'.5',d:10,t:'被撞的物體原來靜止，公式只剩一項。它一定會往前走。',b:'公式只剩一項|H|$$v_1\'=\\frac{m_1-m_2}{m_1+m_2}v$$$$v_2\'=\\frac{2m_1}{m_1+m_2}v$$'},
 {k:'.5',d:8,t:'甲比較重，撞了以後繼續前進，只是變慢。',b:'甲比較重：**繼續前進**'},
 {k:'1',d:8,t:'一樣重，甲就停下來，動能全部給了乙。',b:'一樣重：**停下來**'},
 {k:'4',d:8,t:'甲比較輕，就會反彈。',b:'甲比較輕：**反彈**'},
 {k:'.1',d:11,clr:1,t:'看兩個極端。很重的撞很輕的，輕的會以接近 2 倍的速率飛出去。很輕的撞牆壁，幾乎用原來的速率反彈。',b:'兩個極端|H|重撞輕：輕的飛出去，接近 **$2v$**<br>輕撞重：反彈，接近 **$-v$**'}],
 tr:{init:{r:3},ctl:[{k:'r',n:'質量比 $\\frac{m_2}{m_1}$',min:.1,max:6,step:.1,u:'',f:v=>v.toFixed(1)+' 倍'}],task:[
  {t:'任務一：讓甲把全部的動能給乙。',say:'甲要停下來。',ok:s=>Math.abs(s.r-1)<.01,r:'**質量相等**，轉移的動能是 100%。質量差愈多，轉移愈少。'},
  {t:'任務二：讓乙的速率最大。',say:'乙要愈輕愈好。',ok:s=>s.r<.15,r:'乙很輕，速率接近 **$2v$**，但是拿到的動能反而不多。'}]},
 ck:{say:'要轉移最多動能，質量要怎麼選？',q:'要讓中子撞一次就損失最多動能，應該撞哪一種靜止的原子核？',o:['氫（質量約 1）','碳（質量約 12）','鈾（質量約 238）'],a:0,h:['','只轉移大約 28%。','太重了，中子幾乎原速反彈。'],r:'中子的質量約 1，和**氫**最接近，動能轉移最多。'},
 draw({k,s}){const S=(r,o=[0,1,2])=>so('ratio',{r},o);if(k==='try')return S(s.r);if(k==='guess')return fr(140,gnd(110)+bl(90,101,9)+bl(240,76,34,'#2f6fe4')+VV(106,101,160,101,''));if(k==='check')return fr(140,bl(50,70,8,'#8b949e','')+VV(64,70,100,70,'')+T(50,104,'中子','bd')+bl(160,70,9)+T(160,104,'氫','bd')+bl(230,70,19)+T(230,110,'碳','bd')+bl(312,64,34)+T(312,122,'鈾','bd'));return S(+k,[0,1])}},
{id:'b4a',sec:'b4',s:'中間有彈簧',title:'彈簧壓到最短，車子停了嗎？',
 guess:{say:'A 車撞向靜止的 B 車，B 車的車頭裝了彈簧。',q:'彈簧壓到最短的瞬間，兩車的速度是多少？',o:['都是零','兩車一樣快，而且不是零','B 車還沒動'],a:1},
 cues:[
 {k:'600,1',d:10,t:'整個過程只有彈力，動量守恆，動能加彈性位能也不變。',b:'彈簧把動能存起來|H|動量守恆，能量也守恆'},
 {k:'600,1',d:10,t:'兩車速度相同時，彈簧壓得最短。共同速度就是質心速度，這裡是每秒 2 公尺。',b:'$$v_C=\\frac{m_1}{m_1+m_2}v$$$\\frac{2.0×3.0}{3.0}=2.0$ m/s'},
 {k:'600,1',d:10,t:'減少的動能，全部存成彈性位能。原來 9 焦耳，剩 6 焦耳，所以彈簧存了 3 焦耳。',b:'$\\frac{1}{2}kx_m^2=9.0-6.0=3.0$ J<br>$x_m=0.10$ m'},
 {k:'600,1',d:9,clr:1,t:'彈簧恢復原長，兩車分開以後，結果和彈性碰撞的公式完全相同。',b:'分開以後：和**彈性碰撞**相同'}],
 tr:{init:{k:300,m:1},ctl:[{k:'k',n:'彈性常數 $k$',min:200,max:1000,step:100,u:' N/m'},{k:'m',n:'B 車的質量',min:1,max:4,step:1,u:' kg'}],task:[
  {t:'任務一：A 車 2.0 kg、3.0 m/s，讓最接近時的速度是 1.5 m/s。',say:'剛好是一半。',ok:s=>s.m===2,r:'兩車**一樣重**，共同速度就是一半。和彈性常數無關。'},
  {t:'任務二：B 車改成 1.0 kg，讓最大壓縮量是 10.0 cm。',say:'要存的能量是 3 焦耳。',ok:s=>s.m===1&&s.k===600,r:'$\\frac{1}{2}×600×0.10^2=3.0$ J。彈簧愈硬，壓得愈少。'}]},
 ck:{say:'最短的時候，兩車還在動。',q:'彈簧壓到最短時，為什麼動能沒有全部變成彈性位能？',o:['有一部分變成熱','兩車還一起前進','彈簧太硬了'],a:1,h:['這裡沒有摩擦，也沒有熱。','','換軟的彈簧也一樣。'],r:'總動量不是零，質心還在**前進**，動能不會是零。'},
 draw({k,s,dt}){const S=(c,m,o=[0,1,2])=>{if(LV.k!=='buf'+k+c+m)LV={k:'buf'+k+c+m,s:{}};Object.assign(LV.s,{k:c,m});SIMS.buf.step(LV.s,dt||0);return so('buf',LV.s,o)};if(k==='try')return S(s.k,s.m);if(k==='guess'||k==='check'){let L=k==='check'?46:80,d='M160 86';for(let i=1;i<14;i++)d+=`L${(160+L*i/14).toFixed(1)} ${i%2?76:96}`;return fr(140,gnd(110)+cart(k==='check'?84:60,110,70,34,'b1','A')+(k==='check'?rc_(154,70,6,32,'fill:#8b949e'):rc_(154,70,6,32,'fill:#8b949e'))+`<path d="${d}L${160+L} 86" style="fill:none;stroke:currentColor;stroke-width:2"/>`+cart(160+L,110,56,34,'b2','B')+(k==='guess'?VV(66,52,126,52,''):VV(90,52,130,52,'')+VV(212,52,252,52,'')))}return S(...k.split(',').map(Number),[0,1])}},
{id:'b5a',sec:'b5',s:'連續碰撞',title:'總共會撞幾次？',
 guess:{say:'甲、乙一樣重，丙比較重，乙和丙靜止。甲撞上乙，都是彈性碰撞。',q:'總共會碰撞幾次？',o:['一次','兩次','三次'],a:2},
 cues:[
 {k:'3',d:10,t:'三個物體排成一直線，要一次一次來，每一次只看兩個。',b:'一次只看兩個物體|H|每一次只有**兩個**參加'},
 {k:'3',d:9,t:'第一次，甲撞乙。一樣重，甲停下來，乙往前走。',b:'1. 甲撞乙：速度互換'},
 {k:'3',d:9,t:'第二次，乙撞丙。丙比較重，乙反彈回來。',b:'2. 乙撞丙：乙**反彈**'},
 {k:'3',d:9,t:'第三次，乙往回撞上甲，再交換一次。然後三個愈離愈遠，就結束了。',b:'3. 乙撞甲：再互換<br>後面的不比前面快，就**結束**'}],
 tr:{init:{M:1},ctl:[{k:'M',n:'丙的質量',min:.5,max:4,step:.5,u:'',f:v=>v.toFixed(1)+' m'}],task:[
  {t:'任務一：讓碰撞發生三次。',say:'乙要會反彈。',ok:s=>s.M>1,r:'丙比乙**重**，乙反彈，回頭再撞甲。'},
  {t:'任務二：讓最後乙還繼續往前走。',say:'乙撞丙以後，不可以停，也不可以反彈。',ok:s=>s.M<1,r:'丙比乙**輕**，乙變慢但是繼續前進，總共兩次。'}]},
 ck:{say:'看後面的有沒有比前面的快。',q:'碰完以後，由左到右三個物體的速度是 −2、0、+3 m/s。還會再碰嗎？',o:['會，左邊兩個會碰','會，右邊兩個會碰','不會'],a:2,h:['左邊的往左走，愈離愈遠。','右邊的比中間的快，愈離愈遠。',''],r:'後面的都**沒有**比前面的快，不會再碰。'},
 draw({k,s,dt}){const S=(M,o=[0,1,2,3])=>la('multi',k+M,{M},dt,o);if(k==='try')return S(s.M);if(k==='guess')return fr(130,gnd(100)+cart(20,100,44,28,'b1','甲')+cart(140,100,44,28,'b2','乙')+cart(240,100,84,40,'b2','丙')+VV(70,56,120,56,''));if(k==='check')return fr(130,gnd(100)+['甲','乙','丙'].map((t,i)=>cart([60,150,240][i],100,50,30,'b2',t)).join('')+VV(56,48,16,48,'')+T(36,34,'2 m/s','cv')+T(175,50,'靜止','sm')+VV(294,48,350,48,'')+T(322,34,'3 m/s','cv'));return S(+k,[])}}
);
// 4-3 一維非彈性碰撞
LS.push(
{id:'c1a',sec:'c1',s:'損失的動能',title:'動能跑到哪裡去了？',
 guess:{say:'兩車相撞，車體凹陷，還發出很大的聲音。',q:'碰撞後的總動能怎麼樣？',o:['變多','變少','不變'],a:1},
 cues:[
 {k:'6',d:9,t:'分離速率等於接近速率，沒有損失，是彈性碰撞。',b:'彈性碰撞：損失 **0**'},
 {k:'3',d:10,t:'非彈性碰撞，動量仍然守恆，但是一部分動能變成熱、聲音和形變。',b:'動能到哪裡去了|H|$$K_{\\text{損失}}=K_{\\text{前}}-K_{\\text{後}}$$'},
 {k:'3',d:9,t:'動能變少，分開的速率也變小。分離速率小於接近速率。',b:'分離速率**小於**接近速率'},
 {k:'0',d:10,t:'分離速率是零，就是合為一體，損失最多。但是總動能沒有變成零，因為質心還在前進。',b:'合為一體：損失**最多**，但不是零'}],
 tr:{init:{u:5},ctl:[{k:'u',n:'分離速率',min:0,max:6,step:.5,u:'',f:v=>v.toFixed(1)+' m/s'}],task:[
  {t:'任務一：原來的總動能是 36 J，讓損失剛好是 9 J。',say:'剩下 27 焦耳。',ok:s=>s.u===3,r:'分離速率是接近速率的**一半**，損失 25%。'},
  {t:'任務二：讓損失的動能最多。',say:'分得愈慢，損失愈多。',ok:s=>s.u===0,r:'**合為一體**，損失 12 J，還剩 24 J。'}]},
 ck:{say:'高度和動能成正比。',q:'球由 2.0 m 高落下，撞地後彈到 1.5 m 高。撞地時損失了多少動能？',o:['25%','50%','75%'],a:0,h:['','減少的高度是 0.5 m。','這是剩下的比例。'],r:'$\\frac{2.0-1.5}{2.0}=25\\%$。'.replace('\\%$','$%')},
 draw({k,s}){const S=(u,o=[0,2,3])=>so('loss',{u},o);if(k==='try')return S(s.u);if(k==='guess')return fr(140,gnd(110)+cart(80,110,90,40,'b1','')+cart(182,110,90,40,'b2','')+`<path d="M176 28l6 18l16 -10l-6 18l18 4l-16 8l8 16l-18 -6l-6 16l-8 -16l-16 8l6 -18l-18 -4l16 -8l-8 -16l18 6z" style="fill:#f2b84b;stroke:#d9604a"/>`);if(k==='check')return fr(190,gnd(170)+bl(120,40,11)+bl(240,72,11)+gln(90,40,90,170)+T(80,110,'2.0 m','cx','end')+gln(270,72,270,170)+T(280,124,'1.5 m','cx','start')+arr(120,58,120,150,'dkl')+arr(240,160,240,92,'dkl'));return S(+k,[2])}},
{id:'c2a',sec:'c2',s:'合為一體',title:'黏在一起，會損失多少動能？',
 guess:{say:'甲車撞上靜止、一樣重的乙車，合為一體。',q:'損失了多少動能？',o:['沒有損失','一半','四分之一'],a:1},
 cues:[
 {k:'2,2,5',d:10,t:'碰撞後只有一個速度，用動量守恆就夠了。合體的速度，就是質心速度。',b:'碰撞後只有一個速度|H|$$v\'=\\frac{m_1v_1+m_2v_2}{m_1+m_2}$$'},
 {k:'2,2,5',d:10,t:'一樣重，速率變成一半。質量 2 倍，速率平方變成四分之一，所以動能剩一半。',b:'剩下：$2×\\frac{1}{4}=\\frac{1}{2}$'},
 {k:'2,6,5',d:10,t:'剩下的比例，等於甲的質量除以總質量。被撞的車愈重，損失愈多。',b:'撞上靜止的物體，會損失多少|H|$$\\frac{K\'}{K}=\\frac{m_1}{m_1+m_2}$$'}],
 tr:{init:{m1:2,m2:1,v:5},ctl:[{k:'m1',n:'甲的質量 $m_1$',min:1,max:4,step:1,u:' kg'},{k:'m2',n:'乙的質量 $m_2$',min:1,max:6,step:1,u:' kg'},{k:'v',n:'甲的速度',min:2,max:6,step:1,u:' m/s'}],task:[
  {t:'任務一：讓損失的動能剛好是一半。',say:'比例只看質量。',ok:s=>s.m1===s.m2,r:'兩車**一樣重**，和速度無關。'},
  {t:'任務二：讓損失的比例是 75%。',say:'剩下四分之一。',ok:s=>s.m2===3*s.m1,r:'乙的質量是甲的 **3 倍**，剩下 $\\frac{1}{4}$。'}]},
 ck:{say:'剩下的比例，是甲除以總質量。',q:'1.0 kg 的黏土撞上靜止的 4.0 kg 木塊，黏在一起。動能剩下多少？',o:['20%','25%','80%'],a:0,h:['','分母要用總質量。','這是損失的比例。'],r:'$\\frac{1.0}{1.0+4.0}=\\frac{1}{5}$，剩下 **20%**。'},
 draw({k,s,dt}){const S=(a,b,v,o=[0,3])=>la('stick',k+[a,b,v],{m1:a,m2:b,v},dt,o);if(k==='try')return S(s.m1,s.m2,s.v);if(k==='guess')return fr(130,gnd(100)+cart(60,100,60,32,'b1','甲')+cart(220,100,60,32,'b2','乙')+VV(126,56,180,56,''));if(k==='check')return fr(140,gnd(110)+bl(80,92,14,'#a8652f')+VV(100,92,160,92,'')+T(80,64,'1.0 kg','bd')+bxx(210,50,76,60,'4.0 kg'));return S(...k.split(',').map(Number))}},
{id:'c3a',sec:'c3',s:'衝擊擺',title:'怎麼量子彈的速度？',
 guess:{say:'子彈射進懸掛的木塊，嵌在裡面，一起往上盪。',q:'子彈的動能，全部變成上升的位能嗎？',o:['全部','大約一半','只有不到 1%'],a:2},
 cues:[
 {k:'200,2',d:10,t:'這個過程要分成兩段。第一段，子彈嵌入木塊，時間極短，用動量守恆。',b:'把過程分成兩段|H|第一段，嵌入：$$mv=(m+M)v\'$$'},
 {k:'200,2',d:10,t:'第二段，一起往上盪，只有重力作功，用力學能守恆。',b:'第二段，上擺：$$\\frac{1}{2}(m+M)v\'^2=(m+M)gh$$'},
 {k:'200,2',d:10,t:'嵌入的時候，超過百分之 99 的動能變成熱，所以第一段絕對不可以用力學能守恆。',b:'嵌入時損失超過 **99%**'},
 {k:'400,2',d:9,clr:1,t:'由上升的高度往回推，就可以知道子彈的速度。',b:'$$v=\\frac{m+M}{m}\\sqrt{2gh}$$'}],
 tr:{init:{v:300,M:3},ctl:[{k:'v',n:'子彈的速度',min:200,max:400,step:20,u:' m/s'},{k:'M',n:'木塊的質量',min:2,max:5,step:.5,u:'',f:v=>v.toFixed(1)+' kg'}],task:[
  {t:'任務一：讓木塊升得最高。',say:'子彈要快，木塊要輕。',ok:s=>s.v===400&&s.M===2,r:'嵌入後的速率最大，升得**最高**。'},
  {t:'任務二：木塊不變，讓高度變成剛才的四分之一。',say:'高度和速率的平方成正比。',ok:s=>s.v===200&&s.M===2,r:'子彈的速度**減半**，高度就是 $\\frac{1}{4}$。'}]},
 ck:{say:'哪一段可以用哪一個守恆？',q:'下面哪一個式子是錯的？（子彈 $m$、木塊 $M$）',o:['$mv=(m+M)v\'$','$\\frac{1}{2}mv^2=(m+M)gh$','$\\frac{1}{2}v\'^2=gh$'],a:1,h:['嵌入時動量守恆，這是對的。','','上擺時力學能守恆，這是對的。'],r:'它忽略了嵌入時變成**熱**的能量。'},
 draw({k,s,dt}){const S=(v,M,o=[0,1,2])=>la('bullet',k+v+','+M,{v,M},dt,o);if(k==='try')return S(s.v,s.M);if(k==='guess'||k==='check')return fr(180,rc_(150,10,80,9,'fill:#4c5866')+ln1(170,19,170,104,1.6)+ln1(210,19,210,104,1.6)+bxx(156,104,68,48,'M')+`<path d="M50 122h18q12 6 0 12h-18z" style="fill:#c9a23a;stroke:#6b4e10"/>`+VV(84,128,140,128,'')+T(62,112,'m','bd'));return S(...k.split(',').map(Number),[0,1])}},
{id:'c4a',sec:'c4',s:'擺錘的碰撞',title:'撞了以後，盪多高？',
 guess:{say:'兩個一樣重的擺錘。甲由 20 公分高放開，撞上靜止的乙，彈性碰撞。',q:'乙會盪到多高？',o:['10 cm','20 cm','40 cm'],a:1},
 cues:[
 {k:'1,1,1',d:9,t:'這種題目分成三段。第一段，盪下來，用力學能守恆求速率。',b:'三段式的題目|H|1. 盪下來：$v=\\sqrt{2gh}$'},
 {k:'1,1,1',d:9,t:'第二段，碰撞，用動量守恆，再看是哪一種碰撞。',b:'2. 碰撞：**動量守恆**'},
 {k:'1,1,1',d:9,t:'第三段，盪上去，再用力學能守恆求高度。',b:'3. 盪上去：$h\'=\\frac{v\'^2}{2g}$'},
 {k:'0,1,1',d:10,clr:1,t:'如果合為一體，速率剩一半。高度和速率的平方成正比，所以只剩四分之一。',b:'合為一體：速率 $\\frac{1}{2}$，高度 **$\\frac{1}{4}$**'}],
 tr:{init:{e:1,m1:1,m2:3},ctl:[{k:'e',n:'碰撞的種類',min:0,max:1,step:1,u:'',f:v=>v?'彈性碰撞':'合為一體'},{k:'m1',n:'甲的質量',min:1,max:4,step:1,u:' kg'},{k:'m2',n:'乙的質量',min:1,max:4,step:1,u:' kg'}],task:[
  {t:'任務一：彈性碰撞，讓乙盪到 20 cm，和甲原來一樣高。',say:'速度要剛好互換。',ok:s=>s.e===1&&s.m1===s.m2,r:'**質量相等**，速度互換，甲停下來。'},
  {t:'任務二：改成合為一體，讓高度是 5 cm。',say:'5 是 20 的四分之一。',ok:s=>s.e===0&&s.m1===s.m2,r:'速率剩一半，高度剩**四分之一**。'}]},
 ck:{say:'高度和速率的平方成正比。',q:'擺錘撞擊後，速率變成原來的 $\\frac{1}{3}$。上升的高度變成原來的多少？',o:['$\\frac{1}{3}$','$\\frac{1}{6}$','$\\frac{1}{9}$'],a:2,h:['要用平方。','平方不是乘以 2。',''],r:'$(\\frac{1}{3})^2=\\frac{1}{9}$。'},
 draw({k,s,dt}){const S=(e,a,b,o=[1,2])=>la('bob',k+[e,a,b],{e:String(e),m1:a,m2:b},dt,o);if(k==='try')return S(s.e,s.m1,s.m2);if(k==='guess'||k==='check'){const q=37,L=130;return fr(180,rc_(140,8,80,9,'fill:#4c5866')+(k==='guess'?ln1(168,17,168-L*sn(q),17+L*cn(q),1.6)+bl(168-L*sn(q),17+L*cn(q),12,'#d9604a','甲'):'')+ln1(192,17,192,17+L,1.6)+bl(192,17+L,12,'#2f6fe4',k==='guess'?'乙':'')+(k==='check'?VV(210,147,260,147,''):dash(104,17+L*cn(q),290,17+L*cn(q))+dash(204,17+L,290,17+L)+gln(280,17+L*cn(q),280,17+L)+T(292,17+L*(1+cn(q))/2+5,'20 cm','cx','start')))}return S(...k.split(',').map(Number),[2])}}
);
const GO={"a1a":[[[1,2],[3,-4]],[[0,4],[1,5],[2,1],[3,0]]],"a2a":[[[0,2]],[[0,4]]],"a3a":[[[0,0.4]],[[0,0.7]]],"b1a":[[[1,4],[3,-4]],[[3,0],[0,2],[2,2]]],"b2a":[[[0,3]],[[0,1]]],"b3a":[[[0,1]],[[0,0.1]]],"b4a":[[[1,2]],[[1,1],[0,600]]],"b5a":[[[0,3]],[[0,0.5]]],"c1a":[[[0,3]],[[0,0]]],"c2a":[[[1,2]],[[1,6]]],"c3a":[[[0,400],[1,2]],[[0,200]]],"c4a":[[[2,1]],[[0,0]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'co',book:'index.html',secs:{"a1":{"no":"一","t":"碰撞時動量守恆","p":"4-1 碰撞前後的守恆定律","hue":0},"a2":{"no":"二","t":"碰撞的種類","p":"4-1 碰撞前後的守恆定律","hue":0},"a3":{"no":"三","t":"接觸的那一瞬間","p":"4-1 碰撞前後的守恆定律","hue":0},"b1":{"no":"一","t":"彈性碰撞的公式","p":"4-2 一維彈性碰撞","hue":0},"b2":{"no":"二","t":"質量相等時","p":"4-2 一維彈性碰撞","hue":0},"b3":{"no":"三","t":"撞上靜止的物體","p":"4-2 一維彈性碰撞","hue":0},"b4":{"no":"四","t":"中間有彈簧的碰撞","p":"4-2 一維彈性碰撞","hue":0},"b5":{"no":"五","t":"連續碰撞","p":"4-2 一維彈性碰撞","hue":0},"c1":{"no":"一","t":"非彈性碰撞","p":"4-3 一維非彈性碰撞","hue":0},"c2":{"no":"二","t":"完全非彈性碰撞","p":"4-3 一維非彈性碰撞","hue":0},"c3":{"no":"三","t":"衝擊擺","p":"4-3 一維非彈性碰撞","hue":0},"c4":{"no":"四","t":"擺錘的碰撞","p":"4-3 一維非彈性碰撞","hue":0}},lessons:LS});
