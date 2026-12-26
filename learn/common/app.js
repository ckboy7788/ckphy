// 自學講義的共用程式：正文已寫在各單元的 index.html，這裡只接上可調的圖、練習題、目錄和閱讀進度
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY='ck-read-'+document.body.dataset.unit,LT='ABCDE';let P={ans:{},chk:{},at:''};try{P={...P,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}};
// ── 可調的圖 ──
$$('.sim').forEach(e=>mountSim(e,e.dataset.sim));
// ── 練習題 ──
const quiz=(id,k)=>{const q=PRACTICE[id];return`<article class="q" data-id="${id}"><p class="qn">第 ${k+1} 題　${q.kind==='multi'?'多選':'單選'}</p><div class="qt">${q.q}</div><div class="op" role="group" aria-label="選項">${q.op.map((o,j)=>`<button type="button" data-l="${LT[j]}" aria-pressed="false"><b>${LT[j]}</b><span>${o}</span></button>`).join('')}</div><button type="button" class="btn go" disabled>對答案</button><div class="sol" hidden></div><p class="src">題號 ${id}</p></article>`};
const tally=e=>{const d=e.closest('details.pr');if(!d)return;const q=$$('.q',d),n=q.filter(x=>P.ans[x.dataset.id]).length;$('.dn',d).textContent=n?(n===q.length?'全部做完':`做了 ${n} 題`):'點開作答'};
function wire(el){const id=el.dataset.id,q=PRACTICE[id],mu=q.kind==='multi',bs=$$('.op button',el),go=$('.go',el);let pick=new Set(P.ans[id]||'');
 const mark=()=>{bs.forEach(b=>b.setAttribute('aria-pressed',pick.has(b.dataset.l)));go.disabled=!pick.size};
 const show=()=>{mark();const mine=[...pick].sort().join(''),ok=mine===q.a;bs.forEach(b=>{const l=b.dataset.l,r=q.a.includes(l);b.disabled=true;b.className=r?'ok':pick.has(l)?'no':''});go.hidden=true;const s=$('.sol',el);s.hidden=false;s.innerHTML=`<p class="res ${ok?'y':'n'}">${ok?'答對了':`答案是 ${q.a}，你選 ${mine}`}</p>${q.sol}<button type="button" class="again">再做一次</button>`;$('.again',s).onclick=()=>{pick=new Set;delete P.ans[id];save();tally(el);s.hidden=true;go.hidden=false;bs.forEach(b=>{b.disabled=false;b.className=''});mark()}};
 bs.forEach(b=>b.onclick=()=>{const l=b.dataset.l;if(mu)pick.has(l)?pick.delete(l):pick.add(l);else pick=new Set([l]);mark()});
 go.onclick=()=>{P.ans[id]=[...pick].sort().join('');save();show();tally(el)};if(P.ans[id])show()}
$$('.qs').forEach(b=>{b.innerHTML=b.dataset.q.split(' ').map(i=>quiz(i.includes('-')?i:'講-'+i,0)).join('');$$('.q',b).forEach((q,k)=>{$('.qn',q).textContent=$('.qn',q).textContent.replace('第 1 題',`第 ${k+1} 題`);wire(q)})});
// 練習預設收合（老師 2026-12-26），標題列顯示做了幾題
$$('details.pr').forEach(tally);
$$('.chk input').forEach((c,k)=>{c.checked=!!P.chk[k];c.onchange=()=>{P.chk[k]=c.checked;save()}});
// ── 目錄：標出現在讀到哪裡；手機收在頁首下方 ──
const nav=$('.toc'),tb=$('#tocb'),links=$$('#tocl a'),marks=links.map(a=>document.getElementById(a.hash.slice(1)));let cur=-1;
const open=o=>{nav.classList.toggle('open',o);tb.setAttribute('aria-expanded',o)};tb.onclick=()=>open(!nav.classList.contains('open'));
links.forEach(a=>a.addEventListener('click',()=>open(false)));document.addEventListener('click',e=>{if(!nav.contains(e.target))open(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
const spy=()=>{let k=-1;marks.forEach((m,i)=>{if(m.getBoundingClientRect().top<140)k=i});if(k===cur)return;if(cur>=0)links[cur].removeAttribute('aria-current');cur=k;$('#now').textContent=k<0?'':links[k].textContent;if(k<0)return;
 const a=links[k],l=$('#tocl');a.setAttribute('aria-current','true');if(a.offsetTop<l.scrollTop+30||a.offsetTop>l.scrollTop+l.clientHeight-70)l.scrollTop=a.offsetTop-l.clientHeight/2;if(a.hash!==P.at){P.at=a.hash;save()}};
const g=$('#go'),back=links.find(a=>a.hash===P.at&&a.hash!=='#map');if(g){g.hidden=false;if(back){g.href=back.hash;g.textContent='接著上次讀：'+back.textContent.replace(/^.、/,'')}else g.textContent='從整章地圖開始讀'}
addEventListener('scroll',()=>requestAnimationFrame(spy),{passive:true});spy();
