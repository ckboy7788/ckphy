// 小型 TeX 轉 MathML，製作講義（build/make.js）和可調的圖（sims.js）共用
const SY={div:'÷',pi:'π',alpha:'α',beta:'β',gamma:'γ',omega:'ω',theta:'θ',phi:'φ',mu:'μ',ell:'ℓ',Delta:'Δ',Sigma:'Σ',times:'×',le:'≤',ge:'≥',ne:'≠',deg:'°',so:'⇒',to:'→',approx:'≈',propto:'∝',cdots:'⋯',rho:'ρ',tau:'τ',perp:'⊥',infty:'∞',lambda:'λ',pm:'±',mp:'∓',ll:'≪',varepsilon:'ε'},FN=['sin','cos','tan','lim'];
// hue 例 {x:'x',v:'v',a:'a',F:'f'}：這些字母（連同向量箭頭、下標）用 .mx .mv .ma .mf 上色；\res{…} 是合力，用 .mr
function tex(s,block,hue){const hc=c=>hue&&hue[c]?` class="m${hue[c]}"`:'',plain=h=>h.replace(/ class="m[xvafr]"/g,''),lift=(tag,a,rest)=>{const m=a.match(/^<\w+(?: [a-z]+="[a-z]+")*?( class="m[xvafr]")/);return m?`<${tag}${m[1]}>${row(plain(a))}${plain(rest)}</${tag}>`:`<${tag}>${row(a)}${rest}</${tag}>`};const t=s.match(/\\[A-Za-z]+|[{}^_]|[A-Za-z]|[0-9.]+|\s+|./g)||[];let i=0;const ws=()=>{while(t[i]&&!t[i].trim())i++},row=a=>`<mrow>${a}</mrow>`;
 const grp=()=>{ws();if(t[i]==='{'){i++;const r=seq('}');i++;return row(r)}return row(atom())};
 function atom(){const x=t[i++];if(x==='{'){const r=seq('}');i++;return row(r)}
  if(x==='^'||x==='_'){i--;return'<mrow></mrow>'} // 左上、左下的數字，例如 ^{14}_{6}\text{C}
  if(x==='\\frac'){const a=grp(),b=grp();return`<mfrac>${a}${b}</mfrac>`}if(x==='\\res')return`<mrow class="mr">${plain(grp())}</mrow>`;if(x==='\\vec'){const g=grp(),c=(g.match(/ class="m[xvafr]"/)||[''])[0];return`<mover accent="true"${c}>${plain(g)}<mo stretchy="false">→</mo></mover>`}if(x==='\\bar'||x==='\\overline'){const g=grp(),c=(g.match(/ class="m[xvafr]"/)||[''])[0];return`<mover accent="true"${c}>${plain(g)}<mo stretchy="true">‾</mo></mover>`}if(x==='\\sqrt')return`<msqrt>${grp()}</msqrt>`;if(x==='\\qquad')return'<mspace width="2em"></mspace>';
  if(x==='\\text'){ws();i++;let o='';while(t[i]!=='}')o+=t[i++];i++;return`<mtext>${o.replace(/^ | $/g,'\u00a0')}</mtext>`}
  if(x[0]==='\\'){const n=x.slice(1);if(FN.includes(n))return`<mi mathvariant="normal">${n}</mi>`;if(!SY[n])throw Error('公式不認得 '+x+'：'+s);return/[±∓×÷≤≥≠°⇒→≈∝≪]/.test(SY[n])?`<mo>${SY[n]}</mo>`:`<mi${(n==='Delta'||n==='Sigma')?' mathvariant="normal"':''}>${SY[n]}</mi>`}
  if(/[0-9]/.test(x))return`<mn>${x}</mn>`;if(/[A-Za-zα-ω]/.test(x))return`<mi${hc(x)}>${x}</mi>`;if(x==="'")return'<mi>′</mi>';return`<mo${/[()|]/.test(x)?' stretchy="false"':''}>${x==='-'?'−':x}</mo>`}
 function seq(end){let o='',fn=0;while(i<t.length&&t[i]!==end){if(!t[i].trim()){i++;continue}const f=FN.includes(t[i].slice(1));let a=atom(),b,p;for(;;){ws();if(t[i]==='_'){i++;b=grp()}else if(t[i]==='^'){i++;p=grp()}else break}
  if(fn&&!/^<mo/.test(a))a='<mspace width=".17em"></mspace>'+a;else if(f&&o&&!/<\/mo>$/.test(o))o+='<mspace width=".17em"></mspace>';fn=f;
  o+=b&&p?lift('msubsup',a,plain(b)+p):b?/>lim</.test(a)?`<munder>${a}${plain(b)}</munder>`:lift('msub',a,plain(b)):p?lift('msup',a,p):a}return o}
 const r=seq();if(i<t.length)throw Error('括號不合：'+s);return`<math${block?' display="block"':' displaystyle="true"'}>${r}</math>`}
if(typeof module!=='undefined')module.exports={tex};
