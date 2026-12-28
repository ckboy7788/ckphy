// 物體的運動（b2）的圖。多數沿用選修 x1、nt、tq、gr 的圖，最後一段是本章新做的
const T_=T;
// ===== 取自 x1
(()=>{
// 直線運動（x1）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。位移綠、速度藍、加速度紅
const HT={x1:1,x:'x',v:'v',a:'a',g:'a'},POS='#e8590c',D2=PI/180;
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
const sp=(v,n=1)=>(+v.toFixed(n)>0?'+':'')+sg(v,n),BLU='stroke:var(--v);stroke-width:3',FX='fill:var(--x);opacity:.3',FV='fill:var(--v);opacity:.28',FA='fill:var(--a);opacity:.3';
// 車子：(x,y) 是車底中央，d 是車頭方向，c 是車身顏色
const cr=(x,y,c='#2f6fe4',d=1,op=1)=>`<g transform="translate(${f1_(x)} ${y}) scale(${d<0?-1:1} 1)" style="opacity:${op}"><path d="M-21 -6v-8q0 -4 5 -4l6 -9h13l8 9q9 1 10 5v7z" style="fill:${c};stroke:#17303f;stroke-width:1.4"/><path d="M-7 -18l4 -6h5v6zM5 -18v-6h-2l5 6z" style="fill:#dff1fb"/><circle cx="-11" cy="-5" r="5" style="fill:#222;stroke:#999"/><circle cx="12" cy="-5" r="5" style="fill:#222;stroke:#999"/></g>`;
const RC='#d9604a',rd=y=>rc_(0,y,360,7,'fill:#8b949e')+ln_(0,y,360,y,'stroke:#4c5866;stroke-width:1.6');
// 坐標軸：原點 (x0,y0)、橫軸長 w、縱軸往上 u 往下 d
const ax=(x0,y0,w,u,d,ly,low=0,lx='時間（s）')=>A_(x0,y0,x0+w,y0,'dkl')+A_(x0,y0+d,x0,y0-u,'dkl')+T(x0+8,Math.max(16,y0-u+10),ly,'sm','start')+(lx?T(x0+w,y0+(low?33:d>20?-8:18),lx,'sm','end'):'');
const tkx=(X,y0,a)=>a.map(v=>ln_(X(v),y0-3,X(v),y0+3,'stroke:currentColor;stroke-width:1.4')+T(X(v),y0+17,v,'sm')).join('');
const poly=(p,st)=>`<path d="M${p.map(q=>f1_(q[0])+' '+f1_(q[1])).join('L')}z" style="${st}"/>`;
const dash=(a,b,c,d)=>ln_(a,b,c,d,DSH);
const TRI={u:{T:8,x:t=>2*t,v:t=>2,a:t=>0,X:18,V:4,A:2},a:{T:8,x:t=>t*t/2,v:t=>t,a:t=>1,X:34,V:9,A:2},d:{T:8,x:t=>4*t-t*t/2,v:t=>4-t,a:t=>-1,X:10,V:5,A:2},m:{T:8,x:t=>t<2?.75*t*t:t<6?3+3*(t-2):15+3*(t-6)-.75*(t-6)**2,v:t=>t<2?1.5*t:t<6?3:3-1.5*(t-6),a:t=>t<2?1.5:t<6?0:-1.5,X:20,V:4,A:2}};

Object.assign(SIMS,{
pos:{side:1,cmp:1,still:1,hue:HT,h:192,ctl:[['x1','起點',-2],['xm','折返點',6],['x2','終點',2]].map(([k,n,v])=>({k,n:n+'的位置',u:'m',min:-8,max:10,step:1,v,fmt:v=>sg(v,0)+' m'})),draw(s){const X=v=>22+(v+8)*17.6,y=122,q=(a,b,y)=>Math.abs(a-b)<.1?'':ln_(X(a),y,X(b),y,'stroke:currentColor;stroke-width:3;opacity:.75')+hd(X(b)-Math.sign(b-a)*4,y,Math.sign(b-a),0,'currentColor');let g=[[s.x1,26],[s.xm,44],[s.x2,62]].map(([v,h])=>dash(X(v),h+4,X(v),y)).join('')+ln_(8,y,350,y,'stroke:currentColor;stroke-width:2')+hd(350,y,1,0,'currentColor');for(let i=-8;i<=10;i+=2)g+=ln_(X(i),y-4,X(i),y+4,'stroke:currentColor;stroke-width:1.4')+T(X(i),y+18,(i<0?'−':'')+Math.abs(i),'sm');const w=(v,h,t)=>{const x=X(v),r=x>310;return T(r?x+8:x<40?x-8:x,h,t,'bd',r?'end':x<40?'start':'middle')};g+=q(s.x1,s.xm,82)+q(s.xm,s.x2,98)+w(s.x1,20,'起點')+w(s.xm,38,'折返點')+w(s.x2,56,'終點')+B_(X(s.x1),y,5,'dkf')+B_(X(s.x2),y,5,'dkf');const D=s.x2-s.x1,L=Math.abs(s.xm-s.x1)+Math.abs(s.x2-s.xm);g+=D?A_(X(s.x1),164,X(s.x2),164,'x')+T(Math.min(300,Math.max(60,(X(s.x1)+X(s.x2))/2)),184,'位移 Δx','cx'):T(Math.min(312,Math.max(44,X(s.x1))),172,'位移是 0','cx');return{svg:g,out:[['位移 Δx',sp(D,0)+' m','Δx=x_2-x_1'],['路徑長 L',L+' m']],say:L===Math.abs(D)?(L?'沒有折返，路徑長等於位移的量值。':'沒有移動。'):'中途折返，路徑長大於位移的量值。'}}},
lap:{side:1,cmp:1,hue:HT,h:206,seg:{k:'g',v:'l',o:[['s','沿直線跑'],['b','來回跑'],['l','繞圈跑']]},ctl:[{k:'t',n:'經過的時間',u:'s',min:1,max:30,step:.1,v:12,live:1,fmt:v=>f1(v)+' s'}],step(s,dt){s.t+=dt*4;if(s.t>33)s.t=1},draw(s){const t=Math.min(30,s.t),L=4*t;let g='',D,p,o;if(s.g==='l'){const r=76,q=2*PI*L/120,c=[180,102];o=[c[0]+r,c[1]];p=[c[0]+r*Math.cos(q),c[1]-r*Math.sin(q)];D=2*19.1*Math.abs(Math.sin(q/2));g+=`<circle cx="180" cy="102" r="76" style="fill:none;stroke:#c9835f;stroke-width:16;opacity:.45"/>`;let d='';for(let i=0;i<=60;i++){const w=q*i/60;d+=(i?'L':'M')+f1_(c[0]+r*Math.cos(w))+' '+f1_(c[1]-r*Math.sin(w))}g+=pa_(d,'stroke:currentColor;stroke-width:3.5;opacity:.8')+T(o[0]+14,o[1]+5,'起點','bd','start')}else{const b=s.g==='b',k=2.6,m=b?60:120,x=b?(L<60?L:120-L):L;D=x;o=[24,100];p=[24+k*x,b&&L>60?84:100];g+=rc_(10,76,340,34,'fill:#c9835f;opacity:.45')+ln_(24,100,24+k*Math.min(L,m),100,'stroke:currentColor;stroke-width:3.5;opacity:.8')+(b&&L>60?ln_(24+k*60,100,24+k*60,84,'stroke:currentColor;stroke-width:3.5;opacity:.8')+ln_(24+k*60,84,p[0],84,'stroke:currentColor;stroke-width:3.5;opacity:.8'):'')+T(24,134,'起點','bd')}if(D>4)g+=s.g==='l'?A_(...o,p[0]-(p[0]-o[0])*11/(D*76/19.1),p[1]-(p[1]-o[1])*11/(D*76/19.1),'x'):A_(24,160,24+2.6*D,160,'x')+T(Math.max(56,24+1.3*D),184,'位移','cx');g+=B_(...o,5,'dkf')+`<circle cx="${f1_(p[0])}" cy="${f1_(p[1])}" r="9" style="fill:${POS};stroke:#fff;stroke-width:2"/>`+(s.g==='l'?T(12,20,'綠色箭頭是位移','cx','start'):'');return{svg:g,out:[['路徑長 L',f1(L)+' m'],['位移的量值',f1(D)+' m'],['平均速率',f1(L/t)+' m/s','\\frac{L}{Δt}'],['平均速度的量值',f1(D/t)+' m/s','\\frac{|Δx|}{Δt}']],say:s.g==='s'?'沒有折返，兩個數相同。':t>=30?'回到起點，位移是 0，平均速度也是 0。':'平均速率一直是 4.0 m/s，平均速度的量值比較小或相等。'}}},
acc:{side:1,cmp:1,hue:HT,h:150,seg:{k:'g',v:'v',o:[['v','看速度'],['a','看加速度']]},ctl:[{k:'v',n:'初速度 v₀',u:'m/s',min:-10,max:10,step:1,v:8,fmt:v=>sp(v,0)+' m/s'},{k:'a',n:'加速度 a',u:'m/s²',min:-3,max:3,step:1,v:-2,fmt:v=>sp(v,0)+' m/s²'}],on(k,s){s.t=0},step(s,dt){s.t=(s.t||0)+dt*.9;if(s.t>5.7)s.t=0},draw(s){const t=Math.min(5,s.t??2),x=u=>180+1.75*(s.v*u+s.a*u*u/2),v=s.v+s.a*t,d=v<0||(v===0&&s.v<0)?-1:1;let g=rd(104);for(let i=0;i<=5&&i<=t-.35;i++)g+=cr(x(i),104,'#7f96b8',s.v+s.a*i<0?-1:1,.38);const c=x(t);g+=cr(c,104,'#2f6fe4',d);const L=s.g==='v'?v*4:s.a*20,n=s.g==='v'?'速度':'加速度';g+=Math.abs(L)>3?A_(c,62,c+L,62,s.g)+T(Math.min(310,Math.max(50,c)),46,n,s.g==='v'?'cv':'ca'):T(Math.min(310,Math.max(50,c)),58,n+'是 0',s.g==='v'?'cv':'ca');g+=A_(14,134,60,134,'dkl')+T(68,139,'正方向','sm','start')+T(350,139,'t＝'+f1(t)+' s','sm','end');const k=v*s.a;return{svg:g,out:[['現在的速度',sp(v)+' m/s','v=v_0+at']],say:!s.a?'加速度是 0，速度不變。':Math.abs(v)<.15?'速度正好是 0，準備往另一個方向走。':k>0?'速度和加速度同方向，愈來愈快。':'速度和加速度反方向，愈來愈慢。'}}},
tri:{side:1,cmp:1,hue:HT,h:334,seg:{k:'g',v:'d',o:[['u','等速'],['a','由靜止加速'],['d','折返'],['m','加速、等速、減速']]},ctl:[{k:'t',n:'時刻 t',u:'s',min:0,max:8,step:.05,v:3,live:1,fmt:v=>f1(v)+' s'}],step(s,dt){s.t+=dt*.9;if(s.t>8)s.t=0},draw(s){const F=TRI[s.g],X=t=>44+37*t,t=s.t,ng=s.g==='d';let g='';const row=(y,M,f,st,nm,fl,lo)=>{const k=lo?38/M:78/M;let d='',p=[[X(0),y]];for(let i=0;i<=160;i++){const u=i/20,Y=y-k*f(Math.min(u,7.999));d+=(i?'L':'M')+f1_(X(u))+' '+f1_(Y);if(u<=t)p.push([X(u),Y])}p.push([X(t),y]);return(fl&&t>.05?poly(p,fl):'')+A_(44,y,350,y,'dkl')+A_(44,y+(lo?40:0),44,y-(lo?46:88),'dkl')+T(52,y-(lo?38:80),nm,'sm','start')+pa_(d,st)+B_(X(t),y-k*f(Math.min(t,7.999)),5,'dkf')};g+=dash(X(t),14,X(t),322)+row(100,F.X,F.x,GRN,'位置 x（m）')+row(ng?172:212,F.V,F.v,BLU,'速度 v（m/s）',FX,ng)+row(284,F.A,F.a,RED,'加速度 a（m/s²）',FA,1)+T(350,ng?330:330,'時間（s）','sm','end');const u=Math.min(t,7.999);return{svg:g,out:[['位置 x',sg(F.x(t))+' m'],['速度 v',sg(F.v(u))+' m/s'],['加速度 a',sg(F.a(u))+' m/s²']],say:'綠色面積是位移，紅色面積是速度的變化量。'}}},
vt:{side:1,cmp:1,hue:HT,h:258,ctl:[{k:'v',n:'初速度 v₀',u:'m/s',min:-10,max:10,step:1,v:-6,fmt:v=>sp(v,0)+' m/s'},{k:'a',n:'加速度 a',u:'m/s²',min:-3,max:3,step:.5,v:2,fmt:v=>sp(v)+' m/s²'}],step(s,dt){s.t=(s.t??4)+dt*.9;if(s.t>6.6)s.t=0},draw(s){const t=Math.min(6,s.t??4),X=t=>40+46*t,Y=v=>92-2.7*v,V=t=>s.v+s.a*t,v=V(t),x=s.v*t+s.a*t*t/2;let g=ax(40,92,306,86,84,'速度（m/s）')+[-20,20].map(v=>ln_(37,Y(v),43,Y(v),'stroke:currentColor;stroke-width:1.4')+T(33,Y(v)+5,(v<0?'−':'')+20,'sm','end')).join('')+T(33,97,'0','sm','end')+ln_(X(0),Y(s.v),X(6),Y(V(6)),BLU+';opacity:.45')+ln_(X(0),Y(s.v),X(t),Y(v),BLU);if(Math.abs(s.a)>=1){g+=ln_(X(3),Y(V(3)),X(5),Y(V(3)),DSH)+ln_(X(5),Y(V(3)),X(5),Y(V(5)),RED)+T(X(3.5),Y(V(3))+(s.a>0?16:-7),'Δt','sm')+T(X(5)+7,Math.abs(Y(V(4))-82)<16?Y(V(4))+(Y(V(4))<82?-10:26):Y(V(4))+5,'Δv','ca','start')}g+=B_(X(t),Y(v),6,'dkf')+rd(232)+T(180,254,'原點','sm')+ln_(180,232,180,239,'stroke:#fff;stroke-width:4')+cr(180+1.38*x,232,'#2f6fe4',v<0?-1:1);return{svg:g,out:[['時間 t',f1(t)+' s'],['現在的速度',sp(v)+' m/s','v=v_0+at'],['直線的斜率',sp(s.a)+' m/s²','\\frac{Δv}{Δt}=a']],say:s.v*V(6)<0?'直線在 '+f1(-s.v/s.a)+' s 穿過橫軸，車子在這時折返。':'直線沒有穿過橫軸，車子不會折返。'}}},
drop:{side:1,cmp:1,hue:HT,h:236,ctl:[{k:'h',n:'落下的高度 h',u:'m',min:5,max:80,step:5,v:45}],on(k,s){s.t=0},step(s,dt){const e=Math.sqrt(s.h/5);s.t=(s.t??e)+dt;if(s.t>e+1.2)s.t=0},draw(s){const e=Math.sqrt(s.h/5),t=Math.min(e,s.t??e),k=2.35,y0=214-k*s.h,Y=t=>y0+k*5*t*t;let g=rc_(30,y0+8,74,206-k*s.h>=206?0:Math.max(0,206-y0),'fill:light-dark(#c9d2dc,#46556a);stroke:#6b7686;stroke-width:1.4');for(let y=y0+20;y<196;y+=24)g+=rc_(42,y,14,12,'fill:#ffe9a8')+rc_(76,y,14,12,'fill:#ffe9a8');g+=rd(214)+dash(104,y0,250,y0);for(let i=0;i*.5<=t+1e-6;i++)g+=`<circle cx="150" cy="${f1_(Y(i*.5))}" r="7" style="fill:${POS};opacity:.35"/>`+(i%2===0?T(134,Y(i*.5)+(i?6:-1),i/2+' s','sm','end'):'');g+=`<circle cx="150" cy="${f1_(Y(t))}" r="8" style="fill:${POS};stroke:#fff;stroke-width:1.6"/>`+(t>.1?A_(172,Y(t)-Math.min(t*10*1.2,Y(t)-4),172,Y(t),'v')+T(182,Math.max(18,Y(t)-6),'速度 '+f1(10*t)+' m/s','cv','start'):'')+ln_(330,y0,330,214,'stroke:currentColor;stroke-width:1.4')+hd(330,y0+5,0,-1,'currentColor')+hd(330,209,0,1,'currentColor')+dash(250,y0,340,y0)+T(322,(y0+214)/2+5,'h','bd','end');return{svg:g,out:[['落地的時間',e.toFixed(2)+' s','t=\\sqrt{\\frac{2h}{g}}'],['落地的速率',f1(10*e)+' m/s','v=\\sqrt{2gh}']],say:'影子的間隔愈來愈大，愈落愈快。'}}},
});
})();
// ===== 取自 nt
(()=>{

const HT={nf:1,F:"f",N:"f",T:"f",W:"f",f:"f",a:"a",g:"a",v:"v"},POS="#e8590c",D2=PI/180;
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
// 向量名稱：粗體字母加箭頭
const vn=(x,y,t,c,an='middle')=>{const n=t.replace(/[−＋]/g,'').length,w=t.length*10,x0=an==='middle'?x-w/2:an==='end'?x-w:x;let g=`<text x="${f1_(x)}" y="${f1_(y)}" class="lb ${c}" text-anchor="${an}" style="font-weight:700;font-size:15px">${t}</text>`;[...t].forEach((q,i)=>{if(/[A-Z]/.test(q))g+=`<path d="M${f1_(x0+i*10-1)} ${f1_(y-15)}h11m-3.500 -2.700l3.500 2.700l-3.500 2.700" class="ln ${c}" style="stroke-width:1.5"/>`});return g};
// 角的弧線：由 a 度到 b 度（逆時針為正）
const arcA=(x,y,r,a,b,st='stroke:currentColor;stroke-width:1.5')=>`<path d="M${f1_(x+r*cn(a))} ${f1_(y-r*sn(a))}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?0:1} ${f1_(x+r*cn(b))} ${f1_(y-r*sn(b))}" style="fill:none;${st}"/>`;
const trk=(X,Y,f,T,st,n=60)=>{let d='';for(let i=0;i<=n;i++){const[a,b]=f(T*i/n);d+=(i?'L':'M')+f1_(X(a))+' '+f1_(Y(b))}return pa_(d,st)};
const PTH='stroke:currentColor;stroke-width:2.2;opacity:.75',PTD='stroke:currentColor;stroke-width:1.8;stroke-dasharray:5 5;opacity:.6';
const man=(x,y,k=1)=>`<g transform="translate(${f1_(x)} ${f1_(y)}) scale(${k})" style="stroke:currentColor;stroke-width:3;stroke-linecap:round;fill:none"><circle cx="0" cy="-46" r="7" style="fill:#f3c9a0"/><path d="M0 -39V-18M0 -18L-7 0M0 -18L8 0M0 -33L12 -40"/></g>`;
const loop=(s,dt,T,w=1)=>{s.t=(s.t??T*.45)+dt;if(s.t>T+w)s.t=0};

// 力的代號加上向量箭頭，例如「張力 T₁」
const SB={'₀':0,'₁':1,'₂':2};
const T=(x,y,t,c='',a='middle')=>{const m=c==='cf'&&!/\d N$/.test(t)&&t.match(/^(.*?)([TNWFf])([₀₁₂人板]?)$/);return m?lab(+x,+y,m[1]+'{'+m[2]+(m[3]?'|'+(SB[m[3]]??m[3]):'')+'}','f',a):T_(x,y,t,c,a)};
const F_=(x1,y1,x2,y2,l='',lx=6,ly=4,an='start')=>A_(x1,y1,x2,y2,'f')+(l?T(f1_(x2+lx),f1_(y2+ly),l,'cf',an):''),C_=(x1,y1,x2,y2,l='',lx=6,ly=4,an='start')=>A_(x1,y1,x2,y2,'fc')+(l?T(f1_(x2+lx),f1_(y2+ly),l,'sm',an):'');
const BX='fill:#d9a45b;stroke:#7a4f1c;stroke-width:1.6',GR='fill:light-dark(#d9c7a5,#5b4a30);stroke:#7a6137;stroke-width:1.5',WL='fill:light-dark(#c9d2dc,#46556a);stroke:#6b7686;stroke-width:1.2',STL='fill:light-dark(#aab6c4,#7c8a9c);stroke:#4c5866;stroke-width:1.5';
// 雙箭頭的長度標示
const dim=(x1,y1,x2,y2,l='',lx=0,ly=-7,an='middle')=>{const L=Math.hypot(x2-x1,y2-y1);if(L<3)return'';const u=(x2-x1)/L,w=(y2-y1)/L,k=Math.min(5,L/4);return ln_(x1,y1,x2,y2,GRN)+(L>14?hd(x2-u*k,y2-w*k,u,w,'var(--x)')+hd(x1+u*k,y1+w*k,-u,-w,'var(--x)'):'')+(l?T(f1_((x1+x2)/2+lx),f1_((y1+y2)/2+ly),l,'cx',an):'')};
const rbox=(x,y,w,h,q,st=BX)=>`<rect x="${f1_(-w/2)}" y="${f1_(-h)}" width="${w}" height="${h}" rx="2" transform="translate(${f1_(x)} ${f1_(y)}) rotate(${f1_(q)})" style="${st}"/>`;
const angQ=(x,y,r,a,b,t,rr=r+15)=>arcA(x,y,r,a,b)+T(f1_(x+rr*cn((a+b)/2)),f1_(y-rr*sn((a+b)/2)+5),t,'bd');
const N0=v=>v.toFixed(0)+' N',N1=v=>v.toFixed(1)+' N';
const N2=v=>f1(v)+' N',AC=v=>f1(v)+' m/s²',a_=(x1,y1,x2,y2,l='a',lx=6,ly=5,an='start')=>Math.hypot(x2-x1,y2-y1)<3?'':A_(x1,y1,x2,y2,'a')+(l?lab(f1_(x2+lx),f1_(y2+ly),l==='a'?'{a}':l,'a',an):'');
const RP='stroke:light-dark(#8a5a2b,#c9a06a);stroke-width:2.6';
// 捲動的地面：物體留在原處，地上的記號往後退
const roll=(y,off)=>{let g=gd(y);for(let i=-1;i<10;i++){const x=i*44+(((-off%44)+44)%44);g+=ln_(x,y+7,x-8,y+17,'stroke:#8b949e;stroke-width:2')}return g};
const bx=(x,y,w,h,t='')=>rc_(x,y,w,h,BX)+(t?`<text x="${f1_(x+w/2)}" y="${f1_(y+h/2+5)}" text-anchor="middle" class="tx" style="fill:#2b1a08;font-weight:700">${t}</text>`:'');
const run=(s,dt,a)=>{s.t=(s.t||0)+dt;s.d=.5*a*s.t*s.t;if(s.t>3||s.d>14)s.t=s.d=0};
const pul=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" style="${STL}"/><circle cx="${x}" cy="${y}" r="3" style="fill:#4c5866"/>`;
const GA={a:42,b:25,c:19,d:0};


Object.assign(SIMS,{
gal:{side:1,cmp:1,h:216,hue:HT,seg:{k:'g',v:'a',o:[['a','較陡'],['b','較緩'],['c','更緩'],['d','水平']]},ctl:[],on(k,s){s.t=0},step(s,dt){const q=GA[s.g],e=1.45+.2+(q?150/(160*sn(q)):1.55)+(q?.9:.3);s.t=(s.t||0)+dt;if(s.t>e)s.t=0},draw(s){const q=GA[s.g],y0=170,H=70,xl=110,xr=140,L=H/sn(40),t=s.t??0,v=150;let p;if(t<1.455){const d=.5*160*sn(40)*t*t;p=[xl-(L-d)*cn(40),y0-(L-d)*sn(40),40]}else if(t<1.655||!q)p=[xl+v*(t-1.455),y0,0];else{const u=Math.min(t-1.655,v/(160*sn(q))),d=v*u-.5*160*sn(q)*u*u;p=[xr+d*cn(q),y0-d*sn(q),-q]}
const hx=q?xr+H/Math.tan(q*D2):360;let g=poly([[xl-L*cn(40)-14,y0-H-12],[xl,y0],[xr,y0],...(q?[[hx+10,y0-H-10*Math.tan(q*D2)],[hx+10,y0+26]]:[[360,y0],[360,y0+26]]),[xl-L*cn(40)-14,y0+26]],GR)+dash(8,y0-H,352,y0-H)+T(180,y0-H-8,'原來的高度','sm')+B_(p[0]+sn(p[2])*9,p[1]-cn(p[2])*9,9,'b1');return{svg:g,out:[['左邊開始的高度','1.0 m'],['右邊沿斜面走的距離',q?f1(1/sn(q))+' m':'沒有盡頭']],say:q?'小球在右邊停下來時，回到原來的高度。':'沒有斜面可以爬升，小球一直等速前進。'}}},
iner:{side:1,cmp:1,h:150,hue:HT,seg:{k:'g',v:'z',o:[['z','合力是零'],['p','合力向前'],['b','合力向後']]},ctl:[],on(k,s){s.t=0},step(s,dt){s.t=(s.t??2)+dt;if(s.t>4.7)s.t=0},draw(s){const X={z:t=>34+68*t,p:t=>34+17*t*t,b:t=>34+136*t-17*t*t}[s.g],t=Math.min(4,s.t??2.2),y=100,x=X(t);let g=gd(y);for(let i=0;i<=t/.5+1e-6;i++)g+=ln_(X(i*.5),y+12,X(i*.5),y+28,'stroke:var(--v);stroke-width:3');g+=bx(x-18,y-32,36,32);if(s.g==='p')g+=net(x,y-46,x+46,y-46)+lab(f1_(Math.min(x+23,330)),y-58,'合力','r','middle');if(s.g==='b')g+=net(x,y-46,x-46,y-46)+lab(f1_(Math.max(24,x-23)),y-58,'合力','r','middle');return{svg:g,out:[['記號的間隔',{z:'都一樣',p:'愈來愈大',b:'愈來愈小'}[s.g]],['速率',{z:'不變',p:'變大',b:'變小'}[s.g]]],say:{z:'合力是零，沿直線等速前進。不需要有力推著它。',p:'合力和前進方向相同，愈走愈快。',b:'合力和前進方向相反，愈走愈慢，最後停下來。'}[s.g]}}},
fma:{side:1,cmp:1,h:172,hue:HT,ctl:[{k:'F',n:'拉力 F',u:'N',min:2,max:20,step:1,v:10},{k:'m',n:'小車的質量 m',u:'kg',min:1,max:5,step:.5,v:2}],step(s,dt){run(s,dt,s.F/s.m)},draw(s){const a=s.F/s.m,y=122,w=50+s.m*8,x=30,h=22+s.m*4;let g=roll(y,(s.d||0)*40)+bx(x,y-12-h,w,h,f1(s.m)+' kg')+[.22,.78].map(k=>`<circle cx="${f1_(x+w*k)}" cy="${y-6}" r="6" style="fill:#4c5866"/>`).join('')+F_(x+w,y-12-h/2,x+w+s.F*6,y-12-h/2)+T(f1_(x+w+s.F*6+6),f1_(y-7-h/2),'拉力 F','cf','start')+a_(x+w/2,40,x+w/2+a*9,40);return{svg:g,out:[['加速度 a',AC(a),'\\frac{F}{m}']],say:'拉力愈大，加速度愈大。質量愈大，加速度愈小。'}}},
push:{side:1,cmp:1,still:1,h:196,hue:HT,ctl:[{k:'p',n:'甲的質量 m₁',u:'kg',min:30,max:90,step:5,v:60},{k:'q',n:'乙的質量 m₂',u:'kg',min:30,max:90,step:5,v:40}],draw(s){const F=120,gy=150,p=F/s.p,q=F/s.q,S=m=>.95+m/120,h1=33*S(s.p),h2=33*S(s.q),x1=146,x2=214,sk=(x,m,f)=>`<g transform="translate(${x} ${gy}) scale(${f*S(m)} ${S(m)})" style="stroke:currentColor;stroke-width:3;stroke-linecap:round;fill:none"><circle cx="0" cy="-46" r="7" style="fill:#f3c9a0"/><path d="M0 -39V-18M0 -18L-7 0M0 -18L8 0M0 -33L${f1_(34/S(m))} -31"/></g>`;let g=rc_(0,gy,360,9,'fill:light-dark(#cfe8f5,#2c5268)')+ln_(0,gy,360,gy,'stroke:#6fa8c4;stroke-width:1.6')+sk(x1,s.p,1)+sk(x2,s.q,-1)+F_(x1-4,gy-44,x1-64,gy-44)+F_(x2+4,gy-44,x2+64,gy-44)+T(x1-16,gy-54,'乙推甲的力','cf','end')+T(x2+16,gy-54,'甲推乙的力','cf','start')+a_(x1,40,x1-p*20,40,'{a|1}',-6,5,'end')+a_(x2,40,x2+q*20,40,'{a|2}')+T(x1,gy+30,'甲','bd')+T(x2,gy+30,'乙','bd');return{svg:g,out:[['兩人受到的力','都是 120 N'],['甲的加速度',AC(p),'\\frac{F}{m_1}'],['乙的加速度',AC(q),'\\frac{F}{m_2}']],say:s.p===s.q?'質量一樣，加速度也一樣大。':'受力一樣大，質量小的'+(s.p<s.q?'甲':'乙')+'加速度比較大。'}}},
pair:{side:1,cmp:1,still:1,h:286,hue:HT,seg:{k:'g',v:'b',o:[['b','重力和正向力'],['t','書和桌子'],['e','書和地球']]},ctl:[],draw(s){const c=180,HI='stroke:#e8590c;stroke-width:3.5',on=(k)=>s.g===k?HI:'';let g=`<defs><clipPath id="ntp"><rect width="360" height="286"/></clipPath></defs><g clip-path="url(#ntp)"><circle cx="${c}" cy="420" r="230" style="fill:light-dark(#bfe0ef,#1f4a5e);stroke:#5b93ab;stroke-width:2;${on('e')}"/></g>`+rc_(96,112,168,12,BX+';'+on('t'))+rc_(108,124,10,72,BX)+rc_(242,124,10,72,BX)+rc_(136,92,88,20,'fill:light-dark(#8fb7dd,#3f6f9c);stroke:#28517a;stroke-width:1.6;'+HI)+T(150,86,'書','bd')+T(88,122,'桌子','bd','end')+T(74,262,'地球','bd');const L=56;if(s.g==='b')g+=F_(c,92,c,92-L)+T(c+9,46,'桌子撐書（正向力）','cf','start')+F_(c+24,104,c+24,104+L)+T(c+33,104+L,'地球拉書','cf','start')+T(c+33,120+L,'（重力）','cf','start');if(s.g==='t')g+=F_(c,92,c,92-L)+T(c+9,46,'桌子撐書','cf','start')+F_(c,118,c,118+L)+T(c+9,118+L,'書壓桌子','cf','start');if(s.g==='e')g+=F_(c,102,c,102+L)+T(c+9,102+L,'地球拉書','cf','start')+F_(c,268,c,268-L)+T(c+9,268-L+14,'書拉地球','cf','start');return{svg:g,out:[],say:{b:'兩個力都作用在書上，是一對平衡力。',t:'一個作用在書上，一個作用在桌子上，是一對作用力與反作用力。',e:'一個作用在書上，一個作用在地球上，是一對作用力與反作用力。'}[s.g]+'橘色外框是受力的物體。'}}},
term:{side:1,cmp:1,h:246,hue:HT,ctl:[{k:'t',n:'時間 t',u:'s',min:0,max:6,step:.05,v:.6,live:1,fmt:v=>f1(v)+' s'},{k:'m',n:'質量 m',u:'kg',min:1,max:4,step:.5,v:2},{k:'k',n:'比例常數 k',u:'kg/s',min:2,max:5,step:.5,v:2.5}],step(s,dt){s.t+=dt*.8;if(s.t>6.6)s.t=0},draw(s){const t=Math.min(6,s.t),vt=s.m*10/s.k,v=vt*(1-Math.exp(-s.k*t/s.m)),f=s.k*v,k=1.7,c=[62,122],x0=164,y0=206,X=v=>x0+27*v,Y=v=>y0-8*v;let g=B_(...c,10+s.m*2,'b2')+F_(...c,c[0],c[1]+s.m*10*k+12)+T(c[0]+9,f1_(c[1]+s.m*10*k+14),'重力','cf','start')+(f*k>4?F_(c[0],c[1],c[0],c[1]-f*k-12*f/(s.m*10))+T(c[0]+9,f1_(Math.min(c[1]-20,c[1]-f*k+2)),'阻力 f','cf','start'):'');let d='';for(let i=0;i<=60;i++){const z=6*i/60;d+=(i?'L':'M')+f1_(X(z))+' '+f1_(Y(vt*(1-Math.exp(-s.k*z/s.m))))}g+=A_(x0,y0,348,y0,'dkl')+A_(x0,y0,x0,22,'dkl')+T(x0+8,28,'速率 v（m/s）','cv','start')+T(346,y0+32,'時間 t（s）','sm','end')+[2,4,6].map(z=>T(X(z),y0+16,z,'sm')).join('')+[5,10,15,20].map(z=>T(x0-6,Y(z)+4,z,'sm','end')).join('')+dash(x0,Y(vt),X(6),Y(vt))+T(X(6)-2,f1_(Y(vt)-6),'終端速率','sm','end')+pa_(d,BLU)+dot(X(t),Y(v));return{svg:g,out:[['速率 v',f1(v)+' m/s'],['加速度',AC(10-f/s.m),'g-\\frac{kv}{m}'],['終端速率',f1(vt)+' m/s','\\frac{mg}{k}']],say:v/vt>.97?'阻力幾乎等於重力，接近等速落下。':'阻力還小於重力，物體繼續加速，但是加速度愈來愈小。'}}},
});
})();
// ===== 取自 tq
(()=>{
// 靜力平衡（tq）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。力和力矩紫，力臂、伸長量綠，合力橘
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
// 向量名稱：粗體字母加箭頭
const vn=(x,y,t,c,an='middle')=>{const n=t.replace(/[−＋]/g,'').length,w=t.length*10,x0=an==='middle'?x-w/2:an==='end'?x-w:x;let g=`<text x="${f1_(x)}" y="${f1_(y)}" class="lb ${c}" text-anchor="${an}" style="font-weight:700;font-size:15px">${t}</text>`;[...t].forEach((q,i)=>{if(/[A-Z]/.test(q))g+=`<path d="M${f1_(x0+i*10-1)} ${f1_(y-15)}h11m-3.500 -2.700l3.500 2.700l-3.500 2.700" class="ln ${c}" style="stroke-width:1.5"/>`});return g};
// 角的弧線：由 a 度到 b 度（逆時針為正）
const arcA=(x,y,r,a,b,st='stroke:currentColor;stroke-width:1.5')=>`<path d="M${f1_(x+r*cn(a))} ${f1_(y-r*sn(a))}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?0:1} ${f1_(x+r*cn(b))} ${f1_(y-r*sn(b))}" style="fill:none;${st}"/>`;
const trk=(X,Y,f,T,st,n=60)=>{let d='';for(let i=0;i<=n;i++){const[a,b]=f(T*i/n);d+=(i?'L':'M')+f1_(X(a))+' '+f1_(Y(b))}return pa_(d,st)};
const PTH='stroke:currentColor;stroke-width:2.2;opacity:.75',PTD='stroke:currentColor;stroke-width:1.8;stroke-dasharray:5 5;opacity:.6';
const man=(x,y,k=1)=>`<g transform="translate(${f1_(x)} ${f1_(y)}) scale(${k})" style="stroke:currentColor;stroke-width:3;stroke-linecap:round;fill:none"><circle cx="0" cy="-46" r="7" style="fill:#f3c9a0"/><path d="M0 -39V-18M0 -18L-7 0M0 -18L8 0M0 -33L12 -40"/></g>`;
const loop=(s,dt,T,w=1)=>{s.t=(s.t??T*.45)+dt;if(s.t>T+w)s.t=0};

// 力的代號加上向量箭頭，例如「張力 T₁」
const SB={'₀':0,'₁':1,'₂':2};
const T=(x,y,t,c='',a='middle')=>{const m=c==='cf'&&!/\d N$/.test(t)&&t.match(/^(.*?)([TNWFf])([₀₁₂人板]?)$/);return m?lab(+x,+y,m[1]+'{'+m[2]+(m[3]?'|'+(SB[m[3]]??m[3]):'')+'}','f',a):T_(x,y,t,c,a)};
const F_=(x1,y1,x2,y2,l='',lx=6,ly=4,an='start')=>A_(x1,y1,x2,y2,'f')+(l?T(f1_(x2+lx),f1_(y2+ly),l,'cf',an):''),C_=(x1,y1,x2,y2,l='',lx=6,ly=4,an='start')=>A_(x1,y1,x2,y2,'fc')+(l?T(f1_(x2+lx),f1_(y2+ly),l,'sm',an):'');
const BX='fill:#d9a45b;stroke:#7a4f1c;stroke-width:1.6',GR='fill:light-dark(#d9c7a5,#5b4a30);stroke:#7a6137;stroke-width:1.5',WL='fill:light-dark(#c9d2dc,#46556a);stroke:#6b7686;stroke-width:1.2',STL='fill:light-dark(#aab6c4,#7c8a9c);stroke:#4c5866;stroke-width:1.5';
// 雙箭頭的長度標示
const dim=(x1,y1,x2,y2,l='',lx=0,ly=-7,an='middle')=>{const L=Math.hypot(x2-x1,y2-y1);if(L<3)return'';const u=(x2-x1)/L,w=(y2-y1)/L,k=Math.min(5,L/4);return ln_(x1,y1,x2,y2,GRN)+(L>14?hd(x2-u*k,y2-w*k,u,w,'var(--x)')+hd(x1+u*k,y1+w*k,-u,-w,'var(--x)'):'')+(l?T(f1_((x1+x2)/2+lx),f1_((y1+y2)/2+ly),l,'cx',an):'')};
const rbox=(x,y,w,h,q,st=BX)=>`<rect x="${f1_(-w/2)}" y="${f1_(-h)}" width="${w}" height="${h}" rx="2" transform="translate(${f1_(x)} ${f1_(y)}) rotate(${f1_(q)})" style="${st}"/>`;
const angQ=(x,y,r,a,b,t,rr=r+15)=>arcA(x,y,r,a,b)+T(f1_(x+rr*cn((a+b)/2)),f1_(y-rr*sn((a+b)/2)+5),t,'bd');
const N0=v=>v.toFixed(0)+' N',N1=v=>v.toFixed(1)+' N';


Object.assign(SIMS,{
norm:{still:1,hue:HT,h:262,ctl:[],draw(){const L=56;let g='';const cap=(x,y,t)=>T(x,y,t,'sm');g+=gd(96,22,136)+rc_(66,60,48,36,BX)+F_(90,94,90,94-L-14,'N',8,8)+cap(90,120,'水平面');
{const q=28,x0=206,y0=99,l=140,px=x0+78*cn(q),py=y0-78*sn(q);g+=poly([[x0,y0],[x0+l*cn(q),y0-l*sn(q)],[x0+l*cn(q),y0]],GR)+rbox(px,py,46,32,-q)+F_(px,py,px-sn(q)*L*.92,py-cn(q)*L*.92,'N',-8,10,'end')+cap(270,120,'斜面')}
g+=rc_(36,146,14,92,WL)+rc_(50,172,44,40,BX)+F_(50,192,50+L+14,192,'N',7,5)+cap(90,256,'牆面');
{const c=[270,186],R=30,a=37,b=53;const bot=[270+0,186+R/cn(45)*1.02],v=[c[0]+R*(sn(a)*cn(b)-0)*0,0];const p1=[c[0]-R*sn(45),c[1]+R*cn(45)],p2=[c[0]+R*sn(45),c[1]+R*cn(45)],V=[270,c[1]+R/cn(45)];g+=poly([[V[0]-74,V[1]-74],V,[V[0]+74,V[1]-74],[V[0]+74,V[1]+8],[V[0]-74,V[1]+8]],GR)+`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" style="fill:#e9b04a;stroke:#7a4f1c;stroke-width:1.6"/>`+F_(...p1,p1[0]+50*sn(45),p1[1]-50*cn(45),'')+F_(...p2,p2[0]-50*sn(45),p2[1]-50*cn(45),'')+T(p1[0]+50*sn(45)+6,p1[1]-50*cn(45)-2,'N₁','cf','start')+T(p2[0]-50*sn(45)-6,p2[1]-50*cn(45)-2,'N₂','cf','end')+cap(270,256,'兩個斜面之間')}return{svg:g,out:[],say:'正向力都和接觸面垂直，指向受力的物體。'}}},
fric:{side:1,cmp:1,still:1,hue:HT,h:262,ctl:[{k:'F',n:'推力 F',u:'N',min:0,max:80,step:1,v:35}],draw(s){const mv=s.F>50,f=mv?40:s.F,k=1.25,x0=54,y0=226,X=v=>x0+3.3*v,Y=v=>y0-1.35*v;let g=gd(74)+rc_(174,24,56,50,BX)+(s.F?F_(174-s.F*k,48,174,48)+T(168,s.F<40?36:38,'推力 F','cf','end')+F_(202,92,202-f*k,92)+T(212,98,'摩擦力 f','cf','start'):T(202,98,'沒有推力，也沒有摩擦力','sm'));g+=A_(x0,y0,x0+288,y0,'dkl')+A_(x0,y0,x0,132,'dkl')+T(x0+8,140,'摩擦力 f（N）','sm','start')+T(x0+286,y0+32,'推力 F（N）','sm','end')+ln_(x0,y0,X(50),Y(50),'stroke:var(--f);stroke-width:3')+dash(X(50),Y(50),X(50),y0)+ln_(X(50),Y(40),X(80),Y(40),'stroke:var(--f);stroke-width:3')+dash(x0,Y(50),X(50),Y(50))+dash(x0,Y(40),X(50),Y(40))+T(x0-5,Y(50)+4,'50','sm','end')+T(x0-5,Y(40)+7,'40','sm','end')+T(X(50),y0+17,'50','sm')+T(X(25),y0+17,'靜止','sm')+T(X(66),y0+17,'滑動','sm')+dot(X(s.F),Y(f),POS,6.5);return{svg:g,out:[['摩擦力 f',N0(f)],['最大靜摩擦力','50 N','μ_sN'],['動摩擦力','40 N','μ_kN']],say:mv?'超過 50 N，箱子滑動，摩擦力降為 40 N。':s.F===50?'剛好到達上限，再多一點就會滑動。':'箱子沒有動，靜摩擦力等於推力。'}}},
hook:{side:1,cmp:1,still:1,hue:HT,h:216,ctl:[{k:'W',n:'掛的重量 F',u:'N',min:2,max:10,step:.5,v:6},{k:'k',n:'彈性常數 k',u:'N/m',min:50,max:200,step:10,v:50}],draw(s){const x=s.W/s.k*100,k=3,y0=20,n=y0+66,y=n+x*k,ox=212,oy=176,X=v=>ox+6.2*v,Y=v=>oy-13*v;let g=rc_(30,8,100,12,WL)+sprV(72,y0,y,9)+rc_(54,y,36,30,BX)+dash(40,n,136,n)+(x*k>5?ln_(112,y,128,y,DSH):'')+dim(122,n,122,y)+T(130,Math.max(n+14,(n+y)/2+5),'x','cx','start')+T(140,n-5,'原長','sm');g+=A_(ox,oy,ox+138,oy,'dkl')+A_(ox,oy,ox,30,'dkl')+T(ox+6,24,'力 F（N）','sm','start')+T(ox+138,oy+34,'伸長量 x（cm）','sm','end')+T(X(10),oy+17,'10','sm')+T(X(20),oy+17,'20','sm')+T(ox-5,Y(10)+4,'10','sm','end')+T(ox-5,Y(5)+4,'5','sm','end');const m=Math.min(20,1000/s.k);g+=ln_(ox,oy,X(m),Y(m*s.k/100),'stroke:var(--f);stroke-width:3')+dash(X(x),Y(s.W),X(x),oy)+dash(X(x),Y(s.W),ox,Y(s.W))+dot(X(x),Y(s.W));return{svg:g,out:[['伸長量 x',f1(x)+' cm','\\frac{F}{k}'],['彈簧全長',f1(20+x)+' cm']],say:'直線的斜率就是彈性常數。彈簧愈硬，直線愈陡。'}}},
});
})();
// ===== 取自 gr
(()=>{
// 萬有引力（gr）的圖。寫法和共用的 common/sims.js 相同，載入後併進 SIMS。力紫、速度藍、加速度與重力場紅、合力橘
const HG={v:'v',a:'a',g:'a',F:'f',W:'f'};
const sci=(x,n=1)=>{let e=Math.floor(Math.log10(x)),m=x/10**e;if(+m.toFixed(n)>=10){m/=10;e++}return m.toFixed(n)+'×10'+[...String(e)].map(c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')};
let NC=0;
// 初速換成圓軌道速率的倍數；7.9 km/s（取兩位有效數字）當作剛好是圓
const ORB=v=>Math.abs(v-7.9)<.01?1:v/7.92;
const STR=[[14,20],[52,64],[96,14],[140,48],[208,18],[262,40],[312,16],[344,70],[22,130],[70,190],[334,140],[300,205],[118,226],[230,232],[348,240],[36,250],[160,12],[284,120]];
const night=(h,g)=>{const id='ng'+(NC=(NC+1)%4000);return`<clipPath id="${id}"><rect x="0" y="0" width="360" height="${h}" rx="10"/></clipPath><g class="ngt" clip-path="url(#${id})"><rect x="0" y="0" width="360" height="${h}" class="nsky"/>${STR.filter(p=>p[1]<h).map(([x,y],i)=>ball(x,y,i%3?.8:1.3,'star')).join('')}${g}</g>`};
const earth=(x,y,R,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${R/20})"><circle r="20" class="ea"/><path d="M-15 -9q6 -8 15 -7q3 6 -4 9q-3 4 -6 10q-6 -4 -5 -12zM4 3q8 -5 12 1q-1 10 -8 13q-6 -4 -4 -14zM-6 14q4 -2 6 2l-4 2z" class="land"/></g>`;
const ell=(cx,cy,a,b,c='orb')=>`<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${b}" class="${c}"/>`;
// 由平均近點角求離心近點角
const kep=(M,e)=>{let E=M;for(let i=0;i<12;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E};
const rows=(ys,l)=>ys.map((y,i)=>T(4,y,l[i],i?'':'bd','start')).join('');
const man=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})" class="hum"><circle cx="0" cy="-47" r="6"/><path d="M0 -40V-20M0 -20L-7 0M0 -20L7 0M0 -36L-11 -26M0 -36L11 -26"/></g>`;
const apple=(x,y,k=1,r=0)=>`<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) rotate(${r.toFixed(1)}) scale(${k})"><path d="M0 -5C-3 -8 -9 -7 -9 0C-9 6 -4 10 0 8C4 10 9 6 9 0C9 -7 3 -8 0 -5z" class="apl"/><path d="M0 -5Q0 -9 2 -11" class="stm"/><path d="M1 -8Q5 -13 9 -10Q6 -6 1 -8z" class="land"/></g>`;

Object.assign(SIMS,{
area:{side:1,cmp:1,hue:HG,h:250,ctl:[{k:'e',n:'軌道扁的程度（離心率，0 是圓）',u:'',min:0,max:.6,step:.1,v:.5}],
 step(s,dt){s.ph+=dt*2*PI/9},
 draw(s){const a=104,b=a*Math.sqrt(1-s.e**2),cx=180,cy=126,S=[cx-a*s.e,cy],P=M=>{const E=kep(M,s.e);return[cx-a*Math.cos(E),cy+b*Math.sin(E),1-s.e*Math.cos(E)]},sec=(m0,m1,c)=>{let d=`M${S[0]} ${S[1]}`;for(let i=0;i<=16;i++){const p=P(m0+(m1-m0)*i/16);d+=`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`}return`<path d="${d}z" class="${c}"/>`},w=PI/12,M=s.ph,p=P(M),q=P(M+.002),l=Math.hypot(q[0]-p[0],q[1]-p[1]),v=Math.sqrt(2/p[2]-1);
  let g=ell(cx,cy,a,b)+sec(-w,w,'swq')+sec(PI-w,PI+w,'swq')+sec(M-2*w,M,'swp')+seg2(...S,p[0],p[1],'gl thin')+ball(...S,11,'sunb')+T(S[0],S[1]+29,'太陽','sm')+arr(p[0],p[1],p[0]+(q[0]-p[0])/l*40*v,p[1]+(q[1]-p[1])/l*40*v,'v')+earth(p[0],p[1],8);
  if(s.e)g+=T(cx-a-8,cy+5,'近日點','sm','end')+T(cx+a+8,cy+5,'遠日點','sm','start');g+=mk(14,24,'速度 {v}','lb v');
  return{svg:night(250,g),out:[['和太陽的距離',f1(p[2],2)+' AU'],['速率 v',f1(29.8*v,1)+' km/s'],['1 個月掃過的面積',f1(PI*Math.sqrt(1-s.e**2)/12,3)+' AU²']],say:s.e?'近日點的扇形短而寬，遠日點的扇形長而窄，面積一樣大。':'軌道是圓時，距離不變，速率也不變。'}}},
kep3:{h:348,bare:1,ctl:[],step(s,dt){s.t=(s.t||0)+dt},
 draw(s){const P=[['水星',.387,.241,'merc',5],['金星',.723,.615,'venus',7],['地球',1,1,'ea',7.500],['火星',1.524,1.881,'mars',6]],t=(s.t||0)/7,c=[180,122],u=74,X=i=>142+62*i;let o=ball(...c,12,'sunb');
  P.forEach(([n,R,T0,k,r],i)=>{const a=2*PI*t/T0+[.6,2.4,4.2,5.6][i],x=c[0]+R*u*Math.cos(a),y=c[1]-R*u*Math.sin(a);o+=ell(...c,R*u,R*u)+ball(x,y,r,k)+T(x,y<30?y+r+15:y-r-5,n,'sm')});
  let g=night(244,o);P.forEach(([n,R,T0],i)=>{const x=X(i)+4;g+=T(x,264,n,'bd')+T(x,290,R.toFixed(3))+T(x,316,T0.toFixed(3))+T(x,342,(R**3/T0**2).toFixed(2),'bd')});
  g+=rows([264,290,316,342],['行星','平均半徑 R（AU）','週期 T（年）','R³÷T²']).replace(/平均半徑 R（AU）/,'半徑 R（AU）')+[271,297,323].map(y=>seg2(2,y,358,y,'gl thin')).join('');
  return{svg:g,out:[]}}},
can:{side:1,cmp:1,hue:HG,h:262,still:1,btn:{k:'go',n:['發射','再發射一次']},on(k,s){s.tr=null;s.end=0;if(k==='go'){s.go=1;s.p=[0,1,ORB(s.v),0];s.tr=[[0,1]];s.n=0}else s.go=0},ctl:[{k:'v',n:'水平初速 v',pm:1,u:'km/s',min:2,max:9,step:.1,v:5}],
 step(s,dt){if(!s.go||s.end)return;const N=30,h=Math.min(dt,.05)*2*PI/6/N;let[x,y,a,b]=s.p;for(let i=0;i<N&&!s.end;i++){let r=(x*x+y*y)**1.5;a-=x/r*h/2;b-=y/r*h/2;x+=a*h;y+=b*h;r=(x*x+y*y)**1.5;a-=x/r*h/2;b-=y/r*h/2;s.n+=h;if(x*x+y*y<.99){s.end=1}}s.p=[x,y,a,b];if(s.tr.length<900)s.tr.push([x,y])},
 draw(s){const c=[180,108],R=62,D=(x,y)=>{const r=Math.hypot(x,y),k=(R*r+9*Math.min(1,Math.max(0,(r-.99)/.01)))/r;return[c[0]+x*k,c[1]-y*k]},w=ORB(s.v),orb=s.v>=7.9;let g=`<path d="M${c[0]-15} ${c[1]-R+3}L${c[0]-4} ${c[1]-R-10}H${c[0]+4}L${c[0]+15} ${c[1]-R+3}z" class="rock1"/>`+earth(...c,R,-20)+`<rect x="${c[0]-8}" y="${c[1]-R-13}" width="15" height="6" rx="2" class="mo"/>`;
  g+=arr(c[0]+7,c[1]-R-10,c[0]+7+s.v*8,c[1]-R-10,'v')+mk(c[0]+16+s.v*8,c[1]-R-6,'初速 {v}','lb v');
  if(s.tr)g+=`<path d="${s.tr.map((p,i)=>(i?'L':'M')+D(...p).map(z=>z.toFixed(1)).join(' ')).join('')}" class="pth"/>`+ball(...D(s.p[0],s.p[1]),5,'sats');
  const a=1/(2-w*w);return{svg:night(262,g),out:[['結果',!s.tr?'還沒發射':s.end?'落回地面':orb?(s.v>7.95?'橢圓軌道':'剛好是圓軌道'):'飛行中'],['繞地球一圈的時間',orb?f1(84.6*a**1.5,0)+' 分鐘':'　']],say:!s.tr?'按「發射」，看砲彈飛到哪裡。':s.end?'初速不夠，砲彈飛了一段就落地。':orb?(s.v>7.95?'初速超過 7.9 km/s，軌道變成橢圓，還是會回到發射點。':'初速 7.9 km/s，軌道剛好是圓。砲彈往下掉的程度和地面彎下去的一樣，永遠碰不到地面。'):'砲彈一邊前進，一邊往下掉。'}}},
});
})();
// ===== 本章新做
(()=>{

const HT={nf:1},POS="#e8590c",D2=PI/180;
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
// 向量名稱：粗體字母加箭頭
const vn=(x,y,t,c,an='middle')=>{const n=t.replace(/[−＋]/g,'').length,w=t.length*10,x0=an==='middle'?x-w/2:an==='end'?x-w:x;let g=`<text x="${f1_(x)}" y="${f1_(y)}" class="lb ${c}" text-anchor="${an}" style="font-weight:700;font-size:15px">${t}</text>`;[...t].forEach((q,i)=>{if(/[A-Z]/.test(q))g+=`<path d="M${f1_(x0+i*10-1)} ${f1_(y-15)}h11m-3.500 -2.700l3.500 2.700l-3.500 2.700" class="ln ${c}" style="stroke-width:1.5"/>`});return g};
// 角的弧線：由 a 度到 b 度（逆時針為正）
const arcA=(x,y,r,a,b,st='stroke:currentColor;stroke-width:1.5')=>`<path d="M${f1_(x+r*cn(a))} ${f1_(y-r*sn(a))}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?0:1} ${f1_(x+r*cn(b))} ${f1_(y-r*sn(b))}" style="fill:none;${st}"/>`;
const trk=(X,Y,f,T,st,n=60)=>{let d='';for(let i=0;i<=n;i++){const[a,b]=f(T*i/n);d+=(i?'L':'M')+f1_(X(a))+' '+f1_(Y(b))}return pa_(d,st)};
const PTH='stroke:currentColor;stroke-width:2.2;opacity:.75',PTD='stroke:currentColor;stroke-width:1.8;stroke-dasharray:5 5;opacity:.6';
const man=(x,y,k=1)=>`<g transform="translate(${f1_(x)} ${f1_(y)}) scale(${k})" style="stroke:currentColor;stroke-width:3;stroke-linecap:round;fill:none"><circle cx="0" cy="-46" r="7" style="fill:#f3c9a0"/><path d="M0 -39V-18M0 -18L-7 0M0 -18L8 0M0 -33L12 -40"/></g>`;
const loop=(s,dt,T,w=1)=>{s.t=(s.t??T*.45)+dt;if(s.t>T+w)s.t=0};
const usup=v=>String(v).replace(/[-\d]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]);
const pw=v=>`10<tspan dy="-6" style="font-size:.74em">${v<0?'−'+-v:v}</tspan><tspan dy="6"> </tspan>`,hp=v=>`10<sup>${v<0?'−'+-v:v}</sup>`,nt=(x,y,t,c='',z=14)=>`<text x="${x}" y="${y}" text-anchor="middle" class="tx ${c}" style="stroke:none;font-size:${z}px">${t}</text>`;
const dim=(x1,y1,x2,y2,l='',lx=0,ly=-7,an='middle')=>{const L=Math.hypot(x2-x1,y2-y1);if(L<3)return'';const u=(x2-x1)/L,w=(y2-y1)/L,k=Math.min(5,L/4);return ln_(x1,y1,x2,y2,GRN)+(L>14?hd(x2-u*k,y2-w*k,u,w,'var(--x)')+hd(x1+u*k,y1+w*k,-u,-w,'var(--x)'):'')+(l?T(f1_((x1+x2)/2+lx),f1_((y1+y2)/2+ly),l,'cx',an):'')};
const rnd=(k=1)=>{let q=k*7919+1;return()=>(q=(q*48271)%2147483647)/2147483647};
const gau=R=>Math.sqrt(-2*Math.log(R()+1e-12))*Math.cos(2*PI*R());
const big=(x,y,t,c='bd',z=26,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" class="tx ${c}" style="font-size:${z}px">${t}</text>`;
const SB={'₀':0,'₁':1,'₂':2};
const T=(x,y,t,c='',a='middle')=>{const m=c==='cf'&&!/\d N$/.test(t)&&t.match(/^(.*?)([TNWFf])([₀₁₂人板]?)$/);return m?lab(+x,+y,m[1]+'{'+m[2]+(m[3]?'|'+(SB[m[3]]??m[3]):'')+'}','f',a):T_(x,y,t,c,a)};
const F_=(x1,y1,x2,y2,l='',lx=6,ly=4,an='start')=>A_(x1,y1,x2,y2,'f')+(l?T(f1_(x2+lx),f1_(y2+ly),l,'cf',an):''),C_=(x1,y1,x2,y2,l='',lx=6,ly=4,an='start')=>A_(x1,y1,x2,y2,'fc')+(l?T(f1_(x2+lx),f1_(y2+ly),l,'sm',an):'');
const BX='fill:#d9a45b;stroke:#7a4f1c;stroke-width:1.6',GR='fill:light-dark(#d9c7a5,#5b4a30);stroke:#7a6137;stroke-width:1.5',WL='fill:light-dark(#c9d2dc,#46556a);stroke:#6b7686;stroke-width:1.2',STL='fill:light-dark(#aab6c4,#7c8a9c);stroke:#4c5866;stroke-width:1.5';
// 雙箭頭的長度標示
const rbox=(x,y,w,h,q,st=BX)=>`<rect x="${f1_(-w/2)}" y="${f1_(-h)}" width="${w}" height="${h}" rx="2" transform="translate(${f1_(x)} ${f1_(y)}) rotate(${f1_(q)})" style="${st}"/>`;
const angQ=(x,y,r,a,b,t,rr=r+15)=>arcA(x,y,r,a,b)+T(f1_(x+rr*cn((a+b)/2)),f1_(y-rr*sn((a+b)/2)+5),t,'bd');
const EL=(cx,cy,a,e)=>{const b=a*Math.sqrt(1-e*e);return`<ellipse cx="${f1_(cx)}" cy="${f1_(cy)}" rx="${f1_(a)}" ry="${f1_(b)}" style="fill:none;stroke:currentColor;stroke-width:2"/>`};
const SUN=(x,y,r=10)=>dot(x,y,'#ffb020',r);
Object.assign(SIMS,{
nrm:{side:1,cmp:1,still:1,h:262,hue:HT,ctl:[{k:'F',n:'手的力 F',u:' N',min:-40,max:50,step:5,v:0,fmt:v=>(v<0?'壓 '+-v:v>0?'提 '+v:'0')+' N'}],draw(s){const F=s.F,N=50-F,x=180,y=168,k=1.05;let g=gd(y,70,220)+rc_(x-34,y-52,68,52,BX);g+=F_(x,y-26,x,y-26+50*k,'重力 W = 50 N',10,2)+(N>0?F_(x-20,y,x-20,y-N*k,'正向力 N = '+N+' N',-8,14,'end'):'')+(F>0?F_(x+20,y-52,x+20,y-52-F*k,'拉力 F = '+F+' N',10,8):F<0?F_(x+20,y-52+F*k,x+20,y-53,'壓力 F = '+-F+' N',10,F*k/2+4):'');return{svg:g,out:[['正向力 N',N+' N',F>0?`50 − ${F}`:F<0?`50 + ${-F}`:''],['合力','0 N','']],say:N===0?'提的力等於重量，桌面不必出力，木塊剛好要離開桌面。':F>0?'手幫忙往上提，桌面少出一點力。':F<0?'手往下壓，桌面要撐住重量和手的力。':'沒有別的力，正向力才會等於重量。'}}},
ell:{h:262,hue:HT,still:1,ctl:[{k:'p',n:'近日距',u:' AU',min:1,max:5,step:.5,v:2},{k:'q',n:'遠日距',u:' AU',min:5,max:9,step:.5,v:8}],draw(s){const R=(s.p+s.q)/2,c=(s.q-s.p)/2,K=19.5,cx=180,cy=122,a=R*K,sx=cx-c*K,P=[cx-a,cy],Q=[cx+a,cy],b=a*Math.sqrt(1-(c/R)**2);let g=EL(cx,cy,a,c/R)+dash(P[0],cy,Q[0],cy)+SUN(sx,cy)+(c>0?`<circle cx="${f1_(cx+c*K)}" cy="${cy}" r="5" style="fill:none;${BLK}"/>`:'')+ln_(cx,cy-6,cx,cy+6,BLK)+dot(P[0],cy,'#2f6fe4',6)+dot(Q[0],cy,'#2f6fe4',6);g+=lbW(f1_(sx),cy-18,'太陽')+(c*K*2>70?lbW(f1_(cx+c*K),cy+22,'另一個焦點','sm'):'')+T(f1_(P[0]-8),cy-12,'近日點','sm',P[0]<60?'start':'end').replace(/x="[-\d.]+"/,m=>P[0]<60?'x="4"':m)+T(f1_(Q[0]+8),cy-12,'遠日點','sm',Q[0]>300?'end':'start').replace(/x="[-\d.]+"/,m=>Q[0]>300?'x="356"':m);const yy=Math.min(232,cy+b+22);g+=dim(P[0],yy,sx,yy,s.p+' AU',0,18)+dim(sx,yy,Q[0],yy,s.q+' AU',0,18)+dash(sx,cy+12,sx,yy);return{svg:g,out:[['平均軌道半徑 R',R.toFixed(2)+' AU',`(${s.p} + ${s.q}) ÷ 2`],['繞一圈',Math.sqrt(R**3).toFixed(1)+' 年','']],say:c===0?'兩個距離相等，焦點合在一起，橢圓就變成圓。':c/R>.5?'最近和最遠差很多，橢圓很扁，太陽離中心很遠。彗星的軌道更扁。':'差別不大時，看起來幾乎是圓。行星的軌道都很接近圓。'}}},
crash:{side:1,cmp:1,h:250,hue:HT,still:1,ctl:[{k:'v',n:'撞擊前的車速',u:' km/h',min:18,max:108,step:18,v:72},{k:'t',n:'停下來的時間',u:' s',min:0,max:4,step:1,v:3,fmt:v=>[.005,.01,.05,.1,.2][v]+' s'}],draw(s){const v=s.v/3.6,t=[.005,.01,.05,.1,.2][s.t],a=v/t,F=60*a,n=F/600,X=x=>40+x/.2*290,Y=u=>150-u*3.6;let g=ln_(40,30,40,150,BLK)+ln_(40,150,344,150,BLK)+T(40,20,'速度（m/s）','sm','start')+T(344,190,'時間（s）','sm','end')+[.05,.1,.15,.2].map(q=>ln_(X(q),150,X(q),155,BLK)+T(X(q),170,q,'sm')).join('')+[10,20,30].map(q=>ln_(35,Y(q),40,Y(q),BLK)+T(31,Y(q)+5,q,'sm','end')).join('')+pa_(`M40 ${f1_(Y(v))}L${f1_(X(t))} 150H344`,BLU);const w=Math.min(1,Math.log10(n)/3);g+=rc_(40,214,300,14,`rx:7;fill:${WH};stroke:#8a93a5;stroke-width:1.2`)+rc_(40,214,300*Math.max(.02,w),14,'rx:7;fill:var(--f)')+T(40,208,'受力是體重的','sm','start')+T(340,208,(n<10?n.toFixed(1):Math.round(n))+' 倍','cf','end')+[1,10,100,1000].map(q=>T(40+100*Math.log10(q),246,q,'sm')).join('');return{svg:g,out:[['加速度的量值',Math.round(a)+' m/s²',''],['平均受力',Math.round(F)+' N','60 × '+Math.round(a)]],say:s.t<2?'像頭直接撞上硬的東西，幾乎瞬間停下，非常危險。':'安全帶和氣囊把時間拉長，速度圖的斜線變平緩，力就變小。'}}},
cmt:{h:250,hue:HT,still:1,ctl:[{k:'i',n:'週期 T',u:'',min:0,max:5,step:1,v:3,fmt:v=>[3,12,30,76,130,200][v]+' 年'}],draw(s){const Tm=[3,12,30,76,130,200][s.i],R=Tm**(2/3),q=.6,Q=2*R-q,K=4.6,x0=22,sx=x0+q*K+4,cy=118,c=R-q,b=Math.sqrt(R*R-c*c);let g=[[5.2,'木星'],[9.6,'土星'],[19.2,'天王星'],[30,'海王星']].map(p=>{const r=p[0]*K,h=Math.asin(Math.min(1,100/r))/D2;return arcA(sx,cy,r,-Math.min(90,h),Math.min(90,h),'stroke:#2f6fe4;stroke-width:1.5;opacity:.7')+lbW(f1_(sx+r*(r<100?0:cn(h))+(r<100?0:4)),f1_(cy+Math.min(100,r)+16),p[1],'sm',r<100?'middle':'middle')}).join('');g=rc_(sx+30*K,16,20*K,204,'fill:#8a96a8;opacity:.25')+T(sx+40*K,34,'柯伊伯帶','sm')+g+`<ellipse cx="${f1_(sx+c*K)}" cy="${cy}" rx="${f1_(R*K)}" ry="${f1_(b*K)}" style="fill:none;stroke:#cf5a2a;stroke-width:2.4"/>`+SUN(sx,cy,7)+dot(sx+Q*K,cy,'#cf5a2a',6);return{svg:g,out:[['平均軌道半徑 R',R.toFixed(1)+' AU',''],['遠日距',Q.toFixed(1)+' AU','2R − 0.6']],say:s.i<2?'週期短，最遠只到木星附近。這類彗星早就被行星的引力改變過軌道。':s.i<4?'最遠到海王星附近，靠近柯伊伯帶。':'週期再長，就會跑到柯伊伯帶外面。上萬年的彗星，要用歐特雲的尺度來畫。'}}},
});
})();
