// 模擬實驗共用工具
const $=i=>document.getElementById(i);
// 拉桿：左右各有一個按鈕可以微調
function slider(id,name,min,max,step,val,unit,digits,onchange){
  const box=$(id);box.className='f';
  box.innerHTML=`<label for="${id}-r"><span>${name}</span><output></output></label><div><button type="button" aria-label="減少">−</button><input type="range" id="${id}-r" min="${min}" max="${max}" step="${step}"><button type="button" aria-label="增加">＋</button></div>`;
  const r=box.querySelector('input'),o=box.querySelector('output'),[a,b]=box.querySelectorAll('button');
  const s={get value(){return +r.value},set(v){r.value=v;show()},lock(x){r.disabled=a.disabled=b.disabled=x},text:null};
  const show=()=>o.textContent=s.text?s.text(+r.value):(+r.value).toFixed(digits)+' '+unit;
  const go=v=>{r.value=v;show();onchange()};
  s.show=show;r.oninput=()=>go(r.value);a.onclick=()=>go(+r.value-step);b.onclick=()=>go(+r.value+step);s.set(val);return s;
}
// 最小平方法直線 y = ax + b
function fit(p){const n=p.length,x=p.reduce((s,q)=>s+q[0],0)/n,y=p.reduce((s,q)=>s+q[1],0)/n;let u=0,w=0;for(const q of p){u+=(q[0]-x)*(q[1]-y);w+=(q[0]-x)**2}return w?{a:u/w,b:y-u/w*x}:null}
function nice(m){const e=10**Math.floor(Math.log10(m));return [.1,.2,.25,.5,1,2,2.5,5].map(k=>k*e).find(k=>m/k<=6)}
// 從原點開始的 x–y 圖，附趨勢線
function plot(svg,pts,xl,yl,line,xmax,ymax){
  const W=360,H=230,l=52,b=42,t=26,r=14,X=x=>l+x/xmax*(W-l-r),Y=y=>H-b-y/ymax*(H-b-t);let h='';
  const dx=nice(xmax),dy=nice(ymax),f=(v,d)=>+v.toFixed(Math.max(0,2-Math.floor(Math.log10(d))));
  for(let x=0;x<=xmax*1.001;x+=dx)h+=`<path d="M${X(x)} ${t}V${H-b}" stroke="#dbe3ee"/><text x="${X(x)}" y="${H-b+18}" text-anchor="middle">${f(x,dx)}</text>`;
  for(let y=0;y<=ymax*1.001;y+=dy)h+=`<path d="M${l} ${Y(y)}H${W-r}" stroke="#dbe3ee"/><text x="${l-6}" y="${Y(y)+5}" text-anchor="end">${f(y,dy)}</text>`;
  h+=`<path d="M${l} ${t}V${H-b}H${W-r}" fill="none" stroke="#15233b" stroke-width="1.5"/><text x="${W-r}" y="${H-6}" text-anchor="end">${xl}</text><text x="4" y="16">${yl}</text>`;
  if(line){const q=line.a?[-line.b/line.a,(ymax-line.b)/line.a].sort((u,v)=>u-v):[0,xmax],x0=Math.max(0,q[0]),x1=Math.min(xmax,q[1]);h+=`<path d="M${X(x0)} ${Y(line.a*x0+line.b)}L${X(x1)} ${Y(line.a*x1+line.b)}" stroke="#0b3d91" stroke-width="2.5"/>`}
  for(const p of pts)h+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="#d9540b" stroke="#fff"/>`;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=h;
}
// 裝置圖左上角的提示
function say(s,ok){const e=$('say');if(e.textContent!==s)e.textContent=s;e.className=ok?'ok':''}
// 在 svg 上拖拉：fn 收到 svg 座標
function drag(el,fn,start){const svg=el.ownerSVGElement||el,at=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());let on=false,d=null;el.style.touchAction='none';el.style.cursor='grab';
  el.onpointerdown=e=>{on=true;const p=at(e),s=start&&start();d=s?[s[0]-p.x,s[1]-p.y]:[0,0];el.setPointerCapture(e.pointerId);if(!s)fn(p.x,p.y);e.preventDefault()};
  el.onpointermove=e=>{if(on){const p=at(e);fn(p.x+d[0],p.y+d[1])}};el.onpointerup=el.onpointercancel=()=>on=false}
// 紀錄表：cols 是 [標題, 取值函式] 的陣列
function log(id,cols,empty,onchange){const L={rows:[],cols,add(r){L.rows.push(r);L.draw()},clear(){L.rows=[];L.draw()},use(rows,c,e){L.rows=rows;L.cols=c;empty=e;L.draw()},
  draw(){$(id).innerHTML=L.rows.length?`<table><tr>${L.cols.map(c=>`<th>${c[0]}</th>`).join('')}<th></th></tr>${L.rows.map((r,i)=>`<tr>${L.cols.map(c=>`<td>${c[1](r,i)}</td>`).join('')}<td><button data-d="${i}" aria-label="刪除第 ${i+1} 筆">刪除</button></td></tr>`).join('')}</table><div class="row"><button>清除紀錄</button></div>`:`<p class="mut">${empty}</p>`;onchange(L.rows)}};
  $(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){L.rows.splice(+b.dataset.d,1);L.draw()}else{L.rows.length=0;L.draw()}};return L}
// 一排只能選一個的按鈕
function pick(id,names,fn,first=0){const b=$(id);b.className='row eq';b.setAttribute('role','group');b.innerHTML=names.map((n,i)=>`<button type="button" data-i="${i}">${n}</button>`).join('');
  const set=i=>{[...b.children].forEach((x,j)=>x.setAttribute('aria-pressed',i===j));b.v=i;fn(i)};b.onclick=e=>{const x=e.target.closest('button');if(x)set(+x.dataset.i)};b.set=set;b.v=first;[...b.children].forEach((x,j)=>x.setAttribute('aria-pressed',first===j));return b}
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length,rad=Math.PI/180;
// 打點計時器：等加速 a、初速 v0（cm、s），回傳各點相對第 0 點的位置，讀到 0.05 cm
function ticks(a,v0,len,dt){const ph=dt*(.25+.6*Math.random()),x=t=>v0*t+a*t*t/2,o=[],te=a<0?-v0/a:1e9;for(let k=0,t=ph;x(t)<=len&&t<te&&k<400;k++,t+=dt)o.push({t,x:x(t),r:Math.round((x(t)-x(ph))*20)/20});return o}
// 每 n 點一段，回傳各段位移、平均速度與中點時刻
function cut(d,n,dt){const o=[];for(let i=0;i+n<d.length;i+=n)o.push({i,x:d[i+n].r,dx:d[i+n].r-d[i].r,v:(d[i+n].r-d[i].r)/(n*dt),t:(i+n/2)*dt});return o}
// 畫紙帶：左上角 (x,y)，每公分 k 像素
function tape(d,n,x,y,k,len,now=1e9){let h=`<rect x="${x-14}" y="${y}" width="${len*k+28}" height="46" fill="#fffdf4" stroke="#9a8f6d"/>`;const o=d.length?d[0].x:0;
  d.forEach((p,i)=>{if(p.t>now)return;const X=x+(p.x-o)*k,m=n&&i%n===0;if(m)h+=`<path d="M${X} ${y}v46" stroke="#0b3d91" stroke-width="1.5"/>`;h+=`<circle cx="${X}" cy="${y+23}" r="${m?4:2.6}" fill="${m?'#c8102e':'#15233b'}"/>`});
  h+=`<g transform="translate(${x} ${y+46})"><rect x="-14" width="${len*k+28}" height="34" fill="#f1d98a" stroke="#8a6a38"/>`;for(let c=0;c<=len;c++)h+=`<path d="M${c*k} 0v${c%10?c%5?5:9:13}" stroke="#15233b" stroke-width="${c%10?.8:1.6}"/>`+(c%10?'':`<text x="${c*k}" y="29" text-anchor="middle" style="font-size:15px">${c}</text>`);return h+'</g>'}
