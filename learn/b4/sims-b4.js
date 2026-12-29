// 電與磁的統一（b4）的圖。多數沿用選修 ma、em、in、ro、wa、op、so 的圖，ears、shift 是本章新做的
const T_=T;
// ===== 取自 ma
(()=>{
// 電流的磁效應（ma）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。磁場綠、電流和電場紅、力紫、速度藍；⊙ 穿出紙面、⊗ 穿入紙面
const HM={ma:1,v:'v',F:'f',B:'x',I:'a',E:'a'},POS='#e8590c',NEG='#2b4a9b',D2=PI/180;
const f1_=v=>(+v).toFixed(1);
const ln_=(x1,y1,x2,y2,st)=>`<line x1="${f1_(x1)}" y1="${f1_(y1)}" x2="${f1_(x2)}" y2="${f1_(y2)}" style="${st}"/>`;
const rc_=(x,y,w,h,st)=>`<rect x="${f1_(x)}" y="${f1_(y)}" width="${f1_(w)}" height="${f1_(h)}" style="${st}"/>`;
const pa_=(d,st)=>`<path d="${d}" style="fill:none;${st}"/>`;
const clip_=(id,x,y,w,h,g)=>`<clipPath id="ma-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#ma-${id})">${g}</g>`;
const A_=(x1,y1,x2,y2,c,lb,dx,dy)=>arr(...[x1,y1,x2,y2].map(v=>+f1_(v)),c,lb,dx,dy);
const N_=(x1,y1,x2,y2,lb,dx,dy)=>net(...[x1,y1,x2,y2].map(v=>+f1_(v)),lb,dx,dy);
const B_=(x,y,r,c)=>ball(f1_(x),f1_(y),r,c);
const chg=(x,y,s,r=9)=>`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:${s>0?POS:s<0?NEG:'#8a93a5'}"/>`+(s?ln_(x-r*.5,y,x+r*.5,y,`stroke:#fff;stroke-width:${Math.max(1.6,r*.2)}`):'')+(s>0?ln_(x,y-r*.5,x,y+r*.5,`stroke:#fff;stroke-width:${Math.max(1.6,r*.2)}`):'');
// ⊙（o>0）、⊗（o<0）：io 是磁場或力的記號，wr 是導線的切口
const io=(x,y,o,r=8,c='var(--x)',w=2)=>r<1.5||!o?'':`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${f1_(r)}" style="fill:light-dark(#fff,#10202e);stroke:${c};stroke-width:${w}"/>`+(o>0?`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${f1_(Math.max(1.4,r*.3))}" style="fill:${c}"/>`:ln_(x-r*.62,y-r*.62,x+r*.62,y+r*.62,`stroke:${c};stroke-width:${w}`)+ln_(x-r*.62,y+r*.62,x+r*.62,y-r*.62,`stroke:${c};stroke-width:${w}`));
const wr=(x,y,o,r=12)=>o?io(x,y,o,r,'var(--a)',3):`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:light-dark(#fff,#10202e);stroke:#8a93a5;stroke-width:3"/>`;
const bg=(x0,y0,x1,y1,dx,dy,o,op=.42)=>{let g='';for(let y=y0;y<=y1+.1;y+=dy)for(let x=x0;x<=x1+.1;x+=dx)g+=io(x,y,o,5.5,'var(--x)',1.4);return`<g style="opacity:${op}">${g}</g>`};
// 磁針：a 是 N 極在畫面上的方向（弧度，y 向上）
const ndl=(x,y,a,L=17,box=1)=>{const u=Math.cos(a),w=-Math.sin(a),p=(k,m)=>f1_(x+u*k-w*m)+' '+f1_(y+w*k+u*m);return(box?`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${L+3}" style="fill:light-dark(#fff,#1a3042);stroke:currentColor;stroke-width:1.3"/>`:'')+`<path d="M${p(L,0)}L${p(0,L*.3)}L${p(0,-L*.3)}z" style="fill:#d7263d"/><path d="M${p(-L,0)}L${p(0,L*.3)}L${p(0,-L*.3)}z" style="fill:#9aa6b8"/>`};
const hd=(x,y,u,v,c,k=5.5)=>`<path d="M${f1_(x+u*k)} ${f1_(y+v*k)}L${f1_(x-u*k-v*k*.9)} ${f1_(y-v*k+u*k*.9)}L${f1_(x-u*k+v*k*.9)} ${f1_(y-v*k-u*k*.9)}z" style="fill:${c}"/>`;
const angL=(x,y,r,a0,a1,t='θ')=>{const p=a=>f1_(x+r*Math.cos(a))+' '+f1_(y-r*Math.sin(a)),m=(a0+a1)/2;return Math.abs(a1-a0)<.05?'':pa_(`M${p(a0)}A${r} ${r} 0 ${Math.abs(a1-a0)>PI?1:0} ${a1>a0?0:1} ${p(a1)}`,'stroke:currentColor;stroke-width:1.5')+T(f1_(x+(r+12)*Math.cos(m)),f1_(y-(r+12)*Math.sin(m)+5),t,'bd')};
const LS='stroke:var(--x);stroke-width:1.8',MC={};
// 磁力線：F(x,y) 給畫面上的磁場，由起點往前後兩個方向描
const trace=(F,x,y,dir,stop,n=700,h=3)=>{let d=`M${f1_(x)} ${f1_(y)}`;for(let k=0;k<n;k++){let[a,b]=F(x,y),m=Math.hypot(a,b)||1e-9;const X=x+a/m*h/2*dir,Y=y+b/m*h/2*dir;[a,b]=F(X,Y);m=Math.hypot(a,b)||1e-9;x+=a/m*h*dir;y+=b/m*h*dir;if(k%2)d+='L'+f1_(x)+' '+f1_(y);if(x<-260||x>620||y<-320||y>560||stop(x,y,k))break}return d};
const pole=C=>(x,y)=>{let a=0,b=0;for(const[X,Y,q]of C){const u=x-X,v=y-Y,r=Math.hypot(u,v)||1e-6;a+=q*u/r**3;b+=q*v/r**3}return[a,b]};
const CS=[...Array(24)].map((_,i)=>[Math.cos(2*PI*(i+.5)/24),Math.sin(2*PI*(i+.5)/24)]);
// 圓形線圈的磁場（必歐—沙伐定律逐段相加）：軸沿 x，y 由軸線量起
const coil=(X,R)=>(x,y)=>{let bx=0,by=0;for(const x0 of X){const a=x-x0;for(const[c,s]of CS){const ry=y-R*c,rz=-R*s,r3=Math.pow(a*a+ry*ry+rz*rz,1.5)||1e-6;bx+=(R-y*c)/r3;by+=a*c/r3}}return[bx,by]};
const sup=(n,e)=>`${n}×10${e}`,sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n),sA=v=>sg(v,0)+' A';
const ud=(x,y0,y1,I)=>ln_(x,y0,x,y1,`stroke:${I?'var(--a)':'#8a93a5'};stroke-width:5;stroke-linecap:round`)+(I?hd(x,(I>0?y0+16:y1-16),0,I>0?-1:1,'var(--a)',9):'');
const IO=o=>`<svg class="ioc" viewBox="0 0 20 20" role="img" aria-label="${o>0?'穿出紙面':'穿入紙面'}"><circle cx="10" cy="10" r="8"/>${o>0?'<circle cx="10" cy="10" r="2.6" class="d"/>':'<path d="M5 5L15 15M5 15L15 5"/>'}</svg>`;

Object.assign(SIMS,{
needles:{side:1,cmp:1,still:1,hue:HM,h:236,ctl:[{k:'I',n:'電流',u:' A',min:-10,max:10,step:2,v:0,fmt:v=>sA(v)}],draw(s){const X=180,Y=120,R=82;let g=`<circle cx="${X}" cy="${Y}" r="${R}" style="fill:none;stroke:var(--x);stroke-width:1.6;stroke-dasharray:5 5"/>`+wr(X,Y,Math.sign(s.I),14);for(let i=0;i<8;i++){const a=i*PI/4,k=s.I*.32,bx=-Math.sin(a)*k,by=Math.cos(a)*k+1;g+=ndl(X+R*Math.cos(a),Y-R*Math.sin(a),Math.hypot(bx,by)<.05?PI/2:Math.atan2(by,bx),16)}g+=A_(30,60,30,24,'dkl')+T(30,78,'北','bd')+T(X,Y+34,s.I?'導線':'導線（沒有電流）','sm');return{svg:g,out:[['導線的電流',!s.I?'0':s.I>0?'流出紙面 '+IO(1):'流入紙面 '+IO(-1),''],['磁場繞的方向',!s.I?'只有地磁':s.I>0?'逆時針':'順時針','']],say:!s.I?'沒有電流，磁針都指向北方，這是地球的磁場。':Math.abs(s.I)<5?'電流還小，磁針同時受地磁影響，沒有完全沿著圓。':'電流很大時，磁針幾乎都沿著圓的切線，排成一圈。'}}},
side:{side:1,cmp:1,still:1,hue:HM,h:206,seg:{k:'m',v:'u',o:[['u','電流向上'],['d','電流向下']]},ctl:[],draw(s){const d=s.m==='u'?1:-1;let g=ud(180,10,196,d);for(const y of[34,80,126,172])for(const[x,r]of[[34,11],[72,7.5],[116,5.5],[158,4]])g+=io(180+x,y,-d,r)+io(180-x,y,d,r);return{svg:g,out:[['導線左側',d>0?'穿出紙面 '+IO(1):'穿入紙面 '+IO(-1),''],['導線右側',d>0?'穿入紙面 '+IO(-1):'穿出紙面 '+IO(1),'']],say:'記號愈大，磁場愈強。愈靠近導線，磁場愈強。'}}},
wireB:{side:1,cmp:1,still:1,hue:HM,h:290,ctl:[{k:'I',n:'電流 I',u:' A',min:2,max:20,step:2,v:10},{k:'r',n:'距離 r',u:' cm',min:1,max:8,step:.5,v:3,fmt:v=>v.toFixed(1)+' cm'}],draw(s){const X=180,Y=82,k=9,B=2*s.I/s.r;let g='';for(const q of[2,4,6,8])g+=`<circle cx="${X}" cy="${Y}" r="${q*k}" style="fill:none;stroke:var(--x);stroke-width:1.1;opacity:.45"/>`;g+=`<circle cx="${X}" cy="${Y}" r="${s.r*k}" style="fill:none;stroke:var(--x);stroke-width:2.2"/>`+hd(X-s.r*k,Y,0,1,'var(--x)')+wr(X,Y,1,7)+ln_(X+7,Y,X+s.r*k,Y,'stroke:currentColor;stroke-width:1.5')+(s.r<1.5?'':T(X+s.r*k/2+4,Y+16,'r','bd'))+A_(X+s.r*k,Y,X+s.r*k,Y-Math.min(74,12+B*2.6),'x')+B_(X+s.r*k,Y,4.5,'dkf')+T(X+s.r*k+4,Y+19,'P','bd')+lab(X+s.r*k+9,Y-Math.min(74,12+B*2.6)+12,'{B}','x');
 const x0=48,y0=268,kx=35,ky=4.4,yB=b=>y0-Math.min(b,21)*ky;let d='';for(let i=0;i<=90;i++){const r=.4+i*.09;if(2*s.I/r<=21)d+=(d?'L':'M')+f1_(x0+r*kx)+' '+f1_(yB(2*s.I/r))}g+=A_(x0,y0,348,y0,'dkl')+A_(x0,y0,x0,164,'dkl')+T(354,y0+18,'r','bd')+T(x0-10,176,'B','cx','end')+pa_(d,'stroke:var(--x);stroke-width:3');[2,4,6,8].forEach(q=>g+=ln_(x0+q*kx,y0,x0+q*kx,y0+4,'stroke:currentColor')+T(x0+q*kx,y0+18,q+' cm','sm'));g+=B<=21?ln_(x0+s.r*kx,y0,x0+s.r*kx,yB(B),'stroke:currentColor;stroke-dasharray:4 4;stroke-width:1.4')+B_(x0+s.r*kx,yB(B),6,'dkf'):T(x0+s.r*kx+8,184,'超出圖的上方','sm','start');return{svg:g,out:[['P 點的磁場 B',B.toFixed(1)+'×10⁻⁵ T','']],say:'距離變成 2 倍，磁場剩下一半。磁場的方向沿著圓的切線。'}}},
coils:{side:1,cmp:1,still:1,hue:HM,h:232,seg:{k:'m',v:'1',o:[['1','1 圈'],['4','4 圈'],['15','很多圈']]},ctl:[],draw(s){const n=+s.m,X=180,Y=116,R=38,sp=n===15?15:26,xs=[...Array(n)].map((_,i)=>X+(i-(n-1)/2)*sp),k='c'+n;if(!MC[k]){const f=coil(xs,R),F=(x,y)=>f(x,y-Y);let q='';for(const o of n===1?[5,14,24]:[6,17,27]){for(const w of[1,-1]){const y=Y+w*o;for(const d of[1,-1])q+=pa_(trace(F,X,y,d,(x,y2,i)=>i>30&&Math.abs(x-X)<3&&Math.abs(y2-Y)>R,900),LS);q+=hd(X+(n===15?0:n===4?0:0),y,1,0,'var(--x)')}}MC[k]=q}let g=clip_('co',4,4,352,224,MC[k]);const r=n===15?6.5:9;xs.forEach(x=>g+=wr(x,Y-R-4,1,r)+wr(x,Y+R+4,-1,r));if(n>1){const e=xs[n-1]+(n===15?20:26);g+=T(e+8,Y+5,'N','bd')+T(xs[0]-(n===15?28:34),Y+5,'S','bd')}return{svg:g,out:[['圈內的磁場',n===1?'不均勻':n===4?'比較整齊':'平行而且間隔相同',''],['圈外的磁場',n===15?'很弱':'散開','']],say:{1:'磁力線穿過線圈後往四面散開，繞一大圈回來。',4:'相鄰線圈之間的磁場接起來，圈內變得比較整齊。',15:'管內幾乎是均勻磁場。磁力線由右端出去，繞到左端進來，像一根磁棒。'}[n]}}},
solen:{side:1,cmp:1,still:1,hue:HM,h:190,seg:{k:'m',v:'u',o:[['u','看得見的一側電流向上'],['d','看得見的一側電流向下']]},ctl:[{k:'N',n:'總圈數 N',u:' 圈',min:200,max:1000,step:100,v:600},{k:'L',n:'管長 L',u:' cm',min:20,max:50,step:5,v:30},{k:'I',n:'電流 I',u:' A',min:.5,max:4,step:.5,v:2,fmt:v=>v.toFixed(1)+' A'}],draw(s){const w=s.L*4.6,x0=180-w/2,x1=180+w/2,Y=84,R=38,n=Math.round(s.N/50),u=s.m==='u',c='var(--a)',nn=s.N/(s.L/100),B=4*PI*1e-4*nn*s.I;let g=rc_(x0,Y-R,w,2*R,'fill:#c9b28a;opacity:.45')+`<ellipse cx="${x0}" cy="${Y}" rx="9" ry="${R}" style="fill:#c9b28a;opacity:.6"/><ellipse cx="${x1}" cy="${Y}" rx="9" ry="${R}" style="fill:#c9b28a;opacity:.75"/>`;for(let i=0;i<n;i++){const x=x0+w*(i+.5)/n;g+=pa_(`M${f1_(x-4)} ${Y+R}Q${f1_(x-9)} ${Y} ${f1_(x+3)} ${Y-R}`,`stroke:${c};stroke-width:3;stroke-linecap:round`);if(i%Math.ceil(n/5)===Math.floor(Math.ceil(n/5)/2))g+=hd(x-4.5,Y,.06*(u?1:-1),u?-1:1,c,7)}const d=u?-1:1,e=u?x0:x1,o=u?x1:x0,al=Math.min(40,12+B*2.2);g+=A_(e+d*12,Y,e+d*(12+al),Y,'x')+A_(o-d*(12+al),Y,o-d*12,Y,'x')+T(e+d*22,Y-24,'N 極','bd')+T(o-d*22,Y-24,'S 極','bd')+lab(e+d*26,Y+26,'{B}','x','middle')+ln_(x0,150,x1,150,'stroke:currentColor;stroke-width:1.3')+ln_(x0,144,x0,156,'stroke:currentColor')+ln_(x1,144,x1,156,'stroke:currentColor')+T(180,172,'L＝'+s.L+' cm','bd');return{svg:g,out:[['每公尺的圈數 n',nn.toFixed(0)+' 圈／m','N／L'],['管內的磁場 B',B.toFixed(1)+'×10⁻³ T','']],say:`磁場在管內向${u?'左':'右'}，由 N 極出去。圖上每一條紅線代表 50 圈。`}}},
push:{side:1,cmp:1,still:1,hue:HM,h:236,ctl:[{k:'q',n:'導線的方向（由右邊量起）',u:'°',min:0,max:345,step:15,v:30},{k:'I',n:'電流 I',u:' A',min:-4,max:4,step:1,v:3,fmt:v=>sA(v)}],draw(s){const X=180,Y=118,L=66,a=s.q*D2,c=Math.cos(a),S=Math.sin(a),d=Math.sign(s.I),F=s.I*20;let g=bg(24,22,340,214,45,48,-1)+ln_(X-L*c,Y+L*S,X+L*c,Y-L*S,`stroke:${d?'var(--a)':'#8a93a5'};stroke-width:5;stroke-linecap:round`)+(d?hd(X+d*L*.66*c,Y-d*L*.66*S,d*c,-d*S,'var(--a)',9)+T(f1_(X+d*(L+13)*c),f1_(Y-d*(L+13)*S+5),'I','ca')+A_(X,Y,X-F*S,Y-F*c,'f')+lab(f1_(X-(F+d*14)*S),f1_(Y-(F+d*14)*c+5),'{F}','f','middle'):'');return{svg:g,out:[['磁力 F',d?Math.abs(s.I)+' 份':'0',''],['磁場 B','穿入紙面 '+IO(-1),'']],say:d?'大拇指指電流，四指穿入紙面，掌心就是磁力的方向。磁力一直和導線垂直。':'沒有電流，就沒有磁力。'}}},
motor:{side:1,cmp:1,hue:HM,h:290,seg:{k:'m',v:'c',o:[['c','有換向器'],['n','沒有換向器']]},ctl:[],step(s,dt){if(s.M!==s.m){s.M=s.m;s.a=2.5;s.w=0;s.H=[];s.c=0}const S=Math.sin(s.a),t=s.m==='c'?Math.abs(S):S;s.w+=(t*9-s.w*(s.m==='c'?1.9:1.1))*dt;s.a-=s.w*dt;s.c=(s.c||0)+dt;if(s.c>.05){s.c=0;s.H.push(t);if(s.H.length>120)s.H.shift()}},draw(s){const X=130,Y=104,b=64,a=s.a??2.5,S=Math.sin(a),c=Math.cos(a),r=s.m==='c'&&S<0?-1:1,e1=[X-b*S,Y-b*c],e2=[X+b*S,Y+b*c],t=s.m==='c'?Math.abs(S):S;let g=rc_(4,58,38,92,'fill:#d7263d')+rc_(218,58,38,92,'fill:#9aa6b8')+`<text x="23" y="110" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:18px">N</text><text x="237" y="110" text-anchor="middle" style="fill:#17303f;font-weight:700;font-size:18px">S</text>`;for(const y of[66,104,142])g+=`<g style="opacity:.34">${A_(46,y,214,y,'x')}</g>`;g+=ln_(...e1,...e2,'stroke:#b5793f;stroke-width:7')+A_(e1[0],e1[1],e1[0],e1[1]-r*34,'f')+A_(e2[0],e2[1],e2[0],e2[1]+r*34,'f')+wr(...e1,r,10)+wr(...e2,-r,10);const h1=[X-(b-19)*S,Y-(b-19)*c];g+=`<circle cx="${f1_(h1[0])}" cy="${f1_(h1[1])}" r="5" style="fill:var(--v)"/>`;const p=(R,q)=>f1_(X+R*Math.cos(q))+' '+f1_(Y-R*Math.sin(q)),q0=a+PI/2;if(s.m==='c'){for(const[k,cl]of[[0,'#c9852b'],[1,'#7a8aa8']]){const m=q0+k*PI;g+=pa_(`M${p(15,m-1.35)}A15 15 0 0 0 ${p(15,m+1.35)}`,`stroke:${cl};stroke-width:7`)}g+=rc_(X-32,Y-6,12,12,'fill:#3c4657')+rc_(X+20,Y-6,12,12,'fill:#3c4657')}else g+=B_(X,Y,5,'dkf');g+=T(306,80,s.m==='c'?'棕、灰兩半環':'電流方向','sm')+T(306,98,s.m==='c'?'是換向器':'固定不變','sm')+(s.m==='c'?T(306,124,'黑色方塊','sm')+T(306,142,'是電刷','sm'):'')+T(X,20,'藍點：同一邊的記號','sm');const x0=44,y0=236,H=s.H||[];g+=A_(x0,y0,350,y0,'dkl')+A_(x0,y0+36,x0,186,'dkl')+T(x0-6,198,'τ','cf','end')+T(348,y0+18,'時間','sm','end')+(H.length>1?pa_(H.map((v,i)=>(i?'L':'M')+f1_(x0+i*2.45)+' '+f1_(y0-v*34)).join(''),'stroke:var(--f);stroke-width:2.6'):'');return{svg:g,out:[['力矩的方向',Math.abs(t)<.04?'力矩是零':t>0?'順時針':'逆時針','']],say:s.m==='c'?'每轉半圈，線圈裡的電流反向一次，左邊永遠受力向上，力矩一直是順時針。':'轉過頭以後力矩反向，把線圈拉回來。來回擺動，最後停在線圈面和磁場垂直的位置。'}}},
});
})();
// ===== 取自 em
(()=>{
// 電磁感應（em）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。磁場綠、電流和電場紅、力紫、速度藍；⊙ 穿出紙面、⊗ 穿入紙面
const HM={ma:1,v:'v',F:'f',B:'x',I:'a',E:'a'},POS='#e8590c',NEG='#2b4a9b',D2=PI/180;
const f1_=v=>(+v).toFixed(1);
const ln_=(x1,y1,x2,y2,st)=>`<line x1="${f1_(x1)}" y1="${f1_(y1)}" x2="${f1_(x2)}" y2="${f1_(y2)}" style="${st}"/>`;
const rc_=(x,y,w,h,st)=>`<rect x="${f1_(x)}" y="${f1_(y)}" width="${f1_(w)}" height="${f1_(h)}" style="${st}"/>`;
const pa_=(d,st)=>`<path d="${d}" style="fill:none;${st}"/>`;
const clip_=(id,x,y,w,h,g)=>`<clipPath id="em-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#em-${id})">${g}</g>`;
const A_=(x1,y1,x2,y2,c,lb,dx,dy)=>arr(...[x1,y1,x2,y2].map(v=>+f1_(v)),c,lb,dx,dy);
const N_=(x1,y1,x2,y2,lb,dx,dy)=>net(...[x1,y1,x2,y2].map(v=>+f1_(v)),lb,dx,dy);
const B_=(x,y,r,c)=>ball(f1_(x),f1_(y),r,c);
const chg=(x,y,s,r=9)=>`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:${s>0?POS:s<0?NEG:'#8a93a5'}"/>`+(s?ln_(x-r*.5,y,x+r*.5,y,`stroke:#fff;stroke-width:${Math.max(1.6,r*.2)}`):'')+(s>0?ln_(x,y-r*.5,x,y+r*.5,`stroke:#fff;stroke-width:${Math.max(1.6,r*.2)}`):'');
// ⊙（o>0）、⊗（o<0）：io 是磁場或力的記號，wr 是導線的切口
const io=(x,y,o,r=8,c='var(--x)',w=2)=>r<1.5||!o?'':`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${f1_(r)}" style="fill:light-dark(#fff,#10202e);stroke:${c};stroke-width:${w}"/>`+(o>0?`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${f1_(Math.max(1.4,r*.3))}" style="fill:${c}"/>`:ln_(x-r*.62,y-r*.62,x+r*.62,y+r*.62,`stroke:${c};stroke-width:${w}`)+ln_(x-r*.62,y+r*.62,x+r*.62,y-r*.62,`stroke:${c};stroke-width:${w}`));
const wr=(x,y,o,r=12)=>o?io(x,y,o,r,'var(--a)',3):`<circle cx="${f1_(x)}" cy="${f1_(y)}" r="${r}" style="fill:light-dark(#fff,#10202e);stroke:#8a93a5;stroke-width:3"/>`;
const bg=(x0,y0,x1,y1,dx,dy,o,op=.42)=>{let g='';for(let y=y0;y<=y1+.1;y+=dy)for(let x=x0;x<=x1+.1;x+=dx)g+=io(x,y,o,5.5,'var(--x)',1.4);return`<g style="opacity:${op}">${g}</g>`};
const hd=(x,y,u,v,c,k=5.5)=>`<path d="M${f1_(x+u*k)} ${f1_(y+v*k)}L${f1_(x-u*k-v*k*.9)} ${f1_(y-v*k+u*k*.9)}L${f1_(x-u*k+v*k*.9)} ${f1_(y-v*k-u*k*.9)}z" style="fill:${c}"/>`;
const angL=(x,y,r,a0,a1,t='θ')=>{const p=a=>f1_(x+r*Math.cos(a))+' '+f1_(y-r*Math.sin(a)),m=(a0+a1)/2;return Math.abs(a1-a0)<.05?'':pa_(`M${p(a0)}A${r} ${r} 0 ${Math.abs(a1-a0)>PI?1:0} ${a1>a0?0:1} ${p(a1)}`,'stroke:currentColor;stroke-width:1.5')+T(f1_(x+(r+12)*Math.cos(m)),f1_(y-(r+12)*Math.sin(m)+5),t,'bd')};
// 圓形線圈的磁場（必歐—沙伐定律逐段相加）：軸沿 x，y 由軸線量起
const sup=(n,e)=>`${n}×10${e}`,sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n),sA=v=>sg(v,0)+' A';
const IO=o=>`<svg class="ioc" viewBox="0 0 20 20" role="img" aria-label="${o>0?'穿出紙面':'穿入紙面'}"><circle cx="10" cy="10" r="8"/>${o>0?'<circle cx="10" cy="10" r="2.6" class="d"/>':'<path d="M5 5L15 15M5 15L15 5"/>'}</svg>`;
// 棒形磁鐵：中心 (x,y)，v=1 是直立；d>0 時 N 極在右方（直立時在下方）
const MC={};
const mag=(x,y,L,h,d,v=0)=>{const n=['#d7263d','N','#fff'],q=['#9aa6b8','S','#17303f'],[a,b]=d>0?[q,n]:[n,q],R=(X,Y,c)=>(v?rc_(X-h/2,Y-L/4,h,L/2,'fill:'+c[0])+`<text x="${f1_(X)}" y="${f1_(Y+6)}"`:rc_(X-L/4,Y-h/2,L/2,h,'fill:'+c[0])+`<text x="${f1_(X)}" y="${f1_(Y+6)}"`)+` text-anchor="middle" style="fill:${c[2]};font-weight:700;font-size:16px">${c[1]}</text>`;return v?R(x,y-L/4,a)+R(x,y+L/4,b):R(x-L/4,y,a)+R(x+L/4,y,b)};
// 檢流計：d 由 −1 到 1
const gal=(x,y,d,r=30)=>{const a=PI/2-d*1.05;return`<path d="M${x-r} ${y}A${r} ${r} 0 0 1 ${x+r} ${y}z" style="fill:light-dark(#fff,#1a3042);stroke:currentColor;stroke-width:1.6"/>`+[-1,0,1].map(q=>{const b=PI/2-q*1.05;return ln_(x+(r-6)*Math.cos(b),y-(r-6)*Math.sin(b),x+r*Math.cos(b),y-r*Math.sin(b),'stroke:currentColor;stroke-width:1.4')}).join('')+ln_(x,y,x+(r-7)*Math.cos(a),y-(r-7)*Math.sin(a),'stroke:var(--a);stroke-width:3')+B_(x,y,3.5,'dkf')};
// 電阻：水平或直立的鋸齒線
const rz=(x0,y0,x1,y1,st='stroke:currentColor;stroke-width:2.4')=>{const L=Math.hypot(x1-x0,y1-y0),u=(x1-x0)/L,w=(y1-y0)/L;let d=`M${f1_(x0)} ${f1_(y0)}`;for(let i=0;i<8;i++){const k=L*(i+.5)/8,s=i%2?7:-7;d+=`L${f1_(x0+u*k-w*s)} ${f1_(y0+w*k+u*s)}`}return pa_(d+`L${f1_(x1)} ${f1_(y1)}`,st)};
// 座標軸：原點 (x,y)、寬 w、往上 u、往下 d
const ax=(x,y,w,u,d,lx,ly,c='')=>A_(x,y,x+w,y,'dkl')+A_(x,y+d,x,y-u,'dkl')+T(x+w,y+17,lx,'bd','end')+T(x-7,y-u+12,ly,c||'bd','end');
const plot=(x0,y0,k,h,n,f,st)=>{let d='';for(let i=0;i<=n;i++)d+=(i?'L':'M')+f1_(x0+k*i/n)+' '+f1_(y0-h*f(i/n));return pa_(d,st)};
const RED='stroke:var(--a);stroke-width:3',GRN='stroke:var(--x);stroke-width:3',DSH='stroke:currentColor;stroke-dasharray:4 5;stroke-width:1.2;opacity:.7',WIR='stroke:currentColor;stroke-width:2.2';
// 矩形線圈：o>0 逆時針、o<0 順時針、0 沒有電流
const loop=(x,y,w,h,o,q=8)=>{const c=o?'var(--a)':'#8a93a5';let g=rc_(x,y,w,h,`fill:none;stroke:${c};stroke-width:4`);if(o&&w>24)g+=hd(x+w/2,y,-o,0,c,q)+hd(x+w/2,y+h,o,0,c,q);if(o)g+=hd(x,y+h/2,0,o,c,q)+hd(x+w,y+h/2,0,-o,c,q);return g};
const TUR=o=>o>0?'逆時針':'順時針';
const wl=p=>{const v=10**p,u=v>=1e3?[1e3,' km']:v>=1?[1,' m']:v>=.01?[.01,' cm']:v>=1e-3?[1e-3,' mm']:v>=1e-6?[1e-6,' μm']:v>=1e-9?[1e-9,' nm']:[1e-12,' pm'],n=v/u[0];return(n>=100?Math.round(n/10)*10:n>=10?Math.round(n):n.toFixed(1))+u[1]};

Object.assign(SIMS,{
faraday:{side:1,cmp:1,hue:HM,h:236,seg:{k:'m',v:'N',o:[['N','N 極在前'],['S','S 極在前']]},ctl:[{k:'v',n:'移動的快慢',u:'',min:1,max:3,step:1,v:2,fmt:v=>['','慢','中等','快'][v]}],step(s,dt){s.t=(s.t||0)+dt},draw(s){const M=1.6/s.v,T0=2*M+2.4,t=Math.max(0,s.t||0)%T0,sm=q=>q*q*(3-2*q);let p,ph;if(t<.8)[p,ph]=[0,0];else if(t<.8+M)[p,ph]=[(t-.8)/M,1];else if(t<1.6+M)[p,ph]=[1,2];else if(t<1.6+2*M)[p,ph]=[1-(t-1.6-M)/M,3];else[p,ph]=[0,0];const sg1=s.m==='N'?1:-1,r=ph%2?6*p*(1-p)/1.5*s.v/3:0,I=r*(ph===1?1:-1)*sg1,x=72+sm(p)*150,Y=74;const el=(i,b)=>{const X=226+i*17;return`<path d="M${X} ${Y-46}A11 46 0 0 ${b?0:1} ${X} ${Y+46}" style="fill:none;stroke:${Math.abs(I)>.04?'var(--a)':'#b0713a'};stroke-width:4;opacity:${b?.45:1}"/>`};let g='';for(let i=0;i<6;i++)g+=el(i,1);g+=mag(x,Y,120,34,sg1);for(let i=0;i<6;i++)g+=el(i,0);g+=pa_(`M226 ${Y+46}V200H238M311 ${Y+46}V200H298`,WIR)+gal(268,206,I)+T(268,226,'檢流計','sm');if(ph%2)g+=A_(x-(ph===1?30:-30),Y+34,x+(ph===1?30:-30),Y+34,'v')+lab(x,Y+54,'{v}','v','middle');return{svg:g,out:[['磁棒',['靜止','正在插入','停在線圈裡','正在抽出'][ph],''],['感應電流',Math.abs(I)>.04?(I>0?'指針偏右':'指針偏左'):'0','']],say:['磁棒不動，沒有電流。','插入時，指針偏向一邊。動得愈快，偏得愈多。','磁棒雖然在線圈裡，但是不動，所以電流是零。','抽出時，指針偏向另一邊。'][ph]}}},
ways:{side:1,cmp:1,hue:HM,h:230,seg:{k:'m',v:'1',o:[['1','磁場變強'],['2','磁場變弱'],['3','面積變小'],['4','轉動線圈'],['5','整個平移']]},ctl:[],step(s,dt){if(s._m!==s.m){s._m=s.m;s.t=0}s.t=(s.t||0)+dt},draw(s){const t=Math.max(0,s._m===s.m?s.t||0:0)%4.2,p=t<.7?0:t<3?(t-.7)/2.3:1,mv=t>=.7&&t<3,X=180,Y=112;let q=1,w=164,h=124,x=X,z=0;if(s.m==='1')q=p;if(s.m==='2')q=1-p;if(s.m==='3')w=164-90*p;if(s.m==='4')w=164*Math.cos(p*78*D2);if(s.m==='5')x=X-60+120*p;let g='',n=0;const inn=(a,b)=>Math.abs(a-x)<w/2&&Math.abs(b-Y)<h/2;for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++){const a=X+i*40,b=Y+j*40;g+=io(a,b,-1,6,'var(--x)',1.5);if(inn(a,b))n++}for(let i=-4;i<4;i++)for(let j=-3;j<=2;j++){const a=X+i*40+20,b=Y+j*40+20;if(b<6||b>224)continue;g+=`<g style="opacity:${f1_(q)}">${io(a,b,-1,6,'var(--x)',1.5)}</g>`;if(inn(a,b))n+=q}const up=s.m==='1',o=mv&&s.m!=='5'?(up?1:-1):0;g+=loop(x-w/2,Y-h/2,w,h,o);if(s.m==='4')g+=ln_(X,Y-h/2-14,X,Y+h/2+14,DSH)+T(X+6,Y+h/2+26,'轉軸','sm','start');if(s.m==='5'&&mv)g+=A_(x-20,Y-h/2-16,x+24,Y-h/2-16,'v');return{svg:g,out:[['磁力線數目',{1:'增加',5:'不變'}[s.m]||'減少',''],['感應電流',s.m==='5'?'沒有':mv?'有':'改變時才有','']],say:{1:'磁場變強，⊗ 變密，線圈裡的磁力線增加。',2:'磁場變弱，線圈裡的磁力線減少。電流的方向和變強時相反。',3:'線圈縮小，圈住的磁力線減少。',4:'線圈轉到側面，能通過的磁力線愈來愈少。',5:'在均勻磁場中平移，一邊少了幾條，另一邊補進幾條，總數不變。'}[s.m].replace(/⊗/g,IO(-1))}}},
lenz:{side:1,cmp:1,hue:HM,h:268,seg:{k:'m',v:'Na',o:[['Na','N 極靠近'],['Nb','N 極遠離'],['Sa','S 極靠近'],['Sb','S 極遠離']]},ctl:[],step(s,dt){if(s._m!==s.m){s._m=s.m;s.t=0}s.t=(s.t||0)+dt},draw(s){const N=s.m[0]==='N',near=s.m[1]==='a',t=Math.min(1,(Math.max(0,s._m===s.m?s.t||0:0)%3)/2.2),p=near?t:1-t,y=52+p*46,X=150,Y=198,o=(N?1:-1)*(near?1:-1),up=N===near;let g=`<ellipse cx="${X}" cy="${Y}" rx="92" ry="26" style="fill:none;stroke:var(--a);stroke-width:5"/>`;const bdn=N;for(const d of[-1,1])g+=A_(X+d*34,bdn?Y-32:Y+38,X+d*34,bdn?Y+38:Y-32,'x');g+=mag(X,y,84,30,N?1:-1,1)+hd(X+4*o,Y+26,o,0,'var(--a)',10)+hd(X-4*o,Y-26,-o,0,'var(--a)',7)+A_(X-58,y+(near?-22:22),X-58,y+(near?22:-22),'v')+lab(X-68,y+5,'{v}','v','end')+T(X+100,Y+5,'感應電流','ca','start')+lab(X-48,Y+62,'磁棒的{B}','x','end');g+=ln_(X+140,Y-44,X+140,Y-88,'stroke:var(--x);stroke-width:4;stroke-dasharray:6 4')+hd(X+140,up?Y-92:Y-40,0,up?-1:1,'var(--x)',9)+T(X+140,Y-106,'感應電流的磁場','cx');const fy=near?-1:1;g+=A_(X+30,y,X+30,y+fy*40,'f')+lab(X+38,y+fy*30+5,'磁力','f');return{svg:g,out:[['磁通量',near?'增加':'減少',''],['電流（由上往下看）',TUR(o),''],['磁棒受的磁力',near?'向上，排斥':'向下，吸引','']],say:`磁棒的磁場在線圈處向${N?'下':'上'}。磁通量${near?'增加':'減少'}，感應電流的磁場要${near?'反':'同'}方向，所以向${up?'上':'下'}。`}}},
gen:{side:1,cmp:1,hue:HM,h:330,ctl:[{k:'w',n:'轉速',u:' 倍',min:.5,max:2,step:.5,v:1,fmt:v=>v.toFixed(1)+' 倍'}],step(s,dt){s.t=((s.t??.55)+dt*.9)%8},draw(s){const t=s.t??.55,a=s.w*t*PI/2,X=180,Y=66,R=46,c=Math.cos(a),n=Math.sin(a),e=n;let g='';for(const y of[-42,-14,14,42])g+=`<g style="opacity:.55">${A_(76,Y+y,286,Y+y,'x')}</g>`;g+=rc_(20,Y-54,46,108,'fill:#d7263d')+rc_(294,Y-54,46,108,'fill:#9aa6b8')+`<text x="43" y="${Y+8}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:20px">N</text><text x="317" y="${Y+8}" text-anchor="middle" style="fill:#17303f;font-weight:700;font-size:20px">S</text>`+ln_(X+n*R,Y+c*R,X-n*R,Y-c*R,'stroke:#b0713a;stroke-width:4')+ln_(X,Y,X+c*40,Y-n*40,'stroke:currentColor;stroke-width:2;stroke-dasharray:5 4')+hd(X+c*44,Y-n*44,c,-n,'currentColor',5)+wr(X-n*R,Y-c*R,Math.abs(e)<.05?0:Math.sign(e),10)+wr(X+n*R,Y+c*R,Math.abs(e)<.05?0:-Math.sign(e),10)+B_(X,Y,3,'dkf');const x0=44,k=36,g1=184,g2=274;g+=A_(x0,g1,350,g1,'dkl')+A_(x0,g1+34,x0,g1-46,'dkl')+T(x0-8,g1-34,'φ','cx','end')+T(348,g1+16,'t','bd','end')+plot(x0,g1,8*k,26,160,p=>Math.cos(s.w*p*8*PI/2),GRN)+A_(x0,g2,350,g2,'dkl')+A_(x0,g2+50,x0,g2-54,'dkl')+T(x0-8,g2-42,'ε','ca','end')+T(348,g2+16,'t','bd','end')+plot(x0,g2,8*k,22*s.w,160,p=>Math.sin(s.w*p*8*PI/2),RED);const P=x0+t*k;g+=ln_(P,g1-26*c,P,g2-22*s.w*n,DSH)+B_(P,g1-26*c,5,'dkf')+B_(P,g2-22*s.w*n,5,'dkf');return{svg:g,out:[['磁通量 φ',sg(c,2)+' 倍',''],['電動勢 ε',sg(n*s.w,2)+' 倍','']],say:(Math.abs(c)>.97?'線圈面和磁場垂直，磁通量最大，電動勢接近零。':Math.abs(n)>.97?'線圈面和磁場平行，磁通量接近零，電動勢最大。':'轉速變成 2 倍，電動勢的最大值也變成 2 倍，週期變成一半。')+'兩個量都以轉速 1.0 倍時的最大值為 1 倍。'}}},
trans:{side:1,cmp:1,still:1,hue:HM,h:220,ctl:[{k:'p',n:'主線圈的匝數 N₁',u:' 匝',min:400,max:1000,step:200,v:1000},{k:'q',n:'副線圈的匝數 N₂',u:' 匝',min:200,max:1000,step:200,v:200}],draw(s){const V=110*s.q/s.p,I=V/11,J=I*s.q/s.p;let g=`<path d="M106 34H254V186H106zM140 66V154H220V66z" style="fill:#aeb8c6;stroke:#5d667c;stroke-width:1.5;fill-rule:evenodd"/>`;const co=(x,n,d)=>{const m=Math.round(n/100),h=Math.min(9,84/m),y0=110-h*(m-1)/2;let q='';for(let i=0;i<m;i++)q+=ln_(x-22,y0+i*h+2,x+22,y0+i*h-2,`stroke:#b0541f;stroke-width:${f1_(Math.min(4,h*.62))};stroke-linecap:round`);return q+pa_(`M${x+d*22} ${f1_(y0)}H${x+d*46}V58H${x+d*78}V${d<0?92:86}M${x+d*22} ${f1_(y0+h*(m-1))}H${x+d*46}V162H${x+d*78}V${d<0?128:134}`,WIR)};g+=co(123,s.p,-1)+co(237,s.q,1)+`<circle cx="45" cy="110" r="18" style="fill:light-dark(#fff,#1a3042);stroke:currentColor;stroke-width:2"/>`+pa_('M35 110Q40 98 45 110T55 110','stroke:currentColor;stroke-width:2.2')+rz(315,86,315,134)+T(45,204,'110 V','bd')+T(315,204,'11 Ω','bd')+T(180,204,'軟鐵心','sm')+T(123,24,'主線圈','bd')+T(237,24,'副線圈','bd');return{svg:g,out:[['副線圈的電壓 V₂',V.toFixed(0)+' V',''],['副線圈的電流 I₂',I.toFixed(1)+' A',''],['主線圈的電流 I₁',J.toFixed(2)+' A',''],['傳送的功率',(V*I).toFixed(0)+' W','']],say:s.q===s.p?'匝數相同，電壓不變。':s.q>s.p?'副線圈的匝數比較多，電壓升高。功率要由主線圈供應，所以主線圈的電流更大。':'副線圈的匝數比較少，電壓降低，副線圈的電流比主線圈大。'}}},
grid:{side:1,cmp:1,still:1,hue:HM,h:220,ctl:[{k:'n',n:'輸電的電壓 V',u:'',min:0,max:5,step:1,v:0,fmt:v=>[10,20,50,100,200,345][v]+' kV'}],draw(s){const V=[10,20,50,100,200,345][s.n],I=1e3/V,L=I*I*5/1e3,y=116,tw=x=>pa_(`M${x-14} ${y}L${x-4} 40H${x+4}L${x+14} ${y}M${x-20} 54H${x+20}M${x-15} 70H${x+15}M${x-10} 88L${x+12} 104M${x+10} 88L${x-12} 104`,'stroke:#5d667c;stroke-width:2');let g=rc_(8,70,52,46,'fill:#8a93a5')+`<path d="M14 70L18 40H30L34 70z" style="fill:#aeb8c6"/>`+`<path d="M300 116V82L326 60L352 82V116z" style="fill:#e9a23b"/>`+rc_(318,94,16,22,'fill:#7a4a16')+rc_(72,90,26,26,'fill:#5d667c')+rc_(262,90,26,26,'fill:#5d667c')+tw(134)+tw(226);const w=1.5+Math.min(8,I*.075);g+=pa_(`M85 90V64Q110 62 134 54Q180 72 226 54Q250 62 275 64V90`,`stroke:var(--a);stroke-width:${f1_(w)}`)+ln_(4,y,356,y,'stroke:#6b8e4e;stroke-width:4')+T(34,134,'電廠','sm')+T(85,134,'升壓','sm')+T(180,134,'輸電線','sm')+T(275,134,'降壓','sm')+T(326,134,'住家','sm')+T(20,164,'送出的功率 1000 kW','sm','start')+rc_(20,172,320,22,'fill:var(--x);opacity:.6')+rc_(20+320*(1-L/1e3),172,320*L/1e3,22,'fill:var(--a)')+T(340,212,'紅色是電線上的損失','sm','end');return{svg:g,out:[['輸電線的電流 I',(I<10?I.toFixed(1):I.toFixed(0))+' A','P/V'],['損失的功率',(L>=1?L.toFixed(L<10?1:0)+' kW':(L*1e3).toFixed(0)+' W'),'I^2r'],['損失的比例',(L/10).toFixed(L<1?3:L<10?2:1)+' %','']],say:'電壓變成 10 倍，電流變成十分之一，損失變成百分之一。'}}},
tube:{side:1,cmp:1,wait:1,hue:HM,h:300,btn:{k:'go',n:['放下','再放一次']},on(k,s){if(k==='go')s.t=0},ctl:[],step(s,dt){if(!s.go){s.go=true;s.t=0}s.t=(s.t||0)+dt},draw(s){const t=s.go?Math.max(0,s.t||0):0,y0=52,H=196,fall=(vt)=>{const g0=520;if(!vt)return .5*g0*t*t;const k=vt/g0;return vt*(t-k*(1-Math.exp(-t/k)))},D=[['塑膠管',0,'#8fb7d9'],['切縫的銅管',210,'#c98b4a'],['完整的銅管',62,'#c98b4a']];let g='',o=[];D.forEach(([n,vt,c],i)=>{const x=66+i*114,y=Math.min(H+18,fall(vt)),inn=y>4&&y<H-6;g+=rc_(x-24,y0,48,H,`fill:${c};opacity:.35`)+rc_(x-28,y0,9,H,'fill:'+c)+rc_(x+19,y0,9,H,'fill:'+c)+mag(x,y0-22+y,34,22,1,1).replace(/font-size:16px/g,'font-size:12px')+T(x,H+y0+40,n,'bd');if(i===1)g+=ln_(x,y0,x,y0+H,'stroke:light-dark(#fff,#10202e);stroke-width:3;opacity:.8');if(i===2&&inn){g+=pa_(`M${x-17} ${f1_(y0-22+y+27)}A17 5 0 0 0 ${x+17} ${f1_(y0-22+y+27)}`,'stroke:var(--a);stroke-width:3')+pa_(`M${x-17} ${f1_(y0-22+y-25)}A17 5 0 0 0 ${x+17} ${f1_(y0-22+y-25)}`,'stroke:var(--a);stroke-width:3')}o.push([n,!s.go?'還沒放下':y>=H+18?'到底了':'落下中',''])});g+=ln_(6,y0+H+22,354,y0+H+22,'stroke:currentColor;stroke-width:2');return{svg:g,out:o,say:!s.go?'三個磁鐵都在管口。猜猜看，誰最慢？':'完整的銅管中，管壁的渦電流（紅色）最大，磁鐵很快就變成等速落下。塑膠不導電，沒有渦電流。'}}},
emwave:{side:1,cmp:1,hue:HM,h:236,ctl:[{k:'l',n:'波長 λ',u:' 倍',min:.5,max:1.5,step:.25,v:1,fmt:v=>v.toFixed(2)+' 倍'}],step(s,dt){s.t=(s.t||0)+dt*55},draw(s){const t=s.t||0,x0=26,W0=296,Y=116,L=140*s.l,A=72,f=x=>Math.sin(2*PI*(x-t)/L);let e='',m='',de='M',dm='M';for(let i=0;i<=W0;i+=3){const v=f(i);de+=(i?'L':'')+f1_(x0+i)+' '+f1_(Y-A*v);dm+=(i?'L':'')+f1_(x0+i-26*v)+' '+f1_(Y+34*v)}for(let i=7;i<W0;i+=14){const v=f(i);e+=ln_(x0+i,Y,x0+i,Y-A*v,'stroke:var(--a);stroke-width:1.5')+(Math.abs(v)>.25?hd(x0+i,Y-A*v,0,-Math.sign(v),'var(--a)',4):'');m+=ln_(x0+i,Y,x0+i-26*v,Y+34*v,'stroke:var(--x);stroke-width:1.5')+(Math.abs(v)>.25?hd(x0+i-26*v,Y+34*v,-.607*Math.sign(v),.794*Math.sign(v),'var(--x)',4):'')}let g=A_(x0-16,Y,350,Y,'dkl')+m+pa_(dm,GRN)+e+pa_(de,RED)+A_(286,196,346,196,'dkl')+T(350,218,'傳播方向','bd','end')+T(16,26,'電場','ca','start')+T(16,204,'磁場','cx','start');return{svg:g,out:[['波速','不變',''],['頻率',(1/s.l).toFixed(2)+' 倍','c/λ']],say:'電場向上時，磁場朝向你。兩者同時變大、同時變成零，一起前進。'}}},
spec:{side:1,cmp:1,still:1,hue:HM,h:210,ctl:[{k:'p',n:'標記的位置',u:'',min:-12.5,max:3,step:.25,v:-6.25,fmt:v=>'波長 '+wl(v)}],draw(s){const X=p=>14+(3-p)*21,B=[['無線電波',3,-.52,'#7b8fb8'],['微波',-.52,-3,'#5f9ea0'],['紅外線',-3,-6.11,'#c0492f'],['可見光',-6.11,-6.42,''],['紫外線',-6.42,-8.52,'#7d4fb3'],['X 射線',-8.52,-11.52,'#4a5a78'],['γ 射線',-11.52,-13,'#2f3b52']];let g='<defs><linearGradient id="em-vis"><stop offset="0" stop-color="#e0301e"/><stop offset=".3" stop-color="#f6c343"/><stop offset=".55" stop-color="#3fa34d"/><stop offset=".8" stop-color="#2f6fd0"/><stop offset="1" stop-color="#7a35b5"/></linearGradient></defs>',cur=B[0];B.forEach(b=>{const x=X(b[1]),w=X(b[2])-x;if(s.p<=b[1]&&s.p>b[2])cur=b;g+=rc_(x,74,w,44,`fill:${b[3]||'url(#em-vis)'}`);if(b[3]&&w>34)g+=`<text x="${f1_(x+w/2)}" y="101" text-anchor="middle" style="fill:#fff;font-size:${w<42?10:12}px;font-weight:700">${b[0]}</text>`});g+=T(X(-6.27),46,'可見光','sm');const pw=(q,t,dy)=>T(X(q),dy,t,'sm')+ln_(X(q),118,X(q),124,'stroke:currentColor');g+=pw(2,'100 m',138)+pw(-2,'1 cm',138)+pw(-6,'1 μm',138)+pw(-10,'0.1 nm',138);const x=X(s.p);g+=`<path d="M${f1_(x)} 72L${f1_(x-8)} 53H${f1_(x+8)}z" style="fill:var(--a)"/>`+ln_(x,72,x,118,'stroke:#fff;stroke-width:2');/* 下方的示意波：左疏右密 */let ph=0,d='';for(let i=0;i<=332;i+=1){const L=74*Math.pow(.18,i/332);ph+=2*PI/L;d+=(i?'L':'M')+(14+i)+' '+f1_(172-13*Math.sin(ph))}g+=pa_(d,'stroke:currentColor;stroke-width:1.5;opacity:.7')+T(14,204,'波長長、頻率低','sm','start')+T(346,204,'波長短、頻率高','sm','end')+T(180,24,cur[0],'bd');const f=Math.log10(3e8)-s.p,e=Math.floor(f+1e-9),U={'無線電波':'廣播、電視、防盜標籤','微波':'手機、無線網路、微波爐','紅外線':'遙控器、熱像儀','可見光':'眼睛看得見的光','紫外線':'殺菌、驗鈔','X 射線':'檢查骨骼、研究晶體','γ 射線':'放射治療'}[cur[0]];return{svg:g,out:[['名稱',cur[0],''],['波長',wl(s.p),''],['頻率',(10**(f-e)).toFixed(1)+'×10'+String(e).replace(/./g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c])+' Hz','c/λ']],say:'常見用途：'+U+'。在真空中，它們的速率都相同。'}}},
shift:{side:1,cmp:1,still:1,hue:HM,h:236,ctl:[{k:'b',n:'星星的速度（光速的倍數）',u:'',min:-.1,max:.1,step:.02,v:.06,pm:1,fmt:v=>Math.abs(v)<.001?'0':(v>0?'遠離 ':'靠近 ')+Math.abs(v).toFixed(2)+' 倍'}],draw(s){const X=w=>14+(w-360)*332/400,H=[410,434,486,656],b=Math.abs(s.b)<.001?0:s.b,k=Math.sqrt((1+b)/(1-b));let g='<defs><linearGradient id="b4-sp">'+[[360,'#1d1030'],[385,'#4b1f8a'],[420,'#5a2fc4'],[455,'#2f55d8'],[490,'#1f9fd0'],[520,'#35ab48'],[560,'#a9c832'],[585,'#f3d23b'],[610,'#f0902e'],[650,'#df3a22'],[700,'#a81f16'],[760,'#3a0c0a']].map(([w,c])=>`<stop offset="${((w-360)/4).toFixed(1)}%" stop-color="${c}"/>`).join('')+'</linearGradient></defs>';for(const y of[34,134])g+=rc_(14,y,332,52,'fill:url(#b4-sp)');g+=T(14,26,'實驗室','bd','start')+T(14,206,'星光','bd','start');for(const w of H)g+=ln_(X(w),34,X(w),86,'stroke:#05080c;stroke-width:4')+ln_(X(w*k),134,X(w*k),186,'stroke:#05080c;stroke-width:4')+ln_(X(w),88,X(w*k),132,DSH);g+=T(14,228,'波長短','sm','start')+T(346,228,'波長長','sm','end');return{svg:g,out:[['實驗室的紅色譜線','656 nm',''],['星光中的同一條',(656*k).toFixed(0)+' nm','']],say:!b?'星星相對於地球靜止，兩排的暗線對齊。':b>0?'每一條暗線都往波長長的方向移動，這是紅移，表示星星在遠離。':'每一條暗線都往波長短的方向移動，這是藍移，表示星星在靠近。'}}},
});
})();
// ===== 取自 in
(()=>{
// 物理光學（in）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。波長綠、光速藍；光的顏色依實際波長畫
const HI={lam:1,v:'v',lambda:'x'};
const ORG='#d9480f',WAT='#3f93cf',GLS='#5fa8a0',DK='#0b0d14';
const lnI=(x1,y1,x2,y2,st)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="${st}"/>`;
const rcI=(x,y,w,h,st)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" style="${st}"/>`;
const clipI=(id,x,y,w,h,g)=>`<clipPath id="in-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#in-${id})">${g}</g>`;
const rayI=(x1,y1,x2,y2,c=ORG,w=2.6,at=.55)=>{const L=Math.hypot(x2-x1,y2-y1);if(L<2)return'';const u=(x2-x1)/L,v=(y2-y1)/L,m=Math.min(L,L*at+6),X=x1+u*m,Y=y1+v*m;return lnI(x1,y1,x2,y2,`stroke:${c};stroke-width:${w};stroke-linecap:round`)+(at&&L>22?`<path d="M${X.toFixed(1)} ${Y.toFixed(1)}L${(X-u*11-v*5.5).toFixed(1)} ${(Y-v*11+u*5.5).toFixed(1)}L${(X-u*11+v*5.5).toFixed(1)} ${(Y-v*11-u*5.5).toFixed(1)}z" style="fill:${c}"/>`:'')};
const dimI=(x1,y1,x2,y2)=>{const a=(x1+x2)/2,b=(y1+y2)/2;return arr(a,b,x1,y1,'dkl')+arr(a,b,x2,y2,'dkl')};
// 波長（nm）換成螢幕上的顏色，0 到 1
const rgbL=l=>{let r=0,g=0,b=0;if(l<440){r=(440-l)/60*.7;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;const k=l<420?.5+.5*(l-380)/40:l>680?.6+.4*(720-l)/40:1;return[r*k,g*k,b*k]};
const css=(c,k=1)=>`rgb(${c.map((v,i)=>Math.round(255*Math.min(1,Math.max([11,13,20][i]/255,v*k)))).join(',')})`;
const colN=l=>l<430?'紫':l<490?'藍':l<565?'綠':l<590?'黃':l<625?'橙':'紅';
const sinc2=u=>Math.abs(u)<1e-6?1:(Math.sin(PI*u)/(PI*u))**2,dbl=u=>Math.cos(PI*u)**2;
// 屏幕上的條紋：f(公釐) 傳回顏色；half 是畫面左右各幾公釐
const PX=170,strip=(id,y,h,half,f,N=240)=>{let g='';for(let i=0;i<=N;i++)g+=`<stop offset="${(i/N).toFixed(4)}" stop-color="${css(f((i/N*2-1)*half))}"/>`;return`<linearGradient id="in-${id}">${g}</linearGradient><rect x="10" y="${y}" width="340" height="${h}" fill="url(#in-${id})"/>`};
const mono=(l,I)=>{const c=rgbL(l);return x=>{const k=I(x);return c.map(v=>v*k)}};
const plot=(y,h,half,I,st,N=340)=>{let d='';for(let i=0;i<=N;i++){d+=(i?'L':'M')+(10+340*i/N).toFixed(1)+' '+(y-h*I((i/N*2-1)*half)).toFixed(1)}return`<path d="${d}" style="fill:none;${st}"/>`};
const axis=(y,half,tk)=>{let g=lnI(10,y,350,y,'stroke:currentColor;stroke-width:1.4');for(let v=-half;v<=half+.01;v+=tk)g+=lnI(180+v/half*PX,y,180+v/half*PX,y+5,'stroke:currentColor;stroke-width:1.4')+(Math.abs(v)<half?T((180+v/half*PX).toFixed(1),y+19,(v<0?'−':'')+Math.abs(v),'sm'):'');return g};
const xs=(v,half)=>180+v/half*PX;
const WL=[];for(let l=400;l<=700;l+=10)WL.push([l,rgbL(l)]);
const WS=[0,1,2].map(i=>WL.reduce((p,c)=>p+c[1][i],0));
const whiteI=f=>x=>{const s=[0,0,0];for(const[l,c]of WL){const k=f(x,l);for(let i=0;i<3;i++)s[i]+=c[i]*k}return s.map((v,i)=>v/WS[i])};
const J0=x=>{let s=0;const n=24+Math.ceil(x);for(let i=0;i<n;i++)s+=Math.cos(x*Math.sin(PI*(i+.5)/n));return s/n};
// 圓盤後方的繞射強度：N＝a²/(λz)，u＝離中心的距離/圓盤半徑
const PC={},diskI=N=>{const k=N.toFixed(3);if(PC[k])return PC[k];const R=[];for(let i=0;i<=110;i++){const u=i/110*1.9;let a=0,b=0;const M=160;for(let j=0;j<M;j++){const s=(j+.5)/M,w=J0(2*PI*N*u*s)*s/M,q=PI*N*(s*s+u*u);a+=Math.cos(q)*w;b+=Math.sin(q)*w}const k2=2*PI*N;R.push((1-k2*b)**2+(k2*a)**2)}return PC[k]=R};

Object.assign(SIMS,{
newton:{side:1,cmp:1,hue:HI,h:216,seg:{k:'m',v:'p',o:[['p','微粒說'],['w','波動說']]},ctl:[],step(s,dt){s.t=((s.t||0)+dt*.42)%1},draw(s){const q1=rad(50),q2=Math.asin(Math.sin(q1)/1.33),X=170,Y=104,L=128,d1=[Math.sin(q1),Math.cos(q1)],d2=[Math.sin(q2),Math.cos(q2)];
 let g=rcI(8,Y,344,104,`fill:${WAT};opacity:.3`)+seg2(X,8,X,206)+seg2(8,Y,352,Y,'gl');const t=s.t||0;
 g+=T(344,24,'空氣','','end')+T(344,198,'水','','end')+T(X+8,20,'法線','sm','start');
 if(s.m==='p'){const L2=118,k=1.33,T1=L/1,T2=L2/k,z=t*(T1+T2),p=z<T1?[X-d1[0]*(L-z),Y-d1[1]*(L-z)]:[X+d2[0]*(z-T1)*k,Y+d2[1]*(z-T1)*k];
  g+=lnI(X-d1[0]*L,Y-d1[1]*L,X,Y,`stroke:${ORG};stroke-width:2;stroke-dasharray:5 5`)+lnI(X,Y,X+d2[0]*L2,Y+d2[1]*L2,`stroke:${ORG};stroke-width:2;stroke-dasharray:5 5`);
  const a=[X-d1[0]*92,Y-d1[1]*92],b=[X+d2[0]*40,Y+d2[1]*40];
  g+=arr(a[0]+14,a[1]-14,a[0]+14+d1[0]*42,a[1]-14+d1[1]*42,'v')+lab(a[0]+38,a[1]-10,'{v}','cv')+arr(b[0]+20,b[1]-10,b[0]+20+d2[0]*56,b[1]-10+d2[1]*56,'v')+lab(b[0]+48,b[1]+12,"{v}′",'cv')+ball(p[0].toFixed(1),p[1].toFixed(1),6,'dkf')}
 else{const la=22,wf=(o,d,l,a,b,id)=>{let h='';for(let i=-1;i<9;i++){const r=(i+t*4%1)*l;const c=[o[0]+d[0]*r,o[1]+d[1]*r];h+=lnI(c[0]-d[1]*30*a,c[1]+d[0]*30*a,c[0]+d[1]*30*b,c[1]-d[0]*30*b,`stroke:${WAT};stroke-width:3`)}return h};
  // 波前在界面上要相接：以同一個相位沿界面排列
  const lx=la/Math.sin(q1),H1=70;let h1='',h2='';for(let i=-9;i<12;i++){const x=X+(i+t*4%1)*lx;if(x<X-62||x>X+62)continue;h1+=lnI(x,Y,x+Math.cos(q1)*150,Y-Math.sin(q1)*150,`stroke:${WAT};stroke-width:3`);h2+=lnI(x,Y,x-Math.cos(q2)*150,Y+Math.sin(q2)*150,`stroke:${WAT};stroke-width:3`)}
  for(let i=-22;i<22;i++){const x=X+(i+t*4%1)*lx;if(x>=X-62&&x<=X+62)continue;h1+=lnI(x,Y,x+Math.cos(q1)*190,Y-Math.sin(q1)*190,`stroke:${WAT};stroke-width:3`);h2+=lnI(x,Y,x-Math.cos(q2)*190,Y+Math.sin(q2)*190,`stroke:${WAT};stroke-width:3`)}
  const bw=(d,up)=>{const n=[62,0],u=up?-1:1,E=[d[0]*160*u,d[1]*160*u];return`M${X-n[0]} ${Y}L${X+n[0]} ${Y}L${(X+n[0]+E[0]).toFixed(1)} ${(Y+E[1]).toFixed(1)}L${(X-n[0]+E[0]).toFixed(1)} ${(Y+E[1]).toFixed(1)}z`};
  g+=`<clipPath id="in-nw1"><path d="${bw(d1,1)}"/></clipPath><clipPath id="in-nw2"><path d="${bw(d2,0)}"/></clipPath><clipPath id="in-nwa"><rect x="8" y="8" width="344" height="200"/></clipPath><g clip-path="url(#in-nwa)"><g clip-path="url(#in-nw1)">${h1}</g><g clip-path="url(#in-nw2)">${h2}</g></g>`+rayI(X-d1[0]*110,Y-d1[1]*110,X,Y)+rayI(X,Y,X+d2[0]*110,Y+d2[1]*110)}
 const w=s.m==='w';return{svg:g,out:[['空氣中的光速',"v",''],['預測的水中光速 v′',w?'0.75 v':'1.33 v','']],say:w?'波前進入水中變慢，波長變短，前進方向偏向法線。1850 年量到水中的光速比較慢，和這個預測相符。':'微粒靠近水面時受到水的吸引，垂直水面的速度變大，方向偏向法線。預測水中的光比較快，和實驗不符。'}}},
young:{side:1,cmp:1,hue:HI,h:226,ctl:[{k:'d',n:'狹縫間距 d（圖上放大）',u:' 個波長',min:3,max:7,step:.5,v:5}],step(s,dt){s.p=((s.p||0)+dt*.6)%1},draw(s){const la=14,d=s.d*la,x0=72,Y=112,XS=322,p=s.p||0,S1=[x0,Y-d/2],S2=[x0,Y+d/2];let r='';for(const q of[S1,S2])for(let j=0;(j+p)*la<290;j++)r+=`<circle cx="${x0}" cy="${q[1]}" r="${((j+p)*la).toFixed(1)}" style="fill:none;stroke:${WAT};stroke-width:1.7;opacity:.62"/>`;
 let g=rcI(8,10,XS-8,204,`fill:${WAT};opacity:.08`);for(let i=0;i<5;i++){const x=x0-(i+1-p)*la;if(x>10)g+=lnI(x,14,x,210,`stroke:${WAT};stroke-width:2;opacity:.75`)}
 g+=clipI('yg',x0,10,XS-x0,204,r);
 const df=(x,y)=>Math.hypot(x-x0,y-S1[1])-Math.hypot(x-x0,y-S2[1]);let lb='';
 for(let n=-6;n<=6;n++){if(Math.abs(n)>=s.d-.2)continue;let d_='';let last=null;for(let x=x0+14;x<=XS;x+=6){let a=Y-300,b=Y+300;for(let i=0;i<40;i++){const m=(a+b)/2;df(x,m)<n*la?a=m:b=m}if(a<12||a>212){break}d_+=(d_?'L':'M')+x.toFixed(1)+' '+a.toFixed(1);last=[x,a]}if(d_)g+=`<path d="${d_}" style="fill:none;stroke:${ORG};stroke-width:2;opacity:.85"/>`;if(last&&last[0]>XS-8)lb+=T(XS+34,(last[1]+5).toFixed(1),Math.abs(n)+'','sm')}
 g+=rcI(x0-3,10,6,S1[1]-14,'fill:#3a4256')+rcI(x0-3,S1[1]+4,6,d-8,'fill:#3a4256')+rcI(x0-3,S2[1]+4,6,210-S2[1],'fill:#3a4256');
 let st='';for(let i=0;i<=102;i++)st+=`<stop offset="${(i/102).toFixed(4)}" stop-color="${css([1,.36,.12],dbl(df(XS,10+2*i)/la))}"/>`;
 g+=`<linearGradient id="in-ygs" x1="0" y1="0" x2="0" y2="1">${st}</linearGradient><rect x="${XS}" y="10" width="20" height="204" fill="url(#in-ygs)"/>`+lb+T(x0-10,S1[1]+5,'S₁','bd','end')+T(x0-10,S2[1]+5,'S₂','bd','end');
 return{svg:g,out:[['狹縫間距 d',s.d.toFixed(1)+' 個波長',''],['屏幕上的條紋',s.d<4?'疏':s.d>6?'密':'中等','']],say:'橘線上兩邊的波峰同時到達，走到屏幕就是亮紋。右側數字是第幾亮紋，0 是中央亮紋。'+(s.d<4?'狹縫靠得很近，條紋很疏。':s.d>6?'狹縫離得較遠，條紋變密。':'')}}},
single:{side:1,cmp:1,still:1,hue:HI,h:206,ctl:[{k:'a',n:'縫寬 a',u:' mm',min:.08,max:.3,step:.02,v:.12,fmt:v=>v.toFixed(2)+' mm'},{k:'l',n:'波長 λ',u:' nm',min:400,max:700,step:10,v:600}],draw(s){const H=30,D=1.5*s.l*1e-3/s.a,f=x=>sinc2(x/D),a=xs(-D,H),b=xs(D,H);return{svg:T(180,18,'中央亮紋的寬度','bd')+dimI(a,26,b,26)+lnI(a,26,a,40,'stroke:currentColor;stroke-width:1.2')+lnI(b,26,b,40,'stroke:currentColor;stroke-width:1.2')+strip('sg',40,52,H,mono(s.l,x=>f(x)**.36))+plot(166,60,H,f,`stroke:${css(rgbL(s.l),.92)};stroke-width:2.6`)+axis(166,H,10)+T(350,201,'位置 y（mm）','sm','end'),out:[['中央亮紋的寬度',(2*D).toFixed(1)+' mm',''],['其他亮紋的寬度',D.toFixed(1)+' mm','']],say:(s.a<.11?'狹縫很窄，光向兩側展開得很寬。':s.a>.23?'狹縫較寬，條紋擠在中央。':'中央亮紋是旁邊亮紋的 2 倍寬。')+'屏幕在 1.5 m 外。上方的條紋把旁邊畫得比實際亮，比較容易看清楚。'}}},
});
})();
// ===== 取自 ro
(()=>{
// 繩波（ro）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。波長與位移綠、波速與速度藍、張力紫、頻率紅
const HR={lam:1,v:'v',lambda:'x',y:'x',F:'f',f:'a'};
const bar=(x,y,w,h,c,o=.75)=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,w).toFixed(1)}" height="${Math.max(0,h).toFixed(1)}" style="fill:var(--${c});opacity:${o}"/>`;
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
// 畫一條波形：f(x) 是向上的高度（像素），由 a 畫到 b
const wv=(f,a,b,y0,st,n=170)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+x.toFixed(1)+' '+(y0-f(x)).toFixed(1)}return`<path d="${d}" style="fill:none;stroke-linejoin:round;${st}"/>`};
const RP='stroke:#c98a3c;stroke-width:4.5',TH='stroke:var(--mut,#888);stroke-width:1.8;stroke-dasharray:5 4',ls=(c,w=2.4,d='')=>`stroke:var(--${c});stroke-width:${w}${d?';stroke-dasharray:'+d:''}`;
const hump=(u,w)=>Math.abs(u)<w?Math.pow(Math.cos(u/w*PI/2),2):0; // 平滑的隆起，半寬 w
const tri=(u,a,b)=>u>0?(u<a?1-u/a:0):(u>-b?1+u/b:0); // 三角形：u>0 是前緣（長 a），u<0 是後緣（長 b）
const dim=(x1,x2,y,t,c='')=>arr((x1+x2)/2,y,x1,y,'dkl')+arr((x1+x2)/2,y,x2,y,'dkl')+T((x1+x2)/2,y-7,t,c);
const wall=(x,y,h)=>`<rect x="${x}" y="${y-h/2}" width="12" height="${h}" class="dkf"/>`;
const rod=(x,y,h,yr)=>seg2(x,y-h/2,x,y+h/2,'gl')+`<ellipse cx="${x}" cy="${yr.toFixed(1)}" rx="8" ry="4.5" style="fill:none;stroke:#c98a3c;stroke-width:4"/>`;

Object.assign(SIMS,{
per:{side:1,cmp:1,hue:HR,h:210,ctl:[{k:'f',n:'頻率 f',u:'Hz',min:1,max:3,step:.5,v:2,fmt:x=>x.toFixed(1)+' Hz'},{k:'v',n:'波速 v',u:'m/s',min:1,max:3,step:.5,v:2,fmt:x=>x.toFixed(1)+' m/s'},{k:'A',n:'振幅 A',u:'cm',min:10,max:40,step:5,v:30}],
 step(s,dt){s.p=((s.p||0)+2*PI*s.f*dt*.4)%(2*PI)},
 draw(s){const lam=s.v/s.f,px=100,k=2*PI/(lam*px),p=s.p||0,x0=26,L=352,y0=120,f=x=>s.A*Math.sin(p-k*(x-x0)),yc=y0-s.A;
  let c=x0+((p-PI/2+4*PI)%(2*PI))/k;let g=seg2(x0,y0,L,y0,'gl thin dash')+wv(f,x0,L,y0,RP,330)+ball(x0,y0-f(x0),8,'dkf')+T(14,190,'波源','sm','start');
  const a=c,b=c+lam*px;if(b<L)g+=seg2(a,yc-4,a,50,'gl thin dash')+seg2(b,yc-4,b,50,'gl thin dash')+dim(a,b,56,'波長 λ','cx');else{const q=x0+((p+PI/2)%(2*PI))/k;if(q+lam*px<L)g+=seg2(q,y0+s.A+3,q,184,'gl thin dash')+seg2(q+lam*px,y0+s.A+3,q+lam*px,184,'gl thin dash')+dim(q,q+lam*px,182,'波長 λ','cx')}
  g+=arr(56,22,56+s.v*22,22,'ln v')+T(64+s.v*22,27,'波速 v','cv','start');
  return{svg:g,out:[['波長 λ',lam.toFixed(2)+' m','\\lambda=\\frac{v}{f}'],['週期',(1/s.f).toFixed(2)+' s','T=\\frac{1}{f}']],say:'頻率變大，波長變短。波速變大，波長變長。振幅只改變高低，不影響波長。'}}},
});
})();
// ===== 取自 wa
(()=>{
// 水波（wa）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。波長綠、波速與前進方向藍、頻率紅
const HA={lam:1,v:'v',lambda:'x',f:'a'};
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const WT='#3f93cf'; // 水的顏色
const water=(x,y,w,h,o=.2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${WT};opacity:${o}"/>`;
const CR=`stroke:${WT};stroke-width:3.2;fill:none`,TR=`stroke:${WT};stroke-width:1.8;stroke-dasharray:5 5;fill:none`,NEW='stroke:var(--x);stroke-width:4;fill:none';
const ln=(x1,y1,x2,y2,st)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="${st}"/>`;
const cir=(x,y,r,st)=>r>0?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" style="${st}"/>`:'';
const clipR=(id,x,y,w,h,g)=>`<clipPath id="wa-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wa-${id})">${g}</g>`;
// 一束直線波：通過 (ox,oy)，沿單位向量 (ux,uy) 前進，相位 p（0 到 1），半寬 hw；只畫波峰，tr 時加畫波谷
const beam=(ox,oy,ux,uy,lam,p,hw,R,tr)=>{let g='';const N=Math.ceil(R/lam)+1;for(let j=-N;j<=N;j++)for(const h of tr?[0,.5]:[0]){const s=(j+p+h)*lam;if(Math.abs(s)>R)continue;const x=ox+ux*s,y=oy+uy*s;g+=ln(x-uy*hw,y+ux*hw,x+uy*hw,y-ux*hw,h?TR:CR)}return g};
const rings=(x,y,lam,p,R,tr)=>{let g='';for(let j=0;(j+p)*lam<R;j++){g+=cir(x,y,(j+p)*lam,CR);if(tr&&(j+(p+.5)%1)*lam<R)g+=cir(x,y,(j+(p+.5)%1)*lam,TR)}return g};
const arcA=(x,y,r,a,b)=>`<path d="M${(x+r*Math.cos(a)).toFixed(1)} ${(y+r*Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 ${b>a?1:0} ${(x+r*Math.cos(b)).toFixed(1)} ${(y+r*Math.sin(b)).toFixed(1)}" class="gl"/>`;
const go=(s,dt,k=.6)=>{s.p=((s.p||0)+dt*k)%1};
const dimh=(x1,x2,y,t)=>arr((x1+x2)/2,y,x1,y,'dkl')+arr((x1+x2)/2,y,x2,y,'dkl')+(t?T((x1+x2)/2,y-7,t,'cx'):'');
// 水面的俯視圖：把每一點的位移算出來，波峰畫深色。同一組參數只算一次
const FC={};
const field=(key,w,h,f)=>{if(FC[key])return FC[key];if(typeof document==='undefined'||!document.createElement)return'';const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),m=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=f(i+.5,j+.5),k=4*(j*w+i);m.data[k]=38;m.data[k+1]=126;m.data[k+2]=190;m.data[k+3]=Math.max(0,Math.min(255,118+118*v))}x.putImageData(m,0,0);return FC[key]=c.toDataURL()};
const pic=(u,x,y,w,h)=>u?`<image href="${u}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`:'';
// 波程差是 q 個波長的雙曲線（波源在 cx±c，水平線 y0，只畫上半部到 y1），長度單位是像素
const hyp=(cx,y0,c,dl,y1,sgn,st)=>{const a=dl/2;if(a<.01)return ln(cx,y0,cx,y1,st);if(a>c-.01)return ln(cx+sgn*c,y0,cx+sgn*400,y0,st);const b=Math.sqrt(c*c-a*a);let d='';for(let i=0;i<=40;i++){const Y=(y0-y1)*i/40;d+=(i?'L':'M')+(cx+sgn*a*Math.sqrt(1+Y*Y/b/b)).toFixed(1)+' '+(y0-Y).toFixed(1)}return`<path d="${d}" style="fill:none;${st}"/>`};
const AL='stroke:#d9480f;stroke-width:2.6',NL='stroke:var(--ink);stroke-width:2.2;stroke-dasharray:6 5';
const two=(s,flip,P)=>{const lam=44,c=s.d*lam/2,cx=180,y0=226,y1=40,id=`${flip}-${s.d}`,k=2*PI/lam,u=field(id,176,100,(i,j)=>{const x=4+i*2-cx,y=y0-(y1+j*2);return .5*(Math.cos(k*Math.hypot(x+c,y)-.4)+(flip?-1:1)*Math.cos(k*Math.hypot(x-c,y)-.4))});
 let g=pic(u,4,40,352,200),L='',lb='';const nm=(q,sg_)=>{const a=q*lam/2;if(a>c-.5)return;const b=Math.sqrt(Math.max(0,c*c-a*a)),x=cx+sg_*a*Math.sqrt(1+186*186/b/b);if(x>14&&x<346){const an=Number.isInteger(q)!==!!flip,n=an?(flip?q+.5:q):(flip?q:q+.5);lb+=T(x.toFixed(1),32,(an?'A':'N')+`<tspan dy="4" font-size="10">${n}</tspan>`,an?'':'bd')}};
 for(let q=0;q<=s.d+1e-9;q+=.5){const an=Number.isInteger(q)!==!!flip;for(const e of q?[1,-1]:[1]){L+=hyp(cx,y0,c,q*lam,y1,e,an?AL:NL);nm(q,e)}}
 g+=clipR('two'+(flip?'b':'a'),4,40,352,200,L)+lb+ball(cx-c,y0,6,'dkf')+ball(cx+c,y0,6,'dkf')+T(cx-c,258,'S₁','bd')+T(cx+c,258,'S₂','bd');return g};

Object.assign(SIMS,{
front:{side:1,cmp:1,hue:HA,h:230,seg:{k:'m',v:'l',o:[['l','直線波'],['c','圓形波']]},ctl:[{k:'w',n:'波長 λ',u:'cm',min:2,max:5,step:.5,v:4,fmt:x=>x.toFixed(1)+' cm'}],
 step(s,dt){go(s,dt)},
 draw(s){const L=s.w*15,p=s.p||0;let g=water(8,8,344,190);if(s.m==='l'){g+=clipR('fr',8,8,344,190,beam(30,103,1,0,L,p,95,330,1))+[58,148].map(y=>arr(150,y,206,y,'ln v')).join('');const a=30+(p+Math.ceil((60-30)/L-p))*L;g+=dimh(a,a+L,180,'')+T(a+L+8,185,'波長 λ','cx','start')}
  else{g+=clipR('fr',8,8,344,190,rings(180,103,L,p,240,1))+ball(180,103,5,'dkf')+[0,60,120,180,240,300].map(q=>{const c=Math.cos(rad(q)),z=Math.sin(rad(q));return arr(180+48*c,103+48*z,180+88*c,103+88*z,'ln v')}).join('')+T(180,128,'波源','sm')}
  return{svg:g+T(180,222,'實線：波峰　虛線：波谷　箭頭：前進方向','sm'),out:[['波長 λ',s.w.toFixed(1)+' cm'],['箭頭和波前的夾角','90°']],say:s.m==='l'?'直線波的波前互相平行，都往同一個方向前進。':'圓形波的波前是同心圓，從波源向四面八方前進。'}}},
flect:{side:1,cmp:1,hue:HA,h:240,ctl:[{k:'q',n:'入射角',u:'°',min:0,max:70,step:5,v:40}],
 step(s,dt){go(s,dt)},
 draw(s){const a=rad(s.q),S=Math.sin(a),C=Math.cos(a),x=180,y=196,p=s.p||0,L=26;let g=water(8,8,344,188)+clipR('fl',8,8,344,188,`<g style="opacity:.95">${beam(x,y,S,C,L,p,36,0+300,0)}</g><g style="opacity:.55">${s.q?beam(x,y,S,-C,L,p,36,300,0):''}</g>`);
  g+=`<rect x="8" y="196" width="344" height="14" class="dkf"/>`+seg2(x,y,x,22,'gl dash')+T(x+6,20,'法線','sm','start').replace('x="186"',`x="${s.q<15?x+46:x+6}"`)+arr(x-150*S,y-150*C,x-8*S,y-8*C,'ln v')+(s.q?arr(x+8*S,y-8*C,x+150*S,y-150*C,'ln v'):'');
  if(s.q>=15)g+=arcA(x,y,54,-PI/2-a,-PI/2)+arcA(x,y,54,-PI/2,-PI/2+a)+T(x-74*Math.sin(a/2),y-74*Math.cos(a/2)+5,'θ<tspan dy="4" font-size="10">i</tspan>','bd')+T(x+74*Math.sin(a/2),y-74*Math.cos(a/2)+5,'θ<tspan dy="4" font-size="10">r</tspan>','bd');
  return{svg:g+T(180,230,'擋板','sm'),out:[['入射角',s.q+'°'],['反射角',s.q+'°','\\theta_r=\\theta_i'],['入射波前和擋板的夾角',s.q+'°']],say:s.q?'反射前後，波前的間隔相同，表示波長不變。':'波垂直射向擋板，沿原路反射回去。'}}},
huy:{side:1,cmp:1,still:1,hue:HA,h:230,seg:{k:'m',v:'l',o:[['l','直線波'],['c','圓形波']]},ctl:[{k:'t',n:'經過的時間 t',u:'s',min:0,max:.3,step:.01,v:.2,fmt:x=>x.toFixed(2)+' s'}],
 draw(s){const r=s.t*300;let g=water(8,8,344,196),w='';if(s.m==='l'){for(let y=20;y<200;y+=18){w+=`<path d="M100 ${(y-r).toFixed(1)}A${Math.max(.1,r)} ${Math.max(.1,r)} 0 0 1 100 ${(y+r).toFixed(1)}" class="gl thin"/>`+ball(100,y,3.2,'dkf')}g+=clipR('hu',8,8,344,196,ln(100,8,100,204,CR.replace('3.2','4.5'))+w+(r?ln(100+r,8,100+r,204,NEW):''));if(r>24)g+=arr(100,110,100+r,110,'ln v')+T(100+r/2,100,'vt','cv');g+=T(92,24,'原來的波前','sm','end').replace('y="24"','y="32"')+(r>12?T(108+r,32,'新的波前','cx','start'):'')}
  else{const x0=70,y0=106,R=60;for(let q=-80;q<=80;q+=20){const x=x0+R*Math.cos(rad(q)),y=y0+R*Math.sin(rad(q)),a=rad(q);w+=(r?`<path d="M${(x-r*Math.sin(a)*-1).toFixed(1)} ${(y-r*Math.cos(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(x-r*Math.sin(a)).toFixed(1)} ${(y+r*Math.cos(a)).toFixed(1)}" class="gl thin"/>`:'')+ball(x,y,3.2,'dkf')}g+=clipR('hu',8,8,344,196,cir(x0,y0,R,CR.replace('3.2','4.5'))+w+(r?cir(x0,y0,R+r,NEW):''))+ball(x0,y0,5,'dkf')+T(x0,y0+22,'波源','sm');if(r>24)g+=arr(x0+R,y0,x0+R+r,y0,'ln v')+T(x0+R+r/2,y0-10,'vt','cv');g+=T(344,28,'綠線：新的波前','cx','end')}
  return{svg:g,out:[['子波的半徑 vt',f1(30*s.t)+' cm'],['波速 v','30 cm/s']],say:s.t===0?'每一點剛要發出子波。':s.m==='l'?'子波連成一條直線，新波前和原來的波前平行。':'和所有子波相切的線是更大的圓，圓心仍然是波源。'}}},
frac:{side:1,cmp:1,hue:HA,h:270,seg:{k:'r',v:'0.75',o:[['0.75','乙區較淺'],['1','一樣深'],['1.33','乙區較深']]},ctl:[{k:'q',n:'入射角',u:'°',min:0,max:45,step:1,v:45}],
 step(s,dt){go(s,dt)},
 draw(s){const r=+s.r===1.33?4/3:+s.r,a=rad(s.q),b=Math.asin(r*Math.sin(a)),x=180,y=130,L=27,p=s.p||0,h=46,hb=h*Math.cos(b)/Math.cos(a),o=r<1?[.42,.14]:r>1?[.14,.42]:[.28,.28];
  let g=water(8,8,344,122,o[0])+water(8,130,344,122,o[1])+clipR('r1',8,8,344,122,beam(x,y,Math.sin(a),Math.cos(a),L,p,h,220,0))+clipR('r2',8,130,344,122,beam(x,y,Math.sin(b),Math.cos(b),L*r,p,hb,220,0))+seg2(8,130,352,130,'gl')+seg2(x,14,x,248,'gl dash');
  g+=arr(x-112*Math.sin(a),y-112*Math.cos(a),x-6*Math.sin(a),y-6*Math.cos(a),'ln v')+arr(x+6*Math.sin(b),y+6*Math.cos(b),x+112*Math.sin(b),y+112*Math.cos(b),'ln v')+T(16,28,'甲區'+(r<1?'（深）':r>1?'（淺）':''),'bd','start')+T(16,246,'乙區'+(r<1?'（淺）':r>1?'（深）':''),'bd','start')+T(x+34,22,'法線','sm','start');
  if(s.q>=15)g+=arcA(x,y,44,-PI/2-a,-PI/2)+arcA(x,y,44,PI/2,PI/2-b)+T(x-62*Math.sin(a/2),y-62*Math.cos(a/2)+4,'θ<tspan dy="4" font-size="10">1</tspan>','bd')+T(x+64*Math.sin(b/2),y+64*Math.cos(b/2)+6,'θ<tspan dy="4" font-size="10">2</tspan>','bd');
  return{svg:g,out:[['入射角',s.q+'°'],['折射角',(b*180/PI).toFixed(0)+'°','\\sin\\theta_2=\\frac{v_2}{v_1}\\sin\\theta_1'],['乙區的波速',r===1?'和甲區相同':'甲區的 '+r.toFixed(2)+' 倍']],say:!s.q?'波垂直進入，方向不變，只有波長改變。':r<1?'進入淺水區，波前擠在一起，前進方向偏向法線。':r>1?'進入深水區，波前拉開，前進方向偏離法線。':'兩區一樣深，沒有折射。'}}},
pair:{side:1,cmp:1,hue:HA,h:330,ctl:[{k:'x',n:'P 點的位置',u:'cm',min:-7,max:7,step:.25,v:0,fmt:x=>sg(x,2)+' cm'}],
 step(s,dt){s.t=((s.t||0)+dt*.5)%2},
 draw(s){const L=40,x1=130,x2=230,y=170,t=s.t||0,p=t%1,xp=180+s.x*20,yp=60,r1=Math.hypot(xp-x1,y-yp),r2=Math.hypot(xp-x2,y-yp),q=Math.abs(r1-r2)/L,u=(r,t)=>Math.cos(2*PI*(t-r/L)),A=2*Math.abs(Math.cos(PI*q));
  let g=water(8,8,344,186)+clipR('pa',8,8,344,186,rings(x1,y,L,p,300,1)+rings(x2,y,L,p,300,1).replace(new RegExp(WT,'g'),'var(--f)'))+seg2(x1,y,xp,yp,'gl')+seg2(x2,y,xp,yp,'gl')+ball(x1,y,6,'dkf')+ball(x2,y,6,'dkf')+T(x1-16,y+5,'S₁','bd')+T(x2+16,y+5,'S₂','bd')+ball(xp,yp,7,'b1')+T(xp,yp-14,'P','bd');
  const y0=266,X=t=>30+t*150,H=24;g+=arr(30,y0,350,y0,'dkl')+arr(30,322,30,206,'dkl')+T(38,212,'P 點的位移','sm','start')+T(350,326,'時間','sm','end');
  const cv=(f,st)=>{let d='';for(let i=0;i<=100;i++){const z=i/50;d+=(i?'L':'M')+X(z).toFixed(1)+' '+(y0-H*f(z)).toFixed(1)}return`<path d="${d}" style="fill:none;${st}"/>`};
  g+=cv(z=>u(r1,z),`stroke:${WT};stroke-width:2`)+cv(z=>u(r2,z),'stroke:var(--f);stroke-width:2;stroke-dasharray:6 4')+cv(z=>u(r1,z)+u(r2,z),'stroke:#ef8b00;stroke-width:3.6')+seg2(X(t),212,X(t),318,'gl thin dash')+ball(X(t),y0-H*(u(r1,t)+u(r2,t)),5.5,'b1');
  return{svg:g,out:[['到兩個波源的距離差',(q*2).toFixed(2)+' cm'],['距離差是波長的',q.toFixed(2)+' 倍'],['P 點的振幅',A.toFixed(1)+' A']],say:A>1.95?'兩個波的步調相同，P 點以 2 倍的振幅上下振動，是完全建設性干涉。':A<.12?'兩個波的步調相反，P 點幾乎不動，是完全破壞性干涉。':'兩個波的步調不完全相同，振幅介於 0 和 2 倍之間。'}}},
slit:{side:1,cmp:1,still:1,hue:HA,h:250,ctl:[{k:'d',n:'開口的寬度（波長的倍數）',u:'',min:1,max:12,step:.5,v:6,fmt:x=>x.toFixed(1)}],
 draw(s){const L=20,k=2*PI/L,w=s.d*L,N=Math.max(6,Math.round(s.d*5)),n0=[];const u=field('sl'+s.d,172,82,(i,j)=>{const x=8+i*2-180,y=172-(8+j*2);let re=0,im=0;for(let q=0;q<N;q++){const X=x-w*((q+.5)/N-.5),r=Math.max(3,Math.hypot(X,y)),a=(1+y/r)/2/Math.sqrt(r),z=k*r;re+=a*Math.cos(z);im+=a*Math.sin(z)}const c=w/N/Math.sqrt(L);return Math.max(-1,Math.min(1,1.05*c*(re*Math.cos(PI/4)+im*Math.sin(PI/4))))});
  let g=pic(u,8,8,344,164)+water(8,180,344,48,.3)+water(180-w/2,170,w,10,.3)+[0,1].map(j=>ln(8,190+j*L,352,190+j*L,CR)).join('')+`<rect x="8" y="170" width="${(172-w/2).toFixed(1)}" height="10" class="dkf"/><rect x="${(180+w/2).toFixed(1)}" y="170" width="${(172-w/2).toFixed(1)}" height="10" class="dkf"/>`+arr(40,226,40,190,'ln v')+T(180,246,'直線波由下往上','sm');
  return{svg:g,out:[['開口寬度',s.d.toFixed(1)+' λ'],['通過後的波長','不變']],say:s.d<=1.5?'開口和波長差不多，通過後幾乎是圓形波，散開到兩側。':s.d<=5?'開口是波長的幾倍，中間比較平直，兩側明顯彎曲。':'開口比波長大很多，波大多直直前進，只有邊緣彎曲。'}}},
});
})();
// ===== 取自 op
(()=>{
// 幾何光學（op）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。光線橘紅、物體藍、像綠、焦點紅
const HO={lam:1,v:'v',lambda:'x'},HL={lens:1,p:'v',q:'x',f:'a'};
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n),deg=x=>x*180/PI;
const RY='#d9480f',WA='#3f93cf',GL='#5fa8a0',RED='#d92626',VIO='#7b2fbf';
const lnO=(x1,y1,x2,y2,st)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="${st}"/>`;
// 光線：實線加中途的箭頭；c 顏色、w 粗細、o 透明度、at 箭頭的位置（0 不畫）
const ray=(x1,y1,x2,y2,{c=RY,w=2.6,o=1,at=.55}={})=>{const L=Math.hypot(x2-x1,y2-y1);if(L<2)return'';const u=(x2-x1)/L,v=(y2-y1)/L,m=Math.min(L,L*at+6),X=x1+u*m,Y=y1+v*m;
 return`<g style="opacity:${o.toFixed(2)}">`+lnO(x1,y1,x2,y2,`stroke:${c};stroke-width:${w};stroke-linecap:round`)+(at&&L>24?`<path d="M${X.toFixed(1)} ${Y.toFixed(1)}L${(X-u*11-v*5.5).toFixed(1)} ${(Y-v*11+u*5.5).toFixed(1)}L${(X-u*11+v*5.5).toFixed(1)} ${(Y-v*11-u*5.5).toFixed(1)}z" style="fill:${c}"/>`:'')+'</g>'};
const ext=(x1,y1,x2,y2,c=RY)=>lnO(x1,y1,x2,y2,`stroke:${c};stroke-width:1.8;stroke-dasharray:5 5;opacity:.75`);
const box=(x,y,w,h,c,o)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${c};opacity:${o}"/>`;
const clipO=(id,x,y,w,h,g)=>`<clipPath id="op-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#op-${id})">${g}</g>`;
const dimO=(x1,y1,x2,y2)=>{const a=(x1+x2)/2,b=(y1+y2)/2;return arr(a,b,x1,y1,'dkl')+arr(a,b,x2,y2,'dkl')};
// 角度的圓弧：由方向 a 到 b（弧度，0 向右、逆時針為正），標籤放在中間
const angO=(x,y,r,a,b,t,k=17)=>{if(Math.abs(b-a)<.07)return'';const m=(a+b)/2,P=q=>`${(x+r*Math.cos(q)).toFixed(1)} ${(y-r*Math.sin(q)).toFixed(1)}`;return`<path d="M${P(a)}A${r} ${r} 0 0 ${b>a?0:1} ${P(b)}" class="ln dkl" style="stroke-width:2"/>`+T((x+(r+k)*Math.cos(m)).toFixed(1),(y-(r+k)*Math.sin(m)+5).toFixed(1),t,'bd')};
// 向量形式的反射與折射：d 前進方向、N 法線（指向光來的那一側）、r＝n1/n2
const vrefl=(d,N)=>{const k=2*(d[0]*N[0]+d[1]*N[1]);return[d[0]-k*N[0],d[1]-k*N[1]]},vrefr=(d,N,r)=>{const c=-(d[0]*N[0]+d[1]*N[1]),k=1-r*r*(1-c*c);return k<0?null:[r*d[0]+(r*c-Math.sqrt(k))*N[0],r*d[1]+(r*c-Math.sqrt(k))*N[1]]};
// 反射的比例（入射角 q 弧度，n1→n2，兩種偏振平均）
const reflR=(q,n1,n2)=>{const s=n1*Math.sin(q)/n2;if(s>=1)return 1;const a=Math.cos(q),b=Math.sqrt(1-s*s);return(((n1*a-n2*b)/(n1*a+n2*b))**2+((n1*b-n2*a)/(n1*b+n2*a))**2)/2};
const eyeI=(x,y,k=1,flip=0)=>`<g transform="translate(${x} ${y}) rotate(${flip}) scale(${k})"><path d="M-20 0Q0 -16 20 0Q0 16 -20 0z" style="fill:#fff;stroke:#2f3e63;stroke-width:2.500"/><circle r="7" style="fill:#6b4a2b"/><circle r="3.200" style="fill:#111"/></g>`;
const fishI=(x,y,o=1)=>`<g transform="translate(${x} ${y})" style="opacity:${o}"><ellipse rx="17" ry="6.500" style="fill:#e8702a"/><path d="M14 0L26 -7V7z" style="fill:#e8702a"/><circle cx="-10" cy="-1.500" r="1.800" style="fill:#fff"/></g>`;
const birdI=(x,y,o=1)=>`<g transform="translate(${x} ${y})" style="opacity:${o}"><path d="M-24 -7Q-12 -13 0 0Q12 -13 24 -7Q12 -5 4 5H-4Q-12 -5 -24 -7z" style="fill:#4a5a86"/></g>`;
const candle=(x,y,o=1,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" style="opacity:${o}"><rect x="-6" y="18" width="12" height="42" style="fill:#c9504a"/><path d="M0 19V12" style="stroke:#333;stroke-width:2"/><path d="M0 -6Q9 6 0 14Q-9 6 0 -6z" style="fill:#f08c00"/></g>`;
// 透鏡：vex 為真是凸透鏡；H 是半高
const lensI=(x,y,H,vex,w=9)=>`<path d="${vex?`M${x} ${y-H}Q${x+w*2} ${y} ${x} ${y+H}Q${x-w*2} ${y} ${x} ${y-H}z`:`M${x-w} ${y-H}H${x+w}Q${x-w*.6} ${y} ${x+w} ${y+H}H${x-w}Q${x+w*.6} ${y} ${x-w} ${y-H}z`}" style="fill:${WA};fill-opacity:.35;stroke:${WA};stroke-width:2"/>`;
const mark=(x,y,t,c='')=>ball(x.toFixed(1),y,4,'dkf')+T(x.toFixed(1),y+20,t,c||'bd');
const obj=(x,y,h,c,lb)=>arr(x,y,x,y-h,c)+(lb?T(x,h>0?y-h-7:y-h+17,lb,'c'+c):'');
const GOE=(x,a,b)=>Math.max(a,Math.min(b,x));
// 在球形水滴內追蹤光線：b 是入射位置（占半徑的比例，向上為正），k 是內部反射的次數
const dropT=(cx,cy,R,b,n,k)=>{let p=[cx-R*Math.sqrt(1-b*b),cy-R*b],P=[p],N=q=>[(q[0]-cx)/R,(q[1]-cy)/R],d=vrefr([1,0],N(p),1/n);for(let i=0;i<=k;i++){const m=N(p),t=-2*(d[0]*m[0]+d[1]*m[1])*R;p=[p[0]+d[0]*t,p[1]+d[1]*t];P.push(p);const w=N(p).map(z=>-z);if(i<k)d=vrefl(d,w);else d=vrefr(d,w,n)}return{P,d}};
const MED={w:['水',4/3,WA,.3],g:['玻璃',1.5,GL,.42],d:['鑽石',2.42,'#8f7fd6',.38]};
const lensPts=(X,y0,k,f,p,ho)=>{const q=1/(1/f-1/p),hi=-q/p*ho;return{q,hi,xo:X-p*k,xi:X+q*k,F:f*k}};
const imgS=(q,f)=>!isFinite(q)||Math.abs(q)>900?'—':(q>0?'':'−')+Math.abs(q).toFixed(1)+' cm';

Object.assign(SIMS,{
diffuse:{side:1,cmp:1,still:1,hue:HO,h:200,seg:{k:'m',v:'s',o:[['s','光滑的表面'],['r','粗糙的表面']]},ctl:[{k:'q',n:'光線和鉛直線的夾角',u:'°',min:10,max:40,step:5,v:30}],
 draw(s){const a=rad(s.q),d=[Math.sin(a),Math.cos(a)],ti=s.m==='s'?[0,0,0,0,0]:[-16,11,-8,17,-12],y=162;let g='',pts=[[0,y]],r='';ti.forEach((t,i)=>{const x=100+i*42,q=rad(t),N=[Math.sin(q),-Math.cos(q)],R=vrefl(d,N);pts.push([x-17*Math.cos(q),y-17*Math.sin(q)],[x+17*Math.cos(q),y+17*Math.sin(q)]);r+=lnO(x,y,x+N[0]*46,y+N[1]*46,'stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 4;opacity:.7')+ray(x-d[0]*150,y-d[1]*150,x,y,{c:'#1c6fb8',w:2.2,at:.4})+ray(x,y,x+R[0]*112,y+R[1]*112,{w:2.4,at:.8})});pts.push([360,y]);
  g=`<path d="M${pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}V196H0z" style="fill:#8a94a6;opacity:.75"/>`+clipO('df',4,4,352,192,r);
  return{svg:g,out:[['入射光線','藍色，互相平行'],['反射光線',s.m==='s'?'仍然平行':'射向四面八方']],say:s.m==='s'?'每一點的法線方向相同，反射光線也互相平行。':'每一點的反射角仍等於入射角，只是法線的方向不同。'}}},
refr:{side:1,cmp:1,still:1,hue:HO,h:226,seg:{k:'m',v:'a',o:[['a','空氣到水'],['g','空氣到玻璃'],['w','水到空氣']]},ctl:[{k:'q',n:'入射角 θ₁',u:'°',min:0,max:75,step:1,v:45}],
 draw(s){const A=['空氣',1,'#fff',.0],[U,D]=s.m==='a'?[A,MED.w]:s.m==='g'?[A,MED.g]:[MED.w,A],a=rad(s.q),sn=U[1]*Math.sin(a)/D[1],tir=sn>=1,b=tir?0:Math.asin(sn),x=180,y=112,L=104,R=reflR(a,U[1],D[1]);
  let g=box(4,6,352,106,U[2],U[3])+box(4,112,352,108,D[2],D[3])+seg2(4,y,356,y,'gl')+seg2(x,8,x,218,'gl dash')+ray(x-L*Math.sin(a),y-L*Math.cos(a),x,y,{w:3.2})+(s.q?ray(x,y,x+L*Math.sin(a),y-L*Math.cos(a),{o:tir?1:Math.max(.3,R),w:tir?3.2:2.2}):'')+(tir?'':ray(x,y,x+L*Math.sin(b),y+L*Math.cos(b),{w:3.2}));
  g+=angO(x,y,34,PI/2,PI/2+a,'θ₁')+(tir?'':angO(x,y,34,-PI/2,-PI/2+b,'θ₂'))+T(12,26,U[0],'bd','start')+T(12,210,D[0],'bd','start')+T(x+6,20,'法線','sm','start').replace('x="186"',`x="${s.q<35?238:186}"`);
  return{svg:g,out:[['入射角 θ₁',s.q+'°'],['折射角 θ₂',tir?'沒有折射光':deg(b).toFixed(1)+'°','\\sin\\theta_2=\\frac{n_1}{n_2}\\sin\\theta_1'],['下方的光速 v',(3/D[1]).toFixed(2)+'×10⁸ m/s','v=\\frac{c}{n}']],say:tir?'折射光消失，光全部反射回水中。這叫全反射，見進階頁。':!s.q?'垂直射入，方向不變，但光速改變了。':s.m==='w'?'由光密介質到光疏介質，折射光線偏離法線。':'由光疏介質到光密介質，折射光線偏向法線。'}}},
depth:{side:1,cmp:1,still:1,hue:HO,h:236,seg:{k:'m',v:'m',o:[['m','人看魚'],['f','魚看鳥']]},ctl:[{k:'h',n:'實際的距離 h',u:'m',min:2,max:4,step:.2,v:3,fmt:x=>x.toFixed(1)+' m'}],
 draw(s){const m=s.m==='m',y=m?104:150,k=m?29:21,hp=m?s.h*.75:s.h*4/3,yo=m?y+s.h*k:y-s.h*k,yi=m?y+hp*k:y-hp*k,ye=m?26:214,x=130;let g=box(4,y,352,232-y,WA,.3)+seg2(4,y,356,y,'gl thin');
  for(const e of[-1,1]){const X=x+e*hp*k*.17,X2=x+e*(hp*k+Math.abs(ye-y)-8)*.17;g+=ray(x,yo,X,y,{w:2.2,at:.5})+ray(X,y,X2,ye+(m?8:-8),{w:2.2,at:.5})+ext(X,y,x,yi)}
  g+=eyeI(x,ye,.95)+(m?fishI(x,yo)+fishI(x,yi,.45):birdI(x,yo)+birdI(x,yi,.45))+dimO(228,y,228,yo)+dimO(292,y,292,yi)+seg2(158,yo,236,yo,'gl thin dash')+seg2(158,yi,300,yi,'gl thin dash')+T(236,(y+yo)/2+5,m?'實深 h':'實際 h','cx','start').replace('class="tx cx"','class="tx cx"')+T(300,(y+yi)/2+5,m?"視深 h'":"看到 h'",'cx','start')+T(12,m?226:226,'水','bd','start')+T(12,m?22:22,'空氣','bd','start');
  return{svg:g,out:[['實際的距離 h',s.h.toFixed(1)+' m'],["看起來的距離 h'",hp.toFixed(2)+' m',m?"h'=\\frac{h}{n}":"h'=nh"]],say:m?'淡色的魚是眼睛看到的虛像，比真正的魚淺。':'淡色的鳥是魚看到的虛像，比真正的鳥高。'}}},
critical:{side:1,cmp:1,still:1,hue:HO,h:226,seg:{k:'m',v:'w',o:[['w','水'],['g','玻璃'],['d','鑽石']]},ctl:[{k:'q',n:'入射角 θ₁',u:'°',min:0,max:80,step:1,v:35,pm:1}],
 draw(s){const M=MED[s.m],n=M[1],a=rad(s.q),sn=n*Math.sin(a),tir=sn>=1,b=tir?0:Math.asin(sn),x=180,y=100,L=108,R=reflR(a,n,1),qc=deg(Math.asin(1/n));let g=box(4,y,352,122,M[2],M[3])+seg2(4,y,356,y,'gl')+seg2(x,8,x,218,'gl dash')+ray(x-L*Math.sin(a),y+L*Math.cos(a),x,y,{w:3.2})+(s.q?ray(x,y,x+L*Math.sin(a),y+L*Math.cos(a),{o:Math.max(.28,R),w:tir?3.2:2.4}):'')+(tir?'':ray(x,y,x+L*Math.sin(b),y-L*.88*Math.cos(b)-(b>1.5?2:0),{w:3.2,o:Math.max(.35,1-R)}));
  g+=angO(x,y,34,-PI/2,-PI/2-a,'θ₁')+(tir?'':angO(x,y,30,PI/2,PI/2-b,'θ₂'))+T(12,26,'空氣','bd','start')+T(12,212,M[0],'bd','start');
  return{svg:g,out:[['臨界角 θc',qc.toFixed(1)+'°','\\sin\\theta_c=\\frac{1}{n}'],['折射角 θ₂',tir?'沒有折射光':deg(b).toFixed(0)+'°'],['n sin θ₁',sn.toFixed(2)]],say:tir?'n sin θ₁ 超過 1，光全部反射回去。':qc-s.q<1.01?'折射光線幾乎貼著界面，入射角已經很接近臨界角。':'一部分折射，一部分反射。入射角愈大，折射光愈靠近界面。'}}},
fiber:{side:1,cmp:1,still:1,hue:HO,h:200,ctl:[{k:'q',n:'光射入端面的入射角 θ',u:'°',min:5,max:60,step:1,v:25}],
 draw(s){const n1=1.5,n2=1.4,a=Math.asin(Math.sin(rad(s.q))/n1),i=90-deg(a),ok=n1*Math.cos(a)>=n2,x0=80,yt=68,yb=128,ym=98;let g=box(x0,44,276,24,'#c9a227',.45)+box(x0,yb,276,24,'#c9a227',.45)+box(x0,yt,276,60,GL,.45)+`<path d="M${x0} 44H356M${x0} 152H356M${x0} 44V152" class="gl thin"/><path d="M${x0} ${yt}H356M${x0} ${yb}H356" class="gl thin"/>`,r=ray(x0-74*Math.cos(rad(s.q)),ym+74*Math.sin(rad(s.q)),x0,ym,{w:3});
  let x=x0,y=ym,up=1,o=1;const t=Math.tan(a);for(let j=0;j<20&&x<356&&o>.06;j++){const Y=up?yt:yb,X=x+Math.abs(Y-y)/t,xe=Math.min(X,356),ye=y+(Y-y)*(xe-x)/(X-x);r+=ray(x,y,xe,ye,{w:2.8,o});if(X>=356)break;if(!ok){const b=Math.asin(n1*Math.cos(a)/n2),R=reflR(PI/2-a,n1,n2),h=24,dx=h*Math.tan(b);r+=ray(X,Y,X+dx,Y+(up?-h:h),{w:2.6,o:Math.max(.2,o*(1-R)),at:.7});o*=Math.max(R,.12)}x=X;y=Y;up=!up}
  g+=clipO('fb',2,4,354,190,r)+seg2(8,ym,x0+30,ym,'gl thin dash')+T(350,38,'包層','sm','end')+T(350,ym+5,'纖芯','bd','end')+T(20,ym-10,'空氣','sm')+T(180,180,'纖芯折射率 1.50，包層折射率 1.40','sm');
  return{svg:g,out:[['在界面上的入射角',i.toFixed(1)+'°'],['臨界角','69.0°','\\sin\\theta_c=\\frac{n_2}{n_1}']],say:ok?'界面上的入射角大於臨界角，光一直全反射，沿著纖芯前進。':'界面上的入射角小於臨界角，光漏到包層，愈走愈弱。'}}},
});
})();
// ===== 取自 so
(()=>{
// 聲波（so）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。位移與波長綠、聲速藍、壓力紫、頻率紅
const HS={lam:1,v:'v',lambda:'x',f:'a',P:'f'};
const sg=(x,n=1)=>(+x.toFixed(n)<0?'−':'')+Math.abs(x).toFixed(n);
const hs=i=>{const z=Math.sin(i*12.9898+4.1)*43758.5453;return z-Math.floor(z)};
const wv=(f,a,b,y0,st,n=200)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+x.toFixed(1)+' '+(y0-f(x)).toFixed(1)}return`<path d="${d}" style="fill:none;stroke-linejoin:round;${st}"/>`};
const ls=(c,w=3,d='')=>`stroke:var(--${c});stroke-width:${w}${d?';stroke-dasharray:'+d:''}`,TH='stroke:var(--mut,#888);stroke-width:1.8;stroke-dasharray:5 4';
const dimh=(x1,x2,y,t,c='')=>arr((x1+x2)/2,y,x1,y,'dkl')+arr((x1+x2)/2,y,x2,y,'dkl')+(t?T((x1+x2)/2,y-7,t,c):'');
const person=(x,y,c='#e2574c')=>`<g><circle cx="${x}" cy="${y-40}" r="8" style="fill:#f0c090"/><path d="M${x-8} ${y-30}h16v18h-16z" style="fill:${c}"/><path d="M${x-4} ${y-12}V${y}M${x+4} ${y-12}V${y}" style="stroke:#2f3e63;stroke-width:5"/></g>`;
// 播放聲音：h 是 [頻率, 強度] 的清單，播 1.6 秒後自動停
let AC=null;const play=h=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,sum=h.reduce((a,b)=>a+b[1],0)||1,g=AC.createGain(),z=Math.min(1,h.vol||1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16*z,t+.04);g.gain.setValueAtTime(.16*z,t+(h.len||1.5));g.gain.linearRampToValueAtTime(0,t+(h.len||1.5)+.1);g.connect(AC.destination);h.forEach(([f,a])=>{const o=AC.createOscillator(),k=AC.createGain();o.frequency.value=f;k.gain.value=a/sum;o.connect(k);k.connect(g);o.start(t);o.stop(t+(h.len||1.5)+.12)})}catch(e){}};
const LISTEN={k:'snd',n:['聽聽看','播放中']},stopSnd=(s,dt,len=1.6)=>{if(s.snd){s.st=(s.st||0)+dt;if(s.st>len){s.snd=false;s.st=0}}};
// 管內的駐波：q 是四分之一波長的個數，shut 為真時左端封閉
const pipe=(s,q,shut,len)=>{const x0=26,w=len,x1=x0+w,y=78,H=30,k=q*PI/2/w,f=x=>H*(shut?Math.sin(k*(x-x0)):Math.cos(k*(x-x0))),c=Math.cos(s.p||0);
 let g=`<path d="M${x0} ${y-42}H${x1}M${x0} ${y+42}H${x1}" class="gl" style="stroke-width:5"/>`+(shut?`<rect x="${x0-8}" y="${y-45}" width="9" height="90" class="dkf"/>`:'')+seg2(x0,y,x1,y,'gl thin dash')+wv(f,x0,x1,y,TH)+wv(x=>-f(x),x0,x1,y,TH)+wv(x=>c*f(x),x0,x1,y,ls('x',3.4));
 for(let i=0;i<=q;i++){const node=shut?i%2===0:i%2===1,x=x0+w*i/q;if(node)g+=ball(x,y,5,'dkf')+(q<8||w>200?T(x,y+60,'節','sm'):'');else if(q<8)g+=T(x,y+60,'腹','sm')}
 const n=Math.round(w/8),am=Math.min(16,.65/k)/H;for(let i=0;i<=n;i++){const x=x0+w*i/n+c*f(x0+w*i/n)*am;if(x>x0-1||!shut)for(const r of[0,1,2])g+=ball(x.toFixed(1),y+82+r*12,2.6,'dkf')}
 return g+(shut?`<rect x="${x0-8}" y="${y+74}" width="7" height="40" class="dkf"/>`:'')};
const WVF=[[[1,1]],[[1,1],[2,.6],[3,.35]],[[1,1],[3,.75],[5,.4]]],wsum=(h,x)=>h.reduce((a,[n,b])=>a+b*Math.sin(2*PI*n*x),0);

const chW=x=>Math.abs(x)<.01?'不動':(x>0?'朝向 ':'背向 ')+Math.abs(x).toFixed(1)+' 倍';
Object.assign(SIMS,{
dop:{side:1,cmp:1,hue:HS,h:240,ctl:[{k:'u',n:'聲源的速率（聲速的倍數）',u:'',min:0,max:.8,step:.05,v:.4,fmt:x=>x.toFixed(2)+' 倍'}],
 step(s,dt){s.t=((s.t??0)+dt*.9)%1},
 draw(s){const L=26,p=s.t??.5,x0=s.u>1?266:180+s.u*20,y=108;let g='';for(let j=0;j<45;j++){const r=(j+p)*L,x=x0-s.u*r;if(r>3)g+=`<circle cx="${x.toFixed(1)}" cy="${y}" r="${r.toFixed(1)}" style="fill:none;${ls('v',2.4)};opacity:${Math.max(.25,1-j*.055)}"/>`}
  g=`<clipPath id="so-dop"><rect x="8" y="8" width="344" height="200"/></clipPath><g clip-path="url(#so-dop)">${g}</g>`;if(s.u>1.01){const a=Math.asin(1/s.u),l=230;for(const d of[1,-1])g+=`<g clip-path="url(#so-dop)">${seg2(x0,y,x0-l*Math.cos(a),y+d*l*Math.sin(a),'ln a')}</g>`}
  g+=(s.u?arr(x0,y,x0+20+40*s.u,y,'dkl'):'')+ball(x0,y,7,'b1')+T(14,230,'後方','sm','start')+T(346,230,'前方','sm','end');
  const F=s.u<1?1/(1-s.u):0;return{svg:g,out:[['前方的波長',s.u<1?(1-s.u).toFixed(2)+' 倍':'波前重疊'],['前方聽到的頻率',s.u<.999?F.toFixed(2)+' 倍':'無法計算',''],['後方聽到的頻率',(1/(1+s.u)).toFixed(2)+' 倍','']],say:!s.u?'聲源不動，波前是同心圓，前後聽到的頻率相同。':s.u<.999?'前方的波前擠在一起，波長短，音調高；後方的波前拉開，音調低。':s.u<1.01?'聲源和自己發出的波前一樣快，波前全部擠在正前方。':'聲源比聲音快，波前疊成錐形的震波，用紅線標示。'}}},
chase:{side:1,cmp:1,hue:HS,h:176,ctl:[{k:'a',n:'聲源的速率（聲速的倍數）',u:'',min:-.4,max:.4,step:.1,v:-.2,fmt:chW},{k:'b',n:'觀察者的速率（聲速的倍數）',u:'',min:-.4,max:.4,step:.1,v:.4,fmt:chW}],on(k,s){s.t=0},step(s,dt){s.t=(s.t??1.4)+dt*.8;if(s.t>4.6)s.t=0},
 // 正的是朝向對方移動。觀察者在左、聲源在右；λ₀ 畫成 36，聲速每單位時間 60
 draw(s){const c=60,P=.6,t=Math.min(4,s.t??1.4),y=88,vs=-s.a*c,vo=s.b*c,S0=vs<0?334:334-vs*4,O0=vo>=0?26:26-vo*4,xs=S0+vs*t,xo=O0+vo*t,q=n=>S0+vs*n*P-c*(t-n*P);let g='';
  for(let n=Math.floor(t/P);n>-20;n--){const r=c*(t-n*P);if(r>3)g+=`<circle cx="${(S0+vs*n*P).toFixed(1)}" cy="${y}" r="${r.toFixed(1)}" style="fill:none;${ls('v',2.4)};opacity:.6"/>`}
  g=`<clipPath id="so-chase"><rect x="8" y="42" width="344" height="86"/></clipPath><g clip-path="url(#so-chase)">${g}</g>`;
  const w=(1-s.a)*36,m=(xo+xs)/2;let n=Math.floor(t/P);while(q(n)>m+w/2&&n>-30)n--;const x1=q(n),x2=q(n+1);
  g+=arr((x1+x2)/2,y,x1,y,'x')+arr((x1+x2)/2,y,x2,y,'x')+T((x1+x2)/2,y-9,'λ′','cx');
  g+=person(xo.toFixed(1),y+26,'#0a7a55')+ball(xs.toFixed(1),y,9,'b1');
  const cx=x=>Math.min(326,Math.max(34,x)).toFixed(1);g+=T(cx(xo),16,'觀察者','bd')+T(cx(xs),16,'聲源','bd');
  if(s.b)g+=arr(xo-vo*.8,30,xo+vo*.8,30,'v');if(s.a)g+=arr(xs-vs*.8,30,xs+vs*.8,30,'v');
  g+=arr(m,146,xo,146,'dkl')+arr(m,146,xs,146,'dkl')+T(m,167,s.a+s.b>.01?'距離減少':s.a+s.b<-.01?'距離增加':'距離不變','bd');
  const l=1-s.a,v=1+s.b,f=v/l,W=(x,a,b)=>x>1.001?a:x<.999?b:'不變',d=s.a+s.b;
  return{svg:g,out:[['視波長 λ′（看聲源）',W(l,'變長','變短'),''],['視波速 v′（看觀察者）',W(v,'變大','變小'),''],['視頻率 f′（看兩者相對）',W(f,'變高','變低'),'']],
   say:(s.a?`聲源${s.a>0?'朝向觀察者移動，視波長變短':'背向觀察者移動，視波長變長'}。`:'聲源不動，視波長不變。')+(s.b?`觀察者${s.b>0?'朝向聲源移動，視波速變大':'背向聲源移動，視波速變小'}。`:'觀察者不動，視波速不變。')+(d>.01?'距離減少，視頻率變高。':d<-.01?'距離增加，視頻率變低。':'兩者的距離不變，視頻率也不變。')}}},
cases:{bare:1,hue:HS,h:462,al:'六種情形同時播放，',ctl:[],step(s,dt){s.t=(s.t??2)+dt*.8;if(s.t>4.6)s.t=0},
 // 每列一種情形：聲源、觀察者的速度（正的是朝向對方），聲速每單位時間 36，λ₀ 畫成 20
 draw(s){const c=36,P=20/36,t=Math.min(4,s.t??2);let g='';
  [['只有聲源動，朝向觀察者',.35,0],['只有聲源動，背向觀察者',-.35,0],['只有觀察者動，朝向聲源',0,.35],['只有觀察者動，背向聲源',0,-.35],['聲源背向觀察者，觀察者追得更快',-.25,.5],['聲源朝向觀察者，觀察者逃得更快',.25,-.5]].forEach(([n,a,b],i)=>{
   const Y=i*77,y=Y+48,vs=-a*c,vo=b*c,S0=vs<0?212:212-vs*4,O0=vo>=0?18:18-vo*4,xs=S0+vs*t,xo=O0+vo*t,q=k=>S0+vs*k*P-c*(t-k*P);
   if(i>3)g+=`<rect x="2" y="${Y+1}" width="356" height="75" rx="8" style="fill:var(--sky);opacity:.55"/>`;
   let w='';for(let k=Math.floor(t/P);k>-20;k--){const r=c*(t-k*P);if(r>2)w+=`<circle cx="${(S0+vs*k*P).toFixed(1)}" cy="${y}" r="${r.toFixed(1)}" style="fill:none;${ls('v',1.8)};opacity:.6"/>`}
   g+=`<clipPath id="so-c${i}"><rect x="8" y="${Y+24}" width="216" height="48"/></clipPath><g clip-path="url(#so-c${i})">${w}</g>`;
   const m=(xo+xs)/2,L=(1-a)*20;let k=Math.floor(t/P);while(q(k)>m+L/2&&k>-30)k--;const x1=q(k),x2=q(k+1),h=(x1+x2)/2;
   g+=arr(h,y,x1,y,'x')+arr(h,y,x2,y,'x')+T(8,Y+17,n,'bd','start')+`<g transform="translate(${xo.toFixed(1)} ${y+16}) scale(.62)">${person(0,0,'#0a7a55')}</g>`+ball(xs.toFixed(1),y,6,'b1');
   const V=(x,v)=>v?arr(x-Math.sign(v)*11,y+23,x+Math.sign(v)*11,y+23,'v'):'';g+=V(xs,vs)+V(xo,vo);
   const d=a+b,R=(x,yy,nm,u,cl)=>T(x,yy,nm+u,u==='不變'?'sm':cl,'start');
   g+=R(234,y-6,'波長',a?(a>0?'變短':'變長'):'不變','cx')+R(298,y-6,'波速',b?(b>0?'變大':'變小'):'不變','cv')+R(234,y+16,'距離',d>0?'減少':'增加','bd')+R(298,y+16,'頻率',d>0?'變高':'變低','ca')});
  return{svg:g,out:[]}}},
ears:{side:1,cmp:1,hue:HS,h:216,ctl:[{k:'u',n:'觀察者的速度（聲速的倍數）',u:'',min:-.5,max:.5,step:.25,v:.5,pm:1,fmt:x=>x?(x>0?'朝向 ':'背向 ')+Math.abs(x).toFixed(2)+' 倍':'0'}],step(s,dt){if(s.u!==s.o){s.o=s.u;s.t=0}s.t=((s.t??2.6)+dt*.8)%5.4},draw(s){const L=36,y=86,xs=34,p=Math.min(4,s.t??2.6),X0=xs+L*(s.u>0?8:s.u<0?5:6),xo=X0-s.u*L*p,n=Math.floor((1+s.u)*p+1e-6);let g='';for(let k=0;k<14;k++){const r=(k+p%1)*L;if(r>4&&r<330)g+=`<circle cx="${xs}" cy="${y}" r="${r.toFixed(1)}" style="fill:none;${ls('v',2.4)};opacity:.7"/>`}g=`<clipPath id="so-ear"><rect x="8" y="8" width="344" height="136"/></clipPath><g clip-path="url(#so-ear)">${g}</g>`+ball(xs,y,8,'b1')+T(xs,y+28,'聲源','sm')+person(xo.toFixed(1),y+26,'#0a7a55')+(s.u?arr(xo,y-34,xo-s.u*84,y-34,'dkl'):'');for(let i=0;i<6;i++)g+=`<circle cx="${130+i*32}" cy="172" r="10" style="fill:${i<n?'var(--v)':'none'};stroke:var(--v);stroke-width:2"/>`;g+=T(18,177,'遇到的波前','sm','start')+T(18,206,`經過 ${p.toFixed(1)} 個週期`,'sm','start');return{svg:g,out:[['觀察到的頻率',(1+s.u).toFixed(2)+' 倍',''],['空氣中的波長','不變','']],say:!s.u?'觀察者不動，4 個週期遇到 4 個波前，頻率不變。':s.u>0?`朝向聲源移動，4 個週期遇到 ${4+4*s.u} 個波前，頻率變高。`:`背向聲源移動，4 個週期只遇到 ${4+4*s.u} 個波前，頻率變低。`}}},
});
})();
