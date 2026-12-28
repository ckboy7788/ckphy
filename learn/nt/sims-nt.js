// 觀察者的相對運動與假想力（nt）的圖。力紫、合力橘、加速度紅；假想力不是真正的力，用灰色細虛線
const HN={v:'v',a:'a',F:'f',T:'f',N:'f'},OBS={k:'o',v:'g',o:[['g','地面'],['c','車上']]},ELV={k:'o',v:'g',o:[['g','地面'],['c','電梯裡']]};
const fic=(x1,y1,x2,y2)=>{const L=Math.hypot(x2-x1,y2-y1);if(L<3)return'';const u=(x2-x1)/L,w=(y2-y1)/L,h=Math.min(11,L*.6),bx=x2-u*h,by=y2-w*h;return`<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" class="ln w" style="stroke-dasharray:6 5"/><path d="M${x2} ${y2}L${bx-w*5} ${by+u*5}L${bx+w*5} ${by-u*5}z" class="hd w"/>`};
// 地面的樹：sx 是背景的位移，樹每 90 一棵
const ground=(y,sx,id)=>{let g=`<rect x="0" y="${y}" width="360" height="40" class="tar"/>`;for(let i=-1;i<6;i++){const x=i*90+(((sx%90)+90)%90)-10;g+=`<g transform="translate(${x.toFixed(1)} ${y})"><rect x="-3" y="-26" width="6" height="26" class="trk"/><circle cy="-38" r="16" class="leaf"/></g><rect x="${(x+26).toFixed(1)}" y="${y+22}" width="34" height="4" class="mk0"/>`}return g};
const carr=(x,y,w,h,rot)=>`<g><rect x="${x.toFixed(1)}" y="${y}" width="${w}" height="${h}" rx="8" class="cab"/><rect x="${(x+4).toFixed(1)}" y="${y+h-5}" width="${w-8}" height="4" class="dkf"/>`+[.2,.8].map(k=>`<g transform="translate(${(x+w*k).toFixed(1)} ${y+h+8}) rotate(${(rot%360).toFixed(0)})"><circle r="11" class="dkf"/><path d="M-7 0h14M0 -7v14" class="spk"/></g>`).join('')+'</g>';
const guy=(x,y,k=1)=>`<g transform="translate(${x.toFixed(1)} ${y}) scale(${k})" class="gl" stroke-linecap="round"><circle cy="-47" r="6"/><path d="M0 -40V-20M0 -20L-7 0M0 -20L7 0M0 -36L-11 -26M0 -36L11 -26"/></g>`;
const sky=h=>`<rect width="360" height="${h}" rx="10" class="sky"/>`,wrap=(id,h,g)=>`<defs><clipPath id="${id}"><rect width="360" height="${h}" rx="10"/></clipPath></defs><g clip-path="url(#${id})">${g}</g>`;
Object.assign(SIMS,{
toss:{side:1,cmp:1,h:226,hue:HN,seg:OBS,on(k,s){s.c=0},ctl:[{k:'V',n:'車子的速率 v車',u:'m/s',min:0,max:3,step:.5,v:2}],
 step(s,dt){s.c=(s.c||0)+dt*.55;if(s.c>1.35)s.c=0},
 draw(s){const u=4.8,T0=2*u/9.8,t=Math.min(s.c??.3,T0),P=50,car=s.o==='c',X0=car?100:20,cx=car?X0:X0+s.V*t*P,bx=a=>car?X0+82:X0+82+s.V*a*P,by=a=>132-(u*a-4.9*a*a)*P*1.3,w=160;
  let d='';for(let i=0;i<=24;i++){const a=t*i/24;d+=(i?'L':'M')+bx(a).toFixed(1)+' '+by(a).toFixed(1)}
  let g=sky(226)+ground(190,car?-s.V*t*P:0)+carr(cx,40,w,128,car?0:s.V*t*260)+guy(cx+64,163,1)+`<path d="${d}" class="ring"/>`+ball(bx(t),by(t),7,'b1');
  g+=arr(bx(t),by(t)+8,bx(t),by(t)+44,'a')+mk(bx(t)+8,by(t)+38,'加速度 {a}','lb a');
  return{svg:wrap('nt1',226,g),out:[['球的水平速度',(car?'0':f1(s.V,1))+' m/s',car?'v_{\\text{物}}-v_{\\text{車}}':'v_{\\text{物}}=v_{\\text{車}}'],['球的加速度 a','9.8 m/s²，向下']],say:!s.V?'車子靜止，兩個人看到的完全相同，球沿著鉛直線上下。':car?'車上的人看到球沿著鉛直線上下。':'地面的人看到球一面前進、一面上下，路徑是拋物線。'}}},
slip:{side:1,cmp:1,h:206,hue:HN,seg:OBS,on(k,s){s.c=0},ctl:[{k:'a',n:'車子的加速度 a車',u:'m/s²',min:.5,max:3,step:.5,v:1.5}],
 step(s,dt){const e=Math.sqrt(2*2.74/s.a);s.c=(s.c||0)+dt*.8;if(s.c>e+.9)s.c=0},
 draw(s){const P=50,e=Math.sqrt(2*2.74/s.a),t=Math.min(s.c||0,e),D=.5*s.a*t*t*P,car=s.o==='c',X0=car?100:14,cx=car?X0:X0+D,w=160,bx=car?X0+146-D:X0+146,by=129;
  let g=sky(206)+ground(170,car?-D:0)+carr(cx,44,w,100,car?0:D*5.2);if(!car)g+=arr(cx+50,28,cx+50+s.a*24,28,'a')+mk(cx+44,32,'{a|車}','lb a','end');
  g+=seg2(car?X0+146:bx,62,car?X0+146:bx,138,'gl dash')+ball(bx,by,9,'b1');if(car)g+=arr(bx,by-18,bx-s.a*24,by-18,'a')+mk(Math.max(X0+8,bx-s.a*12-22),by-28,'{a|球}','lb a');
  const hit=t>=e;return{svg:wrap('nt2',206,g),out:[['車子的加速度',f1(car?0:s.a,1)+' m/s²'],['球的加速度',car?f1(s.a,1)+' m/s²，向後':'0 m/s²',car?'a_{\\text{物}}-a_{\\text{車}}':'']],
   say:car?(hit?'球碰到後壁了。車上的人看不出是誰把球往後推。':'車上的人看車廂是靜止的，球自己往後加速。'):(hit?'後壁碰到球了。在這之前，球一直留在原地。':'地面的人看到球留在原地，是車廂往前加速。')}}},
cpen:{side:1,cmp:1,still:1,h:276,hue:HN,seg:OBS,ctl:[{k:'a',n:'車子的加速度 a車',u:'m/s²',min:0,max:10,step:.5,v:5}],
 draw(s){const q=Math.atan(s.a/9.8),S=Math.sin(q),C=Math.cos(q),L=104,px=212,py=26,x=px-L*S,y=py+L*C,G=88,F=G/C,car=s.o==='c',t=[x+F*S,y-F*C],w=[x,y+G],h=G*s.a/9.8;
  let g=`<rect x="24" y="22" width="312" height="244" rx="10" class="cab"/>`+seg2(px,py,px,py+80)+seg2(px,py,x,y,'gl');
  if(s.a>=1.5)g+=`<path d="M${px} ${py+52}A52 52 0 0 1 ${(px-52*S).toFixed(1)} ${(py+52*C).toFixed(1)}" class="gl thin"/>`+T(px-66*Math.sin(q/2),py+68*Math.cos(q/2),'θ','sm');
  if(!car&&h>5)g+=para([x,y],t,w);g+=arr(x,y,...w,'f')+lab(x+8,y+G-2,'重力 {mg}','f')+arr(x,y,...t,'f')+lab(t[0]+(s.a>=1?10:12),t[1]+14,'張力 {T}','f');
  if(!car&&h>5)g+=net(x,y,x+h,y)+mk(x+h+8,y+5,'合力','lb r');if(car&&h>5)g+=fic(x,y,x-h,y)+mk(Math.max(28,x-h/2-28),y-12,'假想力','lb w');
  g+=ball(x,y,9,'b2');if(s.a&&!car)g+=arr(248,250,248+s.a*7+12,250,'a')+mk(242,254,'{a|車}','lb a','end');
  return{svg:g,out:[['傾斜角 θ',f1(q*180/PI,1)+'°','\\tan\\theta=\\frac{a_{\\text{車}}}{g}'],['張力 T（重力的幾倍）',f1(1/C,2)+' 倍','T=\\frac{mg}{\\cos\\theta}'],['看到的球的加速度',f1(car?0:s.a,1)+' m/s²']],say:!s.a?'車子靜止或等速前進，兩個人看到的力圖相同，張力和重力互相抵消。':car?'車上的人看到球靜止，所以加上向後的假想力，讓合力是零。':'地面的人看到球向右加速，張力和重力的合力向右。'}}},
lift:{side:1,cmp:1,still:1,h:262,hue:HN,seg:ELV,ctl:[{k:'a',n:'電梯的加速度 a梯',u:'m/s²',min:-9.8,max:4.9,step:.7,v:2.8,fmt:x=>(Math.abs(x)<.05?'0.0':mg(x,1))+' m/s²'}],
 draw(s){const a=Math.abs(s.a)<.05?0:s.a,m=60,N=Math.abs(9.8+a)<.05?0:m*(9.8+a),k=.1,G=m*9.8*k,car=s.o==='c',x=180,y=152;
  let g=seg2(180,0,180,14,'gl')+`<rect x="70" y="14" width="220" height="238" rx="6" class="cab"/><rect x="146" y="230" width="68" height="14" rx="3" class="dkf"/>`+guy(x,228,1.9).replace('class="gl"','class="gl pale"')+ball(x,y,4,'dk');
  g+=arr(x+(car?0:0),y,x,y+G,'f')+lab(x+10,y+G-2,'重力 {mg}','f');if(N>0)g+=arr(x,y,x,y-N*k,'f')+lab(x+10,Math.max(32,y-N*k+12),'正向力 {N}','f');
  if(!car&&a)g+=net(x-34,y,x-34,y-m*a*k)+mk(x-46,y-m*a*k/2+5,'合力','lb r','end');if(car&&a)g+=fic(x-34,y,x-34,y+m*a*k)+mk(x-44,y+m*a*k/2+5,'假想力','lb w','end');
  if(a&&!car)g+=arr(318,130,318,130-a*9,'a')+mk(318,a>0?150:122,'{a|梯}','lb a','middle');
  return{svg:g,out:[['磅秤的正向力 N',N.toFixed(0)+' N','N=m(g+a_{\\text{梯}})'],['重力 mg',(m*9.8).toFixed(0)+' N']],say:!a?'電梯靜止或等速運動，正向力等於重力。':N===0?'電梯自由落下，正向力是零，人處於失重狀態。重力仍然存在。':(a>0?'電梯向上加速，正向力大於重力，覺得變重。':'電梯向下加速，正向力小於重力，覺得變輕。')+(car?'電梯裡的人看自己是靜止的，三個力的合力是零。':'')}}}
});
