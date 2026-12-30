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
// 選修 II 第 3 章「老師來教你」共用的畫圖工具（圖優先用講義的 sims-en.js）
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
const HB={K:'v',v:'v',U:'x',E:'r',W:'f',F:'f',P:'f',N:'f',T:'f',g:'a',a:'a',x:'x'};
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
// 第 3 章：位移（綠）、速度（藍）的箭頭；會自己動的圖從頭開始
const PP=(x1,y1,x2,y2,l='{d}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'x')+(l?lab(x2+lx,y2+ly,l,'x',an):'');
const VV=(x1,y1,x2,y2,l='{v}',lx=8,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':arr(x1,y1,x2,y2,'v')+(l?lab(x2+lx,y2+ly,l,'v',an):'');
const la=(key,tag,ov,dt,pk,vb)=>{if(LV.k!==key+tag)LV={k:key+tag,s:{t:0,c:0,d:0,ph:0}};Object.assign(LV.s,ov);if(SIMS[key].step)SIMS[key].step(LV.s,dt);return so(key,LV.s,pk,vb)};
const bl=(x,y,r=11,c='#d9604a',t='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${c};stroke:currentColor;stroke-width:1.3"/>`+(t?`<text x="${(+x).toFixed(1)}" y="${(+y+5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:13px">${t}</text>`:'');
const ice=(y,h=30)=>`<rect x="0" y="${y}" width="360" height="${h}" class="sky"/>`+ln1(0,y,360,y,1.4);
const JJ=' J';
// 3-1 功與動能、3-2 功率
LS.push(
{id:'a1a',sec:'a1',s:'怎樣才算作功',title:'推牆推到流汗，有作功嗎？',
 guess:{say:'用力推一面牆，推到流汗，牆沒有動。',q:'手對牆作了功嗎？',o:['有，因為很累','沒有，因為牆沒有動'],a:1},
 cues:[
 {k:'0,40',d:9,t:'物體受力，而且在力的方向上有位移，才算作功。牆沒有動，所以沒有作功。',b:'力和位移都要有|H|同方向時，$W=Fd$'},
 {k:'35,40',d:10,t:'力和位移有夾角時，只有沿著位移方向的分量有貢獻。',b:'力和位移有夾角|H|$$W=Fd\\cosθ$$'},
 {k:'90,40',d:8,t:'夾角是 90 度，沿著位移的方向沒有分量，不作功。',b:'$θ=90°$：**不作功**'},
 {k:'145,40',d:9,t:'夾角超過 90 度，功就變成負的。',b:'$θ>90°$：功是**負的**'}],
 tr:{init:{q:35,F:40},ctl:[{k:'q',n:'力和位移的夾角 $θ$',min:0,max:180,step:5,u:'°'},{k:'F',n:'施力 $F$',min:10,max:50,step:5,u:' N'}],task:[
  {t:'任務一：讓施力不作功。',say:'沿著位移方向的分量要是零。',ok:s=>s.q===90,r:'力和位移**垂直**，再大的力也不作功。'},
  {t:'任務二：施力 40 N，讓功是 −100 J。',say:'木箱走了 5.0 公尺，分量要多少？',ok:s=>s.F===40&&s.q===120,r:'$40×5.0×\\cos120°=-100$ J。'}]},
 ck:{say:'看力和位移的夾角。',q:'提著水桶在水平路面上等速往前走。手對水桶的力，作了什麼功？',o:['正功','負功','不作功'],a:2,h:['手的力是向上的，位移呢？','力沒有阻擋水桶前進。',''],r:'力向上、位移水平，兩者**垂直**，不作功。'},
 draw({k,s}){const S=(q,F,o=[0,1])=>so('work',{q,F},o);if(k==='try')return S(s.q,s.F);if(k==='guess')return fr(180,gnd(150)+wal(210,14,26,136)+`<g transform="translate(150 150) scale(1.7)" style="stroke:currentColor;stroke-width:3;stroke-linecap:round;fill:none"><circle cx="0" cy="-46" r="7" style="fill:#f3c9a0"/><path d="M0 -39V-18M0 -18L-9 0M0 -18L8 0M0 -33L34 -33"/></g>`);if(k==='check')return fr(190,gnd(160)+man(140,160,1.8)+`<path d="M150 112h30l-4 30h-22z" style="fill:#8fb7dd;stroke:#28517a;stroke-width:1.6"/><path d="M152 112Q165 78 178 112" style="fill:none;stroke:currentColor;stroke-width:2"/>`+PP(200,130,270,130,'')+T(236,118,'位移','cx')+(s.ans?FF(165,92,165,34)+T(176,44,'手的力','cf','start'):''));return S(...k.split(',').map(Number))}},
{id:'a2a',sec:'a2',s:'正功與負功',title:'重力作的功，有時候是負的？',
 guess:{say:'把球往上丟，球正在上升。',q:'這時候重力作什麼功？',o:['正功','負功','不作功'],a:1},
 cues:[
 {k:'0',d:9,t:'球下落時，重力和位移同方向，重力作正功，幫忙運動。',b:'正負代表幫忙或阻擋|H|同方向：**正功**'},
 {k:'1',d:9,t:'球上升時，重力和位移反方向，重力作負功，阻擋運動。',b:'反方向：**負功**'},
 {k:'2',d:9,t:'滑動的木箱，動摩擦力和位移反方向，也是負功。',b:'滑動時的動摩擦力：**負功**'},
 {k:'3',d:9,t:'正向力和位移垂直，不作功。不作功，不等於沒有力。',b:'垂直：**不作功**，但是有力'}],
 tr:{init:{g:0},ctl:[{k:'g',n:'情形',min:0,max:3,step:1,u:'',f:SC(['下落的球','上升的球','滑動的木箱（摩擦力）','滑動的木箱（正向力）'])}],task:[
  {t:'任務一：找出不作功的力。',say:'力要和位移垂直。',ok:s=>s.g===3,r:'**正向力**和位移垂直，夾角 90°。'},
  {t:'任務二：找出作負功的重力。',say:'重力和位移要反方向。',ok:s=>s.g===1,r:'**上升**的球，夾角 180°，重力作負功。'}]},
 ck:{say:'向心合力指向哪裡，速度朝哪裡？',q:'衛星作等速圓周運動時，引力對衛星作什麼功？',o:['正功','負功','不作功'],a:2,h:['速率有變快嗎？','速率有變慢嗎？',''],r:'引力指向圓心，和運動方向**垂直**，不作功。'},
 draw({k,s}){const D=(g,q=1)=>{let e='';if(g<2){const y=90;e=gnd(180)+bl(150,y,13)+PP(200,g?120:60,200,g?60:120,'')+T(212,94,'位移','cx','start')+(q?FF(150,y+14,150,y+66)+T(138,y+56,'重力','cf','end'):'')}else e=gnd(140)+bxx(140,90,70,50)+PP(230,70,300,70,'')+T(266,56,'位移','cx')+(q?g===2?FF(140,132,76,132)+T(104,120,'動摩擦力','cf'):FF(175,90,175,34)+T(186,46,'正向力','cf','start'):'');return e},O=g=>spn(['夾角',['0°','180°','180°','90°'][g]],['作的功',['正功','負功','負功','零'][g]]);if(k==='try')return fr(194,D(s.g),O(s.g));if(k==='guess')return fr(194,D(1,0));if(k==='check')return fr(200,ell(180,100,78,78)+earth(180,100,30)+bl(258,100,8,'#8b949e')+(s.ans?FF(250,100,220,100)+VV(258,90,258,40,'')+T(236,122,'引力','cf')+T(270,60,'速度','cv','start'):''));return fr(194,D(+k),O(+k))}},
{id:'a2b',sec:'a2',s:'總功',title:'斜著拉，總功會比較大嗎？',
 guess:{say:'用固定大小的力拉木箱，地面有摩擦力。',q:'怎麼拉，總功最大？',o:['完全水平地拉','稍微往上斜一點','往上斜 60 度'],a:1},
 cues:[
 {k:'40,0',d:9,t:'每一個力分別算出功，再把有正負號的功加起來，就是總功。',b:'好幾個力一起作用|H|總功＝各個力的功**相加**'},
 {k:'40,0',d:9,t:'水平拉的時候，拉力作正功，動摩擦力作負功。',b:'拉力 $160$ J，摩擦力 $-80$ J<br>總功 $80$ J'},
 {k:'40,30',d:11,t:'往上斜，拉力會分擔一部分重量。正向力變小，摩擦力也變小，負功就變少。',b:'往上斜：正向力變小，摩擦力的**負功變少**'},
 {k:'40,60',d:9,clr:1,t:'可是斜太多，拉力在水平方向的分量變小，總功反而變少。',b:'斜太多：拉力的正功**也變少**'}],
 tr:{init:{F:40,q:45},ctl:[{k:'F',n:'施力 $F$',min:30,max:50,step:5,u:' N'},{k:'q',n:'施力和水平方向的夾角',min:0,max:60,step:5,u:'°'}],task:[
  {t:'任務一：施力 50 N，讓總功最大。',say:'一次改 5 度，看總功。',ok:s=>s.F===50&&(s.q===20||s.q===25),r:'大約 **20°** 的時候最大，比水平拉還多。'},
  {t:'任務二：施力水平，讓總功是 40 J。',say:'摩擦力作了負 80 焦耳。',ok:s=>s.q===0&&s.F===30,r:'$30×4.0-80=40$ J。'}]},
 ck:{say:'等速，合力是多少？',q:'沿著光滑斜面，用力把箱子**等速**推上去。所有的力作的總功是多少？',o:['正的','零','負的'],a:1,h:['推力作正功，但是重力作負功。','','還有推力作正功。'],r:'等速時合力是零，總功也是**零**。'},
 draw({k,s}){const S=(F,q,o=[0,1,2])=>so('netw',{F,q},o);if(k==='try')return S(s.F,s.q);if(k==='guess')return fr(170,gnd(140)+bxx(90,86,80,54)+[[0],[22],[60]].map(([q])=>ln1(170,112,170+90*cn(q),112-90*sn(q),2)).join('')+T(270,117,'水平','sm','start')+T(262,78,'稍微斜','sm','start')+T(222,28,'60°','sm','start'));if(k==='check')return fr(190,inc(60,160,260,30,.5)+arr(150,60,214,23,'dkl')+T(150,40,'等速','bd','end'));return S(...k.split(',').map(Number))}},
{id:'a3a',sec:'a3',s:'F-x 圖的面積',title:'合力變成零，物體就停下來嗎？',
 guess:{say:'物體受到向右的合力，合力慢慢變小，最後變成零。',q:'合力剛好是零的時候，物體怎麼樣？',o:['停下來了','跑得最快','開始往回走'],a:1},
 cues:[
 {k:'4',d:10,t:'縱軸是力，橫軸是位置。力固定時，長方形的面積就是功。',b:'面積就是功|H|$8×4=32$ J'},
 {k:'5',d:10,t:'力會變化時，把每一小段的面積加起來，還是曲線下的面積。',b:'F-x 圖和位置軸圍出的**面積**，等於功。'},
 {k:'6',d:9,t:'到 6 公尺時，合力是零，累積的功最多，所以跑得最快。',b:'合力是零：累積的功**最多**，跑得**最快**'},
 {k:'8',d:10,clr:1,t:'再往右，合力變成負的，開始作負功，物體才慢慢變慢。',b:'軸下方的面積是**負功**。'}],
 tr:{init:{x:2},ctl:[{k:'x',n:'物體的位置 $x$',min:0,max:9,step:.5,u:'',f:v=>v.toFixed(1)+' m'}],task:[
  {t:'任務一：找出物體跑得最快的位置。',say:'累積的功最多的地方。',ok:s=>s.x===6,r:'$x=6$ m，合力由正變成負的地方。'},
  {t:'任務二：找出累積的功是 32 J 的位置。',say:'先看長方形的面積。',ok:s=>s.x===4||s.x===8,r:'$x=4$ m 和 $x=8$ m 都是。4 到 6 m 多出來的功，6 到 8 m 又**扣回去**。'}]},
 ck:{say:'先看橫軸是什麼。',q:'下面哪一個圖的面積，代表功？',o:['F-t 圖','F-x 圖','v-t 圖'],a:1,h:['橫軸是時間，面積是衝量。','','面積是位移。'],r:'力乘以**位移**才是功，橫軸要是位置。'},
 draw({k,s}){const S=(x,o=[0,1,2])=>so('fx',{x},o);if(k==='try')return S(s.x);if(k==='guess')return fr(180,arr(60,160,60,16,'dkl')+arr(50,140,336,140,'dkl')+crv([[60,50],[170,50],[260,140]],'var(--f)')+T(72,24,'合力','bd','start')+T(332,130,'位置','bd','end')+dot(260,140,'var(--r)',6));if(k==='check')return fr(150,[['t',24],['x',136],['t',248]].map(([a,x],i)=>arr(x,120,x,20,'dkl')+arr(x,120,x+92,120,'dkl')+`<rect x="${x}" y="56" width="70" height="64" style="fill:currentColor;opacity:.2"/>`+T(x+10,26,i===2?'v':'F','bd','start')+T(x+90,138,a,'bd')).join(''));return S(+k,[0,1])}},
{id:'a4a',sec:'a4',s:'動能與功能定理',title:'速率加倍，動能幾倍？',
 guess:{say:'同一輛車，速率變成 2 倍。',q:'動能變成幾倍？',o:['2 倍','4 倍','不變'],a:1},
 cues:[
 {k:'2,2',d:11,t:'物體受到固定的合力，走了一段距離。由等加速度的式子，合力作的功，等於後來的二分之一 m v 平方，減掉原來的。',b:'從等加速度運動開始推導|H|$$ΣFd=\\frac{1}{2}mv_2^2-\\frac{1}{2}mv_1^2$$'},
 {k:'2,2',d:9,t:'二分之一 m v 平方，就稱為動能。',b:'<div class="qty"><div class="sym">$K$</div><div><p class="qn"><b>動能</b><span>單位：J</span></p><p>物體因為運動而具有的能量。動能是純量，不會是負的，和運動的方向無關。</p></div></div>'},
 {k:'2,4',d:8,t:'動能和速率的平方成正比。速率 2 倍，動能就是 4 倍。',b:'速率 2 倍，動能 **4 倍**'},
 {k:'2,4',d:9,clr:1,t:'所有的力作的總功，等於動能的變化量，稱為功能定理。',b:'功能定理|H|$$W_{\\text{總}}=ΔK$$'}],
 tr:{init:{m:2,v:1},ctl:[{k:'m',n:'質量 $m$',min:1,max:4,step:1,u:' kg'},{k:'v',n:'速率 $v$',min:0,max:6,step:1,u:' m/s'}],task:[
  {t:'任務一：質量 2 kg，讓動能是 4 J。',say:'速率的平方要多少？',ok:s=>s.m===2&&s.v===2,r:'$\\frac{1}{2}×2×2^2=4$ J。'},
  {t:'任務二：質量不變，讓動能變成 4 倍。',say:'16 焦耳。',ok:s=>s.m===2&&s.v===4,r:'速率只要 **2 倍**，動能就是 4 倍。'}]},
 ck:{say:'總功等於動能的變化量。',q:'2.0 kg 的物體由靜止出發，受到 8.0 N 的合力，走了 2.0 m。末速是多少？',o:['2.0 m/s','4.0 m/s','8.0 m/s'],a:1,h:['代回去，動能只有 4 J。','','別忘了速率要平方。'],r:'$8.0×2.0=16=\\frac{1}{2}×2.0×v^2$，$v=4.0$ m/s。'},
 draw({k,s}){const D=(m,v)=>gnd(96)+cart(40,96,44+m*9,18+m*6,'b1')+VV(100+m*9,62,100+m*9+v*22,62)+T(20,140,'動能','sm','start')+hb(66,127,m*v*v*3.2,18,'v',.65)+T(74+Math.min(230,m*v*v*3.2),142,m*v*v/2+' J','bd','start');if(k==='try')return fr(166,D(s.m,s.v),spn(['動能 K',s.m*s.v*s.v/2+' J']));if(k==='guess')return fr(120,gnd(96)+cart(40,96,62,30,'b1')+VV(118,50,158,50,'')+cart(200,96,62,30,'b1')+VV(262,50,342,50,'')+T(138,36,'原來','sm')+T(302,36,'2 倍','sm'));if(k==='check')return fr(150,gnd(110)+bxx(50,64,56,46,'2.0 kg')+FF(106,86,176,86)+T(142,72,'8.0 N','cf')+PP(78,136,238,136,'')+T(158,130,'2.0 m','cx'));return fr(166,D(...k.split(',').map(Number)))}},
{id:'a4b',sec:'a4',s:'煞車距離',title:'車速 2 倍，要多滑多遠？',
 guess:{say:'汽車煞車，輪胎鎖死後滑行到停止。車速變成 2 倍。',q:'滑行的距離變成幾倍？',o:['2 倍','4 倍','8 倍'],a:1},
 cues:[
 {k:'10,.6',d:10,t:'煞車時，動摩擦力作負功，把動能全部減到零。',b:'速率加倍，煞車距離變成四倍|H|$$μ_kmgd=\\frac{1}{2}mv^2$$'},
 {k:'20,.6',d:9,t:'摩擦力差不多固定，動能 4 倍，滑行距離就是 4 倍。',b:'$$d=\\frac{v^2}{2μ_kg}$$'},
 {k:'20,.6',d:9,t:'式子裡的質量消掉了，所以大車和小車滑得一樣遠。',b:'和**質量無關**'},
 {k:'20,.3',d:8,clr:1,t:'路面比較滑，摩擦力變小，就滑得更遠。',b:'動摩擦係數減半，距離 **2 倍**'}],
 tr:{init:{v:15,u:.6},ctl:[{k:'v',n:'煞車前的車速 $v$',min:10,max:30,step:1,u:' m/s'},{k:'u',n:'動摩擦係數 $μ_k$',min:.3,max:.8,step:.1,u:'',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：讓滑行距離是 10 m/s 時的 9 倍。',say:'9 是誰的平方？',ok:s=>s.v===30,r:'車速 **3 倍**，滑行距離 9 倍。'},
  {t:'任務二：車速不變，讓滑行距離最短。',say:'改路面。',ok:s=>s.v===30&&s.u>.75,r:'動摩擦係數最大時，滑得最短。但是最有效的還是**減速**。'}]},
 ck:{say:'距離和速率的平方成正比。',q:'車速 40 km/h 時滑行 8 m。同一條路，車速 80 km/h 要滑多遠？',o:['16 m','24 m','32 m'],a:2,h:['這是把倍數當成 2 倍。','要算平方。',''],r:'車速 2 倍，距離 **4 倍**，$8×4=32$ m。'},
 draw({k,s}){const S=(v,u,o=[0,2])=>so('brake',{v,u},o);if(k==='try')return S(s.v,s.u);const D=(a,b,A,B)=>fr(150,gnd(120)+cart(60,120,70,26,'b1')+VV(134,96,134+a,96,'')+T(134+a/2,82,A,'cv')+(B||''));if(k==='guess')return D(90,0,'車速 2 倍');if(k==='check')return D(100,0,'80 km/h');return S(...k.split(',').map(Number))}},
{id:'b1a',sec:'b1',s:'平均功率',title:'兩台馬達，誰作的功多？',
 guess:{say:'甲、乙兩台馬達，把一樣重的水桶吊到一樣高。甲花的時間比較短。',q:'誰作的功比較多？',o:['甲','乙','一樣多'],a:2},
 cues:[
 {k:'200,100',d:10,t:'水桶一樣重，吊得一樣高，所以作的功相同。差別是作功的快慢。',b:'功都是 $mgh=1000$ J'},
 {k:'200,100',d:9,t:'每一秒所作的功，稱為功率。',b:'每一秒作多少功|H|$$P=\\frac{W}{Δt}$$'},
 {k:'200,100',d:9,t:'功率的單位是瓦特，等於每秒 1 焦耳。甲的功率 2 倍，時間就只要一半。',b:'<div class="qty"><div class="sym">$P$</div><div><p class="qn"><b>功率</b><span>單位：W（瓦特），1 W＝1 J/s</span></p><p>每一秒所作的功。功率愈大，作功愈快。</p></div></div>'},
 {k:'200,100',d:10,clr:1,t:'電費單上的度，是 1000 瓦的電器用 1 小時的能量，也是能量的單位。',b:'度也是能量的單位|H|1 度＝$3.6×10^6$ J'}],
 tr:{init:{a:100,b:100},ctl:[{k:'a',n:'甲馬達的功率',min:50,max:250,step:25,u:' W'},{k:'b',n:'乙馬達的功率',min:50,max:250,step:25,u:' W'}],task:[
  {t:'任務一：讓甲只花乙一半的時間。',say:'功一樣多，功率要怎麼配？',ok:s=>s.a===2*s.b,r:'甲的功率是乙的 **2 倍**，時間就是一半。'},
  {t:'任務二：讓乙在 4.0 秒吊完 1000 J 的水桶。',say:'1000 除以 4。',ok:s=>s.b===250,r:'$\\frac{1000}{4.0}=250$ W。'}]},
 ck:{say:'先求功，再除以時間。',q:'50 kg 的人在 20 秒內爬上 6.0 m 高的樓梯，$g=10$ m/s²。克服重力的平均功率是多少？',o:['150 W','300 W','3000 W'],a:0,h:['','$50×10×6.0$ 除以 20 是多少？','這是功，還要除以時間。'],r:'$\\frac{50×10×6.0}{20}=150$ W。'},
 draw({k,s,dt}){const S=(a,b,o=[1,2])=>la('lift2',k+a+','+b,{a,b},dt,o);if(k==='try')return S(s.a,s.b);if(k==='guess')return fr(180,[[100,'甲',30],[250,'乙',90]].map(([x,t,y])=>rc_(x-30,10,60,14,'fill:#4c5866')+rope(x,24,x,y+20)+`<path d="M${x-18} ${y+20}h36l-5 34h-26z" style="fill:#8fb7dd;stroke:#28517a;stroke-width:1.6"/>`+T(x+44,24,t,'bd')).join('')+gnd(164));if(k==='check')return fr(180,`<path d="M60 160${[...Array(6)].map(()=>'v-20h36').join('')}h30v120z" style="${GRS}"/>`+man(100,140,.9)+arr(316,160,316,42,'dkl')+T(312,104,'6.0 m','bd','end'));return S(...k.split(',').map(Number))}},
{id:'b2a',sec:'b2',s:'瞬時功率',title:'爬坡為什麼要開慢一點？',
 guess:{say:'引擎的功率有上限。現在要爬很陡的坡，需要很大的前進力。',q:'車速應該怎麼調整？',o:['開快一點','開慢一點','沒有影響'],a:1},
 cues:[
 {k:'20,40',d:10,t:'很短的時間裡，力乘以位移，再除以時間，就變成力乘以速率。這是瞬時功率。',b:'力乘以速度|H|$$P=Fv\\cosθ$$'},
 {k:'20,40',d:9,t:'功率固定時，前進力等於功率除以車速，兩者成反比。',b:'為什麼爬坡要換低速檔|H|$$F=\\frac{P}{v}$$'},
 {k:'10,40',d:9,t:'車速減半，前進力就變成 2 倍。塗色的長方形面積是功率，沒有改變。',b:'車速減半，前進力 **2 倍**'}],
 tr:{init:{v:25,P:40},ctl:[{k:'v',n:'車速 $v$',min:5,max:40,step:1,u:' m/s'},{k:'P',n:'輸出功率 $P$',min:20,max:60,step:5,u:' kW'}],task:[
  {t:'任務一：功率 40 kW，讓最大前進力是 4.0 kN。',say:'40 除以多少是 4？',ok:s=>s.P===40&&s.v===10,r:'$\\frac{40}{10}=4.0$ kN，車速要**慢**。'},
  {t:'任務二：車速 20 m/s，讓前進力是 3.0 kN。',say:'力乘以速率。',ok:s=>s.v===20&&s.P===60,r:'$3.0×20=60$ kW。車速快又要大力，就要**大功率**。'}]},
 ck:{say:'重力和速度的夾角是多少？',q:'球斜向拋出，飛到最高點的那一瞬間，重力的功率是多少？',o:['最大','零','負的'],a:1,h:['這時候速度朝哪裡？','','上升的時候才是負的。'],r:'最高點的速度是水平的，和重力**垂直**，功率是零。'},
 draw({k,s}){const S=(v,P,o=[0,1])=>so('gear',{v,P},o);if(k==='try')return S(s.v,s.P);if(k==='guess')return fr(170,poly([[20,150],[340,150],[340,46]],GRS)+`<g transform="translate(190 95) rotate(-18)">${cart(-34,8,68,26,'b1')}</g>`);if(k==='check')return fr(180,crv(P2(30,u=>[30+300*u,160-480*u*(1-u)]),'currentColor',1.5)+gnd(168)+bl(180,40,10)+(s.ans?VV(194,40,250,40,'')+T(224,28,'速度','cv')+FF(180,54,180,104)+T(190,96,'重力','cf','start'):''));return S(...k.split(',').map(Number))}}
);
// 3-3 重力位能與力學能守恆
LS.push(
{id:'c1a',sec:'c1',s:'重力位能',title:'位能可以是負的嗎？',
 guess:{say:'選桌面當作高度零。把書放在地上。',q:'書的重力位能是多少？',o:['零','正的','負的'],a:2},
 cues:[
 {k:'0,1',d:10,t:'把物體慢慢舉高，手作的功存在物體和地球的系統裡，稱為重力位能。',b:'舉高就是存能量|H|$$U_g=mgh$$'},
 {k:'0,2',d:9,t:'升高時，重力作負功，位能增加。下降時，重力作正功，位能減少。',b:'重力作的功和位能|H|$$W_g=-ΔU_g$$'},
 {k:'0,2',d:9,t:'高度要從哪裡量，可以自己選。這個高度稱為零位面。以地面為零，書架上的書是 40 焦耳。',b:'零位面可以自己選|H|地面為零：$2.0×10×2.0=40$ J'},
 {k:'1,2',d:10,clr:1,t:'改用桌面為零，書架上變成 24，桌上是零。數值不同，但是從桌上到書架，都是增加 24。',b:'桌面為零：書架 24 J、桌上 0<br>位能**差**都是 24 J'}],
 tr:{init:{z:0,p:1},ctl:[{k:'z',n:'零位面',min:0,max:1,step:1,u:'',f:SC(['地面','桌面'])},{k:'p',n:'書的位置',min:0,max:2,step:1,u:'',f:SC(['地上','桌上','書架上'])}],task:[
  {t:'任務一：讓書的重力位能是負的。',say:'書要比零位面低。',ok:s=>s.z===1&&s.p===0,r:'以**桌面**為零，地上的書是 $2.0×10×(-0.80)=-16$ J。'},
  {t:'任務二：讓重力位能是 24 J。',say:'2 公斤的書，離零位面要 1.2 公尺。',ok:s=>s.z===1&&s.p===2,r:'書架比桌面高 $2.0-0.80=1.2$ m。'}]},
 ck:{say:'重力和位移的方向相同還是相反？',q:'重 10 N 的物體升高 3.0 m。重力作了多少功？',o:['+30 J','−30 J','0'],a:1,h:['這是位能的變化量。','','重力和位移不是垂直的。'],r:'位能增加 30 J，重力作的功是**負的** 30 J。'},
 draw({k,s}){const Y=v=>190-v*72,H=[0,.8,2],D=(z,p,q=1)=>{const zy=Y(z?.8:0),by=Y(H[p]),bx=[50,150,290][p];return gnd(190)+rc_(90,Y(.8),120,8,'fill:#d9a45b;stroke:#7a4f1c')+rc_(100,Y(.8)+8,8,50,'fill:#d9a45b;stroke:#7a4f1c')+rc_(192,Y(.8)+8,8,50,'fill:#d9a45b;stroke:#7a4f1c')+rc_(244,Y(2),96,8,'fill:#d9a45b;stroke:#7a4f1c')+rc_(bx-24,by-14,48,14,'fill:light-dark(#8fb7dd,#3f6f9c);stroke:#28517a;stroke-width:1.6')+(q?ln_(4,zy,356,zy,'stroke:var(--r);stroke-width:2;stroke-dasharray:7 5')+T(6,zy-8,'高度 0','cr','start'):'')+(q>1&&by!==zy?arr(bx+(p===1?72:36),zy,bx+(p===1?72:36),by,'x')+T(p===2?316:bx+(p===1?82:46),(zy+by)/2+8,'h','cx',p===2?'end':'start'):'')},O=(z,p)=>{const h=H[p]-(z?.8:0);return spn(['高度 h',sg(h)+' m'],['重力位能',sg(20*h,0)+' J'])};if(k==='try')return fr(206,D(s.z,s.p,2),O(s.z,s.p));if(k==='guess')return fr(206,D(1,0));if(k==='check')return fr(200,gnd(180)+bxx(130,130,50,50)+bxx(130,30,50,50)+PP(210,160,210,60,'')+T(222,112,'3.0 m','cx','start')+(s.ans?FF(155,80,155,122)+T(144,112,'重力','cf','end'):''));const[z,p]=k.split(',').map(Number);return fr(206,D(z,p,2),O(z,p))}},
{id:'c2a',sec:'c2',s:'力學能守恆',title:'球往上丟，動能去哪裡了？',
 guess:{say:'球往上丟，愈來愈慢，不計空氣阻力。',q:'減少的動能到哪裡去了？',o:['消失了','變成重力位能','變成熱能'],a:1},
 cues:[
 {k:'20',d:10,t:'只有重力作功時，動能減少多少，位能就增加多少。',b:'減少的位能，變成動能|H|$$ΔK=-ΔU_g$$'},
 {k:'20',d:9,t:'動能和位能的總和，稱為力學能。',b:'<div class="qty"><div class="sym">$E$</div><div><p class="qn"><b>力學能</b><span>單位：J</span></p><p>動能和位能的總和，$E=K+U$。</p></div></div>'},
 {k:'20',d:9,t:'看長條，藍色和綠色互相交換，總高度沒有改變。這就是力學能守恆。',b:'$$\\frac{1}{2}mv_1^2+mgh_1=\\frac{1}{2}mv_2^2+mgh_2$$'},
 {k:'20',d:10,clr:1,t:'式子裡沒有方向，也沒有時間。知道高度差，就可以求速率。',b:'只看高度，不看路線|H|只要知道**高度差**。'}],
 tr:{init:{v:15},ctl:[{k:'v',n:'拋出的速率 $v_0$',min:10,max:20,step:1,u:' m/s'}],task:[
  {t:'任務一：1.0 kg 的球，讓力學能是 200 J。',say:'拋出時全部都是動能。',ok:s=>s.v===20,r:'$\\frac{1}{2}×1.0×20^2=200$ J。'},
  {t:'任務二：讓球剛好升到 5.0 m 高。',say:'最高點的位能是 50 焦耳。',ok:s=>s.v===10,r:'$\\frac{1}{2}×1.0×10^2=50=1.0×10×5.0$。'}]},
 ck:{say:'式子裡有沒有拋出的方向？',q:'在高台上，用相同的速率往上拋、水平拋、往下拋三顆球，不計空氣阻力。落地時誰的速率最大？',o:['往上拋的','往下拋的','一樣大'],a:2,h:['它又落回來時，速率和拋出時相同。','起點的力學能都一樣。',''],r:'起點的動能、位能都相同，落地的**速率**就相同。'},
 draw({k,s,dt}){const S=(v,o=[0,1,2])=>la('up',k+v,{v},dt,o);if(k==='try')return S(s.v);if(k==='guess')return fr(200,gnd(180)+[0,1,2,3].map(i=>`<g opacity="${1-i*.2}">${bl(180,160-[0,60,104,132][i],11)}</g>`).join('')+VV(202,154,202,84,'')+T(214,120,'向上','cv','start'));if(k==='check')return fr(200,gnd(180)+rc_(20,60,90,120,GRS)+[[0,-1],[1,0],[0,1]].map(([a,b],i)=>{const x=[124,130,124][i],y=[40,54,70][i];return VV(x,y,x+a*44,y+b*40,'')}).join('')+bl(118,54,9));return S(+k,[0,1,2])}},
{id:'c2b',sec:'c2',s:'單擺',title:'單擺最低點，張力有多大？',
 guess:{say:'把擺錘拉到水平的位置，靜止放手。',q:'到最低點時，張力是重量的幾倍？',o:['1 倍','2 倍','3 倍'],a:2},
 cues:[
 {k:'60',d:10,t:'單擺的張力一直和運動方向垂直，不作功，所以力學能守恆。',b:'單擺也可以用|H|張力**不作功**，力學能守恆'},
 {k:'60',d:10,t:'先由下降的高度，求最低點的速率。',b:'$$\\frac{1}{2}mv^2=mgh$$'},
 {k:'60',d:10,t:'再用向心合力求張力。最低點的張力，要比重量大。',b:'$$T-mg=\\frac{mv^2}{ℓ}$$'},
 {k:'90',d:10,clr:1,t:'從水平位置放手，下降的高度等於擺長，算出來張力是重量的 3 倍。',b:'$h=ℓ$：$\\frac{mv^2}{ℓ}=2mg$<br>$T=$ **$3mg$**'}],
 tr:{init:{q:40},ctl:[{k:'q',n:'放手的角度',min:20,max:90,step:5,u:'°'}],task:[
  {t:'任務一：擺錘重 10 N，讓最低點的張力是 20 N。',say:'向心合力要等於 10 牛頓。',ok:s=>s.q===60,r:'從 **60°** 放手，張力是重量的 2 倍。'},
  {t:'任務二：讓最低點的張力是重量的 3 倍。',say:'下降的高度要更大。',ok:s=>s.q===90,r:'從**水平位置**放手，張力 30 N。'}]},
 ck:{say:'先看下降了多少高度。',q:'擺錘由靜止放手，到最低點時下降了 0.20 m，$g=10$ m/s²。最低點的速率是多少？',o:['1.0 m/s','2.0 m/s','4.0 m/s'],a:1,h:['$v^2=2gh$，算算看。','','這是平方以後的值。'],r:'$v=\\sqrt{2×10×0.20}=2.0$ m/s。'},
 draw({k,s,dt}){const S=(q,o=[2,3])=>la('penE',k+q,{q},dt,o);if(k==='try')return S(s.q);const D=(q)=>{const a=[180+130*sn(q),20+130*cn(q)];return fr(190,rc_(150,10,60,10,WLL)+`<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}A130 130 0 0 1 180 150" style="fill:none;stroke:currentColor;stroke-dasharray:5 5;stroke-width:1.5"/>`+rope(180,20,...a)+bl(...a,12)+bl(180,150,12,'#8b949e')+(k==='check'?dash(100,a[1],330,a[1])+dash(100,150,330,150)+gln(110,a[1],110,150)+T(100,(a[1]+150)/2+5,'0.20 m','cx','end'):''))};if(k==='guess')return D(89.9);if(k==='check')return D(55);return S(+k,k==='90'?[2,3]:[2])}},
{id:'c3a',sec:'c3',s:'保守力',title:'繞遠路，重力作的功會變多嗎？',
 guess:{say:'物體從高處的 A 移到低處的 B，一次直接走，一次繞遠路。',q:'重力作的功，哪一次比較多？',o:['直接走','繞遠路','一樣多'],a:2},
 cues:[
 {k:'a',d:9,t:'重力作的功，只和起點、終點的高度差有關。',b:'功和路線有沒有關係|H|重力的功：$10×3.0=30$ J'},
 {k:'c',d:9,t:'繞遠路，重力的功還是 30 焦耳。這種力稱為保守力。',b:'走哪一條都一樣：**保守力**'},
 {k:'c',d:10,t:'摩擦力作的功和路線長度有關，走得愈遠，負功愈多，稱為非保守力。',b:'和路線有關：**非保守力**'},
 {k:'a',d:9,clr:1,t:'只有保守力才能定義位能，所以沒有摩擦位能。',b:'只有保守力才有位能：$$W_{\\text{保}}=-ΔU$$'}],
 tr:{init:{o:1},ctl:[{k:'o',n:'路線',min:0,max:2,step:1,u:'',f:SC(['直接滑下','彎曲的路','先繞遠路'])}],task:[
  {t:'任務一：讓摩擦力作的負功最多。',say:'路線要最長。',ok:s=>s.o===2,r:'走最**長**的路，摩擦力作 −30 J。重力還是 +30 J。'},
  {t:'任務二：讓摩擦力作的負功最少。',say:'重力的功會跟著變嗎？',ok:s=>s.o===0,r:'走最**短**的路。重力的功一直沒有變。'}]},
 ck:{say:'起點和終點在同一個位置。',q:'物體繞了一大圈，回到原來的位置。重力作的總功是多少？',o:['零','正的','要看路線多長'],a:0,h:['','下降時是正功，上升時呢？','那是摩擦力。'],r:'高度差是零，**保守力**繞一圈的總功是零。'},
 draw({k,s}){const S=(o,p=[0,1,2])=>so('path',{o},p,'0 0 384 230');if(k==='try')return S('abc'[s.o]);if(k==='guess')return fr(180,crv(P2(20,u=>[60+240*u,40+110*u]),'currentColor',2.5)+`<path d="M60 40C10 0 190 -10 300 26S346 130 300 150" style="fill:none;stroke:currentColor;stroke-width:2.5;stroke-dasharray:7 5"/>`+dot(60,40,'var(--r)',6)+dot(300,150,'var(--r)',6)+T(44,46,'A','bd','end')+T(300,174,'B','bd'));if(k==='check')return fr(180,`<path d="M100 130C60 40 160 10 230 30S320 120 240 140S130 170 100 130z" style="fill:none;stroke:currentColor;stroke-width:2.5"/>`+dot(100,130,'var(--r)',6)+T(84,146,'起點、終點','bd','end').replace('x="84','x="92')+hd(236,31,.95,.3,'currentColor',7));return S(k,k==='a'?[0,1]:[0,1,2])}},
{id:'c4a',sec:'c4',s:'有摩擦力的時候',title:'滑到停下來，能量去哪裡了？',
 guess:{say:'物體從光滑的坡道滑下，在粗糙的水平面上停下來。',q:'原來的能量變成什麼？',o:['消失了','熱能','重力位能'],a:1},
 cues:[
 {k:'2,.4',d:9,t:'坡道是光滑的，重力位能變成動能，力學能不變。',b:'光滑的坡道：力學能守恆'},
 {k:'2,.4',d:10,t:'到粗糙的水平面，動摩擦力作負功，力學能減少。減少的部分變成熱能。',b:'少掉的力學能變成熱|H|$$W_{\\text{非}}=E_2-E_1$$'},
 {k:'2,.4',d:10,t:'產生的熱能，等於動摩擦力乘以滑行距離。把熱能算進去，總能量還是不變。',b:'熱能＝$f_kd$<br>總能量**不變**：能量守恆'}],
 tr:{init:{h:1,u:.5},ctl:[{k:'h',n:'出發的高度 $h$',min:1,max:3,step:.5,u:'',f:v=>v.toFixed(1)+' m'},{k:'u',n:'動摩擦係數 $μ_k$',min:.2,max:.6,step:.1,u:'',f:v=>v.toFixed(1)}],task:[
  {t:'任務一：讓物體滑行 5.0 m 才停。',say:'高度除以動摩擦係數。',ok:s=>Math.abs(s.h/s.u-5)<.01,r:'$mgh=μ_kmgd$，$d=\\frac{h}{μ_k}=5.0$ m。'},
  {t:'任務二：讓物體滑得最遠。',say:'能量要多，摩擦力要小。',ok:s=>s.h===3&&s.u<.25,r:'$\\frac{3.0}{0.2}=15$ m。最後還是**全部變成熱能**。'}]},
 ck:{say:'少掉的力學能就是摩擦力作的負功。',q:'物體滑行 4.0 m，力學能由 20 J 變成 12 J。平均摩擦力是多少？',o:['2.0 N','3.0 N','5.0 N'],a:0,h:['','要用減少的能量來算。','20 J 是原來的力學能。'],r:'$\\frac{20-12}{4.0}=2.0$ N。'},
 draw({k,s,dt}){const S=(h,u,o=[0,1,2])=>la('rough',k+h+','+u,{h,u},dt,o);if(k==='try')return S(s.h,s.u);if(k==='guess')return fr(180,`<path d="M20 40Q60 150 130 150H20z" style="${GRS}"/>`+gnd(150,20,350)+[...Array(20)].map((_,i)=>ln1(140+i*10,157,134+i*10,166,1.2)).join('')+bxx(16,16,28,24)+bxx(270,126,28,24)+T(284,112,'停','bd'));if(k==='check')return fr(130,gnd(90)+bxx(50,50,48,40,'20 J')+bxx(262,50,48,40,'12 J')+PP(74,116,286,116,'')+T(180,110,'4.0 m','cx'));return S(...k.split(',').map(Number),[0,2])}},
{id:'c5a',sec:'c5',s:'鉛直圓的條件',title:'最高點為什麼不會掉下來？',
 guess:{say:'小球沿著圓形軌道的內側，剛好繞完整圈。',q:'經過最高點時，軌道給小球的正向力是多少？',o:['零','等於重量','比重量大'],a:0},
 cues:[
 {k:'7.5',d:10,t:'在最高點，重力和正向力都向下，一起提供向心合力。',b:'最高點最危險|H|$$mg+N=\\frac{mv_{\\text{頂}}^2}{R}$$'},
 {k:'7.1',d:10,t:'軌道只能推，不能拉。剛好繞過去的時候，正向力是零，只靠重力。',b:'$N=0$：$v_{\\text{頂}}=\\sqrt{gR}$'},
 {k:'7.1',d:11,t:'最低點比最高點低 2 倍半徑，用力學能守恆，算出最低點至少要根號 5 g R。',b:'最低點要多快|H|$$v_{\\text{底}}=\\sqrt{5gR}$$'},
 {k:'6',d:10,clr:1,t:'速率不夠的時候，小球超過圓心的高度以後，會中途離開軌道。',b:'不到 $\\sqrt{5gR}$：會**中途離開**'},
 {k:'4',d:9,t:'如果連圓心的高度都不到，就會來回擺動，不會離開軌道。',b:'不到 $\\sqrt{2gR}$：**來回擺動**'}],
 tr:{init:{v:4},ctl:[{k:'v',n:'最低點的初速',min:3,max:9,step:.1,u:'',f:v=>v.toFixed(1)+' m/s'}],task:[
  {t:'任務一：半徑 1.0 m，讓小球剛好可以繞完整圈。',say:'根號 5 乘 10 乘 1。',ok:s=>Math.abs(s.v-7.1)<.01,r:'$\\sqrt{5×10×1.0}=7.07$ m/s，取大一點點，**7.1**。'},
  {t:'任務二：讓小球中途離開軌道。',say:'要超過圓心，但是到不了最高點。',ok:s=>s.v>4.5&&s.v<7.05,r:'在 $\\sqrt{2gR}=4.5$ 和 $\\sqrt{5gR}=7.1$ m/s **之間**。'}]},
 ck:{say:'軌道和繩子有什麼相同的地方？',q:'小球綁在繩子上，在鉛直面剛好轉完整圈。最高點時，誰提供向心合力？',o:['只有重力','只有張力','重力和張力'],a:0,h:['','剛好轉完時，繩子快要鬆掉。','速率更大時才會有張力。'],r:'剛好轉完時張力是零，**只有重力**提供向心合力。'},
 draw({k,s,dt}){const S=(v,o=[1,2])=>hid(la('loop',k+v,{v},dt,o),'v');if(k==='try')return S(s.v);const D=(t)=>fr(210,`<circle cx="180" cy="104" r="84" style="fill:none;stroke:${t?'currentColor':'#8b949e'};stroke-width:${t?1.5:9};${t?'stroke-dasharray:5 5':''}"/>`+(t?rope(180,104,180,20)+dot(180,104,'currentColor',4):'')+bl(180,t?20:34,10)+VV(166,t?20:34,110,t?20:34,'')+(s.ans&&t?FF(180,32,180,76)+T(192,70,'重力','cf','start'):''));if(k==='guess')return D(0);if(k==='check')return D(1);return S(+k)}},
{id:'c5b',sec:'c5',s:'要從多高出發',title:'雲霄飛車要從多高出發？',
 guess:{say:'車廂由靜止沿光滑軌道滑下，進入半徑 R 的圓形軌道內側。',q:'從 2R 的高度出發，繞得完嗎？',o:['剛好可以','不行，不夠高'],a:1},
 cues:[
 {k:'2',d:10,t:'從 2R 出發，和最高點一樣高。到了那裡速率會是零，早就離開軌道了。',b:'$2R$ 出發：**不夠**'},
 {k:'2.5',d:11,t:'最高點的速率至少要根號 g R。用力學能守恆，算出出發的高度是 2.5 倍半徑。',b:'$mgH=\\frac{1}{2}m(gR)+mg(2R)$<br>$H=\\frac{5}{2}R$'},
 {k:'3',d:10,t:'從 3R 出發，最高點的速率平方是 2 g R。代進去，正向力剛好等於重量。',b:'$3R$ 出發：$mg+N=2mg$<br>$N=mg$'}],
 tr:{init:{H:2},ctl:[{k:'H',n:'出發的高度 $H$',min:2,max:4,step:.25,u:'',f:v=>v.toFixed(2)+' R'}],task:[
  {t:'任務一：找出能繞完整圈的最低高度。',say:'最高點的正向力剛好是零。',ok:s=>s.H===2.5,r:'$H=$ **2.5R**，最高點的正向力是零。'},
  {t:'任務二：讓最高點的正向力是重量的 3 倍。',say:'每升高半個半徑，正向力增加多少？',ok:s=>s.H===4,r:'高度多 $0.5R$，正向力就多 **1 倍重量**。'}]},
 ck:{say:'至少要半徑的幾倍？',q:'圓形軌道的半徑是 10 m，軌道光滑。車廂至少要從多高的地方由靜止出發？',o:['20 m','25 m','30 m'],a:1,h:['這是最高點的高度，到那裡速率會是零。','','可以繞完，但不是最低的高度。'],r:'$\\frac{5}{2}×10=25$ m。'},
 draw({k,s}){const D=(H,q)=>{const R=42,y0=196,h=H*R,n=2*H-5;return `<path d="M20 ${y0-h}C60 ${y0-h} 70 ${y0} 130 ${y0}H340" style="fill:none;stroke:#8b949e;stroke-width:5"/><circle cx="240" cy="${y0-R}" r="${R}" style="fill:none;stroke:#8b949e;stroke-width:5"/>`+`<g transform="translate(24 ${y0-h-12})">${rc_(-14,-6,28,13,'fill:#d9604a;stroke:#7a2a1c')}${bl(-8,9,4,'#4c5866')}${bl(8,9,4,'#4c5866')}</g>`+dash(10,y0-2*R,340,y0-2*R)+T(346,y0-2*R-6,'2R','bd','end')+(q&&H>2?gln(64,y0-h,64,y0)+T(72,y0-h/2-14,'H','cx','start'):'')+(q&&n>0?FF(240,y0-2*R+4,240,y0-2*R+4+n*16)+T(290,y0-2*R+24,'正向力','cf','start'):'')},O=H=>{const n=2*H-5;return spn(['最高點的正向力',n<0?'到不了最高點':n===0?'0':n.toFixed(1)+' 倍重量'])};if(k==='try')return fr(206,D(s.H,1),O(s.H));if(k==='guess')return fr(206,D(2,0));if(k==='check')return fr(206,D(3,0)+T(240,158,'10 m','bd'));return fr(206,D(+k,1),O(+k))}}
);
// 3-4 彈性位能、3-5 重力位能的一般形式
LS.push(
{id:'d1a',sec:'d1',s:'彈性位能',title:'多拉一倍，能量幾倍？',
 guess:{say:'彈簧的伸長量變成 2 倍。',q:'存在彈簧裡的能量變成幾倍？',o:['2 倍','4 倍','不變'],a:1},
 cues:[
 {k:'10,200',d:10,t:'慢慢拉長彈簧，手的力從零逐漸增加到 k x。圖形是三角形，面積就是手作的功。',b:'用 F-x 圖算出來|H|$$W=\\frac{1}{2}×x×kx$$'},
 {k:'10,200',d:9,t:'這些功都存在彈簧裡，稱為彈性位能。',b:'<div class="qty"><div class="sym">$U_s$</div><div><p class="qn"><b>彈性位能</b><span>單位：J</span></p><p>彈簧因為伸長或壓縮而儲存的能量。$x$ 是伸長量或壓縮量，從原長開始量。</p></div></div>$$U_s=\\frac{1}{2}kx^2$$'},
 {k:'20,200',d:9,t:'伸長量 2 倍，底和高都變成 2 倍，面積是 4 倍。',b:'伸長量 2 倍，能量 **4 倍**'},
 {k:'20,200',d:10,clr:1,t:'所以後面那 10 公分，作的功是前面 10 公分的 3 倍。要用後來的位能減掉原來的。',b:'前 10 cm：1.0 J<br>後 10 cm：$4.0-1.0=$ **3.0 J**'}],
 tr:{init:{x:5,k:200},ctl:[{k:'x',n:'伸長量 $x$',min:0,max:20,step:1,u:' cm'},{k:'k',n:'彈性常數 $k$',min:100,max:300,step:50,u:' N/m'}],task:[
  {t:'任務一：彈性常數 200 N/m，讓彈性位能是 1.0 J。',say:'x 要換成公尺再平方。',ok:s=>s.k===200&&s.x===10,r:'$\\frac{1}{2}×200×0.10^2=1.0$ J。'},
  {t:'任務二：彈簧不變，讓彈性位能是 4.0 J。',say:'4 倍的能量，伸長量幾倍？',ok:s=>s.k===200&&s.x===20,r:'伸長量只要 **2 倍**。'}]},
 ck:{say:'要用後來的減掉原來的。',q:'把彈簧由原長壓縮 5 cm，要作功 2 J。再繼續壓 5 cm，還要作多少功？',o:['2 J','6 J','8 J'],a:1,h:['後面愈來愈難壓。','','這是從原長壓到 10 cm 的總功。'],r:'壓到 10 cm 是 $2×4=8$ J，再減掉原來的 2 J，是 **6 J**。'},
 draw({k,s}){const S=(x,c,o=[0,1])=>so('spE',{x,k:c},o);if(k==='try')return S(s.x,s.k);const sp2=(y,L,n=9)=>{let d=`M40 ${y}`;for(let i=1;i<n*2;i++)d+=`L${(40+L*i/(n*2)).toFixed(1)} ${y+(i%2?-10:10)}`;return rc_(28,y-24,12,48,WLL)+`<path d="${d}L${40+L} ${y}" style="fill:none;stroke:currentColor;stroke-width:2"/>`+bxx(40+L,y-16,32,32)};if(k==='guess')return fr(160,sp2(44,150)+sp2(120,210)+dash(130,10,130,150)+PP(130,76,190,76,'')+T(160,92,'x','cx')+PP(130,150,250,150,'')+T(262,154,'2x','cx','start'));if(k==='check')return fr(170,sp2(30,180)+sp2(84,130)+sp2(138,80)+T(262,36,'原長','bd','start')+T(212,90,'壓縮 5 cm','bd','start')+T(162,144,'壓縮 10 cm','bd','start'));return S(...k.split(',').map(Number))}},
{id:'d2a',sec:'d2',s:'彈簧來回運動',title:'彈簧上的物體，哪裡最快？',
 guess:{say:'光滑水平面上，物體接在彈簧上來回運動。',q:'物體在哪裡跑得最快？',o:['伸長最多的地方','彈簧是原長的地方','壓縮最多的地方'],a:1},
 cues:[
 {k:'16',d:10,t:'只有彈力作功，動能和彈性位能的總和不變。',b:'彈力也是保守力|H|$$\\frac{1}{2}mv^2+\\frac{1}{2}kx^2=E$$'},
 {k:'16',d:9,t:'在端點，速率是零，能量全部是彈性位能。',b:'端點：$E=\\frac{1}{2}kR^2$'},
 {k:'16',d:10,t:'在平衡點，彈簧是原長，沒有彈性位能，能量全部是動能，跑得最快。',b:'平衡點：$E=\\frac{1}{2}mv_{\\text{max}}^2$，**最快**'}],
 tr:{init:{R:14},ctl:[{k:'R',n:'振幅 $R$',min:8,max:20,step:1,u:' cm'}],task:[
  {t:'任務一：讓最大速率是 1.00 m/s。',say:'改變振幅，看最大速率。',ok:s=>s.R===10,r:'$\\frac{1}{2}×100×0.10^2=\\frac{1}{2}×1.0×1.00^2$。'},
  {t:'任務二：讓力學能變成剛才的 4 倍。',say:'剛才是 0.50 焦耳。',ok:s=>s.R===20,r:'振幅 **2 倍**，力學能 4 倍，最大速率 2 倍。'}]},
 ck:{say:'能量全部是什麼的時候，速率是零？',q:'物體接在彈簧上來回運動。經過端點時，下面哪一個是對的？',o:['動能最大','彈性位能最大','彈力是零'],a:1,h:['端點的速率是零。','','端點的伸長量最大，彈力也最大。'],r:'端點的能量全部是**彈性位能**。'},
 draw({k,s,dt}){const S=(R,o=[2,3])=>la('shmE',k==='try'?'t':k,{R},dt,o);if(k==='try')return S(s.R);if(k==='guess'||k==='check'){const D=(y,L,n)=>{let d=`M40 ${y}`;for(let i=1;i<18;i++)d+=`L${(40+L*i/18).toFixed(1)} ${y+(i%2?-9:9)}`;return rc_(28,y-20,12,40,WLL)+`<path d="${d}L${40+L} ${y}" style="fill:none;stroke:currentColor;stroke-width:2"/>`+bxx(40+L,y-15,30,30)+T(300,y+5,n,'bd')};return fr(170,D(28,170,'伸長最多')+D(84,120,'原長')+D(140,70,'壓縮最多'))}return S(+k,[0,1,2])}},
{id:'d2b',sec:'d2',s:'木塊撞彈簧',title:'撞得快 2 倍，會多壓多少？',
 guess:{say:'木塊在光滑水平面上滑行，撞上彈簧。速率變成 2 倍。',q:'最大壓縮量變成幾倍？',o:['2 倍','4 倍','不變'],a:0},
 cues:[
 {k:'4,200,0',d:9,t:'木塊撞上彈簧前，能量全部是動能。',b:'$\\frac{1}{2}×0.50×4.0^2=4.0$ J'},
 {k:'4,200,1',d:10,t:'壓縮到最短時，木塊的速率是零，動能全部變成彈性位能。',b:'$\\frac{1}{2}×200×x^2=4.0$<br>$x=0.20$ m'},
 {k:'2,200,1',d:11,t:'速率減半，動能剩 4 分之 1，可是壓縮量也要平方，所以只要減半。',b:'$\\frac{1}{2}mv^2=\\frac{1}{2}kx^2$<br>$x$ 和 $v$ **成正比**'}],
 tr:{init:{v:3,k:100},ctl:[{k:'v',n:'木塊的速率 $v$',min:1,max:4,step:.5,u:'',f:v=>v.toFixed(1)+' m/s'},{k:'k',n:'彈性常數 $k$',min:50,max:450,step:50,u:' N/m'}],task:[
  {t:'任務一：木塊 0.50 kg、速率 4.0 m/s，讓最大壓縮量是 0.20 m。',say:'能量是 4 焦耳。',ok:s=>s.v===4&&s.k===200,r:'$\\frac{1}{2}×200×0.20^2=4.0$ J。'},
  {t:'任務二：彈簧不變，讓最大壓縮量變成 0.10 m。',say:'壓縮量減半，速率呢？',ok:s=>s.v===2&&s.k===200,r:'速率也**減半**，變成 2.0 m/s。'}]},
 ck:{say:'壓縮量和速率有什麼關係？',q:'木塊以 3.0 m/s 撞上彈簧，最多壓縮 6 cm。要壓縮 12 cm，速率要多少？',o:['4.2 m/s','6.0 m/s','12 m/s'],a:1,h:['這是能量 2 倍時的速率。','','這是 4 倍。'],r:'壓縮量 2 倍，速率也要 **2 倍**，$3.0×2=6.0$ m/s。'},
 draw({k,s}){const D=(v,K,c)=>{const x=v*Math.sqrt(.5/K),x0=170,L=150-(c?x*260:0),y=94;let d=`M330 ${y}`;for(let i=1;i<18;i++)d+=`L${(330-L*i/18).toFixed(1)} ${y+(i%2?-11:11)}`;const e=330-L;return gnd(120)+rc_(330,60,14,60,WLL)+`<path d="${d}L${e.toFixed(1)} ${y}" style="fill:none;stroke:currentColor;stroke-width:2.2"/>`+rc_(e-5,72,5,46,'fill:#8b949e')+(c?bxx(e-51,74,46,46)+dash(180,40,180,120)+T(180,32,'原長','sm')+PP(180,146,180+x*260,146,'')+T(190+x*260,151,'x','cx','start'):bxx(60,74,46,46)+VV(112,60,112+v*16,60))};const O=(v,K)=>spn(['動能',(.25*v*v).toFixed(2)+' J'],['最大壓縮量',Math.sqrt(.5/K)*v>.0999?(v*Math.sqrt(.5/K)).toFixed(2)+' m':(v*Math.sqrt(.5/K)).toFixed(2)+' m']);if(k==='try')return fr(160,D(s.v,s.k,1),O(s.v,s.k));if(k==='guess'||k==='check')return fr(160,D(3,200,0));const[v,K,c]=k.split(',').map(Number);return fr(160,D(v,K,c),c?O(v,K):spn(['動能',(.25*v*v).toFixed(2)+' J']))}},
{id:'e1a',sec:'e1',s:'位能的一般式',title:'離地球很遠，位能怎麼算？',
 guess:{say:'把無窮遠處的重力位能當作零。',q:'地球表面的物體，重力位能是正的還是負的？',o:['正的','負的','零'],a:1},
 cues:[
 {k:'1',d:10,t:'離地球很遠時，重力會變小，不能再用 m g h。習慣把無窮遠當作零。',b:'把零位面放在無窮遠|H|$$U=-\\frac{GMm}{r}$$'},
 {k:'2',d:9,t:'r 要從地心量，不是從地面量。',b:'$r$ 從**地心**量'},
 {k:'1',d:10,t:'負號表示物體被地球束縛住。要離開地球，必須給它能量，把負的補到零。',b:'為什麼是負的|H|負的：被地球**束縛住**'},
 {k:'5',d:9,clr:1,t:'離地球愈遠，位能愈大，愈接近零。曲線愈平，引力愈小。',b:'愈遠，位能**愈大**，愈接近零'}],
 tr:{init:{r:3},ctl:[{k:'r',n:'到地心的距離 $r$',min:1,max:8,step:.5,u:'',f:v=>v.toFixed(1)+' R'}],task:[
  {t:'任務一：讓位能是地面的一半，也就是 −0.500。',say:'位能和距離成反比。',ok:s=>s.r===2,r:'距離 **2 倍**，位能的大小變成一半。引力變成 $\\frac{1}{4}$。'},
  {t:'任務二：讓引力是地面的 $\\frac{1}{16}$。'.replace(/\$[^$]*\$/,'16 分之 1'),say:'引力和距離的平方成反比。',ok:s=>s.r===4,r:'距離 **4 倍**。這時候位能是 −0.250。'}]},
 ck:{say:'小心負號。',q:'物體由地面移到離地心 2 倍地球半徑的地方。重力位能怎麼變？',o:['增加','減少','不變'],a:0,h:['','由 −1 變成 −0.5，是變大還是變小？','距離不同，位能就不同。'],r:'由 $-\\frac{GMm}{R}$ 變成 $-\\frac{GMm}{2R}$，負得比較少，是**增加**。'},
 draw({k,s}){const S=(r,o=[0,1])=>so('urg',{r},o);if(k==='try')return S(s.r);if(k==='guess')return fr(170,night(170,earth(90,90,46)+bl(90,36,8,'#f2b84b')+T(300,96,'無窮遠','star').replace('class="tx star"','class="tx" style="fill:#fff"')+`<path d="M150 90h100" style="stroke:#fff;stroke-width:1.8;stroke-dasharray:6 5"/>`));if(k==='check')return fr(170,night(170,earth(110,90,40)+bl(150,90,7,'#f2b84b')+bl(190,90,7,'#8b949e')+`<path d="M110 146h40M110 158h80" style="stroke:#7ee0a0;stroke-width:2.5"/><text x="156" y="150" style="fill:#fff;font-size:13px">R</text><text x="196" y="162" style="fill:#fff;font-size:13px">2R</text>`));return S(+k,k==='5'?[0,1]:[0])}},
{id:'e2a',sec:'e2',s:'衛星的能量',title:'軌道愈高，衛星愈快嗎？',
 guess:{say:'把衛星送到更高的圓形軌道。',q:'速率和力學能怎麼變？',o:['速率變大，力學能變大','速率變小，力學能變大','速率變小，力學能變小'],a:1},
 cues:[
 {k:'2',d:10,t:'引力就是向心合力。整理以後，動能剛好是位能大小的一半。',b:'圓形軌道|H|$$K=\\frac{GMm}{2r}$$'},
 {k:'2',d:9,t:'動能加上位能，總力學能是負的，大小和動能一樣。',b:'$$E=K+U=-\\frac{GMm}{2r}$$'},
 {k:'4',d:10,t:'軌道愈高，速率愈小，動能愈小。',b:'軌道愈高，速率**愈小**'},
 {k:'4',d:10,t:'但是位能增加得更多，所以總力學能變大。要送到更高的軌道，就要供應能量。',b:'力學能**愈大**，要供應能量'}],
 tr:{init:{r:1.5},ctl:[{k:'r',n:'軌道半徑 $r$',min:1.5,max:4,step:.5,u:'',f:v=>v.toFixed(1)+' R'}],task:[
  {t:'任務一：讓動能是 0.250。',say:'動能是 0.5 除以半徑。',ok:s=>s.r===2,r:'$r=2R$，位能 −0.500，力學能 **−0.250**。'},
  {t:'任務二：讓力學能最大。',say:'負得愈少，就愈大。',ok:s=>s.r===4,r:'軌道最**高**時最大，可是這時候速率最小。'}]},
 ck:{say:'動能和力學能的大小有什麼關係？',q:'衛星在圓形軌道上，動能是 $K$。它的力學能是多少？',o:['$K$','$-K$','$-2K$'],a:1,h:['被地球束縛住，力學能是負的。','','這是重力位能。'],r:'位能是 $-2K$，加上 $K$，力學能是 **$-K$**。'},
 draw({k,s,dt}){const S=(r,o=[0,1,2])=>la('orb',k==='try'?'t':k,{r},dt,o);if(k==='try')return S(s.r);if(k==='guess'||k==='check')return fr(210,night(210,ell(180,105,56,56)+(k==='guess'?ell(180,105,92,92)+bl(272,105,7,'#8b949e'):'')+earth(180,105,28)+bl(236,105,7,'#f2b84b')));return S(+k)}},
{id:'e3a',sec:'e3',s:'脫離速度',title:'丟多快，就不會掉回來？',
 guess:{say:'從地面鉛直往上射出物體，不計空氣阻力。',q:'有沒有可能永遠不掉回來？',o:['不可能，一定會掉回來','速率夠大就可以'],a:1},
 cues:[
 {k:'9',d:10,t:'橘線是力學能。和綠色位能曲線相交的地方，動能是零，物體從那裡掉回來。',b:'力學能小於零：**會掉回來**'},
 {k:'11.2',d:11,t:'剛好到得了無窮遠，表示那裡的速率是零，位能也是零，所以總力學能是零。',b:'剛好到得了無窮遠|H|$$\\frac{1}{2}mv_e^2-\\frac{GMm}{R}=0$$'},
 {k:'11.2',d:10,t:'這個速率稱為脫離速度。地球大約是每秒 11.2 公里。',b:'$$v_e=\\sqrt{\\frac{2GM}{R}}$$地球：**11.2 km/s**'},
 {k:'13',d:9,clr:1,t:'它和物體的質量、射出的方向都沒有關係。',b:'和**質量、方向**無關'}],
 tr:{init:{v:8},ctl:[{k:'v',n:'射出的初速',min:4,max:13,step:.1,u:'',f:v=>v.toFixed(1)+' km/s'}],task:[
  {t:'任務一：讓力學能剛好是零。',say:'橘線要和橫軸重疊。',ok:s=>Math.abs(s.v-11.2)<.02,r:'這就是**脫離速度**，11.2 km/s。'},
  {t:'任務二：讓物體到無窮遠時，還有剩餘的速率。',say:'力學能要大於零。',ok:s=>s.v>11.25,r:'超過脫離速度，力學能是**正的**，到無窮遠還在動。'}]},
 ck:{say:'式子裡有沒有物體的質量？',q:'太空船的質量變成 2 倍，從地面脫離需要的速率變成幾倍？',o:['不變','2 倍','$\\sqrt{2}$ 倍'],a:0,h:['','需要的能量才是 2 倍。','看看質量有沒有消掉。'],r:'兩邊的 $m$ 消掉了，脫離速度**不變**。'},
 draw({k,s}){const S=(v,o=[0,1])=>so('esc',{v},o);if(k==='try')return S(s.v,[0,1,2]);if(k==='guess'||k==='check')return fr(180,night(180,earth(180,190,70)+`<path d="M180 66l9 18v26h-18v-26z" style="fill:#e8ecf2;stroke:#8b949e"/><path d="M174 110l6 16l6 -16z" style="fill:#f2b84b"/>`+`<path d="M180 54v-34" style="stroke:#7fb3ff;stroke-width:2.5"/>`+hd(180,20,0,-1,'#7fb3ff',6)));return S(+k)}}
);
const GO={"a1a":[[[0,90]],[[0,120]]],"a2a":[[[0,3]],[[0,1]]],"a2b":[[[0,50],[1,20]],[[1,0],[0,30]]],"a3a":[[[0,6]],[[0,4]]],"a4a":[[[1,2]],[[1,4]]],"a4b":[[[0,30]],[[1,0.8]]],"b1a":[[[0,200]],[[1,250]]],"b2a":[[[0,10]],[[0,20],[1,60]]],"c1a":[[[0,1],[1,0]],[[1,2]]],"c2a":[[[0,20]],[[0,10]]],"c2b":[[[0,60]],[[0,90]]],"c3a":[[[0,2]],[[0,0]]],"c4a":[[[0,2],[1,0.4]],[[0,3],[1,0.2]]],"c5a":[[[0,7.1]],[[0,6]]],"c5b":[[[0,2.5]],[[0,4]]],"d1a":[[[0,10]],[[0,20]]],"d2a":[[[0,10]],[[0,20]]],"d2b":[[[0,4],[1,200]],[[0,2]]],"e1a":[[[0,2]],[[0,4]]],"e2a":[[[0,2]],[[0,4]]],"e3a":[[[0,11.2]],[[0,12.5]]]};LS.forEach(l=>(GO[l.id]||[]).forEach((g,i)=>l.tr.task[i].go=g));
guide({code:'en',book:'index.html',secs:{"a1":{"no":"一","t":"功","p":"3-1 功與動能","hue":0},"a2":{"no":"二","t":"正功、負功與總功","p":"3-1 功與動能","hue":0},"a3":{"no":"三","t":"力和位置的關係圖","p":"3-1 功與動能","hue":0},"a4":{"no":"四","t":"動能與功能定理","p":"3-1 功與動能","hue":0},"b1":{"no":"一","t":"平均功率","p":"3-2 功率","hue":0},"b2":{"no":"二","t":"瞬時功率","p":"3-2 功率","hue":0},"c1":{"no":"一","t":"重力位能","p":"3-3 重力位能與力學能守恆","hue":0},"c2":{"no":"二","t":"力學能守恆","p":"3-3 重力位能與力學能守恆","hue":0},"c3":{"no":"三","t":"保守力","p":"3-3 重力位能與力學能守恆","hue":0},"c4":{"no":"四","t":"有摩擦力的時候","p":"3-3 重力位能與力學能守恆","hue":0},"c5":{"no":"五","t":"鉛直面的圓周運動","p":"3-3 重力位能與力學能守恆","hue":0},"d1":{"no":"一","t":"彈性位能","p":"3-4 彈性位能","hue":0},"d2":{"no":"二","t":"彈簧與力學能守恆","p":"3-4 彈性位能","hue":0},"e1":{"no":"一","t":"重力位能的一般式","p":"3-5 重力位能的一般形式","hue":0},"e2":{"no":"二","t":"衛星的能量","p":"3-5 重力位能的一般形式","hue":0},"e3":{"no":"三","t":"脫離速度","p":"3-5 重力位能的一般形式","hue":0}},lessons:LS});
