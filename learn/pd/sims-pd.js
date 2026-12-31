// 週期運動專用的圖。小角度單擺（老師 2026-12-31 的板書）：大角度 → 小角度 → 把擺錘附近放大，看出 mg sinθ 就是合力
// pzS：擺錘偏在左邊的力圖。p 懸掛點、q 擺角（弧度）、L 擺長、W 重力箭頭的長度；o 選要畫的東西
const pzA=(x1,y1,x2,y2,c,w=3)=>{const D=Math.hypot(x2-x1,y2-y1);if(D<2)return'';const u=(x2-x1)/D,v=(y2-y1)/D,h=Math.min(10,D*.6),k=h/2,bx=x2-u*h,by=y2-v*h,n=a=>a.toFixed(1);return`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(bx)}" y2="${n(by)}" class="ln ${c}"/><path d="M${n(x2)} ${n(y2)}L${n(bx-v*k)} ${n(by+u*k)}L${n(bx+v*k)} ${n(by-u*k)}z" class="hd ${c}"/>`};
const pzL=(x1,y1,x2,y2,c)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${c}"/>`,pzT=(x,y,s,c='',a='middle')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="tx ${c}" text-anchor="${a}">${s}</text>`;
const pzN=(x1,y1,x2,y2)=>{const D=Math.hypot(x2-x1,y2-y1),u=(x2-x1)/D,v=(y2-y1)/D,h=Math.min(16,D*.45),e=h*.64,bx=x2-u*h,by=y2-v*h;return`<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" class="net"/><path d="M${x2} ${y2}L${bx-v*e} ${by+u*e}L${bx+v*e} ${by-u*e}z" class="neth"/>`};
const pzS=(mk,p,q,L,W,o={})=>{const S=Math.sin(q),C=Math.cos(q),b=[p[0]-L*S,p[1]+L*C],big=q>.24,c=[b[0]-S*C*W,b[1]+C*C*W],h=[b[0]+S*C*W,b[1]+S*S*W],w=[b[0],b[1]+W],t=[b[0]+S*C*W,b[1]-C*C*W],r=big?52:36;
 let g=pzL(p[0]-34,p[1],p[0]+34,p[1],'gl')+[-26,-10,6,22].map(i=>pzL(p[0]+i,p[1],p[0]+i+9,p[1]-9,'gl thin')).join('')+pzL(...p,p[0],p[1]+L+(big?18:26),'gl dash')+pzL(...p,...b,'gl')+`<path d="M${p[0]} ${p[1]+r}A${r} ${r} 0 0 1 ${p[0]-r*S} ${p[1]+r*C}" class="gl thin"/>`+(big?pzT(p[0]-67*Math.sin(q/2),p[1]+67*Math.cos(q/2)+5,'θ'):pzT(p[0]+7,p[1]+r+4,'θ','','start'))+pzT(p[0]-L*.2*S-10,p[1]+L*.2*C+4,'擺長 ℓ','','end');
 if(o.ax&&big)g+=pzL(b[0]-C*46,b[1]-S*46,b[0]+C*104,b[1]+S*104,'gl thin dash')+pzL(...b,b[0]-S*116,b[1]+C*116,'gl thin dash')+pzT(b[0]+C*104-4,b[1]+S*104+18,'切線方向','sm');
 if(o.c){if(big&&o.f)g+=pzL(...c,...w,'par')+pzL(...h,...w,'par');g+=pzA(...b,...c,'fc')+pzT(c[0]-7,c[1]+(big?-4:0),'mg cosθ','cfc','end')+pzA(...b,...h,'fc')+(big?pzT(h[0]+4,h[1]-8,'mg sinθ','cfc bd','start'):'')}
 if(big&&o.c&&o.f)g+=`<path d="M${b[0]} ${b[1]+34}A34 34 0 0 1 ${b[0]-34*S} ${b[1]+34*C}" class="gl thin"/>`+pzT(b[0]-46*Math.sin(q/2),b[1]+46*Math.cos(q/2)+5,'θ','sm');
 if(o.f)g+=(big||!o.c?pzA(...b,...w,'f')+mk(b[0]+(big?6:9),w[1]+4,'重力 {mg}','lb f','start'):'')+pzA(...b,...t,'f')+mk(t[0]-(big?12:10),t[1]+6,'張力 {T}','lb f','end');
 if(o.x&&!big)g+=pzL(b[0],b[1],p[0]+44,b[1],'gl thin dash')+pzA(p[0],b[1],...b,'x')+(o.x>1?'':mk(p[0]+8,b[1]-7,'位移 {x}','lb x','start'));
 return{svg:g+`<circle cx="${b[0]}" cy="${b[1]}" r="${big?8:6}" class="b1"/>`,b}};
// 放大鏡：圓心 c、半徑 R。擺線的角度和原圖相同，只有長度放大；X 是放大後的位移長度
const pzZ=(mk,c,R,q,o={})=>{const k=R/118,X=78*k,F=62*k,S=Math.sin(q),C=Math.cos(q),e=[c[0]+34*k,c[1]+26*k],b=[e[0]-X,e[1]],id='pz'+Math.round(c[0]*7+R*3)+(o.id||''),full=R>96;
 return`<clipPath id="${id}"><circle cx="${c[0]}" cy="${c[1]}" r="${R}"/></clipPath><circle cx="${c[0]}" cy="${c[1]}" r="${R}" class="pzb"/><g clip-path="url(#${id})">`+pzL(e[0],c[1]-R,e[0],c[1]+R,'gl dash')+pzL(b[0],b[1],b[0]+S*3*R,b[1]-C*3*R,'gl')+pzL(b[0],b[1],c[0]+R,b[1],'gl thin dash')+pzA(e[0],e[1]-17*k,b[0],b[1]-17*k,'x')+pzN(b[0],b[1],b[0]+F*C,b[1]+F*S)+`<circle cx="${b[0]}" cy="${b[1]}" r="${13*k}" class="b1"/></g>`+(full?mk((e[0]+b[0])/2,b[1]-26,'位移 {x}','lb x','middle')+pzT(c[0],b[1]+38,'合力＝mg sinθ','pzr')+pzT(e[0]+5,b[1]+20,'平衡點','sm','start'):'')};
if(typeof SIMS!=='undefined')SIMS.pz={hue:HUE,side:1,cmp:1,h:320,still:1,btn:{k:'b',n:['角度連續變小，再放大','回到大角度']},
 on(k,s){if(k==='b')s.to=s.b?5:35;else{s.to=s.q;s.b=s.q<=12}},
 ctl:[{k:'q',n:'擺角 θ',u:'°',min:5,max:40,step:1,v:35,live:1}],
 step(s,dt){if(s.e===undefined)s.e=s.q;const d=s.to-s.e,m=dt*(s.b?s.e>13?9:3.2:22);s.e=Math.abs(d)<=m?s.to:s.e+Math.sign(d)*m;s.q=Math.round(s.e)},
 draw(s){const Q=s.e!==undefined&&Math.round(s.e)===s.q?s.e:s.e=s.q,q=rad(Q),z=Math.max(0,Math.min(1,(11-Q)/5)),E=z*z*(3-2*z),mv=Math.max(0,Math.min(1,(20-Q)/10)),p=[238-122*mv,22],L=182-10*mv,W=112;
  const o=pzS(mk,p,q,L,W,{f:1,c:1,ax:1,x:E>0?2:1});let g=o.svg;
  if(E>0){const c0=[(o.b[0]+p[0])/2,o.b[1]],r0=30,c=[c0[0]+(242-c0[0])*E,c0[1]+(158-c0[1])*E],R=r0+(112-r0)*E,D=Math.hypot(c[0]-c0[0],c[1]-c0[1]);
   if(D>R)for(const i of[-1,1]){const a=Math.atan2(c[1]-c0[1],c[0]-c0[0])+i*(PI/2);g+=pzL(c0[0]+r0*Math.cos(a),c0[1]+r0*Math.sin(a),c[0]+R*Math.cos(a),c[1]+R*Math.sin(a),'gl thin dash')}
   g+=`<circle cx="${c0[0]}" cy="${c0[1]}" r="${r0}" class="gl thin"/>`+pzZ(mk,c,R,q)}
  return{svg:g,out:[],say:Q>20?'大角度：重力 mg 拆成沿著繩子的 mg cosθ 和沿著切線的 mg sinθ。mg sinθ 是斜的，和水平方向的夾角就是 θ。':Q>7?'角度變小，切線愈來愈接近水平，mg cosθ 也愈來愈接近和張力 T 抵銷。再調小一點，把擺錘附近放大來看。':'放大圖：擺線幾乎鉛直，張力 T 和 mg cosθ 幾乎抵銷，合力就是 mg sinθ。它幾乎是水平的，方向和位移 x 相反。'}}};
