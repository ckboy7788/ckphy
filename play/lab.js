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
  if(line){const x0=Math.max(0,line.a>0?-line.b/line.a:0),x1=Math.min(xmax,line.a>0?(ymax-line.b)/line.a:xmax);h+=`<path d="M${X(x0)} ${Y(line.a*x0+line.b)}L${X(x1)} ${Y(line.a*x1+line.b)}" stroke="#0b3d91" stroke-width="2.5"/>`}
  for(const p of pts)h+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="#d9540b" stroke="#fff"/>`;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=h;
}
