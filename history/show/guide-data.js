// 小人物：每位科學家照頭像的髮型、鬍子、衣著畫成同一種大頭身形；小黑熊替學生發問。畫布 120×150
const CH=(()=>{const K='#17303f',c=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`,ln=(d,s,w=3)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 // o：skin 膚色、coat 外套、in 領口、back 後面的頭髮、hair 前面的頭髮、beard 鬍子、prop 手上的東西、brow 眉毛顏色
 const man=o=>`${o.back||''}${el(47,143,9,5,K)}${el(73,143,9,5,K)}${p('M36 142C33 118 38 98 60 98S87 118 84 142z',o.coat)}${o.in||''}<g class="hnd">${ln('M38 112Q26 120 27 130',o.coat,10)}${c(27,132,5.5,o.skin||'#f6cfae')}</g>${ln('M82 112Q94 118 93 126',o.coat,10)}${c(93,127,5.5,o.skin||'#f6cfae')}${o.prop||''}${c(26,64,6,o.skin||'#f6cfae')}${c(94,64,6,o.skin||'#f6cfae')}${el(60,60,35,34,o.skin||'#f6cfae')}${o.hair||''}<g class="eye">${el(47,63,3.6,4.8,K)}${el(73,63,3.6,4.8,K)}${c(48.3,61.3,1.3,'#fff')}${c(74.3,61.3,1.3,'#fff')}</g>${ln('M41 53q6 -4 11 -1M68 52q6 -3 11 1',o.brow||'#5a4334',2.6)}${el(38,74,5,3,'#f08d7c','opacity=".45"')}${el(82,74,5,3,'#f08d7c','opacity=".45"')}${ln('M59 66q3 4 -1 6','#d99b78',2)}${o.beard||''}<g class="mou">${el(60,o.my||80,5.5,3.4,'#8d2f2b')}</g>${o.top||''}`;
 const curls=(L,f)=>L.map(([x,y,r])=>c(x,y,r,f)).join('');
 const crav='<path d="M50 96h20l-4 14 5 12h-22l5 -12z" fill="#fff" stroke="#cfd8dc"/>',shirt=p('M49 95L60 110L71 95z','#fff');
 // 共用的髮型、鬍子、眼鏡：f 是顏色
 const H={short:f=>p('M25 60C20 34 36 21 62 23C86 22 100 38 95 60Q90 44 80 38Q58 30 40 38Q29 46 25 60z',f),
  side:f=>p('M25 62C18 36 36 18 64 22C90 22 100 42 95 62Q92 46 84 40Q62 44 42 30Q30 42 25 62z',f),
  curl:f=>p('M25 60C22 36 40 26 60 26S98 36 95 60Q90 46 80 42Q60 38 40 42Q30 46 25 60z',f)+curls([[30,38,10],[42,27,11],[57,22,11],[72,24,11],[86,33,11],[94,46,9],[26,50,9]],f),
  bald:f=>p('M25 68C20 50 26 40 33 36Q30 50 31 64zM95 68C100 50 94 40 87 36Q90 50 89 64z',f),
  thin:f=>H.bald(f)+p('M34 36Q46 21 66 24Q82 26 88 38Q74 29 60 30Q46 30 34 36z',f),
  up:f=>p('M25 62C20 40 26 28 38 24L36 14L48 20L52 9L62 18L72 8L76 20L88 16L86 28C96 36 98 48 95 62Q92 48 82 42Q60 34 38 42Q28 50 25 62z',f),
  back:f=>p('M25 60C18 34 34 14 62 16C90 14 102 36 95 60Q93 44 84 34Q60 26 36 34Q27 44 25 60z',f)+ln('M46 30Q48 22 54 18M62 28Q63 21 68 18M76 31Q78 25 82 23','rgba(255,255,255,.25)',2),
  long:f=>p('M24 80C12 40 34 18 60 22C86 18 108 40 96 80Q92 56 84 44Q62 42 56 26Q50 40 36 44Q28 56 24 80z',f)},
 Q={st:f=>p('M42 79Q51 69 60 74Q69 69 78 79Q69 81 60 77Q51 81 42 79z',f),small:f=>p('M50 77Q55 72 60 75Q65 72 70 77Q60 78 50 77z',f),
  droop:f=>p('M40 88Q42 72 60 74Q78 72 80 88Q74 82 60 79Q46 82 40 88z',f),full:f=>p('M27 70Q30 100 60 101T93 70Q86 79 76 75Q66 71 60 75Q54 71 44 75Q34 79 27 70z',f),
  longb:(f,L=122)=>p(`M28 68Q28 100 60 ${L}Q92 100 92 68Q84 80 76 75Q66 71 60 75Q54 71 44 75Q36 80 28 68z`,f),pt:f=>p('M50 88Q60 84 70 88L60 110z',f)},
 GL=(f='none')=>`<g fill="${f}" stroke="#17303f" stroke-width="2.200"><circle cx="46" cy="63" r="10.500"/><circle cx="74" cy="63" r="10.500"/></g>`+ln('M56.500 62q3.500 -2.500 7 0M35.500 61l-8 -2M84.500 61l8 -2','#17303f',2),
 RUFF=`<g fill="#fff" stroke="#c3ced4" stroke-width="1.500">${[...Array(9)].map((_,i)=>el(36+i*6,97+Math.sin(i/8*3.14)*7,5.5,7,'#fff')).join('')}</g>`,TIE=f=>shirt+p('M57 99h6l3 20 -6 7 -6 -7z',f),STK=p('M44 92Q60 102 76 92L78 106Q60 114 42 106z','#fff','stroke="#cfd8dc"'),COL=p('M36 96L60 104L84 96L80 112L60 106L40 112z','#fff','stroke="#cfd8dc"'),
 disc=(f,g='')=>c(98,115,11,f,'stroke="#17303f" stroke-width="2"')+g,tx=(t,f='#8c4bd1',z=14)=>`<text x="98" y="${115+z*.35}" font-size="${z}" font-weight="700" text-anchor="middle" fill="${f}">${t}</text>`;
 return{
 '托勒密':man({coat:'#3f78b5',skin:'#e6b98f',in:p('M48 95L60 108L72 95z','#e0a52b'),hair:p('M23 52C22 26 44 16 62 17S98 28 97 52Q60 36 23 52z','#f3ead6','stroke="#cfc2a5"')+ln('M28 42Q58 24 94 40M32 32Q60 18 88 30','#cfc2a5',2),beard:Q.longb('#5a4334',112)+Q.st('#5a4334'),my:84,prop:disc('#fff',ln('M88 115h20','#1b6ca8',2)+c(98,115,3.5,'#1b6ca8')+el(98,115,10,4,'none','stroke="#1b6ca8" stroke-width="1.500"'))}),
 '哥白尼':man({coat:'#b3392f',brow:'#2a1d17',back:p('M22 50C10 80 18 100 34 98L86 98C102 100 110 80 98 50z','#2f211b'),in:p('M48 95L60 104L72 95z','#59636b'),hair:p('M24 66C16 34 36 18 60 20C84 18 104 34 96 66Q94 50 88 46Q60 36 32 46Q26 50 24 66z','#3a2a22'),prop:c(98,114,9,'#ffc62e')+[...Array(8)].map((_,i)=>ln(`M${98+12*Math.cos(i*.785)} ${114+12*Math.sin(i*.785)}L${98+16*Math.cos(i*.785)} ${114+16*Math.sin(i*.785)}`,'#e9a100',2.4)).join('')}),
 '第谷':man({coat:'#23262d',brow:'#9c5a2c',in:RUFF,hair:p('M26 56C24 34 40 23 60 23S96 34 94 56Q90 40 78 36Q60 31 42 36Q30 40 26 56z','#a8683a'),beard:p('M36 86Q44 72 60 75Q76 72 84 86Q72 82 60 80Q48 82 36 86z','#a8683a')+Q.pt('#a8683a'),my:84,top:p('M58 62h5l2 8h-8z','#d9b24a'),prop:ln('M88 126L108 100M88 126H112M106 126A20 20 0 0 0 101 110','#b98a2b',3)}),
 '克卜勒':man({coat:'#2b2b33',brow:'#241a16',in:COL,hair:H.short('#2f221c'),beard:Q.st('#2f221c')+Q.pt('#2f221c'),my:83,prop:el(98,114,14,9,'none','stroke="#1b6ca8" stroke-width="2.600"')+c(92,114,3.5,'#ffc62e')+c(111,111,3,'#1b6ca8')}),
 '伽利略':man({coat:'#35302b',brow:'#8b8175',in:COL,hair:H.thin('#8d8276'),beard:Q.longb('#a99c8b',116)+Q.st('#998c7b'),my:83,prop:`<g transform="rotate(-28 98 114)">${p('M80 110h14v9h-14z','#8a5a2b')+p('M94 107h20v15h-20z','#b07a3c')+p('M112 106h4v17h-4z','#e0b04a')}</g>`}),
 '厄斯特':man({coat:'#1f2f45',in:STK,hair:H.curl('#6b5747'),prop:disc('#fff',p('M98 106l3.500 9h-7z','#d8372b')+p('M98 124l3.500 -9h-7z','#59636b'))}),
 '安培':man({coat:'#5b4a3d',in:STK,hair:H.curl('#c9a873')+curls([[22,60,8],[98,60,8],[24,72,7],[96,72,7]],'#c9a873'),brow:'#8f7449',prop:ln('M98 98V130','#c98a2b',4)+el(98,114,12,5,'none','stroke="#3f9be0" stroke-width="2.500"')}),
 '法拉第':man({coat:'#2b2f38',in:TIE('#20242f'),hair:H.long('#e3e0da'),brow:'#b5b0a7',prop:ln('M86 104v20M91 104v20M96 104v20','#c98a2b',3)+p('M98 109h8v9h-8z','#d8372b')+p('M106 109h8v9h-8z','#3f78b5')}),
 '冷次':man({coat:'#3d4a3f',in:STK,hair:H.up('#4c382b'),top:GL(),prop:ln('M88 114h18M106 114l-6 -5M106 114l-6 5M92 122h16M92 122l5 -4M92 122l5 4','#d8372b',2.6)}),
 '焦耳':man({coat:'#40464f',in:shirt,brow:'#7d7266',hair:H.thin('#8d8276'),beard:Q.longb('#a4988a',118)+Q.st('#8d8276'),my:84,prop:p('M86 106h24v20h-24z','#bfe7f7','stroke="#17303f" stroke-width="2"')+ln('M98 98v20M92 114h12M92 120h12','#8a5a2b',2.6)}),
 '克耳文':man({coat:'#5a5147',in:shirt,brow:'#cfcac2',hair:H.bald('#eceae6'),beard:Q.longb('#f2f0ec',124)+Q.st('#e4e1db'),my:84,prop:p('M95 98h7v22h-7z','#fff','stroke="#17303f" stroke-width="2"')+c(98.5,123,6,'#d8372b')+p('M97 110h3v12h-3z','#d8372b')}),
 '韋恩':man({coat:'#39414d',in:TIE('#6d2740'),brow:'#8b8175',hair:H.side('#b5aa9b')+p('M64 22Q78 10 92 22Q84 28 74 26z','#b5aa9b'),beard:Q.st('#a4988a'),my:85,prop:disc('#fff',ln('M89 121Q93 100 97 112T108 121','#1d3fae',2.4))}),
 '瑞立':man({coat:'#33302e',in:shirt,brow:'#cfcac2',hair:H.bald('#eceae6')+curls([[26,66,7],[94,66,7]],'#eceae6'),beard:Q.st('#eceae6'),my:85,prop:disc('#fff',ln('M91 104Q93 119 108 121','#bf1f3f',2.4))}),
 '京士':man({coat:'#5a6470',in:TIE('#274b7a'),brow:'#5d5148',hair:H.side('#7a6c5f')}),
 '普朗克':man({coat:'#262a33',in:TIE('#20242f'),brow:'#6b5e54',hair:H.bald('#8d8276'),beard:Q.st('#7a6c5f'),my:85,top:GL(),prop:p('M86 126v-7h7v-7h7v-7h8v21z','#ffc62e','stroke="#17303f" stroke-width="2"')}),
 '德布羅意':man({coat:'#574a5e',in:TIE('#20242f'),brow:'#241a16',hair:H.curl('#2f221c')+curls([[24,42,9],[97,38,10],[48,16,9],[66,14,9]],'#2f221c'),beard:Q.small('#2f221c'),my:83,prop:c(98,114,5,'#ffb054')+ln('M84 114q3.500 -10 7 0t7 0t7 0t7 0','#7a4fb0',2.6)}),
 '戴維森':man({coat:'#4a5560',in:TIE('#8d2f2b'),brow:'#2a1d17',hair:H.side('#2f221c'),top:GL(),prop:[0,1,2].map(i=>[0,1,2].map(j=>c(90+i*8,106+j*8,3,'#8a9aa5','stroke="#17303f"')).join('')).join('')}),
 '革末':man({coat:'#6b5a3a',in:TIE('#274b7a'),brow:'#5d5148',hair:p('M27 54C28 34 42 25 60 25S92 34 93 54Q88 40 76 35Q60 30 44 35Q32 40 27 54z','#8b7a69'),top:GL()}),
 'G.P. 湯木生':man({coat:'#2f4a5e',in:TIE('#b85a0c'),brow:'#3c2c22',hair:H.side('#43332a'),prop:`<g fill="none" stroke="#7a4fb0" stroke-width="2.200">${[4,8,12].map(r=>c(98,114,r,'none')).join('')}</g>`}),
 '約生':man({coat:'#7a8794',in:TIE('#4a2f6b'),brow:'#b5b0a7',hair:H.thin('#d9d5cd'),prop:p('M87 103h22v22h-22z','#0f1d2b')+[90,96,102].map(x=>p(`M${x} 105h3v18h-3z`,'#ffe88a')).join('')}),
 '薛丁格':man({coat:'#7a6a52',in:TIE('#33302e'),brow:'#2a1d17',hair:H.back('#4c382b'),top:GL(),prop:tx('ψ','#7a4fb0',24)}),
 '海森堡':man({coat:'#39414d',in:TIE('#20242f'),brow:'#6b4d2e',hair:H.up('#8a6436'),prop:ln('M89 104h-3v20h3M107 104h3v20h-3','#7a4fb0',2.4)+[92,98,104].map(x=>[109,115,121].map(y=>c(x,y,1.6,'#7a4fb0')).join('')).join('')}),
 '道耳吞':man({coat:'#5e2a26',in:STK,brow:'#b5aa9b',hair:H.short('#d3cabb'),top:GL(),prop:c(98,114,10,'#9c6a00','stroke="#17303f" stroke-width="2"')+c(95,111,3,'#f0cf8a')}),
 'J.J. 湯木生':man({coat:'#33302e',in:TIE('#274b7a'),brow:'#4a4038',hair:H.long('#5d5148').replace('80C12 40','72C12 40'),beard:Q.droop('#5d5148'),my:86,top:GL(),prop:c(98,114,11,'#f3b6a0')+[[93,110],[102,110],[98,119]].map(([x,y])=>c(x,y,2.8,'#1d3fae')).join('')}),
 '密立坎':man({coat:'#5a6470',in:TIE('#6d2740'),brow:'#8b8175',hair:H.side('#c3baae'),prop:p('M86 101h24v4h-24zM86 124h24v4h-24z','#8a9aa5')+c(98,114,5,'#e9a100')}),
 '拉塞福':man({coat:'#4b3b2d',in:TIE('#2f4a3c'),brow:'#8b7a5e',hair:H.side('#c9b68e'),beard:Q.st('#a8936a'),my:85,prop:c(98,114,4,'#d8372b')+el(98,114,13,5,'none','stroke="#17303f" stroke-width="1.800" transform="rotate(35 98 114)"')+el(98,114,13,5,'none','stroke="#17303f" stroke-width="1.800" transform="rotate(-35 98 114)"')}),
 '波耳':man({coat:'#2f3a55',in:TIE('#20242f'),brow:'#3c2c22',hair:H.back('#5a4334'),prop:`<g>${c(98,114,3.5,'#d8372b')+[7.5,13].map(r=>c(98,114,r,'none','stroke="#17303f" stroke-width="1.800"')).join('')+c(111,114,3,'#1d3fae')}</g>`}),
 '查兌克':man({coat:'#6e665a',in:TIE('#20242f'),brow:'#2a1d17',hair:H.short('#2f221c'),top:GL(),prop:c(98,114,9,'#8a9aa5','stroke="#17303f" stroke-width="2"')+tx('n','#fff',13)}),
 '蓋爾曼':man({coat:'#1f2f45',in:TIE('#3f78b5'),brow:'#cfcac2',hair:H.curl('#f0eeea'),top:GL(),prop:c(98,114,13,'#fff','stroke="#17303f" stroke-width="2"')+c(93,110,4,'#d8372b')+c(103,110,4,'#4f9e4b')+c(98,119,4,'#3f78b5')}),
 '牛頓':man({coat:'#7a4a2b',in:crav,brow:'#8b8175',back:curls([[24,70,15],[96,70,15],[20,88,14],[100,88,14],[26,104,12],[94,104,12]],'#d3cabb'),hair:p('M60 20C32 18 20 40 23 66C30 60 32 48 42 40Q52 36 60 28Q68 36 78 40C88 48 90 60 97 66C100 40 88 18 60 20z','#e4ddd0')+curls([[24,62,9],[96,62,9]],'#e4ddd0'),prop:c(94,118,9,'#d8372b')+ln('M94 110q1 -5 4 -6','#5a4334',2.4)+p('M97 106q7 -5 10 0q-5 4 -10 0z','#4f9e4b')}),
 '惠更斯':man({coat:'#274b7a',in:crav,brow:'#6b4323',back:curls([[20,58,17],[100,58,17],[16,80,17],[104,80,17],[22,101,15],[98,101,15]],'#7c5128'),hair:p('M60 18C30 14 18 40 23 62Q34 50 46 41Q56 40 62 32Q74 44 88 47Q95 52 97 62C102 38 88 14 60 18z','#946334')+curls([[34,26,13],[50,18,13],[68,17,13],[85,25,13],[24,43,12],[96,43,12]],'#946334'),prop:`<g fill="none" stroke="#3f9be0" stroke-width="2.600">${[5,10,15].map(r=>`<circle cx="98" cy="116" r="${r}"/>`).join('')}</g>`}),
 '楊氏':man({coat:'#20242f',brow:'#8a8078',in:p('M44 92Q60 102 76 92L78 106Q60 114 42 106z','#fff','stroke="#cfd8dc"'),hair:p('M25 62C18 36 34 20 60 22S102 36 95 62Q92 48 84 42Q70 44 58 36Q44 38 36 46Q28 52 25 62z','#b9aea2')+curls([[36,30,9],[50,24,9],[66,23,9],[82,29,9],[28,44,8],[92,44,8]],'#b9aea2'),prop:p('M86 104h16v24h-16z','#8a9aa5')+p('M91 107h2v18h-2zM96 107h2v18h-2z','#ffe88a')}),
 '菲涅耳':man({skin:'#f3d3ba',coat:'#6d2740',brow:'#33251d',in:p('M44 90L58 104L46 110zM76 90L62 104L74 110z','#fff','stroke="#cfd8dc"'),hair:p('M25 64C18 34 36 18 62 21C88 18 104 40 94 64Q90 50 80 40Q62 48 40 44Q30 50 25 64z','#3d2b22')+p('M84 30q14 -2 18 8q-8 -2 -12 4zM30 30q-10 2 -10 14q6 -6 12 -4z','#3d2b22'),prop:p('M84 106h20v20h-20z','#eef5f8','stroke="#8a9aa5"')+ln('M87 122q3 0 4 -3t3 -10t3 10t4 3','#b85a0c',2)}),
 '帕松':man({skin:'#f1c9a5',coat:'#2f4a3c',brow:'#9d958a',in:p('M44 92Q60 102 76 92L78 106Q60 114 42 106z','#fff','stroke="#cfd8dc"')+c(50,120,4.5,'#e0a52b'),hair:p('M25 66C22 46 28 34 38 30Q34 44 30 56zM95 66C98 46 92 34 82 30Q86 44 90 56z','#d9d3c8')+p('M36 33Q48 20 62 24Q76 20 84 33Q60 26 36 33z','#d9d3c8'),beard:ln('M42 84q-3 -2 -3 -6M78 84q3 -2 3 -6','#dcae8a',2)}),
 '傅科':man({coat:'#40352c',brow:'#6d4b2f',in:shirt+p('M50 99l10 4 10 -4v10l-10 -4 -10 4z','#20242f'),hair:p('M24 72C16 40 34 20 60 24C86 20 104 40 96 72Q92 52 82 42Q66 36 60 25Q54 36 38 42Q28 52 24 72z','#8a5f3a'),beard:p('M44 77Q52 70 60 74Q68 70 76 77Q68 79 60 77Q52 79 44 77z','#7a5232')+p('M55 87h10l-5 8z','#7a5232'),my:82,prop:`<g transform="rotate(18 97 114)">${p('M94 100h7v28h-7z','#cfe9f5','stroke="#17303f" stroke-width="2"')}</g>`}),
 '馬克士威':man({coat:'#394a63',brow:'#5b4a3d',hair:p('M25 66C18 50 24 38 34 34Q30 50 31 62zM95 66C102 50 96 38 86 34Q90 50 89 62z','#6b5747')+curls([[25,48,8],[95,48,8]],'#6b5747')+ln('M44 30q16 -7 32 0','#6b5747',4),beard:curls([[33,82,11],[87,82,11],[42,95,13],[78,95,13],[60,102,15],[60,90,14]],'#7d6757')+p('M42 78Q52 70 60 75Q68 70 78 78Q68 84 60 80Q52 84 42 78z','#6b5747'),my:85}),
 '赫茲':man({coat:'#33302e',brow:'#3c2c22',in:shirt,hair:p('M25 60C20 34 36 21 62 23C86 22 100 38 95 60Q90 44 80 38Q58 30 40 38Q29 46 25 60z','#4c382b'),beard:p('M28 70Q30 98 60 98T92 70Q86 78 76 75Q66 72 60 75Q54 72 44 75Q34 78 28 70z','#5a4334'),my:84,prop:c(88,114,5,'#c98a2b')+c(105,114,5,'#c98a2b')+p('M93 114l4 -6 1 5 4 -3 -3 8 -2 -4z','#4db8ff')}),
 '雷納':man({coat:'#4a5560',brow:'#4a4038',in:shirt,hair:p('M25 62C18 36 36 18 64 22C90 22 100 42 95 62Q92 46 84 40Q62 44 42 30Q30 42 25 62z','#5d5148'),beard:p('M30 74Q36 96 60 104Q84 96 90 74Q82 80 74 76Q66 72 60 75Q54 72 46 76Q38 80 30 74z','#6b5e54'),my:84,prop:`<rect x="86" y="108" width="22" height="13" rx="6" fill="#dff1f7" stroke="#8a9aa5" stroke-width="2"/>`+ln('M90 114.500h3M101 114.500h4','#17303f',2.4)}),
 '愛因斯坦':man({coat:'#8a7f6d',brow:'#d8d8d8',in:p('M48 96Q60 106 72 96L74 104Q60 114 46 104z','#6d6455'),back:p('M60 12C44 2 36 14 26 16C22 26 8 30 14 44C2 54 8 66 12 74C20 88 30 84 30 78H90C90 84 100 88 108 74C112 66 118 54 106 44C112 30 98 26 94 16C84 14 76 2 60 12z','#eeeeec','stroke="#c9ced1" stroke-width="1.500"'),hair:p('M26 58Q30 36 46 34Q60 26 74 34Q90 36 94 58Q90 34 60 24Q30 34 26 58z','#eeeeec'),beard:p('M43 79Q51 69 60 73Q69 69 77 79Q69 80 60 77Q51 80 43 79z','#e6e6e4','stroke="#c9ced1"'),my:83,prop:`<text x="98" y="122" font-size="17" font-weight="700" text-anchor="middle" fill="#8c4bd1" style="font-family:'STIX Two Math',serif">hf</text>`}),
 '小黑熊':c(33,30,13,'#26272d')+c(87,30,13,'#26272d')+c(33,31,6,'#6b5a55')+c(87,31,6,'#6b5a55')+el(46,143,11,6,'#1b1c21')+el(74,143,11,6,'#1b1c21')+p('M32 142C28 114 38 96 60 96S92 114 88 142z','#26272d')+p('M41 106Q52 112 60 125Q68 112 79 106Q74 118 60 133Q46 118 41 106z','#fff6dc')+`<g class="hnd">${ln('M37 112Q24 114 21 102','#26272d',12)}${c(21,100,6.5,'#26272d')}</g>`+ln('M83 112Q95 118 94 126','#26272d',12)+el(60,60,37,35,'#26272d')+el(60,75,19,14,'#c9a98c')+`<g class="eye">${c(45,58,6.5,'#fff')}${c(75,58,6.5,'#fff')}${c(46,59,3.8,'#17303f')}${c(74,59,3.8,'#17303f')}</g>`+el(60,68,6,4.2,'#17171b')+`<g class="mou">${el(60,79,6,4,'#8d2f2b')}</g>`+el(33,72,5,3,'#f08d7c','opacity=".5"')+el(87,72,5,3,'#f08d7c','opacity=".5"')+ln('M44 100L48 140M76 100L72 140','#d8372b',4)}})();
// 台上的人：cue.cast＝[左邊, 右邊]，沒寫就沿用前一句；cue.who 是說話的人，沒寫就是 CK師旁白
let CASTK='';const cast=(c,cs,i)=>{let L=[[],[]];for(let j=i;j>=0;j--)if(cs[j].cast){L=cs[j].cast;break}const key=JSON.stringify(L);if(key!==CASTK){const old=new Set([...document.querySelectorAll('.chr')].map(e=>e.dataset.n));CASTK=key;['castL','castR'].forEach((id,s)=>document.getElementById(id).innerHTML=L[s].map(n=>`<figure class="chr${old.has(n)?'':' in'}" data-n="${n}"><svg viewBox="0 0 120 150" role="img" aria-label="${n}"${s?'':' class="flip"'}>${CH[n]}</svg><figcaption>${n}</figcaption></figure>`).join(''))}
 let side='mid';document.querySelectorAll('.chr').forEach(e=>{const on=e.dataset.n===c.who;e.classList.toggle('talk',on);e.classList.toggle('quiet',!!c.who&&!on);if(on)side=e.parentNode.id==='castL'?'lt':'rt'});const S=document.getElementById('say');S.dataset.side=side;S.classList.toggle('ck',!c.who);document.getElementById('nm').textContent=c.who||'CK師';
 const m=document.querySelector('.chr.talk'),b=document.getElementById('bub');if(m){const r=m.getBoundingClientRect(),q=b.getBoundingClientRect(),v=innerWidth<861;b.style.setProperty('--tx',(v?r.left+r.width/2-q.left:0)+'px')}};
// 每個角色的音高；裝置有兩種以上的中文語音時，角色和旁白用不同的聲音
const PIT={'牛頓':.75,'惠更斯':1.1,'楊氏':1.2,'菲涅耳':1.3,'帕松':.65,'傅科':.95,'馬克士威':.8,'赫茲':1.15,'雷納':.85,'愛因斯坦':.9,'托勒密':.7,'哥白尼':.95,'第谷':.8,'克卜勒':1.1,'伽利略':.85,'厄斯特':1.05,'安培':1.15,'法拉第':1,'冷次':.8,'焦耳':.75,'克耳文':.65,'韋恩':.95,'瑞立':.7,'普朗克':.85,'德布羅意':1.2,'戴維森':1,'革末':1.25,'G.P. 湯木生':1.15,'約生':.9,'薛丁格':1.05,'海森堡':1.25,'道耳吞':.75,'J.J. 湯木生':.8,'密立坎':1.05,'拉塞福':.7,'波耳':1,'查兌克':1.15,'蓋爾曼':.95,'京士':1,'小黑熊':1.8};
const voiceOf=(c,v,VS)=>{if(!c.who||VS.length<2)return v;const o=VS.filter(x=>x!==v),i=Object.keys(PIT).indexOf(c.who);return o[i%o.length]};
const LS=[],FACE={"托勒密":"01.jpg","哥白尼":"02.jpg","第谷":"03.jpg","克卜勒":"04.jpg","伽利略":"05.jpg","牛頓":"06.jpg","惠更斯":"07.jpg","楊氏":"08.jpg","菲涅耳":"09.jpg","傅科":"10.jpg","馬克士威":"16.jpg","赫茲":"17.jpg","雷納":"18.jpg","愛因斯坦":"11.jpg","厄斯特":"12.jpg","安培":"13.jpg","法拉第":"14.jpg","冷次":"15.jpg","焦耳":"19.jpg","克耳文":"20.jpg","韋恩":"21.jpg","瑞立":"22.jpg","普朗克":"24.jpg","德布羅意":"25.jpg","戴維森":"26.jpg","革末":"27.jpg","G.P. 湯木生":"28.jpg","約生":"29.jpg","薛丁格":"30.jpg","海森堡":"31.jpg","道耳吞":"32.jpg","J.J. 湯木生":"33.jpg","密立坎":"34.jpg","拉塞福":"35.jpg","波耳":"36.jpg","查兌克":"37.jpg","蓋爾曼":"38.jpg"};
// 科學史「老師跟你說」：七場共用的畫圖工具與時間軸，各場在自己的檔案。t＝字幕（也是念的講稿）、v＝念法不同時另寫、b＝左邊板書、k＝右邊的動畫（同一個動畫接著講就加 #）、who＝誰說的（沒寫是 CK師旁白）、cast＝台上[左,右]有誰、clr＝先清空板書。
const Ei='#ff8f7d',Mg='#7fe3a8';
// 對話是改編的，觀念、年代、先後照老師原稿與核查過的資料
// 板書的藍字、紅字照老師原稿的筆色；y＝圖下時間軸走到哪一年
const N='#ffb054',B='#6cc4ff',Wh='#eef5f8',G='#8fa6b3',PI2=Math.PI*2,S=(x,y,s,c=Wh,z=16,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${a}">${s}</text>`,
 li=(a,b,c,d,s=Wh,w=2,e='')=>`<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}" stroke="${s}" stroke-width="${w}" ${e}/>`,dot=(x,y,r=3.5,c=N,o=1)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}" opacity="${o.toFixed(2)}"/>`,
 bx=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm1=x=>{x=cl(x);return x*x*(3-2*x)},fr=x=>x-Math.floor(x),rnd=i=>fr(Math.sin(i*127.1+3.7)*43758.5453),
 aw=(x,y,X,Y,c,w=3)=>{const L=Math.hypot(X-x,Y-y),u=(X-x)/L,v=(Y-y)/L;return li(x,y,X-u*9,Y-v*9,c,w)+`<path d="M${X} ${Y}L${X-u*12-v*6} ${Y-v*12+u*6}L${X-u*12+v*6} ${Y-v*12-u*6}z" fill="${c}"/>`};
const p0=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const RB=['#ff5a4d','#ff9a3c','#ffe14d','#5fd66a','#4db8ff','#5b78ff','#b06cff'];
const sine=(x0,w,y,A,ph,c,n=3,wd=3)=>{let d='';for(let i=0;i<=90;i++)d+=(i?'L':'M')+(x0+w*i/90).toFixed(1)+' '+(y-A*Math.sin(i/90*PI2*n+ph)).toFixed(1);return`<path d="${d}" fill="none" stroke="${c}" stroke-width="${wd}"/>`};
// 光電效應的一格：n 道光、c 顏色、v 電子速度（箭頭長）、ph＝畫成光子
const pe=(x,t,{n=1,v=1,c='#b58cff',lab='',ph=0,rate=1,no=0,q=''})=>{let h=bx(x-88,232,176,16,'#9fb0ba','rx="3"')+S(x,266,lab,Wh,16);
 for(let i=0;i<n;i++){const o=(i-(n-1)/2)*30,x1=x+o,y1=232,x0=x1-70,y0=92,L=Math.hypot(70,140);
  if(ph)for(let j=0;j<2;j++){const q2=fr(t*.45*rate+j/2+i*.29);h+=`<g transform="translate(${(x0+70*q2).toFixed(1)} ${(y0+140*q2).toFixed(1)}) rotate(63.4)"><path d="M-17 0q3.500 ${-ph} 7 0t7 0t7 0t7 0" fill="none" stroke="${c}" stroke-width="3"/><circle cx="16" r="4" fill="${c}"/></g>`}
  else{let d='';for(let j=0;j<=60;j++){const g=j/60*L,s=5*Math.sin(g/L*PI2*6-t*7),ux=70/L,uy=140/L;d+=(j?'L':'M')+(x0+ux*g-uy*s).toFixed(1)+' '+(y0+uy*g+ux*s).toFixed(1)}h+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.600"/>`}
  if(!no){const q3=fr(t*.45*rate+i*.29),ex=x1+4,ey=228,dx=.5,dy=-.866,D=cl(q3*(60+70*v),0,115);if(D>4){const px=ex+dx*D,py=ey+dy*D;h+=aw(px,py,px+dx*(14+26*v),py+dy*(14+26*v),'#7ff0b0',2.6)+dot(px,py,6,'#7ff0b0')}}}
 return h+(q?S(x,42,q,Wh,16):'')};
const DOTS=(()=>{const a=[];for(let i=0;a.length<900;i++){const x=60+rnd(i)*360,f=Math.cos(Math.PI*(x-240)/46)**2*Math.exp(-(((x-240)/130)**2));if(rnd(i+5e4)<f)a.push([x,40+rnd(i+9e4)*220])}return a})();
const spray=(n,x0=0,w=1)=>DOTS.slice(0,n).map(([x,y])=>dot(x0+x*w,y,2.2,'#ffe88a')).join('');
// 一場戲：T＝時間軸 {r:[起年,迄年], ys:{動畫:年}, yl:{動畫:標籤}, seg:[[起,迄,[顏色…]]], lab:[[走到哪一年才出現,標在哪一年,字,顏色]]}；早於起年的一律放在最左邊
const scene=(sec,T,D)=>{const [a,z]=T.r,K=Object.keys(T.ys),X=y=>y<a?36:36+(y-a)/(z-a)*408,
 bar=(k,u)=>{const i=K.indexOf(k),p=T.ys[K[Math.max(0,i-1)]],P=Math.max(p,a-5),Q=Math.max(T.ys[k],a-5),y=P+(Q-P)*sm1(u/1.4),sg=([p,q,c])=>y>p?c.map((f,j)=>bx(X(p).toFixed(1),322+j*10/c.length,Math.max(0,X(Math.min(q,y))-X(p)).toFixed(1),10/c.length,f)).join(''):'';
  return bx(30,322,420,10,'#2b4152','rx="5"')+T.seg.map(sg).join('')+(T.lab||[]).map(([w,at,t,f])=>y>=w?S(X(at),350,t,f,14):'').join('')+dot(X(y),327,8,Wh)+(T.yl[k]&&u>.8?S(cl(X(y),70,400),313,T.yl[k],Wh,14):'')};
 for(const k in D)if(!(k in T.ys))console.warn('時間軸少了',k);
 return(id,s,cues)=>LS.push({id:sec+'-'+id,sec,s,title:s,tell:1,cues,draw:({k,u,t})=>{const q=k.split('#');if(q[1])u+=90;return{svg:D[q[0]](t,u)+bar(q[0],u),vb:'0 0 480 360'}}})};
const who=(n,...x)=>`<div class="who"><span>${n.split('、').map(m=>`<img src="../faces/${FACE[m]}" alt="">`).join('')}</span><div><b>${n}</b>${x.map(([c,s])=>`<p class="${c}">${s}</p>`).join('')}</div></div>`,h=(a,b='')=>a+'|H|'+b,pen=(c,s)=>`<div class="pen ${c}">${s}</div>`;
{// 第 1 場　誰在宇宙的中心？
const st0=Array.from({length:46},(_,i)=>[rnd(i)*480,rnd(i+99)*290,.7+rnd(i+7)*1.3]),sky=(o=.55)=>st0.map(([x,y,r])=>dot(x,y,r,'#cfe3ee',o)).join(''),
 orb=(x,y,r,c='#5d7687',e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="1.6" ${e}/>`,sun=(x,y,r=15)=>dot(x,y,r*1.6,'#ffc62e',.2)+dot(x,y,r,'#ffc62e'),earth=(x,y,r=8)=>dot(x,y,r,'#4db8ff')+dot(x-r*.25,y+r*.1,r*.45,'#5fd66a'),
 on=(x,y,r,a)=>[x+r*Math.cos(a),y-r*Math.sin(a)],MA='#ff8a5c',
 // 橢圓軌道：半長軸 a、離心率 e，M＝平近點角，回傳以焦點為原點的位置
 kep=(a,e,M)=>{let E=M;for(let i=0;i<8;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return[a*(Math.cos(E)-e),a*Math.sqrt(1-e*e)*Math.sin(E)]};
const epP=t=>{const c=on(240,150,95,t*.35),p=on(...c,34,t*2.1);return[c,p]},trail=(f,t,T,n=130)=>{let d='';for(let i=0;i<=n;i++){const p=f(Math.max(0,t-T+T*i/n));d+=(i?'L':'M')+p.map(v=>v.toFixed(1))}return d};
const EL={a:125,e:.42,cx:240,cy:150},FO=[240+125*.42,150],elp=(c,w=2.5,e='')=>`<ellipse cx="240" cy="150" rx="125" ry="${(125*Math.sqrt(1-.42**2)).toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}" ${e}/>`,mars=M=>{const p=kep(125,.42,M);return[FO[0]-(-p[0]),FO[1]-p[1]]};
const D={
 star:t=>{let g='';for(let i=0;i<60;i++){const r=20+rnd(i)*300,a=rnd(i+50)*PI2+t*.12,[x,y]=on(240,235,r,a);if(y<232)g+=dot(x,y,.8+rnd(i+9)*1.5,'#eef5f8')}return g+p0('M0 236Q120 220 240 236T480 234V296H0z','#22402f')+S(240,275,'大地看起來不動，星空慢慢轉',Wh,16)},
 geo:t=>{let g=sky(.4)+earth(240,150,14)+S(240,184,'地球',Wh,14);[[45,'#dfe6ea',5,1.3,'月亮'],[80,'#ffc62e',10,.7,'太陽'],[118,MA,6,.45,'行星']].forEach(([r,c,q,w,n],i)=>{const p=on(240,150,r,t*w+i*2);g+=orb(240,150,r)+dot(...p,q,c)+S(p[0],p[1]-14,n,Wh,13)});return g},
 retro:(t,u)=>{const f=s=>{const x=-1.15+s*2.3;return[240+x*150+75*Math.sin(x*3.1)*-1*Math.exp(-x*x*1.6),150-38*Math.cos(x*2.6)*Math.exp(-x*x*2)+10]},s=u>50?1:fr(t/9);let d='';for(let i=0;i<=80;i++)d+=(i?'L':'M')+f(i/80*s).map(v=>v.toFixed(1));return sky()+`<path d="${d}" fill="none" stroke="${MA}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>`+dot(...f(s),8,MA)+S(240,262,'行星在星空中的位置：停下來、倒退、再往前',Wh,16)},
 epi:t=>{const [c,p]=epP(t+18);return sky(.3)+earth(240,150,11)+orb(240,150,95,G)+`<path d="${trail(s=>epP(s)[1],t+18,17)}" fill="none" stroke="${MA}" stroke-width="2" opacity=".65"/>`+orb(...c,34,N)+li(...c,...p,N,1.5)+dot(...c,3,N)+dot(...p,7,MA)+S(80,60,'大圓：均輪',G,15)+S(80,84,'小圓：本輪',N,15)},
 helio:t=>{let g=sky(.4)+sun(240,150,18)+S(240,192,'太陽',Wh,14);[[52,'#e8d7b0',5,1.5,'金星'],[85,'#4db8ff',7,.95,'地球'],[124,MA,6,.5,'火星']].forEach(([r,c,q,w,n],i)=>{const p=on(240,150,r,t*w+i*2.2);g+=orb(240,150,r)+(i===1?earth(...p,8):dot(...p,q,c))+S(p[0],p[1]-13,n,Wh,13)});return g},
 pass:(t,u)=>{const s=u>50?.86:fr(t/10),a=(s-.5)*1.9,E=[120+62*Math.cos(a),150-62*Math.sin(a)],M=[120+110*Math.cos(a*.53),150-110*Math.sin(a*.53)],k=(440-E[0])/(M[0]-E[0]),y=cl(E[1]+(M[1]-E[1])*k,24,276);let tr='';const Y=q=>{const b=(q-.5)*1.9,e=[120+62*Math.cos(b),150-62*Math.sin(b)],m=[120+110*Math.cos(b*.53),150-110*Math.sin(b*.53)];return e[1]+(m[1]-e[1])*(440-e[0])/(m[0]-e[0])};for(let i=0;i<=40;i++)tr+=dot(440+i*.35,cl(Y(s*i/40),24,276),1.6,MA,.7);return sun(120,150,15)+orb(120,150,62)+orb(120,150,110)+li(440,20,440,280,'#33495a',2)+li(...E,440,y,Wh,1.5,'stroke-dasharray="4 5"')+earth(...E,8)+dot(...M,6,MA)+tr+dot(440,y,7,MA)+S(E[0]-6,E[1]+24,'地球',Wh,13)+S(M[0]+4,M[1]-12,'外側行星',Wh,13)+S(350,296,'星空中看到的位置',Wh,14)},
 circ:t=>{let g=sun(240,150,16);[[70,'#4db8ff',.9],[118,MA,.5]].forEach(([r,c,w],i)=>{const q=on(240,150,r,t*w+i*2),p=on(...q,11,t*w*2+1);g+=orb(240,150,r)+orb(...q,11,N)+dot(...p,5.5,c)});return sky(.3)+g+S(240,290,'正圓軌道，還要加上小圓修正',Wh,16)},
 tycho:t=>{const s=on(210,150,78,t*.45);let g=sky(.3)+earth(210,150,12)+S(210,180,'地球',Wh,14)+orb(210,150,78,'#ffc62e')+sun(...s,11)+S(s[0],s[1]-22,'太陽',Wh,13);[[26,'#e8d7b0',2],[48,MA,1.1]].forEach(([r,c,w],i)=>{const p=on(...s,r,t*w+i);g+=orb(...s,r)+dot(...p,5,c)});return g+S(395,140,'行星繞太陽',MA,15)+S(395,164,'太陽繞地球','#ffc62e',15)},
 obs:(t,u)=>{const n=u>50?60:Math.floor(cl(u*7,0,60)),a=.95+.25*Math.sin(t*.6);let g=st0.slice(0,30).map(([x,y,r],i)=>dot(x,y*.55,r+.4,i===Math.floor(t)%30?'#ffc62e':'#cfe3ee',i===Math.floor(t)%30?1:.7)).join('');g+=`<path d="M60 262A130 130 0 0 1 190 132" fill="none" stroke="#c98a2b" stroke-width="8"/>`+li(190,262,60,262,'#c98a2b',5)+li(190,262,190,132,'#c98a2b',5)+li(190,262,190-135*Math.cos(a),262-135*Math.sin(a),'#ffe88a',3);for(let i=0;i<10;i++){const b=i/9*Math.PI/2;g+=li(190-122*Math.cos(b),262-122*Math.sin(b),190-134*Math.cos(b),262-134*Math.sin(b),'#ffe88a',1.5)}g+=bx(270,176,180,96,'#f3ead6','rx="4"');for(let i=0;i<n;i++)g+=dot(284+(i%12)*14,192+Math.floor(i/12)*17,2.4,'#5a4334');return g+S(360,166,'一年又一年的觀測紀錄',Wh,15)},
 miss:(t,u)=>{let g=sun(240,150,13);for(let i=0;i<16;i++){const a=i/16*PI2,r=112+13*Math.cos(2*a);if(u*4>i)g+=dot(240+r*Math.cos(a),150-(r-6)*Math.sin(a),4.5,MA)}return orb(240,150,112,B,'stroke-dasharray="7 6"')+g+S(400,60,'正圓的計算',B,15)+S(400,240,'第谷的觀測',MA,15)+S(240,292,'差別放大畫',G,14)},
 ell:(t,u)=>{let g='';for(let i=0;i<18;i++)g+=dot(...mars(i/18*PI2),4,MA,.65);return elp(B)+g+sun(...FO,13)+dot(240-125*.42,150,3,G)+dot(...mars(t*.6),8,MA)+S(FO[0],186,'太陽在焦點',Wh,15)+S(240,290,'橢圓畫得比較扁，方便看',G,14)},
 area:t=>{const W=.75,seg=(m,c)=>{let d='M'+FO;for(let i=0;i<=20;i++)d+='L'+mars(m+W*i/20).map(v=>v.toFixed(1));return`<path d="${d}z" fill="${c}" opacity=".55"/>`};return elp(G,2)+seg(-W/2,N)+seg(Math.PI-W/2,B)+sun(...FO,12)+dot(...mars(t*.6),8,MA)+S(425,154,'近：快',N,16)+S(62,154,'遠：慢',B,16)+S(240,285,'兩塊面積相等，經過的時間也相同',Wh,16)},
 third:t=>{let g=sun(130,150,13);[[36,'#4db8ff','地球'],[36*1.52,MA,'火星'],[118,'#e8c39a','木星']].forEach(([r,c],i)=>{const w=1.6*[1,1/1.88,1/5.93][i];g+=orb(130,150,r)+dot(...on(130,150,r,t*w+i),6,c)});const R=[['','R','T','R³／T²'],['地球','1','1','1'],['火星','1.52','1.88','0.99'],['木星','5.20','11.9','0.99']];R.forEach((r,i)=>r.forEach((x,j)=>g+=S(285+[0,46,92,150][j],96+i*34,x,j===3?'#ffe88a':i?Wh:G,16)));return g+S(365,250,'R：天文單位　T：年',G,14)+S(130,292,'木星沒有照比例畫',G,13)},
 jup:t=>{let g=`<circle cx="240" cy="150" r="128" fill="#0a141d" stroke="#b07a3c" stroke-width="10"/>`+dot(240,150,30,'#e8c39a')+bx(212,140,56,5,'#b98a5c')+bx(213,155,54,4,'#b98a5c');[[48,2],[64,1.4],[84,.95],[108,.6]].forEach(([r,w],i)=>{const a=t*w+i*1.7,x=240+r*Math.cos(a);if(Math.sin(a)>0||Math.abs(x-240)>30)g+=dot(x,150-4*Math.sin(a),4,'#fff')});return g+S(240,60,'望遠鏡裡的木星',Wh,15)+S(240,250,'四顆衛星',Wh,15)},
 ven:t=>{const a=t*.5,V=on(150,120,66,a),E=[150,268],th=Math.atan2(E[1]-V[1],E[0]-V[0])-Math.atan2(120-V[1],150-V[0]),k=(1+Math.cos(th))/2,dd=Math.hypot(E[0]-V[0],E[1]-V[1]),R=cl(3400/dd,17,42),side=Math.sin(th)>0?1:-1,rx=R*Math.abs(2*k-1);// 亮面：半圓加上或扣掉半個橢圓
  const sw=side>0?1:0,ph=`<path d="M380 ${150-R}A${R} ${R} 0 0 ${sw} 380 ${150+R}A${rx.toFixed(1)} ${R} 0 0 ${k>.5?sw:1-sw} 380 ${150-R}z" fill="#ffeec2"/>`;return sun(150,120,16)+orb(150,120,66)+dot(...V,7,'#ffeec2')+earth(...E,9)+li(...E,...V,G,1.3,'stroke-dasharray="4 5"')+S(200,274,'地球',Wh,14)+S(V[0],V[1]-13,'金星',Wh,13)+dot(380,150,R,'#2b3a45')+ph+S(380,70,'地球上看到的金星',Wh,15)+S(380,236,'會像月亮一樣盈虧',Wh,15)},
 inc:(t,u)=>{const q=Math.floor((u>50?t+7:u)/4)%3,s=sm1(fr((u>50?t:u)/4)*1.15),ends=[[330,95],[420,95],[470,232]],E=ends[q],mid=170;let g='';ends.forEach((e,i)=>g+=`<path d="M200 232L${e[0]} ${e[1]}" stroke="${i===q?Wh:'#4b6172'}" stroke-width="${i===q?4:2}"/>`);g+=`<path d="M60 95L${mid} 232H200" fill="none" stroke="${Wh}" stroke-width="4" stroke-linejoin="round"/>`+li(40,88,440,88,G,1.2,'stroke-dasharray="5 6"')+S(420,78,'原來的高度',G,14);const P=s<.4?[60+110*(s/.4)**2,95+137*(s/.4)**2]:[mid+30+(E[0]-mid-30)*(s-.4)/.6,232+(E[1]-232)*(1-(1-(s-.4)/.6)**(q<2?2:1))];return g+dot(P[0]+3,P[1]-10,9,'#ffc62e')+S(250,280,['右邊比較陡','右邊比較緩，滾得更遠','放平了：一直滾下去'][q],Wh,17)},
 apple:(t,u)=>{const f=fr(t/2.6),y=70+Math.min(1,f*1.5)**2*140;let g=p0('M0 246Q80 236 200 246V296H0z','#22402f')+bx(56,120,14,126,'#7a4a2b')+dot(63,92,44,'#3f7d45')+dot(34,112,26,'#3f7d45')+dot(96,108,30,'#3f7d45')+dot(130,Math.min(y+20,236),8,'#ff5a4d')+aw(152,130,152,176,'#d9a6ff')+S(180,158,'引力','#d9a6ff',15);const m=on(350,150,92,t*.7),k=.36;return g+earth(350,150,26)+orb(350,150,92)+dot(...m,10,'#dfe6ea')+aw(...m,m[0]+(350-m[0])*k,m[1]+(150-m[1])*k,'#d9a6ff')+S(350,284,'月球繞地球',Wh,15)+S(110,284,'蘋果落地',Wh,15)},
 grav:t=>{const d=150+36*Math.sin(t*.9),x1=240-d,x2=240+d*.72,F=62*(150/d)**2*.62;return dot(x1,140,34,'#4db8ff')+dot(x2,140,20,MA)+S(x1,146,'M','#0f1d2b',20)+S(x2,146,'m','#0f1d2b',18)+aw(x1+36,140,x1+36+F,140,'#d9a6ff',4)+aw(x2-22,140,x2-22-F,140,'#d9a6ff',4)+li(x1,196,x2,196,G,1.5)+li(x1,190,x1,202,G)+li(x2,190,x2,202,G)+S((x1+x2)/2,216,'距離 r',G,15)+S(240,262,'越遠，引力越小；兩個力一樣大',Wh,17)},
 order:(t,u)=>[['第谷','觀測',MA],['克卜勒','歸納','#ffe88a'],['牛頓','解釋原因','#d9a6ff']].map(([n,s,c],i)=>u>i*1.6?bx(24+i*150,96,132,96,'#1c3444','rx="14"')+S(90+i*150,134,n,c,23)+S(90+i*150,168,s,Wh,18)+(i?aw(158+(i-1)*150,144,172+(i-1)*150,144,Wh,3):''):'').join('')+S(240,250,'天上和地上，同一套定律',Wh,19)};
const L=scene('sky',{r:[1520,1700],ys:{star:100,geo:150,retro:150,epi:150,helio:1543,pass:1543,circ:1543,tycho:1588,obs:1595,miss:1601,ell:1609,area:1609,third:1619,jup:1610,ven:1612,inc:1638,apple:1687,grav:1687,order:1695},
 yl:{geo:'2 世紀 托勒密',retro:'2 世紀 托勒密',epi:'2 世紀 托勒密',helio:'1543 哥白尼',pass:'1543 哥白尼',tycho:'16 世紀 第谷',obs:'16 世紀 第谷',ell:'1609 克卜勒',area:'1609 克卜勒',third:'1619 克卜勒',jup:'1610 伽利略',apple:'1687 牛頓',grav:'1687 牛頓'},seg:[[1500,1543,[N]],[1543,1610,[N,B]],[1610,1700,[B]]],lab:[[1500,1545,'地心說佔上風',N],[1638,1655,'日心說佔上風',B]]},D);
L(1,'地球在中心',[
 {k:'star',cast:[[],['小黑熊']],t:'抬頭看夜空，好像是天在轉、地不動。古代的人，也是這樣想的。',b:h('誰在宇宙的中心？')},
 {k:'star#1',who:'小黑熊',t:'那，誰在宇宙的中心？'},
 {k:'geo',cast:[['托勒密'],['小黑熊']],who:'托勒密',t:'當然是地球。太陽、月亮、行星，都繞著地球轉。',b:who('托勒密',['b','地心說']),w:1},
 {k:'retro',who:'小黑熊',t:'可是行星有時候會停下來，還會倒退走。',w:4},
 {k:'epi',who:'托勒密',t:'我讓行星走小圓，小圓的中心，再沿著大圓走。大圓套小圓，倒退就說得通了。',b:pen('','大圓套小圓，說明行星的逆行'),w:1},
 {k:'epi#1',t:'這套地心說可以預測行星的位置，用了一千多年。',w:1}]);
L(2,'太陽搬到中間',[
 {k:'helio',cast:[['托勒密'],['小黑熊','哥白尼']],who:'哥白尼',t:'我想把太陽放在中心，地球和其他行星，都繞著太陽轉。',b:who('哥白尼',['b','日心說（圓軌）']),w:1},
 {k:'helio#1',who:'托勒密',t:'那行星倒退，你要怎麼解釋？'},
 {k:'pass',who:'哥白尼',t:'地球在內圈，跑得比較快。追過外側的行星時，看起來就像對方在倒退。',w:3},
 {k:'pass#1',who:'小黑熊',t:'我懂了，就像在路上超車！'},
 {k:'circ',t:'不過，哥白尼仍然用正圓軌道，所以還是需要加上小圓來修正。',w:1},
 {k:'tycho',cast:[['第谷'],['小黑熊','哥白尼']],who:'第谷',t:'我提出折衷的系統：行星繞太陽，太陽再繞地球。',b:who('第谷',['b','第谷系統（地日綜合）']),w:1},
 {k:'obs',who:'第谷',t:'誰對誰錯，要靠觀測。我用肉眼和大型儀器，長年記錄星星和行星的位置。',w:2}]);
L(3,'火星不走正圓',[
 {k:'miss',cast:[['第谷'],['小黑熊','克卜勒']],who:'克卜勒',t:'第谷先生，我用正圓去算火星，和您的觀測總是差一點點。'},
 {k:'miss#1',who:'第谷',t:'我的觀測資料，不會差這麼多。'},
 {k:'ell',who:'克卜勒',t:'那就是正圓錯了。改成橢圓，終於吻合！太陽，就在橢圓的焦點上。',b:who('克卜勒',['b','行星三大定律'])+pen('b','克一：橢圓軌道，太陽在焦點上'),w:1},
 {k:'area',who:'克卜勒',t:'行星與太陽的連線，相同時間掃過相同面積。所以離太陽近，就跑得快。',b:pen('b','克二：相同時間掃過相同面積'),w:2},
 {k:'third',who:'克卜勒',t:'還有第三個：軌道半徑的三次方，除以週期的平方，是定值。但是要繞同一個中心天體，才能比較。',b:pen('b','克三：R³／T² 是定值'),w:2},
 {k:'third#1',who:'小黑熊',t:'規律找到了。可是，行星為什麼會這樣動？',w:1}]);
L(4,'望遠鏡和蘋果',[
 {k:'jup',cast:[['伽利略'],['小黑熊','托勒密']],who:'伽利略',t:'我用望遠鏡，看到木星有衛星繞著它轉。不是所有天體，都繞著地球。',b:who('伽利略',['b','望遠鏡']),w:1},
 {k:'ven',who:'伽利略',t:'金星也像月亮一樣，有盈有虧。這些都支持日心說。',w:3},
 {k:'inc',who:'伽利略',t:'我還想像了一個沒有摩擦的斜面。右邊越放越平，球就滾得越遠；完全放平，球會一直滾下去。這就是慣性。',b:pen('b','假想斜面（動者恆動）⇒ 慣性'),w:1},
 {k:'apple',cast:[['牛頓'],['小黑熊','克卜勒']],who:'牛頓',t:'蘋果會落地，月球繞著地球轉，其實是同一種力造成的。',b:who('牛頓',['b','萬有引力 ⇒ 圓周向心'],['b','三大運動定律']),clr:1,w:1},
 {k:'grav',who:'牛頓',t:'任何兩個物體都互相吸引。引力和質量的乘積成正比，和距離的平方成反比。',w:2},
 {k:'grav#1',who:'克卜勒',t:'所以，我的三大定律，都可以從這裡推導出來！'},
 {k:'order',t:'第谷觀測，克卜勒歸納，牛頓解釋原因。天上和地上，從此用同一套定律。',b:pen('','第谷觀測 → 克卜勒歸納 → 牛頓解釋'),w:2}]);
}
{// 第 2 場　光是波，還是粒子？
// 折射：wave＝畫波前、否則畫微粒；ra＝水中速率是空氣中的幾倍。兩種畫法的路徑相同，都偏向法線
const refr=(t,wave,ra,o={})=>{const cx=o.x??240,H=150,w=o.w??52,a=Math.PI/4,r=Math.asin(Math.sin(a)*.75),d1=[Math.sin(a),Math.cos(a)],d2=[Math.sin(r),Math.cos(r)],L=o.L??165,L2=o.L2??150;let h=bx(o.l??20,H,o.W??440,150,'#17456b');
 h+=li(cx,24,cx,288,G,1.2,'stroke-dasharray="5 6"');
 if(wave){const E=[cx-w,cx+w],lam=20;for(let j=-14;j<16;j++){const c=(j+fr(t*.9))*lam;// c：以入射點為零，沿空氣中射線量的相位
   const P=E.map(e=>{const q=(e-cx)*d1[0]-c;return q>=0?[e-d1[0]*q,H-d1[1]*q,q]:[cx+c/d1[0],H,0]});if(Math.min(P[0][2],P[1][2])<L&&Math.hypot(P[0][0]-P[1][0],P[0][1]-P[1][1])>2)h+=li(P[0][0],P[0][1],P[1][0],P[1][1],B,2.4);
   const c2=c*.75,R=E.map(e=>{const q=c2-(e-cx)*d2[0];return q>=0?[e+d2[0]*q,H+d2[1]*q,q]:[cx+c/d1[0],H,0]});if(Math.max(R[0][2],R[1][2])<L2&&Math.hypot(R[0][0]-R[1][0],R[0][1]-R[1][1])>2)h+=li(R[0][0],R[0][1],R[1][0],R[1][1],B,2.4)}}
 else for(const m of [-1,0,1]){const x0=cx+m*24,sp=26;for(let j=0;j<8;j++){const q=(j+fr(t*1.3))*sp-L;if(q<0)h+=dot(x0+d1[0]*q,H+d1[1]*q)}for(let j=0;j<8;j++){const q=(j+fr(t*1.3))*sp*ra;if(q<L2)h+=dot(x0+d2[0]*q,H+d2[1]*q)}}
 return h};
const SL=170,SC=400,MID=145;// 狹縫、屏幕的位置
const wall=(g,h0=18)=>{let y=h0,h='';for(const [a,b] of g){h+=bx(SL-4,y,8,a-y,'#8a9aa5');y=b}return h+bx(SL-4,y,8,272-y,'#8a9aa5')};
const I2=y=>{const p=Math.hypot(SC-SL,y-MID+30)-Math.hypot(SC-SL,y-MID-30);return Math.cos(Math.PI*p/14)**2*Math.exp(-(((y-MID)/120)**2))},I1=y=>{const b=Math.PI*40*Math.sin(Math.atan((y-MID)/(SC-SL)))/14;return Math.abs(b)<1e-6?1:(Math.sin(b)/b)**2};
const scr=(f,k=1,g=1)=>{let h=bx(SC,18,34,254,'#0a141d');for(let y=18;y<272;y+=3)h+=bx(SC,y,34,3.3,'#ffe88a',`opacity="${(k*Math.pow(f(y+1.5),g)).toFixed(3)}"`);return h+bx(SC,18,34,254,'none',`stroke="${G}" stroke-width="1.5"`)};
const arcs=(c,t,m,op=.8)=>{let h='';for(let j=0;j<18;j++){const r=(j+fr(t*.8))*14;if(r<3||r>m)continue;const e=Math.asin(cl(122/r));h+=`<path d="M${(SL+r*Math.cos(e)).toFixed(1)} ${(c-r*Math.sin(e)).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(SL+r*Math.cos(e)).toFixed(1)} ${(c+r*Math.sin(e)).toFixed(1)}" fill="none" stroke="${B}" stroke-width="1.8" opacity="${op}"/>`}return h};
const clipR=(g,id)=>`<clipPath id="${id}"><rect x="${SL}" y="18" width="${SC-SL}" height="254"/></clipPath><g clip-path="url(#${id})">${g}</g>`;
const plane=t=>{let h='';for(let j=0;j<9;j++){const x=40+(j+fr(t*.8))*14;if(x<SL-5)h+=li(x,60,x,230,B,1.8,'opacity=".8"')}return h};
const DRAW={
 q:(t)=>{const a=(x0,s)=>x0+s;let h='';h+=`<circle cx="70" cy="150" r="26" fill="#ffe88a"/>`+S(70,205,'光源',G,15);h+=sine(110,320,105,16,-t*5,B,7);for(let i=0;i<12;i++)h+=dot(112+((i*27+t*70)%318),195,5);return h+S(270,70,'是波？',B,20)+S(270,240,'還是粒子？',N,20)},
 prism:(t,u)=>{const k=sm1((u-1.6)/1.6);let h=`<path d="M215 90L290 220H140z" fill="#28485c" stroke="${Wh}" stroke-width="2"/>`;h+=li(20,190,177,156,Wh,6);
  RB.forEach((c,i)=>{const y0=150+i*2.4,y1=160+i*3,Y=150+i*17,q=cl(k*2),r=cl(k*2-1);h+=`<path d="M177 156L${(177+(254+i*1.5-177)*q).toFixed(1)} ${(156+(y1-3-156)*q).toFixed(1)}" stroke="${c}" stroke-width="2.200"/>`;if(r>0){const xs=254+i*1.5,ys=y1-3;h+=li(xs,ys,xs+(450-xs)*r,ys+(Y+20-ys)*r,c,7)}});return h+S(84,155,'白光',Wh,16)+(k>.95?S(400,135,'色散',Wh,17):'')},
 corp:(t)=>{let h=refr(t,0,1.33);const d=[.707,-.707];for(const m of[-1,0,1])for(let j=0;j<6;j++){const q=(j+fr(t*1.3))*26;if(q<150)h+=dot(240+m*24+d[0]*q,150+d[1]*q,3.5,N,.5)}return h+S(80,75,'入射',G,15)+S(372,50,'反射',G,15)+S(375,250,'折射',G,15)+S(60,175,'水',Wh,16)},
 huy:(t)=>{let h=`<circle cx="240" cy="150" r="9" fill="#ffe88a"/>`;for(let j=0;j<8;j++){const r=(j+fr(t*.7))*22+8;if(r<132)h+=`<circle cx="240" cy="150" r="${r.toFixed(1)}" fill="none" stroke="${B}" stroke-width="2.600" opacity="${(1-r/150).toFixed(2)}"/>`}return h+S(240,30,'像水波一樣向外傳開',Wh,16)},
 wl:(t,u)=>{const c=[-40,150],R=170,k=sm1((u-3)/3.5),g=78*k,A=.62,P=(r,a)=>[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)],ar=(r,co,w,e='')=>{const p=P(r,-A),q=P(r,A);return`<path d="M${p}A${r} ${r} 0 0 1 ${q}" fill="none" stroke="${co}" stroke-width="${w}" ${e}/>`};let h=ar(R,B,5);
  for(let i=-4;i<=4;i++){const a=i*A/4.4,p=P(R,a);if(g>1){const s=P(R,a),b1=[s[0]+g*Math.cos(a-1.35),s[1]+g*Math.sin(a-1.35)],b2=[s[0]+g*Math.cos(a+1.35),s[1]+g*Math.sin(a+1.35)];h+=`<path d="M${b1.map(v=>v.toFixed(1))}A${g.toFixed(1)} ${g.toFixed(1)} 0 0 1 ${b2.map(v=>v.toFixed(1))}" fill="none" stroke="${B}" stroke-width="1.500" opacity=".75"/>`}h+=dot(...p,u>1.8?6:0,'#ffe88a')}
  if(k>.9)h+=ar(R+78,Wh,5,`opacity="${cl((k-.9)*10).toFixed(2)}"`);return h+S(66,150,'現在的波前',B,16)+(k>.95?S(228,150,'下一刻的波前',Wh,16,'start'):'')},
 both:(t)=>`<svg x="0" y="0" width="240" height="300" viewBox="100 0 280 300">${refr(t,0,1.33,{l:100,W:280})}</svg><svg x="240" y="0" width="240" height="300" viewBox="100 0 280 300">${refr(t,1,.75,{l:100,W:280})}</svg>`+li(240,20,240,290,Wh,2)+S(120,24,'微粒說：說得通',N,16)+S(360,24,'波動說：也說得通',B,16),
 y1:(t,u)=>plane(t)+wall([[108,122],[168,182]])+(u>1.5?clipR(arcs(115,t,(u-1.5)*60)+arcs(175,t,(u-1.5)*60),'c1'):'')+scr(()=>0)+S(SL,292,'雙狹縫',G,15)+S(417,292,'屏幕',G,15),
 y2:(t,u)=>{let h=wall([[108,122],[168,182]]);for(let i=0;i<60;i++){const y=66+rnd(i)*158,x=20+((i*37+t*95)%380);const pass=(y>110&&y<120)||(y>170&&y<180);if(x<SL-6||pass)h+=dot(x,y,3)}for(const y of[115,175])for(let j=0;j<9;j++){const x=SL+6+((j*26+t*95)%224);h+=dot(x,y+(rnd(j+y)-.5)*7,3)}return h+scr(y=>Math.exp(-(((y-115)/8)**2))+Math.exp(-(((y-175)/8)**2)),cl(u/3))+S(SL,292,'雙狹縫',G,15)+S(417,292,'預測：兩塊亮',N,15)},
 y3:(t,u)=>plane(t)+wall([[108,122],[168,182]])+clipR(arcs(115,t,999)+arcs(175,t,999),'c3')+scr(I2,sm1(u/2.5),.8)+S(SL,292,'雙狹縫',G,15)+S(410,292,'結果：明暗條紋',Wh,15),
 y4:(t,u)=>{const p=-t*2.2;let h='';for(const [x,o,A,l,c] of [[24,0,2,'亮','#ffe88a'],[256,Math.PI,0,'暗',G]]){h+=sine(x,200,60,17,p,B)+sine(x,200,118,17,p+o,'#9ee6c4')+S(x+100,160,'疊起來',G,15);if(u>1)h+=A?sine(x,200,212,34,p,Wh,3,4):li(x,212,x+200,212,Wh,4);if(u>2)h+=S(x+100,280,l,c,24)}return h+li(240,30,240,290,G,1)},
 fre:(t,u)=>{let d='';for(let y=18;y<=272;y+=2)d+=(y>18?'L':'M')+(398-60*I1(y)*sm1((u-2)/2)).toFixed(1)+' '+y;return plane(t)+wall([[125,165]])+clipR(arcs(145,t,999,.55),'c5')+scr(I1,sm1((u-1)/2),.55)+`<path d="${d}" fill="none" stroke="#ffe88a" stroke-width="3"/>`+S(SL,292,'單狹縫',G,15)+S(410,292,'中央最寬最亮',Wh,15)},
 spot2:(t,u)=>DRAW.spot(t,u,1),
 spot:(t,u,f)=>{let h=bx(120,20,240,262,'#ffe88a');for(let i=0;i<5;i++)h+=`<circle cx="240" cy="151" r="${98+i*9-i*i*.6}" fill="none" stroke="#c9a53a" stroke-width="${3-i*.5}" opacity="${.7-i*.13}"/>`;h+=`<circle cx="240" cy="151" r="92" fill="#0f1d2b"/>`;const k=f?sm1((u-4)/1.2):0;h+=S(240,216,'圓盤的影子',G,15);if(k)h+=`<circle cx="240" cy="151" r="${(16*k).toFixed(1)}" fill="#ffe88a" opacity=".25"/><circle cx="240" cy="151" r="${(7*k).toFixed(1)}" fill="#fff6c9"/>`;else if(f||u>5)h+=S(240,160,'？',Wh,30);return h},
 opp:(t)=>DRAW.both(t).replace('微粒說：說得通','微粒說').replace('波動說：也說得通','波動說'),
 fast:(t)=>refr(t,0,1.33)+S(62,80,'空氣',G,16)+S(60,175,'水',Wh,16)+S(385,215,'水裡比較快',N,18)+S(385,240,'微粒越拉越開',G,15),
 slow:(t)=>refr(t,1,.75)+S(62,80,'空氣',G,16)+S(60,175,'水',Wh,16)+S(392,215,'水裡比較慢',B,18)+S(392,240,'波前越靠越近',G,15),
 race:(t,u,f)=>{const s=f?1:cl((u-3)/4.5,0,.55),L=310,lane=(y,v,n,c)=>bx(110,y,L,54,c,'rx="6"')+S(126,y+34,n,Wh,18,'start')+(s>0?li(110,y+44,110+L*v*s,y+44,'#ffe88a',3,'opacity=".55"')+`<circle cx="${(110+L*v*s).toFixed(1)}" cy="${y+44}" r="8" fill="#fff6c9"/>`:'');const a=t*4;
  return lane(78,1,'空氣','#27414f')+lane(168,.75,'水','#17456b')+li(420,66,420,234,Wh,4)+li(60-26*Math.cos(a),150-26*Math.sin(a),60+26*Math.cos(a),150+26*Math.sin(a),Wh,6)+dot(60,150,4,G)+S(60,205,'旋轉的鏡子',G,15)+(f?S(265,48,'空氣中先到，水中比較慢',B,18):S(265,48,'同時出發，誰比較快？',Wh,18))+S(265,276,'示意圖',G,14)},
 win:(t,u)=>DRAW.race(t,u,1),
 em:(t)=>{let e='',b='',v='';for(let i=0;i<=120;i++){const x=40+i*3.3,s=Math.sin(i/120*PI2*2.5-t*3);e+=(i?'L':'M')+x.toFixed(1)+' '+(150-62*s).toFixed(1);b+=(i?'L':'M')+(x-26*s).toFixed(1)+' '+(150+30*s).toFixed(1);if(i%6===0)v+=li(x,150,x,150-62*s,'#ff8f7d',1.4)+li(x,150,x-26*s,150+30*s,'#7fe3a8',1.4)}return aw(20,150,462,150,G,2)+v+`<path d="${e}" fill="none" stroke="#ff8f7d" stroke-width="3.500"/><path d="${b}" fill="none" stroke="#7fe3a8" stroke-width="3.500"/>`+S(70,62,'電場','#ff8f7d',16)+S(70,232,'磁場','#7fe3a8',16)+S(240,276,'光就是電磁波',B,19)},
 pe:(t)=>`<g transform="translate(-72 -45) scale(1.300)">${pe(240,t,{n:2,lab:''})}</g>`+S(240,298,'金屬板',Wh,16)+S(105,62,'紫外光','#c9a8ff',16)+S(385,62,'電子','#7ff0b0',16),
 len:(t)=>pe(125,t,{n:1,lab:'光比較弱'})+pe(360,t,{n:4,lab:'光比較強'})+S(125,292,'電子少',G,15)+S(360,292,'電子多，最大動能一樣','#7ff0b0',15),
 stuck:(t,u)=>pe(118,t,{n:3,v:1.9,lab:'波動說的預測',q:'光越強，跑得越快'})+pe(360,t,{n:3,lab:'實驗的結果',q:'光再強，也一樣快'})+(u>5?`<path d="M60 70L190 215M190 70L60 215" stroke="#ff6b5a" stroke-width="7" opacity=".85"/>`:'')+li(240,30,240,285,G,1),
 ph:(t)=>`<g transform="translate(-72 -45) scale(1.300)">${pe(240,t,{n:2,ph:9})}</g>`+S(240,298,'金屬板',Wh,16)+S(80,56,'一顆光子','#c9a8ff',16)+S(395,62,'打出電子','#7ff0b0',16),
 freq:(t)=>pe(125,t,{n:2,ph:6,v:.45,c:'#5fd66a',lab:'頻率低的光'})+pe(360,t,{n:2,ph:10,v:1.5,lab:'頻率高的光'})+S(125,292,'電子慢',G,15)+S(360,292,'電子快','#7ff0b0',15),
 build:(t,u)=>bx(50,30,380,240,'#0a141d')+spray(Math.round(900*cl((u-1)/8)**2))+S(240,292,'光一顆一顆到，累積起來還是條紋',Wh,16),
 two:(t,u)=>bx(24,30,204,240,'#0a141d')+bx(252,30,204,240,'#0a141d')+Array.from({length:68},(_,i)=>{const x=24+i*3,q=60+(x-24)/204*360,f=Math.cos(Math.PI*(q-240)/46)**2*Math.exp(-(((q-240)/130)**2));return bx(x,30,3.2,240,'#ffe88a',`opacity="${f.toFixed(3)}"`)}).join('')+spray(26,220,.56)+S(126,292,'光子多：看到條紋',B,16)+S(354,292,'光子少：看到一點一點',N,16),
 end:(t)=>`<svg x="0" y="0" width="480" height="300" viewBox="0 0 480 300">${sine(30,420,110,26,-t*4,B,6,4)}</svg>`+Array.from({length:14},(_,i)=>dot(30+((i*30+t*60)%420),190,6)).join('')+S(240,58,'波動性',B,20)+S(240,232,'粒子性',N,20)+S(240,272,'波粒二象性',Wh,24)};
const L=scene('light',{r:[1650,1920],ys:{q:1660,prism:1672,corp:1675,huy:1678,wl:1690,both:1795,y1:1801,y2:1801,y3:1801,y4:1801,fre:1816,spot:1818,spot2:1819,opp:1835,fast:1840,slow:1845,race:1850,win:1850,em:1887,pe:1887,len:1902,stuck:1903,ph:1905,freq:1905,build:1910,two:1915,end:1920},
 yl:{prism:'牛頓',corp:'牛頓',huy:'1678 惠更斯',wl:'惠更斯',y1:'1801 楊氏',y2:'1801 楊氏',y3:'1801 楊氏',y4:'1801 楊氏',fre:'菲涅耳',spot:'1818 菲涅耳',spot2:'菲涅耳',race:'1850 傅科',win:'1850 傅科',em:'1887 赫茲',pe:'1887 赫茲',len:'1902 雷納',ph:'1905 愛因斯坦',freq:'1905 愛因斯坦'},
 seg:[[1670,1801,[N]],[1801,1850,[N,B]],[1850,1905,[B]],[1905,1920,[N,B]]],lab:[[1740,1735,'微粒說佔上風',N],[1880,1872,'波動說佔上風',B]]},DRAW);
L(1,'兩派開打',[
 {k:'q',cast:[[],['小黑熊']],t:'光到底是什麼？這個問題，物理學家吵了兩百多年。',b:h('光是波，還是粒子？')},
 {k:'q#1',who:'小黑熊',t:'光不就是光嗎？有什麼好吵的？'},
 {k:'prism',cast:[['牛頓'],['小黑熊']],who:'牛頓',t:'先看我的三稜鏡。白光裡，本來就混了各種顏色的光。',b:who('牛頓',['b','色散（彩虹）'])},
 {k:'prism#1',who:'牛頓',t:'把它們分開，就叫做色散。彩虹也是這樣來的。'},
 {k:'corp',who:'牛頓',t:'我認為，光是一顆一顆的微粒。直進、反射、折射，都說得通。',b:'<div class="pen b">光的微粒說：直進、反射、折射</div>'},
 {k:'huy',cast:[['牛頓'],['小黑熊','惠更斯']],who:'惠更斯',t:'等一下，我不同意。光是一種波，像水波一樣向外傳開。',b:who('惠更斯',['b','光的波動說'])},
 {k:'huy#1',who:'小黑熊',t:'波要怎麼往前走呢？'},
 {k:'wl',who:'惠更斯',t:'波前上的每一點，都是新的波源。這些小波連起來，就是下一刻的波前。這叫波前原理。',b:'<div class="pen b">波前原理</div>',w:1},
 {k:'both',who:'牛頓',t:'可是反射和折射，我的微粒說也能解釋。'},
 {k:'both#1',who:'惠更斯',t:'我的波動說也可以！'},
 {k:'both#2',t:'兩派都說得通。牛頓名氣太大，大家多半相信微粒說，一信就是一百多年。',w:1}]);
L(2,'條紋現身',[
 {k:'y1',cast:[['牛頓'],['小黑熊','楊氏']],t:'十九世紀初，楊氏讓光分成兩道，再疊在一起。',b:who('楊氏',['r','干涉（雙狹縫）'])},
 {k:'y1#1',who:'楊氏',t:'牛頓前輩，如果光是微粒，屏幕上會看到什麼？'},
 {k:'y2',who:'牛頓',t:'當然是兩塊亮的地方。',w:2},
 {k:'y3',who:'楊氏',t:'可是您看，是一條亮、一條暗的條紋。',w:1},
 {k:'y3#1',who:'小黑熊',t:'咦？光加上光，怎麼會變暗？'},
 {k:'y4',who:'楊氏',t:'波峰碰到波峰，變亮；波峰碰到波谷，變暗。這就是干涉，是波才有的特徵。',b:'<div class="pen">波峰＋波峰：亮<br>波峰＋波谷：暗</div>',w:1},
 {k:'fre',cast:[['帕松'],['小黑熊','菲涅耳']],who:'菲涅耳',t:'我用數學，算出光通過單狹縫的繞射條紋。中央的亮紋特別寬，也特別亮。',b:who('菲涅耳',['r','繞射（單狹縫）']),clr:1,w:1},
 {k:'spot',t:'一八一八年，菲涅耳帶著這套理論參加競賽。帕松是評審。'},
 {k:'spot#1',who:'帕松',t:'照你的理論來算，圓盤影子的正中央，會有一個亮點。太荒謬了！'},
 {k:'spot#2',who:'菲涅耳',t:'那就做實驗看看吧。'},
 {k:'spot2',who:'小黑熊',t:'哇，影子的正中央，真的有亮點！',b:'<div class="pen">影子中央的亮點：理論先算出來，實驗後看到</div>',w:3}]);
L(3,'水中賽跑',[
 {k:'opp',cast:[['牛頓'],['小黑熊','惠更斯']],who:'小黑熊',t:'所以，波動說贏了嗎？',b:h('光在水裡，變快還是變慢？')},
 {k:'opp#1',t:'還差最後一擊。兩派都能解釋折射，但是對水中的光速，預測剛好相反。'},
 {k:'fast',who:'牛頓',t:'水會吸引光粒子，所以光在水裡跑得比較快。',b:'<div class="pen p">微粒說：水中比較快</div>'},
 {k:'slow',who:'惠更斯',t:'不對。光進到水裡會變慢，前進方向才會偏向法線。',b:'<div class="pen w">波動說：水中比較慢</div>'},
 {k:'race',cast:[['牛頓','傅科'],['小黑熊','惠更斯']],who:'傅科',t:'別吵了，量一量就知道。我用快速旋轉的鏡子，讓光在空氣和水裡比賽。',b:who('傅科',['r','測速']),w:1},
 {k:'win',who:'傅科',t:'一八五〇年，結果出來了：水裡比較慢。',v:'一八五零年，結果出來了，水裡比較慢。',b:'<div class="pen r">水中的光比較慢，波動說對</div>',w:1},
 {k:'win#1',who:'惠更斯',t:'我就說吧！'},
 {k:'em',cast:[['馬克士威'],['小黑熊','赫茲']],who:'馬克士威',t:'我算出電磁波的速度，和光速幾乎一樣。所以，光是一種電磁波。',b:who('馬克士威',['b','預測光是一種電磁波']),clr:1},
 {k:'em#1',who:'赫茲',t:'我用火花放電，真的做出了電磁波。',b:who('赫茲',['b','火花放電實驗'])},
 {k:'em#2',who:'小黑熊',t:'那這場爭論，總該結束了吧？',w:1}]);
L(4,'光子登場',[
 {k:'pe',cast:[['赫茲'],['小黑熊','雷納']],who:'赫茲',t:'還沒。我做火花實驗的時候，發現照到紫外光，火花更容易產生。',b:who('赫茲',['r','發現光電效應'])},
 {k:'pe#1',t:'這就是光電效應：光照在金屬上，會打出電子。'},
 {k:'len',who:'雷納',t:'我接著做實驗。光越強，打出的電子越多，可是電子的最大動能不變。',b:who('雷納',['r','光電效應實驗']),w:1},
 {k:'len#1',who:'小黑熊',t:'奇怪，光越強，電子不是應該跑得越快嗎？'},
 {k:'stuck',t:'照波動說，應該是這樣，實驗卻不是。波動說在這裡卡住了。',w:2},
 {k:'ph',cast:[['愛因斯坦'],['小黑熊','牛頓']],who:'愛因斯坦',t:'因為光是一顆一顆的光子。每一顆的能量，等於 h 乘以頻率 f。',v:'因為光是一顆一顆的光子。每一顆的能量，等於 H 乘以頻率 F。',b:who('愛因斯坦',['b','光子說，光的粒子性'],['b','E<sub>光</sub> ＝ hf']),clr:1,w:1},
 {k:'freq',who:'愛因斯坦',t:'想讓電子跑得更快，不是把光加強，而是換成頻率更高的光。',w:1},
 {k:'freq#1',who:'牛頓',t:'一顆一顆？哈哈，那是我贏了！'},
 {k:'build',who:'愛因斯坦',t:'也不是。光雖然一顆一顆到達，累積起來，還是出現干涉條紋。',w:3},
 {k:'two',t:'光子多、波長大，顯出波動性；光子少、波長小，顯出粒子性。',b:'<div class="pen r">光子多、波長大：顯出波動性<br>光子少、波長小：顯出粒子性</div>',w:1},
 {k:'end',cast:[['牛頓','愛因斯坦'],['小黑熊','惠更斯']],who:'小黑熊',t:'所以，你們兩派都只看到光的一面？'},
 {k:'end#1',t:'沒錯，這就是光的波粒二象性。吵了兩百多年，兩邊都說對了一部分。',b:'<div class="pen b">光具波粒二象性</div>',w:2}]);
}
{// 第 3 場　電和磁是一家人嗎？
const Cu='#e0a35a',mag=(x,y,w=84,hh=30,f=0)=>bx(x,y,w/2,hh,f?'#3f78b5':'#d8372b')+bx(x+w/2,y,w/2,hh,f?'#d8372b':'#3f78b5')+S(x+w/4,y+hh*.7,f?'S':'N','#fff',17)+S(x+w*.75,y+hh*.7,f?'N':'S','#fff',17),
 coil=(x,y,n=6,R=42,g=15)=>{let a='',b='';for(let i=0;i<n;i++){const X=x+i*g;a+=`<path d="M${X} ${y-R}A9 ${R} 0 0 0 ${X} ${y+R}" fill="none" stroke="#8a6233" stroke-width="4"/>`;b+=`<path d="M${X} ${y-R}A9 ${R} 0 0 1 ${X} ${y+R}" fill="none" stroke="${Cu}" stroke-width="4.500"/>`}return[a,b]},
 meter=(x,y,v)=>dot(x,y,27,'#f3ead6')+`<path d="M${x-18} ${y-4}A20 20 0 0 1 ${x+18} ${y-4}" fill="none" stroke="#5a4334" stroke-width="2"/>`+li(x,y+12,x+23*Math.sin(v),y+12-23*Math.cos(v),'#d8372b',3)+S(x,y+44,'檢流計',G,13),
 bolt=(x,y,k=1,c='#ffe14d')=>p0(`M${x+6*k} ${y-30*k}L${x-14*k} ${y+4*k}H${x-1*k}L${x-7*k} ${y+30*k}L${x+15*k} ${y-6*k}H${x+2*k}z`,c),
 needle=(x,y,a,L=36)=>`<g transform="translate(${x} ${y}) rotate(${a.toFixed(1)})">${p0(`M0 ${-L}L9 0H-9z`,'#d8372b')+p0(`M0 ${L}L9 0H-9z`,'#dfe6ea')}</g>`+dot(x,y,4,'#17303f');
const D={
 two:t=>dot(120,140,62,'#1c3444')+bolt(120,140,1.25)+S(120,232,'電',Wh,22)+dot(360,140,62,'#1c3444')+mag(312,124,96,32)+S(360,232,'磁',Wh,22)+S(240,152,'？',Wh,44),
 comp:(t,u)=>{const on=u>3,a=on?-62*(1-Math.exp(-(u-3)*1.8)*Math.cos((u-3)*5)):0;let g=dot(240,150,74,'#1c3444')+`<circle cx="240" cy="150" r="74" fill="none" stroke="${G}" stroke-width="3"/>`+needle(240,150,u>50?-62:a,58)+li(240,20,240,282,Cu,7,'opacity=".9"');if(on)for(let i=0;i<7;i++){const y=282-((i*40+t*60)%262);g+=dot(240,y,4.5,'#ffe14d')}return g+S(330,40,on?'通電：磁針轉動':'還沒通電',on?'#ffe14d':G,17)+S(388,154,'磁針',Wh,16)+S(286,276,'導線',Cu,15)},
 ring:t=>{let g='';const ys=[90,150,210];ys.forEach((y,i)=>g+=`<path d="M${240-96} ${y}A96 25 0 0 1 ${240+96} ${y}" fill="none" stroke="${Mg}" stroke-width="2.500" opacity=".55"/>`);g+=li(240,24,240,280,Cu,9)+aw(240,70,240,28,'#ffe14d',5);ys.forEach((y,i)=>{g+=`<path d="M${240-96} ${y}A96 25 0 0 0 ${240+96} ${y}" fill="none" stroke="${Mg}" stroke-width="3.500"/>`;const a=Math.PI*(1-fr(t*.3+i*.33)),X=240+96*Math.cos(a),Y=y+25*Math.sin(a);g+=dot(X,Y,5,Mg)+aw(226,y+25,254,y+25,Mg,3.5)});return g+S(282,44,'電流方向','#ffe14d',16,'start')+S(385,156,'磁場環繞',Mg,16)},
 par:t=>{const f=Math.abs(Math.sin(t*1.3))*9;let g=li(240,24,240,285,G,1);[[120,1],[360,-1]].forEach(([x,s])=>{const o=34+(s>0?-f:f);[-1,1].forEach((q,i)=>{const X=x+q*o,up=s>0||!i;g+=li(X,60,X,236,Cu,7)+(up?aw(X,190,X,104,'#ffe14d',4):aw(X,104,X,190,'#ffe14d',4));const d=s>0?-q:q;g+=aw(X+d*7,220,X+d*(s>0?26:36),220,'#d9a6ff',4)});g+=S(x,276,s>0?'同向：相吸':'反向：相斥',Wh,18)});return g},
 ask:t=>{const c=(x,s,f)=>dot(x,150,52,f)+S(x,160,s,Wh,30);return c(110,'電','#5a4a1e')+c(370,'磁','#1f4a3a')+aw(172,126,306,126,Wh,4)+S(240,112,'厄斯特：電生磁',Wh,16)+aw(306,180,172,180,N,4)+S(240,208,'磁能不能生電？',N,17)},
 still:t=>{const [a,b]=coil(270,140);return a+mag(110,125)+b+`<path d="M270 182V236H214M345 182V236H354" fill="none" stroke="${Cu}" stroke-width="3" opacity="0"/>`+li(270,182,270,240,Cu,3)+li(345,182,345,240,Cu,3)+li(270,240,281,240,Cu,3)+li(334,240,345,240,Cu,3)+meter(308,236,0)+S(150,190,'磁鐵不動',G,16)+S(400,150,'沒有電流',G,16)},
 move:t=>{const w=2,X=128+62*Math.sin(t*w),v=Math.cos(t*w),[a,b]=coil(270,140),near=Math.exp(-(((X-190)/60)**2));let g=a;for(let i=-2;i<=2;i++)g+=`<path d="M${X} ${140+i*4}C${X-0} ${140+i*4} ${X+150} ${140+i*4} ${X+210} ${140+i*30}" fill="none" stroke="${Mg}" stroke-width="1.300" opacity=".55"/>`;g+=bx(X-84,125,42,30,'#3f78b5')+bx(X-42,125,42,30,'#d8372b')+S(X-63,146,'S','#fff',17)+S(X-21,146,'N','#fff',17)+b+li(270,182,270,240,Cu,3)+li(345,182,345,240,Cu,3)+li(270,240,281,240,Cu,3)+li(334,240,345,240,Cu,3)+meter(308,236,v*(.35+near)*.95);return g+S(120,200,v>0?'靠近線圈':'遠離線圈',Wh,17)+(Math.abs(v)>.25?S(410,236,'有電流！','#ffe14d',17):'')+S(240,40,'通過線圈的磁通量一直在改變',Mg,16)},
 lenz:t=>{let g=li(240,24,240,285,G,1);const s=.5+.5*Math.sin(t*2);[[0,1],[240,-1]].forEach(([o,d])=>{const x=o+(d>0?20+s*22:42-s*22),[a,b]=coil(o+158,140,4,40,14);g+=a+bx(x,126,36,28,'#3f78b5')+bx(x+36,126,36,28,'#d8372b')+S(x+18,146,'S','#fff',16)+S(x+54,146,'N','#fff',16)+b+(d>0?aw(x+16,104,x+56,104,Wh,4):aw(x+56,104,x+16,104,Wh,4))+S(o+148,198,d>0?'N':'S',d>0?'#ff7d6e':'#7db8ff',20)+S(o+208,198,d>0?'S':'N',d>0?'#7db8ff':'#ff7d6e',20)+S(o+120,64,d>0?'磁鐵靠近':'磁鐵遠離',Wh,18)+S(o+120,250,d>0?'排斥它':'吸引它','#d9a6ff',20)});return g+S(240,292,'字母是線圈感應出來的磁極',G,14)},
 eqs:t=>{const a=t*1.1,c=(x,s,f)=>bx(x-76,120,152,60,f,'rx="16"')+S(x,157,s,Wh,18);let g=c(110,'變化的電場','#6b3a33')+c(370,'變化的磁場','#24523c')+`<path d="M130 112Q240 30 350 112" fill="none" stroke="${N}" stroke-width="3.500"/><path d="M350 188Q240 270 130 188" fill="none" stroke="${Wh}" stroke-width="3.500"/>`+p0('M354 116l-14 -3 8 -10z',N)+p0('M126 184l14 3 -8 10z',Wh);const q=fr(t*.4),z=(p,P,r)=>(1-r)**2*p[0]+2*r*(1-r)*P[0]+r*r*p[1];g+=dot(z([130,350],[240],q),z([112,112],[30],q),7,N)+dot(z([350,130],[240],q),z([188,188],[270],q),7,Wh);return g+S(240,48,'馬克士威補上的這一項',N,16)+S(240,262,'法拉第發現的電磁感應',Wh,16)},
 wave:t=>{let e='',b='',v='';for(let i=0;i<=120;i++){const x=40+i*3.3,s=Math.sin(i/120*PI2*2.5-t*3);e+=(i?'L':'M')+x.toFixed(1)+' '+(150-66*s).toFixed(1);b+=(i?'L':'M')+(x-28*s).toFixed(1)+' '+(150+32*s).toFixed(1);if(i%6===0)v+=li(x,150,x,150-66*s,Ei,1.4)+li(x,150,x-28*s,150+32*s,Mg,1.4)}return aw(20,150,462,150,G,2)+v+`<path d="${e}" fill="none" stroke="${Ei}" stroke-width="3.500"/><path d="${b}" fill="none" stroke="${Mg}" stroke-width="3.500"/>`+S(70,58,'電場',Ei,17)+S(70,238,'磁場',Mg,17)+S(400,250,'電磁波',Wh,19)},
 light:(t,u)=>{const k=sm1(u/2.5);return S(240,60,'兩個速度，幾乎一樣',Wh,19)+S(30,122,'算出來的電磁波速度',Ei,16,'start')+bx(30,132,(414*k).toFixed(1),28,Ei,'rx="6"')+S(30,202,'量到的光速','#ffe88a',16,'start')+bx(30,212,(410*k).toFixed(1),28,'#ffe88a','rx="6"')+S(240,284,'光也是一種電磁波',B,20)},
 spark:t=>{const f=fr(t*.8),on=f<.18;let g=li(30,150,82,150,Cu,6)+li(118,150,170,150,Cu,6)+dot(88,150,12,'#dfe6ea')+dot(112,150,0,'#fff')+dot(114,150,12,'#dfe6ea');if(on)g+=`<path d="M96 146l4 7 3 -9 5 8" fill="none" stroke="#fff6a8" stroke-width="3.500"/>`+dot(101,150,16,'#ffe14d',.35);for(let i=0;i<4;i++){const r=((f+i)*62);if(r<285&&r>24)g+=`<path d="M${(101+r*.9).toFixed(1)} ${(150-r*.44).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(101+r*.9).toFixed(1)} ${(150+r*.44).toFixed(1)}" fill="none" stroke="${B}" stroke-width="2.500" opacity="${(1-r/330).toFixed(2)}"/>`}g+=`<path d="M396 110A44 44 0 1 0 396 190" fill="none" stroke="${Cu}" stroke-width="6" transform="rotate(180 396 150)"/>`+dot(396,111,6,'#dfe6ea')+dot(396,189,6,'#dfe6ea');const f2=fr(t*.8-.28);if(f2<.18)g+=`<path d="M396 118l-5 14 9 8 -7 12 6 12 -4 18" fill="none" stroke="#fff6a8" stroke-width="2.500"/>`+dot(396,150,20,'#ffe14d',.3);return g+S(101,232,'兩顆金屬球放出火花',Wh,15)+S(392,232,'線圈也跳出小火花',Wh,15)+S(248,60,'電磁波',B,17)},
 uni:(t,u)=>{const k=sm1((u-1)/3),d=88-42*k,c=(a,s,f)=>{const x=240+d*Math.cos(a),y=150-d*Math.sin(a)*.8;return[`<circle cx="${x}" cy="${y}" r="62" fill="${f}" opacity=".55"/>`,S(240+(d+22)*Math.cos(a),158-(d+22)*Math.sin(a)*.8,s,'#fff',26)]},L=[c(Math.PI/2,'光','#e0a800'),c(Math.PI*7/6,'電','#d8503c'),c(-Math.PI/6,'磁','#2f9a62')];return L.map(x=>x[0]).join('')+L.map(x=>x[1]).join('')}};
const L=scene('em',{r:[1800,1900],ys:{two:1802,comp:1820,ring:1820,par:1821,ask:1822,still:1826,move:1831,lenz:1834,eqs:1862,wave:1863,light:1864,spark:1887,uni:1893},yl:{comp:'1820 厄斯特',ring:'安培',par:'安培',move:'1831 法拉第',lenz:'1834 冷次',eqs:'1860 年代 馬克士威',wave:'1860 年代 馬克士威',light:'1860 年代 馬克士威',spark:'1887 赫茲'},seg:[[1800,1820,['#5d7687']],[1820,1864,[Ei,Mg]],[1864,1900,[Ei,'#ffe88a',Mg]]],lab:[[1806,1812,'電歸電、磁歸磁',G],[1834,1846,'電和磁有關',Mg],[1880,1882,'電、磁、光統一','#ffe88a']]},D);
L(1,'電生磁',[
 {k:'two',cast:[[],['小黑熊']],t:'很久以前，大家以為電是電、磁是磁，兩件事沒有關係。',b:h('電和磁，是一家人嗎？')},
 {k:'comp',cast:[['厄斯特'],['小黑熊']],who:'厄斯特',t:'一八二〇年，我把通電的導線放在磁針上方，磁針竟然轉動了！',v:'一八二零年，我把通電的導線放在磁針上方，磁針竟然轉動了！',b:who('厄斯特',['b','發現電流磁效應']),w:1},
 {k:'comp#1',who:'小黑熊',t:'所以，電流會產生磁場？'},
 {k:'ring',cast:[['厄斯特'],['小黑熊','安培']],who:'安培',t:'沒錯，而且方向有規則。右手的大拇指指電流方向，彎曲的四指，就是磁場環繞的方向。',b:who('安培',['b','右手定則解釋']),w:1},
 {k:'par',who:'安培',t:'我還發現，兩條平行的導線也會互相作用：電流同向相吸，反向相斥。',w:2}]);
L(2,'磁生電',[
 {k:'ask',cast:[['法拉第'],['小黑熊','厄斯特']],who:'法拉第',t:'電可以生磁，那麼，磁能不能生電？',b:h('磁能不能生電？')},
 {k:'still',who:'法拉第',t:'我試了好幾年。磁鐵放著不動，線圈裡什麼電流都沒有。',w:1},
 {k:'move',who:'法拉第',t:'一八三一年，我終於發現：要讓通過線圈的磁通量改變，才會有感應電流。重點是「變化」。',b:who('法拉第',['b','發現電磁感應'],['r','磁力線']),w:3},
 {k:'move#1',who:'小黑熊',t:'那麼，感應電流會往哪個方向流呢？'},
 {k:'lenz',cast:[['法拉第'],['小黑熊','冷次']],who:'冷次',t:'它會抵抗磁通量的變化。磁鐵靠近，就排斥它；磁鐵遠離，就吸引它。',b:who('冷次',['b','冷次定律']),w:2},
 {k:'lenz#1',who:'冷次',t:'如果反過來幫忙，磁鐵會越跑越快，能量就憑空變多了。這是能量守恆的結果。',w:1}]);
L(3,'光也是一家人',[
 {k:'eqs',cast:[['馬克士威'],['小黑熊','法拉第']],who:'馬克士威',t:'我把大家的發現整理成一組方程式，再補上一項：變化的電場，也會產生磁場。',b:who('馬克士威',['b','馬克士威方程組']),w:2},
 {k:'wave',who:'馬克士威',t:'這樣，電場和磁場互相產生，就能一路傳出去，成為電磁波。',b:pen('b','提出電磁波'),w:1},
 {k:'light',who:'馬克士威',t:'算出來的波速，和光速幾乎一樣。所以我預測，光也是一種電磁波。',b:pen('b','預測光是一種電磁波'),w:1},
 {k:'light#1',who:'小黑熊',t:'可是，有人看過電磁波嗎？'},
 {k:'spark',cast:[['馬克士威'],['小黑熊','赫茲']],who:'赫茲',t:'我來證實。讓兩顆金屬球之間放出火花，另一端的線圈，也跟著跳出小火花。',b:who('赫茲',['b','火花放電實驗']),clr:1,w:2},
 {k:'spark#1',t:'電磁波真的傳過去了。馬克士威用理論預測，赫茲用實驗證實。',b:pen('','馬克士威預測，赫茲證實')},
 {k:'uni',who:'小黑熊',t:'原來電、磁、光，都是一家人！',w:3}]);
}
{// 第 4 場　熱到底是什麼？
const hotc=k=>`rgb(${Math.round(90+165*k)},${Math.round(150-60*k)},${Math.round(220-160*k)})`,
 box=(x,y,w,hh,k)=>bx(x,y,w,hh,hotc(k),'rx="8"'),
 thm=(x,y,L,k,c='#ff6b5a')=>bx(x-8,y,16,L,'#dfe9ee','rx="8"')+dot(x,y+L+8,15,'#dfe9ee')+dot(x,y+L+8,11,c)+bx(x-4,(y+L-(L-8)*k).toFixed(1),8,((L-8)*k+6).toFixed(1),c);
const D={
 cal:t=>{let g=box(60,100,130,120,.95)+box(290,100,130,120,.12)+bx(190,140,100,40,'#33495a');for(let i=0;i<16;i++)g+=dot(100+((i*19+t*60)%280),150+(rnd(i)*20),5,'#ffd37a',.9);return g+S(125,250,'熱的物體',Wh,17)+S(355,250,'冷的物體',Wh,17)+S(240,124,'熱質？','#ffd37a',19)},
 rub:(t,u)=>{const k=cl(u/7),x=34*Math.sin(t*6);let g=box(130+x,86,200,58,k)+box(110,150,240,70,k);for(let i=0;i<5;i++)if(k>.3)g+=`<path d="M${150+i*42} 72q8 -10 0 -20t0 -20" fill="none" stroke="#ff9a7a" stroke-width="3" opacity="${(k*.8).toFixed(2)}"/>`;return g+aw(240,258,240+Math.sign(Math.cos(t*6))*60,258,Wh,4)+S(240,290,'一直摩擦，就一直變熱',Wh,17)},
 joule:(t,u)=>{const q=u>50?1:cl(u/7),y=70+130*q,a=u>50?0:u*5*(q<1?1:0),k=.25+.35*q;let g=bx(150,90,170,170,'none',`stroke="${Wh}" stroke-width="4" rx="6"`)+bx(154,122,162,134,'#2f7fb5','rx="4"')+bx(230,40,8,196,'#c98a2b');for(const yy of[150,186,222])g+=`<ellipse cx="234" cy="${yy}" rx="${(12+46*Math.abs(Math.cos(a+yy))).toFixed(1)}" ry="7" fill="#e0a35a"/>`;g+=dot(234,40,14,'#8a6233')+li(234,30,404,30,'#c9d6de',2)+dot(410,40,12,'#8a6233')+li(420,40,420,y,'#c9d6de',2)+bx(400,y.toFixed(1),40,38,'#9fb0ba','rx="4"')+S(420,y+25,'重物','#0f1d2b',14)+aw(456,y,456,y+34,'#d9a6ff')+thm(108,86,130,k)+S(100,268,'溫度計',G,14);return g+S(234,284,'重物落下 → 葉片攪水 → 水溫上升',Wh,16)+(q>=1?S(66,120,'↑',Ei,26):'')},
 eq:(t,u)=>{const k=sm1(u/2);return bx(50,100,150,90,'#5b3f86','rx="14"')+S(125,140,'功',Wh,24)+S(125,172,'4.2 焦耳','#e3d0ff',18)+S(240,156,'＝',Wh,34)+`<g opacity="${k}">${bx(280,100,150,90,'#a8402f','rx="14"')+S(355,140,'熱',Wh,24)+S(355,172,'1 卡','#ffd9c9',18)}</g>`+S(240,245,'換算的數字是固定的：熱功當量',Wh,17)},
 zero:t=>thm(150,50,180,.3+.35*(.5+.5*Math.sin(t*.7)))+li(166,184,190,184,B,2)+S(198,190,'0 ℃　水結冰',B,17,'start')+li(166,64,190,64,Ei,2)+S(198,70,'100 ℃　水沸騰',Ei,17,'start')+S(290,130,'標準是水',Wh,17),
 abs:(t,u)=>{const k=u>50?0:1-sm1((u-1)/7),T=Math.round(300*k);let g=thm(90,40,200,.02+.78*k,k<.1?B:'#ff6b5a')+S(165,140,`${T} K`,Wh,26)+S(165,172,`${T-273} ℃`,G,18);g+=bx(260,70,180,160,'#1c3444',`stroke="${G}" stroke-width="2" rx="8"`)+Array.from({length:18},(_,i)=>{const s=6*k*Math.sin(t*(9+i%4)+i*2),q=6*k*Math.cos(t*(8+i%5)+i);return dot(290+(i%6)*24+s,105+Math.floor(i/6)*42+q,6,hotc(k))}).join('');return g+S(350,258,'越冷，粒子動得越慢',Wh,15)+(k<.02?S(130,290,'最低的極限：0 K ＝ −273 ℃',B,17,'start'):'')},
 gas:t=>{const R=[[373,100,'水沸騰',56],[300,27,'室溫',116],[273,0,'水結冰',150],[0,-273,'最低極限',262]];return li(200,40,200,270,Wh,4)+li(280,40,280,270,Wh,4)+S(168,30,'K（絕對溫度）',Wh,14)+S(312,30,'℃（攝氏）',Wh,14)+R.map(([a,b,n,y])=>li(200,y,280,y,G,1.5,'stroke-dasharray="4 4"')+S(188,y+6,a,'#ffe88a',19,'end')+S(292,y+6,String(b).replace('-','−'),B,19,'start')+S(372,y+6,n,G,15,'start')).join('')+S(80,210,'T ＝ t ＋ 273',Wh,18)}};
const L=scene('heat',{r:[1780,1870],ys:{cal:1790,rub:1840,joule:1845,eq:1846,zero:1847,abs:1848,gas:1854},yl:{joule:'1840 年代 焦耳',eq:'1840 年代 焦耳',abs:'1848 克耳文',gas:'克耳文'},seg:[[1780,1845,[N]],[1845,1870,[Ei]]],lab:[[1785,1806,'熱是一種物質？',N],[1846,1856,'熱是能量',Ei]]},D);
L(1,'熱是一種東西嗎',[
 {k:'cal',cast:[[],['小黑熊']],t:'兩百多年前，很多人以為熱是一種會流動的物質，叫做「熱質」。',b:h('熱到底是什麼？')},
 {k:'cal#1',who:'小黑熊',t:'所以熱茶變涼，就是熱質跑掉了？'},
 {k:'rub',cast:[['焦耳'],['小黑熊']],who:'焦耳',t:'那麼，搓手為什麼會熱？旁邊並沒有熱的東西，熱質要從哪裡來？',w:2},
 {k:'joule',who:'焦耳',t:'看我的實驗。重物落下，帶動葉片攪水，水的溫度就上升了。',b:who('焦耳',['b','熱功當量實驗']),w:2},
 {k:'joule#1',who:'小黑熊',t:'重物失去的位能，變成了水得到的熱！'},
 {k:'eq',who:'焦耳',t:'對。功可以變成熱，而且換算是固定的：一卡，大約等於四點二焦耳。',b:pen('','1 卡 ≈ 4.2 焦耳'),w:1},
 {k:'eq#1',t:'熱不是物質，是能量的一種形式。這也成為能量守恆的重要證據。',b:pen('','熱是能量的一種形式'),w:1}]);
L(2,'最冷有多冷',[
 {k:'zero',cast:[['克耳文'],['小黑熊','焦耳']],who:'小黑熊',t:'那溫度的零度，又是誰決定的？',b:h('溫度有沒有真正的起點？')},
 {k:'zero#1',who:'克耳文',t:'攝氏的零度和一百度，是用水來訂的。我想找一個不靠任何物質的標準。'},
 {k:'abs',who:'克耳文',t:'於是我提出絕對溫標。溫度有最低的極限，大約是攝氏零下二百七十三度，後來就把它訂為 0 K。',v:'於是我提出絕對溫標。溫度有最低的極限，大約是攝氏零下二百七十三度，後來就把它訂為零 K。',b:who('克耳文',['b','絕對溫標'],['b','0 K ＝ −273 ℃']),w:3},
 {k:'gas',who:'克耳文',t:'相差一 K，和相差攝氏一度，是一樣大的。攝氏溫度加上二百七十三，就是絕對溫度。',b:pen('','T（K）＝ t（℃）＋ 273'),w:2},
 {k:'gas#1',who:'小黑熊',t:'那我可以把冰箱調到 0 K 嗎？',v:'那我可以把冰箱調到零 K 嗎？'},
 {k:'abs#1',t:'不行。絕對零度只能接近，不能達到。',w:2}]);
}
{// 第 5 場　1900 年的裂縫。曲線由公式算出，橫軸是波長×溫度（mm·K），縱軸以實驗曲線的最高點為 1
const c2=14.388,pl=x=>x<.15?0:x**-5/(Math.exp(c2/x)-1),wi=x=>x<.15?0:x**-5*Math.exp(-c2/x),rj=x=>x**-4/c2,M0=pl(2.898),
 AX=x=>50+x*32,AY=(v,k=1)=>256-v/M0*190*k,cv=(f,a,b,c,w=4,k=1,e='')=>{let d='';for(let i=0;i<=120;i++){const x=a+(b-a)*i/120,y=AY(f(x),k);if(y<16)continue;d+=(d?'L':'M')+AX(x).toFixed(1)+' '+y.toFixed(1)}return`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${e}/>`},
 ax=`<path d="M50 20V256H456" fill="none" stroke="${Wh}" stroke-width="2"/>`+S(54,280,'波長短',G,14,'start')+S(454,280,'波長長',G,14,'end')+S(60,32,'光的強度',G,14,'start'),ex=(a=.9,b=12.4)=>{let g='';for(let x=a;x<b;x+=x<5?.35:.7)g+=dot(AX(x),AY(pl(x)),4,'#fff',.9);return g},
 Wc='#7da2ff',Rc='#ff7d92',Pc='#ffe88a',rx=y=>(M0*c2*(256-y)/190)**-.25;
const D={
 hot:t=>{const q=.5-.5*Math.cos(t*.6),T=1000+5000*q,c=T<1500?'#7a2a1a':T<3000?'#ff4a22':T<4300?'#ff9a3c':T<5300?'#ffd98a':'#fdf6e8',n=T<1500?'暗紅':T<3000?'紅':T<4300?'橙黃':T<5300?'黃白':'白';return bx(70,110,340,64,c,'rx="10"')+bx(60,100,360,84,c,'rx="18" opacity=".25"')+S(240,232,n,Wh,24)+S(240,268,`大約 ${Math.round(T/500)*500} K`,G,17)+S(240,66,'溫度越高，顏色越不同',Wh,17)},
 peak:t=>{let g=`<path d="M50 20V256H456" fill="none" stroke="${Wh}" stroke-width="2"/>`+S(454,280,'波長長',G,14,'end')+S(54,280,'波長短',G,14,'start')+S(60,32,'光的強度',G,14,'start');let pts='';for(const T of[6000,5000,4000]){let d='';const f=l=>l<.15?0:l**-5/(Math.exp(14.388/(l*T/1000))-1),m=.48299**-5/(Math.exp(4.965)-1);for(let i=2;i<=120;i++){const l=i/120*2.4;d+=(i>2?'L':'M')+(50+l*165).toFixed(1)+' '+(256-f(l)/m*200).toFixed(1)}const L=2.898/(T/1000),x=50+L*165,y=256-f(L)/m*200,c={6000:'#9db8ff',5000:'#ffe3a0',4000:'#ff9a5c'}[T];g+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="4"/>`+li(x,y,x,256,c,1.5,'stroke-dasharray="4 4"')+dot(x,y,6,c)+S({6000:176,5000:214,4000:262}[T],{6000:66,5000:142,4000:202}[T],T+' K',c,16,'start')}return g+S(345,96,'越熱，最高點越往左',Wh,17)},
 wien:(t,u)=>{let g=ax+ex()+cv(wi,.7,12.4,Wc,4);g+=S(196,62,'韋恩的公式',Wc,17,'start')+S(196,86,'白點是實驗結果',Wh,14,'start');const k=sm1((u-3)/1.5);if(k){let q='';const X=x=>300+(x-7)*25,Y=v=>214-v/M0*330;const cu=(f,c,w)=>{let d='';for(let i=0;i<=30;i++){const x=7+5.4*i/30;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}return`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`};q=bx(292,112,156,108,'#1c3444',`rx="8" stroke="${G}"`)+cu(wi,Wc,4);for(let x=7;x<12.6;x+=.8)q+=dot(X(x),Y(pl(x)),4,'#fff');g+=`<g opacity="${k}">${q+S(370,104,'長波長放大看：偏低',Wc,14)}</g>`}return g},
 rj:t=>ax+ex()+cv(rj,1.9,12.4,Rc,4)+S(290,70,'瑞立的公式',Rc,17,'start')+S(290,94,'白點是實驗結果',Wh,14,'start')+S(400,196,'長波長吻合',Rc,16),
 uv:(t,u)=>ax+ex()+cv(rj,1.9,12.4,Rc,5)+aw(AX(rx(46)),46,AX(rx(12)),12,Rc,5)+S(290,56,'衝向無限大！',Rc,22,'start')+S(356,96,'紫外災變',Wh,19),
 pl:(t,u)=>ax+cv(rj,1.9,12.4,Rc,2,1,'opacity=".45"')+cv(wi,.7,12.4,Wc,2,1,'opacity=".45"')+ex()+cv(pl,.7,.7+11.7*sm1(u/3),Pc,4.5)+S(290,74,'普朗克的公式',Pc,18,'start')+S(290,100,'整條都吻合',Wh,16,'start'),
 stair:t=>{let s='M270 250';for(let i=0;i<5;i++)s+=`V${250-(i+1)*38}H${270+(i+1)*36}`;const n=Math.floor(t/1.1)%5,q=sm1(fr(t/1.1)*2.5),a=n,b=(n+1)%5,x=i=>288+i*36,y=i=>250-(i+1)*38-9,k=b?q:1;const px=b?x(a)+(x(b)-x(a))*q:x(a),py=(b?y(a)+(y(b)-y(a))*q:y(a))-(b?22*Math.sin(Math.PI*q):0),r=fr(t/5);return p0('M30 250L210 60V250z','#27414f')+dot(30+180*r,250-190*r-9,9,G)+S(120,282,'以為是斜坡',G,17)+p0(s+'V250z','#7a5a12')+dot(px,py,9,Pc)+S(360,282,'其實是樓梯',Pc,17)+[1,2,3].map(i=>S(262,256-i*38,['','hf','2hf','3hf'][i],Pc,14,'end')).join('')},
 hf:t=>{const kT=66;let g='';[[60,30,'頻率低','#ff7d6e',7],[290,104,'頻率高','#b58cff',2]].forEach(([x,s,n,c,m])=>{for(let i=0;i<=m;i++){const y=250-i*s;if(y>28)g+=li(x,y,x+130,y,c,4)}g+=S(x+65,284,n,c,17)+li(x+146,250,x+146,250-s,Wh,2)+S(x+154,254-s/2,'hf',Wh,16,'start')});g+=bx(40,250-kT,410,kT,'#ffc62e','opacity=".16"')+li(40,250-kT,450,250-kT,'#ffc62e',2,'stroke-dasharray="6 5"')+S(244,174,'熱能','#ffc62e',15);const b=Math.abs(Math.sin(t*2.2));g+=dot(125,250-8-60*b,8,'#ffd98a')+dot(355,250-8-46*b,8,'#ffd98a');return g+S(125,28,'跳得上去',Wh,15)+S(355,28,'一階太高，跳不上去',Wh,15)},
 day:(t,u)=>bx(24,70,130,150,'#27414f','rx="12"')+S(89,138,'古典',Wh,24)+S(89,168,'物理',Wh,24)+bx(326,70,130,150,'#7a5a12','rx="12"')+S(391,138,'近代',Pc,24)+S(391,168,'物理',Pc,24)+bx(172,56,136,178,'#fff','rx="10"')+bx(172,56,136,40,'#bf1f3f','rx="10"')+S(240,83,'1900 年','#fff',20)+S(240,138,'12 月','#17303f',24)+S(240,196,'14','#17303f',54)+S(240,276,'量子論的生日',Wh,19),
 four:(t,u)=>[['光子說','光一顆一顆','#ffe88a'],['布朗運動','原子存在','#7fe3a8'],['狹義相對論','光速不變',B],['質能互換','ΔE ＝ Δm c²','#d9a6ff']].map(([a,b,c],i)=>u>.6+i*1.1?bx(30+i%2*216,56+(i>>1)*112,204,98,'#1c3444',`rx="14" stroke="${c}" stroke-width="2.500"`)+S(132+i%2*216,100+(i>>1)*112,a,c,21)+S(132+i%2*216,132+(i>>1)*112,b,Wh,17):'').join('')+S(240,36,'1905 年',Wh,22),
 pho:t=>`<g transform="translate(-72 -45) scale(1.300)">${pe(240,t,{n:2,ph:9})}</g>`+S(240,298,'金屬板',Wh,16)+S(80,56,'一顆光子','#c9a8ff',16)+S(395,62,'打出電子','#7ff0b0',16),
 bro:t=>{const T=Math.floor(t*4),P=n=>{let x=0,y=0;for(let i=0;i<=n;i++){x=(x+(rnd(i)-.5)*46)*.97;y=(y+(rnd(i+500)-.5)*46)*.97}return[240+x*1.3,150+y]},pts=[];for(let i=Math.max(0,T-26);i<=T;i++)pts.push(P(i%400));const a=pts[Math.max(0,pts.length-2)],b=pts[pts.length-1],q=fr(t*4),c=[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q];let g=bx(40,30,400,236,'#17456b','rx="12"');const tri=z=>1-Math.abs((z%2+2)%2-1);for(let i=0;i<70;i++)g+=dot(52+376*tri(rnd(i)*2+t*(.3+rnd(i+40)*.4)),42+212*tri(rnd(i+80)*2+t*(.3+rnd(i+120)*.4)),3.2,B,.75);g+=`<path d="M${pts.slice(0,-1).concat([c]).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${Pc}" stroke-width="2" opacity=".8"/>`+dot(...c,15,'#ffb054');return g+S(240,290,'微粒被看不見的水分子撞來撞去',Wh,17)},
 rel:t=>{const q=fr(t/4),x=60+q*330,l=60+Math.min(1,q*1.9)*390;let g=li(20,236,460,236,G,3);g+=`<g transform="translate(${x.toFixed(1)} 100)">${p0('M-46 -20H20Q52 -14 60 0Q52 14 20 20H-46z','#dfe6ea')+dot(16,0,9,'#17456b')+p0(`M-46 -12L${-66-6*Math.sin(t*20)} 0L-46 12z`,'#ff9a3c')}</g>`;g+=dot(100,212,10,'#f6cfae')+li(100,222,100,236,'#f6cfae',7);g+=li(60,166,l,166,'#ffe88a',5)+dot(l,166,7,'#fffbe0');return g+S(350,52,'太空船上量到：c',Wh,16)+S(200,222,'地面上量到：c',Wh,16)+S(240,276,'一樣快！','#ffe88a',21)},
 emc:(t,u)=>{const k=u>50?1:sm1((u-1.5)/2);let g=dot(120,140,(40-6*k),'#d9a6ff')+S(120,216,'質量少了一點點',Wh,17)+aw(186,140,264,140,Wh,5);for(let i=0;i<12;i++){const a=i/12*PI2+t*.3;g+=li(360+34*Math.cos(a),140+34*Math.sin(a),360+(34+44*k)*Math.cos(a),140+(34+44*k)*Math.sin(a),'#ffc62e',5)}return g+dot(360,140,30,'#ffe88a')+S(360,246,'放出很大的能量',Wh,17)+S(240,286,'ΔE ＝ Δm c²','#d9a6ff',24)},
 gr:t=>{const z=(x,y)=>{const r2=((x-240)/62)**2+((y-150)/40)**2;return[x,y+62/(1+r2)]};let g='';for(let i=0;i<=16;i++){let d='';for(let j=0;j<=30;j++)d+=(j?'L':'M')+z(20+440*j/30,60+i*11.5).map(v=>v.toFixed(1));if(i%2===0)g+=`<path d="${d}" fill="none" stroke="#3f6f8f" stroke-width="1.400"/>`}for(let i=0;i<=16;i++){let d='';for(let j=0;j<=20;j++)d+=(j?'L':'M')+z(20+i*27.5,60+184*j/20).map(v=>v.toFixed(1));g+=`<path d="${d}" fill="none" stroke="#3f6f8f" stroke-width="1.400"/>`}g+=dot(240,196,24,'#ffc62e');const q=fr(t/3),P=s=>[20+440*s,84+34*Math.exp(-(((s-.5)/.2)**2))+(s>.5?(s-.5)*-50:(.5-s)*-50)+10];let d='';for(let i=0;i<=50;i++)d+=(i?'L':'M')+P(i/50).map(v=>v.toFixed(1));return g+`<path d="${d}" fill="none" stroke="#fff6c9" stroke-width="3" opacity=".7"/>`+dot(...P(q),7,'#fffbe0')+S(240,34,'星光經過太陽旁邊，路徑會彎',Wh,17)+S(240,286,'重力是時空的彎曲',Wh,17)},
 gw:t=>{let g='';for(let i=0;i<9;i++){const r=(i+fr(t*.6))*30+14;g+=`<ellipse cx="240" cy="150" rx="${r.toFixed(1)}" ry="${(r*.55).toFixed(1)}" fill="none" stroke="#9db8ff" stroke-width="${(3.4-i*.3).toFixed(1)}" opacity="${cl(1-r/290).toFixed(2)}"/>`}const a=t*3;return g+dot(240+20*Math.cos(a),150+11*Math.sin(a),12,'#0a0f16')+`<circle cx="${240+20*Math.cos(a)}" cy="${150+11*Math.sin(a)}" r="12" fill="none" stroke="#fff"/>`+dot(240-20*Math.cos(a),150-11*Math.sin(a),12,'#0a0f16')+`<circle cx="${240-20*Math.cos(a)}" cy="${150-11*Math.sin(a)}" r="12" fill="none" stroke="#fff"/>`+S(240,32,'兩個黑洞互相繞轉，放出重力波',Wh,17)+S(240,288,'2015 年第一次測到','#9db8ff',17)}};
const L=scene('black',{r:[1885,1920],ys:{hot:1888,peak:1893,wien:1896,rj:1900,uv:1900,pl:1900.3,stair:1900.6,hf:1900.8,day:1901,four:1905,pho:1905,bro:1905,rel:1905,emc:1905,gr:1915,gw:1917},yl:{peak:'韋恩',wien:'1896 韋恩',rj:'1900 瑞立',uv:'1900 瑞立',pl:'1900 普朗克',stair:'1900 普朗克',day:'1900 普朗克',four:'1905 愛因斯坦',pho:'1905 愛因斯坦',bro:'1905 愛因斯坦',rel:'1905 愛因斯坦',emc:'1905 愛因斯坦',gr:'1915 愛因斯坦',gw:'1915 之後'},seg:[[1885,1900.9,[G]],[1900.9,1920,[Pc]]],lab:[[1888,1893,'古典物理',G],[1904,1910,'近代物理',Pc]]},D);
L(1,'對不上的曲線',[
 {k:'hot',cast:[[],['小黑熊']],t:'把鐵燒熱，先發紅光，再變黃、變白。發出什麼光，和溫度有關。',b:h('熱的東西，發出什麼光？'),w:3},
 {k:'peak',cast:[['韋恩'],['小黑熊']],who:'韋恩',t:'溫度越高，最強的那種光，波長就越短。',b:who('韋恩',['b','從熱力學解釋黑體輻射曲線']),w:2},
 {k:'wien',who:'韋恩',t:'一八九六年，我寫出整條曲線的公式。短波長這一邊，和實驗很吻合。',b:pen('r','短波長吻合，長波長有誤差'),w:1},
 {k:'wien#1',who:'小黑熊',t:'可是長波長那邊，好像低了一點。'},
 {k:'rj',cast:[['韋恩'],['小黑熊','瑞立']],who:'瑞立',t:'一九〇〇年，我用古典物理推出另一個公式，後來由京士修正。長波長吻合！',v:'一九零零年，我用古典物理推出另一個公式，後來由京士修正。長波長吻合！',b:who('瑞立',['b','結合熱力學與電磁學'],['r','長波長吻合，短波長嚴重偏差']),w:1},
 {k:'uv',who:'小黑熊',t:'哇！短波長那邊，衝破天花板了！',w:1},
 {k:'uv#1',t:'這就是後來說的「紫外災變」。推導沒有錯，是古典物理本身少了一塊。',w:1}]);
L(2,'一份一份的能量',[
 {k:'pl',cast:[['普朗克'],['小黑熊','瑞立']],who:'普朗克',t:'我先找出一條公式，和整條實驗曲線都吻合。',b:who('普朗克',['b','能量量子論']),w:2},
 {k:'pl#1',who:'瑞立',t:'可是，它的道理是什麼？'},
 {k:'stair',who:'普朗克',t:'只好這樣假設：振子的能量不能是任意值，要一份一份的，只能是 h f 的整數倍。',v:'只好這樣假設：振子的能量不能是任意值，要一份一份的，只能是 H F 的整數倍。',b:pen('b','E ＝ nhf'),w:2},
 {k:'stair#1',who:'小黑熊',t:'就像走樓梯，不能停在兩階中間！'},
 {k:'hf',who:'普朗克',t:'頻率越高，一份能量就越大，越難被熱激發。所以短波長那邊，不會衝到無限大。',w:3},
 {k:'day',t:'一九〇〇年十二月十四日，普朗克報告這個理論。這一天，常被當成量子論的生日，也是古典與近代物理的分界。',v:'一九零零年十二月十四日，普朗克報告這個理論。這一天，常被當成量子論的生日，也是古典與近代物理的分界。',w:1}]);
L(3,'愛因斯坦的 1905',[
 {k:'four',cast:[['愛因斯坦'],['小黑熊','普朗克']],t:'五年後，愛因斯坦在一年之內，發表了四個主題。',b:who('愛因斯坦',['','1905 年']),w:2},
 {k:'pho',who:'愛因斯坦',t:'第一個：普朗克先生說，振子的能量一份一份；我說，光本身就是一顆一顆的光子。這解釋了光電效應。',b:pen('b','光電效應解釋')+pen('r','光量子論')},
 {k:'bro',who:'愛因斯坦',t:'第二個：水中的微粒會不停亂動，是被水分子撞的。所以，原子真的存在。',b:pen('b','解釋布朗運動')+pen('r','原子存在'),clr:1,w:1},
 {k:'rel',who:'愛因斯坦',t:'第三個：真空中的光速，對所有等速運動的觀察者都相同，不需要以太。這是狹義相對論。',b:pen('b','狹義相對論')+pen('r','修正牛頓；去除以太'),w:1},
 {k:'emc',who:'愛因斯坦',t:'第四個：質量和能量，可以互換。',b:pen('b','質能互換')+pen('r','ΔE ＝ Δm c²'),w:3},
 {k:'gr',who:'愛因斯坦',t:'一九一五年，我又提出廣義相對論：重力，就是時空的彎曲。',b:who('愛因斯坦',['','1915 年'],['b','廣義相對論'],['r','預測重力波']),clr:1,w:2},
 {k:'gw',t:'他還預測了重力波。大約一百年後，人類真的測到了。',w:3},
 {k:'gw#1',who:'小黑熊',t:'一九〇〇年的那道小裂縫，打開了一個新世界！',v:'一九零零年的那道小裂縫，打開了一個新世界！',w:1}]);
}
{// 第 6 場　電子也是波？
const El='#7ff0b0',Pu='#c9a8ff',
 pk=(x0,w,y,A,lam,ph,c,n=3)=>{let d='';for(let i=0;i<=160;i++){const s=i/160;d+=(i?'L':'M')+(x0+w*s).toFixed(1)+' '+(y-A*Math.sin(s*w/lam*PI2-ph)*Math.exp(-(((s-.5)/.28)**2))).toFixed(1)}return`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n}"/>`},
 fan=(cx,cy,n,sd,r0,r1)=>{let g='';for(let i=0;i<n;i++){const a=rnd(i+sd)*PI2,k=Math.floor(rnd(i+sd+300)*2),r=(k?r1:r0)+(rnd(i+sd+600)-.5)*8;g+=dot(cx+r*Math.cos(a),cy+r*Math.sin(a),1.7,El,.85)}return g+dot(cx,cy,7,El)};
const D={
 dual:t=>{const x=70+fr(t*.25)*330;return S(90,60,'光',Wh,20)+pk(150,270,56,24,34,t*6,Pc)+S(90,124,'也是光子',Wh,16)+[0,1,2,3].map(i=>dot(170+((i*70+t*70)%260),118,6,Pc)).join('')+li(40,156,440,156,G,1)+S(90,206,'電子',Wh,20)+dot(170+((t*70)%260),200,9,El)+S(90,264,'也是波？',N,17)+pk(150,270,258,22,34,t*6,N,3)},
 lam:t=>{const row=(y,n,L,v,c)=>S(30,y-34,n,Wh,17,'start')+dot(60,y,11,El)+aw(74,y,74+v,y,El,4)+pk(190,270,y,26,L,t*5,c,3.500);return row(90,'動量小',56,34,B)+row(200,'動量大',22,84,Pu)+S(400,56,'波長長',B,16)+S(400,166,'波長短',Pu,16)+S(240,276,'λ ＝ h ／ p',Wh,24)},
 ball:t=>{const x=60+fr(t*.4)*360;return dot(x,96,22,'#f6f1e4')+`<path d="M${x-14} 84q10 12 0 24M${x+14} 84q-10 12 0 24" fill="none" stroke="#d8372b" stroke-width="2.500"/>`+S(240,54,'棒球：波長小到完全量不出來',Wh,17)+li(30,150,450,150,G,1)+dot(120+fr(t*.3)*60,214,7,El)+pk(110,270,214,22,30,t*5,El,2)+S(240,272,'電子：波長和原子的間隔差不多',Wh,17)},
 ni:t=>{let g='';for(let r=0;r<4;r++)for(let c=0;c<9;c++)g+=dot(100+c*36,212+r*22,9,'#9fb0ba');for(let i=0;i<4;i++){const q=fr(t*.5+i/4);g+=dot(236,30+q*160,5,El)}g+=bx(214,10,44,24,'#5d7687','rx="5"');for(let i=0;i<5;i++){const q=fr(t*.5+i/5);g+=dot(240+150*q,196-120*q,5,El,1-q*.3)}g+=`<g transform="rotate(51 408 62)">${bx(388,48,40,28,'#7a5a12','rx="5"')}</g>`;g+=S(120,60,'電子束',El,17)+S(424,120,'這個方向特別多',Wh,15).replace('x="424"','x="404"')+`<path d="M236 196L${236-40} 130M236 196L${236+20} 110" stroke="${G}" stroke-width="1.500" stroke-dasharray="3 5"/>`;return g+S(66,200,'鎳晶體','#c9d6de',16)},
 film:(t,u)=>{const n=u>50?420:Math.min(420,Math.floor(u*90));return bx(24,136,46,28,'#5d7687','rx="5"')+aw(72,150,150,150,El,4)+bx(156,96,8,108,'#d9b04a')+S(160,228,'很薄的膜',Wh,15)+li(166,146,286,100,El,1,'opacity=".5"')+li(166,154,286,200,El,1,'opacity=".5"')+S(48,190,'電子束',El,15)+bx(262,40,196,220,'#0a1822',`stroke="${G}" rx="8"`)+fan(360,150,n,3,44,78)+S(360,286,'一圈一圈的繞射環',Wh,16)},
 fam:t=>bx(30,60,190,150,'#1f4a3a','rx="14"')+bx(260,60,190,150,'#3d2d63','rx="14"')+dot(125,126,20,El)+S(125,180,'電子是粒子',Wh,19)+pk(280,150,122,26,28,t*5,Pu,4)+S(355,180,'電子是波',Wh,19)+S(125,92,'爸爸 J.J.',El,16)+S(355,92,'兒子 G.P.',Pu,16)+S(240,256,'兩個人都得了諾貝爾獎',Wh,18),
 slit:(t,u,n=900)=>{let g=bx(28,136,44,28,'#5d7687','rx="5"')+bx(160,40,8,92,'#9fb0ba')+bx(160,142,8,16,'#9fb0ba')+bx(160,168,8,92,'#9fb0ba')+S(50,190,'電子',El,15)+S(164,284,'兩道狹縫',Wh,15);const q=fr(t*1.2);g+=dot(76+80*q,150,4.5,El);g+=bx(262,30,196,232,'#0a1822',`stroke="${G}" rx="8"`)+spray(n,229,.544);return g+S(360,286,n<900?`打了 ${n} 顆電子`:'明暗條紋',Wh,16)},
 one:(t,u)=>D.slit(t,u,u>50?620:Math.min(620,Math.floor(u<3?u*4:12+(u-3)**2*16))),
 cloud:t=>{const f=(cx,n,p)=>{let g='';for(let i=0;i<n;i++){const s=i+Math.floor(t*3+rnd(i)*9)*37,a=rnd(s)*PI2,r=p?22+58*Math.sqrt(-Math.log(1-rnd(s+9)*.98))/2:46*-Math.log(1-rnd(s+9)*.93)/1.7,sq=p?Math.abs(Math.cos(a))**.5:1;g+=p?dot(cx+r*Math.sin(rnd(s+5)-.5),146-(a<Math.PI?1:-1)*r*Math.cos((rnd(s+5)-.5)*1.1),2,Pu,.8):dot(cx+r*Math.cos(a),146+r*Math.sin(a),2,El,.8)}return g+dot(cx,146,4,'#ffc62e')};return f(125,340)+f(355,340,1)+S(125,270,'球形的軌域',El,16)+S(355,270,'啞鈴形的軌域',Pu,16)+S(240,34,'點越密，電子越容易出現',Wh,17)},
 vs:t=>{const a=t*2;let g=`<circle cx="120" cy="146" r="66" fill="none" stroke="${G}" stroke-width="2"/>`+dot(120,146,9,'#ffc62e')+dot(120+66*Math.cos(a),146+66*Math.sin(a),8,El)+li(240,40,240,250,G,1);for(let i=0;i<380;i++){const s=i+Math.floor(t*3+rnd(i)*9)*37,q=rnd(s)*PI2,r=-Math.log(1-rnd(s+9)*.95)*28;g+=dot(360+r*Math.cos(q),146+r*Math.sin(q),2,El,.8)}return g+dot(360,146,5,'#ffc62e')+S(120,48,'軌道',Wh,22)+S(360,48,'軌域',Wh,22)+S(120,260,'沿著固定路線走',G,16)+S(360,260,'只知道出現的機率','#ff9db0',16)},
 mat:t=>{const c=(i,j)=>.25+.75*Math.abs(Math.sin(t*.8+i*1.7+j*2.3));let g='';for(let i=0;i<4;i++)for(let j=0;j<4;j++)g+=bx(58+j*36,72+i*36,30,30,B,`opacity="${c(i,j).toFixed(2)}" rx="4"`);g+=`<path d="M52 66H44V218H52M206 66H214V218H206" fill="none" stroke="${Wh}" stroke-width="4"/>`+S(240,152,'＝',Wh,30)+pk(270,180,142,48,42,t*4,Pu,4);return g+S(129,254,'矩陣力學',B,19)+S(360,254,'薛丁格方程式',Pu,19)+S(240,38,'寫法不同，答案一樣',Wh,18)},
 unc:t=>{const s=.5+.5*Math.sin(t*.9),w=10+58*s,W=10+58*(1-s),b=(cx,w,c)=>{let d='';for(let i=0;i<=80;i++){const x=-95+i*190/80;d+=(i?'L':'M')+(cx+x).toFixed(1)+' '+(210-Math.min(150,1500/w)*Math.exp(-((x/w)**2))).toFixed(1)}return`<path d="${d}" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="3.500"/>`};return b(125,w,El)+b(355,W,Pu)+li(25,210,225,210,Wh,2)+li(255,210,455,210,Wh,2)+S(125,240,'位置',El,20)+S(355,240,'動量',Pu,20)+S(125,40,s<.35?'很確定':s>.65?'很不確定':'　',Wh,17)+S(355,40,s>.65?'很確定':s<.35?'很不確定':'　',Wh,17)+S(240,282,'一邊越窄，另一邊就越寬',Wh,17)}};
const Pc='#ffe88a';
const L=scene('wave',{r:[1920,1965],ys:{dual:1923,lam:1924,ball:1925,ni:1927,film:1927,fam:1937,slit:1961,one:1964,cloud:1926,vs:1926,mat:1926,unc:1927},yl:{lam:'1924 德布羅意',ni:'1927 戴維森、革末',film:'1927 G.P. 湯木生',fam:'1937 諾貝爾獎',slit:'1961 約生',one:'後來的實驗',cloud:'1926 薛丁格',mat:'1925～1926',unc:'1927 海森堡'},seg:[[1920,1927,[N]],[1927,1965,[El]]],lab:[[1923,1922.5,'猜想',N],[1927,1935,'實驗證實',El]]},D);
L(1,'大膽的猜想',[
 {k:'dual',cast:[['德布羅意'],['小黑熊']],who:'德布羅意',t:'光是波，也是粒子。那麼反過來，電子這種粒子，會不會也是波？',b:h('粒子，也是波嗎？'),w:2},
 {k:'lam',who:'德布羅意',t:'一九二四年，我提出：粒子也有波長，等於普朗克常數除以動量。動量越大，波長越短。',b:who('德布羅意',['b','λ ＝ h ／ p'],['b','物質波概念']),w:2},
 {k:'ball',who:'小黑熊',t:'那棒球也是波嗎？'},
 {k:'ball#1',who:'德布羅意',t:'棒球的波長太短，完全量不出來。電子就不一樣，它的波長，和晶體中原子的間隔差不多。',w:1},
 {k:'ball#2',t:'如果電子真的是波，照到晶體，就應該會繞射。',w:1}]);
L(2,'實驗來作證',[
 {k:'ni',cast:[['戴維森','革末'],['小黑熊']],who:'戴維森',t:'一九二七年，我們把電子打在鎳晶體上。',b:who('戴維森、革末',['b','電子繞射實驗']),w:1},
 {k:'ni#1',who:'革末',t:'反彈的電子，在某個角度特別多。這正是繞射，算出來的波長，也和德布羅意的式子相符！',w:1},
 {k:'film',cast:[['戴維森','革末'],['小黑熊','G.P. 湯木生']],who:'G.P. 湯木生',t:'同一年，我讓電子穿過很薄的膜，也看到一圈一圈的繞射環。',b:who('G.P. 湯木生',['b','電子繞射實驗']),w:2},
 {k:'fam',t:'他的爸爸，就是發現電子的 J.J. 湯木生。爸爸證明電子是粒子，兒子證明電子是波。',w:1},
 {k:'slit',cast:[['約生'],['小黑熊']],who:'約生',t:'一九六一年，我讓電子通過狹縫，看到了電子的干涉條紋。',b:who('約生',['b','電子干涉實驗']),clr:1,w:2},
 {k:'one',t:'後來的實驗，更讓電子一顆一顆出發。每一顆，都只在屏幕上留下一個點。',w:3},
 {k:'one#1',who:'小黑熊',t:'累積得夠多，條紋就出現了！是粒子，也是波！',w:2}]);
L(3,'機率的世界',[
 {k:'cloud',cast:[['薛丁格'],['小黑熊','海森堡']],who:'薛丁格',t:'一九二六年，我寫出電子的波要遵守的方程式，算出原子裡一個一個的軌域。',b:who('薛丁格',['b','薛丁格方程式'],['r','軌域']),w:1},
 {k:'cloud#1',t:'這個波代表什麼？同一年，玻恩解釋：它告訴我們，電子在各個地方出現的機率。',b:pen('','物質波 ⇒ 機率波'),w:1},
 {k:'vs',who:'小黑熊',t:'所以「軌道」是一條路線，「軌域」是電子可能出現的範圍。',w:2},
 {k:'mat',who:'海森堡',t:'其實一九二五年，我和玻恩、約旦，就用矩陣建立了量子力學。兩套方法，後來證明是等價的。',b:who('海森堡',['b','量子力學']),w:1},
 {k:'unc',who:'海森堡',t:'一九二七年，我又提出測不準原理：位置越確定，動量就越不確定。',b:pen('b','測不準原理'),w:3},
 {k:'unc#1',who:'小黑熊',t:'是儀器不夠好嗎？'},
 {k:'unc#2',who:'海森堡',t:'不是。這是大自然本來就有的限制。',w:3}]);
}
{// 第 7 場　原子裡面有什麼？
const El='#7ff0b0',Pr='#ff7d6e',Nu='#a9bcc8',Au='#ffd34d',
 nuc=(x,y,L,r=9)=>L.map((c,i)=>{const a=i*2.4,q=i?r*.86*Math.sqrt(i):0;return dot(x+q*Math.cos(a),y+q*Math.sin(a),r,c?Pr:Nu)}).join('');
const D={
 ball:t=>[[90,24,'氫','#9db8ff'],[210,40,'氧','#ff9a7a'],[350,54,'金',Au]].map(([x,r,n,c])=>dot(x,140,r,c)+dot(x-r*.35,140-r*.35,r*.22,'#fff',.6)+S(x,232,n,Wh,20)).join('')+S(240,50,'不同的元素，是不同的原子',Wh,17)+S(240,280,'不能再切割？',N,18),
 tube:(t,u)=>{const on=u>3,k=on?sm1((u-3)/1.2):0,D=(i)=>i<=.42?0:(i-.42)**2*150*k;let g=`<path d="M40 112H150Q170 112 180 96L230 90H400Q446 90 446 150Q446 210 400 210H230L180 204Q170 188 150 188H40z" fill="#17384a" stroke="${G}" stroke-width="2.500"/>`+bx(54,128,8,44,'#9fb0ba')+bx(200,104,120,7,on?'#d8372b':'#5d7687')+bx(200,190,120,7,on?'#3f78b5':'#5d7687')+(on?S(260,84,'＋',Pr,20)+S(260,222,'－',B,20):'');let d='';for(let i=0;i<=40;i++){const s=i/40;d+=(i?'L':'M')+(64+376*s).toFixed(1)+' '+(150-D(s)).toFixed(1)}g+=`<path d="${d}" fill="none" stroke="${El}" stroke-width="4" opacity=".45"/>`;for(let i=0;i<9;i++){const s=fr(t*.45+i/9);g+=dot(64+376*s,150-D(s),4,El)}return g+dot(440,150-D(1),7,'#fff')+S(110,50,'陰極射線',El,18)+S(260,262,on?'偏向正極板：帶負電':'沒有加電場：直直前進',Wh,18)},
 pud:t=>{let g=dot(240,142,96,'#ff7d6e',.32)+`<circle cx="240" cy="142" r="96" fill="none" stroke="${Pr}" stroke-width="2.500"/>`;for(let i=0;i<9;i++){const a=i*2.4,r=26*Math.sqrt(i);g+=dot(240+r*Math.cos(a)+2*Math.sin(t*3+i),142+r*Math.sin(a)+2*Math.cos(t*3.4+i),8,El)+S(240+r*Math.cos(a)+2*Math.sin(t*3+i),147+r*Math.sin(a)+2*Math.cos(t*3.4+i),'－','#17303f',13)}return g+S(392,110,'均勻的正電',Pr,17)+S(82,150,'電子',El,17)+S(240,276,'正電和負電剛好抵消',Wh,17)},
 oil:t=>{let g=bx(90,50,300,10,Pr)+bx(90,240,300,10,B)+S(66,62,'＋',Pr,22)+S(66,252,'－',B,22);for(const [x,s,v] of[[150,1,18],[335,3,-14]])g+=dot(x,66+(((s*50+t*v)%170)+170)%170,6,Au,.55);g+=dot(240,148+2*Math.sin(t*2),13,Au)+aw(240,130,240,84,Pr,4)+aw(240,166,240,212,'#d9a6ff',4);return g+S(254,104,'電力',Pr,17,'start')+S(254,204,'重力','#d9a6ff',17,'start')+S(240,282,'帶電油滴，停在空中',Wh,17)},
 e:(t,u)=>{let g=li(60,240,440,240,Wh,2);const v=[2,1,4,3,1,2,5];v.forEach((n,i)=>{if(u<i*.45)return;for(let k=0;k<n;k++)g+=bx(74+i*52,240-(k+1)*36+3,38,31,Au,'rx="4"')});for(let k=1;k<=5;k++)g+=li(60,240-k*36,440,240-k*36,G,1,'stroke-dasharray="3 5"')+S(52,246-k*36,k+'e',Au,15,'end');return g+S(250,36,'每顆油滴的電量，都是 e 的整數倍',Wh,17)+S(250,272,'一顆一顆不同的油滴',G,15)},
 gold:(t,u)=>{let g=bx(20,128,58,44,'#5d7687','rx="6"')+S(49,196,'α 粒子源',Wh,14)+bx(236,40,10,220,Au)+S(241,284,'金箔',Au,16);const P=[[0,0],[1,-4],[2,3],[3,-22],[4,0],[5,40],[6,-2],[7,1],[8,0],[9,'b']];for(const [i,a] of P){const s=fr(t*.35+i*.1),y=150+(i-4.5)*2.4;let x,Y;if(s<.5){x=80+s*2*160;Y=y}else{const d=(s-.5)*2*200,A=(a==='b'?152:a)*Math.PI/180;x=240+d*Math.cos(A);Y=y-d*Math.sin(A)}g+=(a==='b'&&s>.5?dot(x,Y,9,'#fff',.35):'')+dot(x,Y,5,a==='b'?'#ff5a4a':N)}return g+S(370,60,'大多數直直穿過',Wh,16)+S(130,46,'極少數被彈回來！',Pr,17)},
 nuc:t=>{let g=`<circle cx="240" cy="150" r="122" fill="none" stroke="${G}" stroke-width="1.500" stroke-dasharray="5 6"/>`+dot(240,150,9,Au);[-92,-60,-30,30,62,94].forEach(y=>{const q=fr(t*.5+y*.01);g+=li(70,150+y,410,150+y,N,1.2,'opacity=".35"')+dot(70+340*q,150+y,4,N)});const q=fr(t*.45),s=q<.5?q*2:2-q*2;g+=dot(70+152*s,150-(q>.5?(1-s)*40:0),5,'#ff5a4a');return g+S(240,186,'原子核',Au,17)+S(395,40,'原子裡幾乎是空的',Wh,16)+S(240,294,'核其實還要小得多，這裡放大了',G,14)},
 orb:t=>{let g=dot(240,150,13,Au)+S(240,156,'＋','#17303f',17);[[110,40,20,1.4],[110,40,-40,1.1],[110,40,80,.9]].forEach(([a,b,r,w],i)=>{const q=t*w+i*2,R=r*Math.PI/180,x=a*Math.cos(q),y=b*Math.sin(q);g+=`<ellipse cx="240" cy="150" rx="${a}" ry="${b}" fill="none" stroke="${G}" stroke-width="1.500" transform="rotate(${r} 240 150)"/>`+dot(240+x*Math.cos(R)-y*Math.sin(R),150+x*Math.sin(R)+y*Math.cos(R),7,El)});return g+S(400,60,'像行星繞太陽',Wh,17)+S(74,240,'電子',El,17)},
 fall:t=>{const q=fr(t/5),R=112*Math.sqrt(1-Math.min(.99,q)),f=n=>{let d='';for(let i=0;i<=200;i++){const s=i/200*q,r=112*Math.sqrt(1-Math.min(.99,s)),a=s*34+s*s*26;d+=(i?'L':'M')+(240+r*Math.cos(a)).toFixed(1)+' '+(150+r*Math.sin(a)).toFixed(1)}return d},a=q*34+q*q*26,x=240+R*Math.cos(a),y=150+R*Math.sin(a);return`<path d="${f()}" fill="none" stroke="${G}" stroke-width="1.500"/>`+dot(240,150,13,Au)+dot(x,y,7,El)+[1,2,3].map(i=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(i*9+fr(t*2)*9).toFixed(1)}" fill="none" stroke="#fff6a8" stroke-width="1.500" opacity="${(.7-i*.18).toFixed(2)}"/>`).join('')+S(84,46,'一直放出電磁波','#fff6a8',16)+S(394,46,'越繞越裡面',Wh,16)+S(240,292,'照古典物理，原子會塌掉',Pr,17)},
 bohr:t=>{const R=[0,34,68,112],c=fr(t/6),dn=c<.5,q=dn?c*2:c*2-1,j=sm1((q-.45)/.12),r=dn?R[3]+(R[2]-R[3])*j:R[2]+(R[3]-R[2])*j,a=t*1.3,X=200;let g=[1,2,3].map(n=>`<circle cx="${X}" cy="150" r="${R[n]}" fill="none" stroke="${G}" stroke-width="2"/>`+S(X,150-R[n]-4,'n＝'+n,G,14)).join('')+dot(X,150,10,Au)+dot(X+r*Math.cos(a),150+r*Math.sin(a),8,El);const w=(x0,x1,s)=>{const x=x0+(x1-x0)*s;return sine(x,56,150,9,t*14,'#ff5a4a',3,3)};if(dn&&q>.5)g+=w(320,410,(q-.5)*2);if(!dn&&q<.48)g+=w(410,320,q/.48);return g+S(396,104,dn?'往內跳':'往外跳',Wh,18)+S(396,204,dn?'放出光子':'吸收光子','#ff9a8a',18)},
 n14:t=>{const c=fr(t/5),h=c>.42;let g='';if(!h){g+=nuc(70+c/.42*140,150,[1,0,1,0],9)}g+=nuc(250,150,h?[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0]:[1,0,1,0,1,0,1,0,1,0,1,0,1,0],10);if(h){const s=(c-.42)/.58;g+=dot(290+150*s,150-70*s,10,Pr)+S(290+140*s,124-66*s,'＋',Pr,17)}return g+S(100,206,'α 粒子',N,17)+S(250,226,h?'變成氧原子核':'氮原子核',Wh,17)+S(400,226,h?'飛出質子！':'　',Pr,18)+S(240,282,'紅色是質子，灰色是中子（中子當時還不知道）',G,14)},
 he:t=>S(120,50,'氫原子核',Wh,18)+nuc(120,120,[1],16)+S(360,50,'氦原子核',Wh,18)+nuc(360,120,[1,1],16)+dot(345,152,16,'none')+`<circle cx="346" cy="98" r="15" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="374" cy="146" r="15" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="4 4"/>`+S(346,104,'？',Wh,16)+S(374,152,'？',Wh,16)+S(120,204,'電荷 1　質量 1',Wh,17)+S(360,204,'電荷 2　質量 4',Wh,17)+S(240,268,'多出來的質量，是誰的？',N,19),
 be:t=>{const c=fr(t/5),h=c>.36;let g='';if(!h)g+=nuc(50+c/.36*110,150,[1,0,1,0],8);g+=nuc(196,150,h?[1,0,1,0,1,0,1,0,1,0,1,0]:[1,0,1,0,1,0,1,0,0],9);g+=bx(312,84,12,132,'#7a5a12');if(h){const s=(c-.36)/.64;if(s<.45)g+=dot(230+78*s/.45,150,10,Nu);else g+=dot(326+120*(s-.45)/.55,150,10,Pr)}return g+S(76,206,'α 粒子',N,16)+S(196,206,h?'碳原子核':'鈹原子核',Wh,16)+S(262,118,'中子',Nu,16)+S(318,70,'石蠟','#e0b060',16)+S(396,118,'質子',Pr,16)+S(240,272,'不帶電，質量和質子差不多',Wh,18)},
 quark:t=>{const q=(cx,a,n,sub)=>{const c={u:'#ff8f7d',d:'#6cc4ff'};let g=`<circle cx="${cx}" cy="138" r="74" fill="#1c3444" stroke="${G}" stroke-width="2.500"/>`;const P=a.map((k,i)=>{const w=i*PI2/3-Math.PI/2;return[cx+36*Math.cos(w)+3*Math.sin(t*5+i*2),138+36*Math.sin(w)+3*Math.cos(t*4+i*3),k]});P.forEach((p,i)=>{const r=P[(i+1)%3];g+=li(p[0],p[1],r[0],r[1],'#ffe88a',2.500,'opacity=".6"')});P.forEach(p=>g+=dot(p[0],p[1],18,c[p[2]])+S(p[0],p[1]+6,p[2],'#17303f',19));return g+S(cx,44,n,Wh,19)+S(cx,240,sub,Wh,16)};return q(125,['u','u','d'],'質子','⅔＋⅔－⅓ ＝ 1')+q(355,['d','u','d'],'中子','⅔－⅓－⅓ ＝ 0')+S(240,282,'u 帶 ⅔ e，d 帶 −⅓ e',G,16)},
 zoom:(t,u)=>{const n=u>50?4:Math.min(4,1+Math.floor(u/1.2));return[[62,40,'原子','1897 前',B],[182,34,'原子核','1911',Au],[302,28,'質子、中子','1919、1932',Pr],[422,22,'夸克','1964','#d9a6ff']].slice(0,n).map(([x,r,a,b,c],i)=>(i?aw(x-(i===3?64:i===2?64:62),140,x-r-6,140,Wh,3):'')+dot(x,140,r,c,.85)+S(x,212,a,Wh,18)+S(x,238,b,G,14)).join('')+S(240,56,'一層一層往裡面看',Wh,19)}};
const L=scene('atom',{r:[1890,1970],ys:{ball:1890,tube:1897,pud:1904,oil:1910,e:1913,gold:1911,nuc:1911,orb:1911,fall:1912,bohr:1913,n14:1919,he:1920,be:1932,quark:1964,zoom:1968},yl:{ball:'十九世紀初 道耳吞',tube:'1897 J.J. 湯木生',pud:'J.J. 湯木生',oil:'1910～1917 密立坎',e:'1910～1917 密立坎',gold:'1911 拉塞福',nuc:'1911 拉塞福',bohr:'1913 波耳',n14:'1919 拉塞福',be:'1932 查兌克',quark:'1964 蓋爾曼'},seg:[[1890,1911,[El]],[1911,1932,[Au]],[1932,1970,[Pr]]],lab:[[1897,1897,'電子',El],[1911,1914,'原子核',Au],[1932,1934,'質子、中子',Pr],[1964,1963,'夸克','#d9a6ff']]},D);
L(1,'切不開的小球？',[
 {k:'ball',cast:[['道耳吞'],['小黑熊']],who:'道耳吞',t:'十九世紀初，我提出原子說：物質由原子組成，原子不能再切割。',b:who('道耳吞',['b','原子論']),w:1},
 {k:'ball#1',who:'小黑熊',t:'真的切不開嗎？裡面會不會還有東西？'},
 {k:'tube',cast:[['道耳吞'],['小黑熊','J.J. 湯木生']],who:'J.J. 湯木生',t:'一八九七年，我研究陰極射線，發現它會被電場偏轉，是帶負電的粒子。這就是電子！',b:who('J.J. 湯木生',['b','發現電子'],['b','找出荷質比']),w:1},
 {k:'pud',who:'J.J. 湯木生',t:'原子裡有負電，也一定有正電。我猜正電均勻分布，電子散在其中。',w:1},
 {k:'oil',cast:[['密立坎'],['小黑熊','J.J. 湯木生']],who:'密立坎',t:'一顆電子帶多少電？我讓帶電的小油滴，在電場裡停住，就能算出它的電量。',b:who('密立坎',['b','油滴實驗'],['b','測出基本電荷量'],['r','e ＝ 1.6×10⁻¹⁹ C']),clr:1,w:2},
 {k:'e',who:'密立坎',t:'我發現，每顆油滴的電量，都是同一個最小電量的整數倍。電荷是一份一份的。',b:pen('','電荷量子化'),w:2},
 {k:'e#1',t:'有了荷質比，再有電量，就能算出電子的質量了。',w:1}]);
L(2,'又小又重的核',[
 {k:'gold',cast:[['拉塞福'],['小黑熊','J.J. 湯木生']],who:'拉塞福',t:'我們用 α 粒子撞擊很薄的金箔。大多數直直穿過，卻有極少數，被大角度彈了回來！',v:'我們用阿法粒子撞擊很薄的金箔。大多數直直穿過，卻有極少數，被大角度彈了回來！',b:who('拉塞福',['b','α 粒子散射實驗'],['r','提出行星模型']),w:2},
 {k:'gold#1',who:'小黑熊',t:'如果正電是均勻散開的，應該彈不回來吧？'},
 {k:'nuc',who:'拉塞福',t:'沒錯。所以一九一一年我提出：正電和大部分的質量，集中在中心很小的地方，也就是原子核。',w:2},
 {k:'orb',who:'拉塞福',t:'電子在核的外面，就像行星繞著太陽。',w:1},
 {k:'fall',cast:[['拉塞福'],['小黑熊','波耳']],who:'波耳',t:'可是有個大問題：照古典理論，繞圈的電子會一直放出電磁波，最後掉進原子核。',w:3},
 {k:'bohr',who:'波耳',t:'一九一三年，我假設：電子只能在特定的軌道上，在上面不會放出能量；跳軌道時，才放出或吸收光子。',b:who('波耳',['b','氫原子模型']),w:4},
 {k:'bohr#1',t:'最裡面的 n＝1，叫做基態；n＝2 是第一激發態。',v:'最裡面的 N 等於一，叫做基態；N 等於二，是第一激發態。',b:pen('','n＝1 基態，n＝2 第一激發態'),w:2}]);
L(3,'核裡面還有什麼',[
 {k:'n14',cast:[['拉塞福'],['小黑熊','查兌克']],who:'拉塞福',t:'一九一九年，我用 α 粒子撞擊氮原子，撞出了質子。',v:'一九一九年，我用阿法粒子撞擊氮原子，撞出了質子。',b:who('拉塞福',['b','α 粒子撞擊氮原子'],['r','發現質子']),w:4},
 {k:'he',who:'小黑熊',t:'可是好奇怪，氦的電荷是氫的兩倍，質量卻是四倍。多的是誰？',w:1},
 {k:'be',who:'查兌克',t:'一九三二年，我找到答案了！用 α 粒子撞擊鈹，會放出不帶電的粒子，質量和質子差不多。這就是中子。',v:'一九三二年，我找到答案了！用阿法粒子撞擊鈹，會放出不帶電的粒子，質量和質子差不多。這就是中子。',b:who('查兌克',['b','α 粒子撞擊鈹原子'],['r','發現中子']),w:3},
 {k:'quark',cast:[['拉塞福'],['小黑熊','蓋爾曼']],who:'蓋爾曼',t:'一九六四年，我提出：質子和中子，是由更小的夸克組成的。質子是 u、u、d，中子是 u、d、d。',v:'一九六四年，我提出：質子和中子，是由更小的夸克組成的。質子是 U U D，中子是 U D D。',b:who('蓋爾曼',['b','提出「夸克」理論']),clr:1,w:2},
 {k:'quark#1',t:'u 夸克帶正三分之二，d 夸克帶負三分之一。加起來，質子剛好是一，中子剛好是零。',v:'U 夸克帶正三分之二，D 夸克帶負三分之一。加起來，質子剛好是一，中子剛好是零。',b:pen('','質子 uud，中子 udd'),w:1},
 {k:'zoom',who:'小黑熊',t:'切不開的小球，竟然有這麼多層！',w:4},
 {k:'zoom#1',t:'每一次以為到底了，都有人再問一次「裡面還有什麼」。這就是科學。',w:3}]);
}

guide({code:'history',book:'../index.html',secs:{"sky":{"no":1,"t":"誰在宇宙的中心？","p":"高中科學史"},"light":{"no":2,"t":"光是波，還是粒子？","p":"高中科學史"},"em":{"no":3,"t":"電和磁是一家人嗎？","p":"高中科學史"},"heat":{"no":4,"t":"熱到底是什麼？","p":"高中科學史"},"black":{"no":5,"t":"1900 年的裂縫","p":"高中科學史"},"wave":{"no":6,"t":"電子也是波？","p":"高中科學史"},"atom":{"no":7,"t":"原子裡面有什麼？","p":"高中科學史"}},lessons:LS});
