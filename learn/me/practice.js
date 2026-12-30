// 由 build/pick.py 從題庫大全產生，不要手改
const PRACTICE={
"講-250": {
"kind": "single",
"q": "<p>某次測量的 A 類不確定度，計算結果為 0.02304 s。依規定以無條件進位法保留 2 位有效數字，但第 3 位為 0 時捨去，則不確定度應記為多少 s？</p>",
"op": [
"0.02",
"0.023",
"0.02304",
"0.024",
"0.03"
],
"a": "B",
"sol": "<p>0.02304 的前 2 位有效數字為 2、3，第 3 位為 0，依規定捨去，故記為 0.023 s。若第 3 位不是 0，才進位為 0.024 s。</p>"
},
"講-2167": {
"kind": "single",
"q": "<p>下列測量結果的寫法，何者符合「不確定度保留 2 位有效數字，且最佳估計值的末位與不確定度一致」的規定？</p>",
"op": [
"(3.52±0.146) m",
"(3.5±0.15) m",
"(3.52±0.15) m",
"(3.520±0.15) m",
"(3.52±0.2) m"
],
"a": "C",
"sol": "<p>不確定度 0.15 為 2 位有效數字，末位在小數點後第 2 位，最佳估計值也要到小數點後第 2 位。</p>"
},
"講-2165": {
"kind": "single",
"q": "<p>用最小刻度為 0.1 mg 的電子秤測量藥品的質量多次，計算機顯示平均值為 12.345678 g，組合不確定度為 0.4213 mg。測量結果的正確寫法為何？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"(12.3±0.4) g",
"(12.35±0.42) g",
"(12.34568±0.00042) g",
"(12.34568±0.00043) g",
"(12.345678±0.000421) g"
],
"a": "D",
"sol": "<p>0.4213 mg＝0.0004213 g，無條件進位取 0.00043 g；平均值四捨五入到小數點後第 5 位，為 12.34568 g。</p>"
},
"講-245": {
"kind": "single",
"q": "<p>小華用同一把尺測量書桌的高度 9 次，平均值為 75.364 cm，標準差為 0.4134 cm。若僅考慮 A 類評估，測量的不確定度為多少 cm？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"0.046",
"0.13",
"0.14",
"0.41",
"0.42"
],
"a": "C",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow></msub><mo>=</mo><mfrac><mrow><mi>s</mi></mrow><mrow><msqrt><mrow><mi>n</mi></mrow></msqrt></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>0.4134</mn></mrow><mrow><msqrt><mrow><mn>9</mn></mrow></msqrt></mrow></mfrac><mo>=</mo><mn>0.1378</mn></math></span>（cm），無條件進位取 0.14 cm。</p>"
},
"講-2154": {
"kind": "single",
"q": "<p>測量同一枝筆的長度 100 次，標準差為 0.40 mm。若改成測量 400 次，標準差大致不變，A 類不確定度變為原來的幾倍？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math></span>",
"1",
"2",
"4"
],
"a": "B",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow></msub><mo>=</mo><mfrac><mrow><mi>s</mi></mrow><mrow><msqrt><mrow><mi>n</mi></mrow></msqrt></mrow></mfrac></math></span>，<span class=\"mt\"><math displaystyle=\"true\"><mi>n</mi></math></span> 變為 4 倍，<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow></msub></math></span> 變為 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math></span> 倍。</p>"
},
"講-249": {
"kind": "single",
"q": "<p>測量單擺的擺長 4 次，數據為 82.1、82.5、82.3、82.7 cm，平均值為 82.400 cm，標準差為 0.2582 cm。若僅考慮 A 類評估，測量結果應表示為何？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"(82.4±0.3) cm",
"(82.40±0.12) cm",
"(82.40±0.13) cm",
"(82.4±0.13) cm",
"(82.40±0.26) cm"
],
"a": "C",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>0.2582</mn></mrow><mrow><msqrt><mrow><mn>4</mn></mrow></msqrt></mrow></mfrac><mo>=</mo><mn>0.1291</mn></math></span>（cm），無條件進位取 0.13 cm。</p><p>平均值保留到小數點後第 2 位，測量結果為 (82.40±0.13) cm。</p>"
},
"講-2156": {
"kind": "single",
"q": "<p>數位溫度計的最小刻度為 0.2°C，測量水溫一次，顯示 25.4°C。僅考慮 B 類評估，水溫應記為何？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"(25.4±0.2)°C",
"(25.40±0.10)°C",
"(25.400±0.057)°C",
"(25.400±0.058)°C",
"(25.4±0.058)°C"
],
"a": "D",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>B</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>0.2</mn></mrow><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></mfrac><mo>=</mo><mn>0.0577</mn><mo>…</mo></math></span>，無條件進位為 0.058°C，最佳估計值補零到相同的位數。</p>"
},
"講-2157": {
"kind": "single",
"q": "<p>同學以某儀器測量一次，依 B 類評估將結果寫成 (12.50±0.29) cm。這個儀器的最小刻度是多少？</p>",
"op": [
"0.1 mm",
"0.5 mm",
"1 mm",
"0.5 cm",
"1 cm"
],
"a": "E",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>B</mi></mrow></msub><mo>=</mo><mfrac><mrow><mtext>最</mtext><mtext>小</mtext><mtext>刻</mtext><mtext>度</mtext></mrow><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></mfrac></math></span>，最小刻度 <span class=\"mt\"><math displaystyle=\"true\"><mo>=</mo><mn>0.29</mn><mo>×</mo><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt><mo>≈</mo><mn>1.0</mn></math></span>（cm）。</p>"
},
"講-258": {
"kind": "multi",
"q": "<p>關於測量的 B 類不確定度，下列敘述哪些正確？</p>",
"op": [
"只測量一次也可以評估",
"儀器的最小刻度愈小，B 類不確定度愈小",
"增加測量次數可以降低 B 類不確定度",
"可以直接引用儀器校正證書提供的不確定度",
"不確定度的數值恆為正"
],
"a": "ABDE",
"sol": "<p>B 類評估依據儀器規格、校正證書等資料，不需要多次測量。(C)×：增加次數降低的是 A 類不確定度。</p>"
},
"講-260": {
"kind": "single",
"q": "<p>某測量的 A 類不確定度為 0.30 cm，B 類不確定度為 0.40 cm，則組合不確定度為多少 cm？</p>",
"op": [
"0.12",
"0.35",
"0.50",
"0.70",
"1.0"
],
"a": "C",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><mi>u</mi><mo>=</mo><msqrt><mrow><msubsup><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow><mrow><mn>2</mn></mrow></msubsup><mo>+</mo><msubsup><mrow><mi>u</mi></mrow><mrow><mi>B</mi></mrow><mrow><mn>2</mn></mrow></msubsup></mrow></msqrt><mo>=</mo><msqrt><mrow><msup><mrow><mn>0.30</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>0.40</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mo>=</mo><mn>0.50</mn></math></span>（cm）。</p>"
},
"講-262": {
"kind": "single",
"q": "<p>用最小刻度為 0.01 s 的碼表測量滑車的運動時間 4 次，平均值為 12.345 s，標準差為 0.0080 s。測量結果應表示為何？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"(12.345±0.005) s",
"(12.3450±0.0049) s",
"(12.3450±0.0050) s",
"(12.3450±0.0069) s",
"(12.35±0.01) s"
],
"a": "C",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>0.0080</mn></mrow><mrow><msqrt><mrow><mn>4</mn></mrow></msqrt></mrow></mfrac><mo>=</mo><mn>0.0040</mn></math></span>（s），<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>B</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>0.01</mn></mrow><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></mfrac></math></span>，取 0.0029 s。</p><p><span class=\"mt\"><math displaystyle=\"true\"><mi>u</mi><mo>=</mo><msqrt><mrow><msup><mrow><mn>0.0040</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>0.0029</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mo>=</mo><mn>0.00494</mn><mo>…</mo></math></span>，無條件進位取 0.0050 s，測量結果為 (12.3450±0.0050) s。</p>"
},
"講-2166": {
"kind": "multi",
"q": "<p>測量金飾的質量 5 次，標準差為 <span class=\"mt\"><math displaystyle=\"true\"><mi>s</mi></math></span>，電子秤的最小刻度為 <span class=\"mt\"><math displaystyle=\"true\"><mi>d</mi></math></span>。關於不確定度，下列敘述哪些正確？</p>",
"op": [
"A 類不確定度為 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi>s</mi></mrow><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></mfrac></math></span>",
"B 類不確定度為 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi>d</mi></mrow><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></mfrac></math></span>",
"組合不確定度為 A 類與 B 類的平方和再開根號",
"組合不確定度為 A 類與 B 類直接相加",
"若 5 次讀數都相同，組合不確定度為零"
],
"a": "ABC",
"sol": "<p>(D)×：<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>C</mi></mrow></msub><mo>=</mo><msqrt><mrow><msubsup><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow><mrow><mn>2</mn></mrow></msubsup><mo>+</mo><msubsup><mrow><mi>u</mi></mrow><mrow><mi>B</mi></mrow><mrow><mn>2</mn></mrow></msubsup></mrow></msqrt></math></span>。(E)×：讀數都相同時只有 A 類不確定度為零，仍有 B 類不確定度。</p>"
},
"講-2160": {
"kind": "single",
"q": "<p>分別測量甲、乙兩物體的質量，不確定度分別為 0.30 g 與 0.40 g。兩物體質量和的不確定度 <span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>1</mn></mrow></msub></math></span> 與質量差的不確定度 <span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>2</mn></mrow></msub></math></span> 各為多少 g？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>1</mn></mrow></msub></math></span>＝0.70、<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>2</mn></mrow></msub></math></span>＝0.10",
"<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>1</mn></mrow></msub></math></span>＝0.50、<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>2</mn></mrow></msub></math></span>＝0.50",
"<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>1</mn></mrow></msub></math></span>＝0.70、<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>2</mn></mrow></msub></math></span>＝0.70",
"<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>1</mn></mrow></msub></math></span>＝0.50、<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>2</mn></mrow></msub></math></span>＝0.10",
"<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>1</mn></mrow></msub></math></span>＝0.12、<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mn>2</mn></mrow></msub></math></span>＝0.12"
],
"a": "B",
"sol": "<p>相加與相減的不確定度算法相同：<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><msup><mrow><mn>0.30</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>0.40</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mo>=</mo><mn>0.50</mn></math></span>（g）。</p>"
},
"講-2159": {
"kind": "single",
"q": "<p>用最小刻度為 0.01 g 的電子秤分別測量兩枚戒指，得 5.24 g 與 3.18 g，多次測量的讀數都相同。兩枚戒指總質量的測量結果應表示為何？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"(8.42±0.01) g",
"(8.4200±0.0029) g",
"(8.4200±0.0041) g",
"(8.420±0.041) g",
"(8.4200±0.0058) g"
],
"a": "C",
"sol": "<p>每次 <span class=\"mt\"><math displaystyle=\"true\"><mi>u</mi><mo>=</mo><mfrac><mrow><mn>0.01</mn></mrow><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></mfrac></math></span>，取 0.0029 g；總質量的不確定度 <span class=\"mt\"><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><msup><mrow><mn>0.0029</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>0.0029</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mo>=</mo><mn>0.00410</mn><mo>…</mo></math></span>，第 3 位為 0 捨去，取 0.0041 g。</p>"
},
"講-271": {
"kind": "multi",
"q": "<p>用最小刻度為 0.1 cm 的捲尺測量長桌。方法一：分成兩段測量，得 80.2 cm 與 60.5 cm，再相加；方法二：一次量完，得 140.7 cm。每次測量重複多次的讀數都相同，下列敘述哪些正確？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"兩種方法的測量品質相同",
"每一段測量的不確定度為 0.029 cm",
"方法一總長度的不確定度為 0.041 cm",
"方法一的結果為 (140.700±0.041) cm",
"方法二的結果為 (140.700±0.029) cm"
],
"a": "BCDE",
"sol": "<p>讀數都相同，<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow></msub><mo>=</mo><mn>0</mn></math></span>，每次測量 <span class=\"mt\"><math displaystyle=\"true\"><mi>u</mi><mo>=</mo><msub><mrow><mi>u</mi></mrow><mrow><mi>B</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>0.1</mn></mrow><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></mfrac></math></span>，取 0.029 cm。</p><p>方法一：<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><msup><mrow><mn>0.029</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>0.029</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mo>=</mo><mn>0.04101</mn><mo>…</mo></math></span>，取 0.041 cm。(A)×：方法二的不確定度較小，品質較好。</p>"
},
"講-2164": {
"kind": "single",
"q": "<p>測量長方形的長與寬以求得面積。已知長的相對不確定度為 3.0%，寬的相對不確定度為 4.0%，則面積的相對不確定度為多少？</p>",
"op": [
"1.0%",
"3.5%",
"5.0%",
"7.0%",
"12%"
],
"a": "C",
"sol": "<p>相乘後的相對不確定度 <span class=\"mt\"><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><msup><mrow><mn>3.0</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>4.0</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mtext>％</mtext><mo>=</mo><mn>5.0</mn><mtext>％</mtext></math></span>。</p>"
},
"講-2162": {
"kind": "single",
"q": "<p>測得長方形紙片的寬為 (10.00±0.10) cm、長為 (20.00±0.20) cm。由 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><msub><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow></msub></mrow><mrow><mi>A</mi></mrow></mfrac><mo>=</mo><msqrt><mrow><mo>(</mo><mfrac><mrow><msub><mrow><mi>u</mi></mrow><mrow><mi>x</mi></mrow></msub></mrow><mrow><mi>x</mi></mrow></mfrac><msup><mrow><mo>)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mo>(</mo><mfrac><mrow><msub><mrow><mi>u</mi></mrow><mrow><mi>y</mi></mrow></msub></mrow><mrow><mi>y</mi></mrow></mfrac><msup><mrow><mo>)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt></math></span>，面積的測量結果應表示為何？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"(200.0±0.3) cm²",
"(200.0±2.0) cm²",
"(200.0±2.8) cm²",
"(200.0±2.9) cm²",
"(200.0±4.0) cm²"
],
"a": "D",
"sol": "<p>兩者的相對不確定度都是 0.010，<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>A</mi></mrow></msub><mo>=</mo><mn>200</mn><mo>×</mo><msqrt><mrow><msup><mrow><mn>0.010</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>0.010</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mo>=</mo><mn>2.83</mn></math></span>（cm²），進位取 2.9 cm²。</p>"
},
"講-2163": {
"kind": "single",
"q": "<p>滑車等速行駛，測得位移為 (60.0±1.2) cm、時間為 (5.00±0.05) s。由 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><msub><mrow><mi>u</mi></mrow><mrow><mi>v</mi></mrow></msub></mrow><mrow><mi>v</mi></mrow></mfrac><mo>=</mo><msqrt><mrow><mo>(</mo><mfrac><mrow><msub><mrow><mi>u</mi></mrow><mrow><mi>x</mi></mrow></msub></mrow><mrow><mi>x</mi></mrow></mfrac><msup><mrow><mo>)</mo></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mo>(</mo><mfrac><mrow><msub><mrow><mi>u</mi></mrow><mrow><mi>t</mi></mrow></msub></mrow><mrow><mi>t</mi></mrow></mfrac><msup><mrow><mo>)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt></math></span>，滑車的速率應表示為何？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"(12.0±1.3) cm/s",
"(12.00±0.24) cm/s",
"(12.00±0.26) cm/s",
"(12.00±0.27) cm/s",
"(12.00±0.36) cm/s"
],
"a": "D",
"sol": "<p>相對不確定度分別為 0.020 與 0.010，<span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>v</mi></mrow></msub><mo>=</mo><mn>12.0</mn><mo>×</mo><msqrt><mrow><msup><mrow><mn>0.020</mn></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><msup><mrow><mn>0.010</mn></mrow><mrow><mn>2</mn></mrow></msup></mrow></msqrt><mo>=</mo><mn>0.268</mn><mo>…</mo></math></span>，進位取 0.27 cm/s。</p>"
},
"科-049": {
"kind": "single",
"q": "<p>下列哪一項不是國際基本單位系統？<br></p>",
"op": [
"溫度－克耳文",
"電量－庫侖",
"發光強度－燭光",
"物質數量－莫耳　<br>",
"電流－安培"
],
"a": "B",
"sol": "電量是導出量，單位庫侖＝安培×秒。和電有關的基本量是電流，單位是安培。其他選項都是 SI 的基本量和基本單位。"
},
"講-2174": {
"kind": "multi",
"q": "<p>關於物理量的因次，下列敘述哪些正確？</p>",
"op": [
"因次不同的物理量不能相加減",
"因次相同的物理量，意義不一定相同",
"因次正確的公式一定正確",
"等式兩邊的因次必須相同",
"因次不同的物理量不能相乘除"
],
"a": "ABD",
"sol": "<p>(C)×：因次無法檢查沒有因次的係數，例如 <span class=\"mt\"><math displaystyle=\"true\"><mi>K</mi><mo>=</mo><mi>m</mi><msup><mrow><mi>v</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span> 的因次正確，但係數錯誤。(E)×：例如位移除以時間得到速度。</p>"
},
"講-277": {
"kind": "single",
"q": "<p>下列哪一個物理量的因次與動量相同？（動量＝質量×速度，衝量＝力×時間，力矩＝力×距離，功率＝功÷時間）</p>",
"op": [
"力",
"衝量",
"力矩",
"功率",
"加速度"
],
"a": "B",
"sol": "<p>動量的因次為 <span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">L</mi><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup></math></span>。衝量＝力×時間，因次為 <span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">L</mi><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup></math></span>，與動量相同。</p>"
},
"講-274": {
"kind": "single",
"q": "<p>以 M、L、T 分別表示質量、長度、時間的因次，則功率的因次為何？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">L</mi><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>3</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>"
],
"a": "D",
"sol": "<p>功率＝功÷時間，單位為 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">kg</mi><mo>⋅</mo><mi mathvariant=\"normal\">m</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mo>/</mo><mi mathvariant=\"normal\">s</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span> 再除以 s，因次為 <span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>3</mn></mrow></msup></math></span>。</p>"
},
"講-279": {
"kind": "single",
"q": "<p>由萬有引力定律 <span class=\"mt\"><math displaystyle=\"true\"><mi>F</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi><mi>m</mi></mrow><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow></mfrac></math></span>，重力常數 <span class=\"mt\"><math displaystyle=\"true\"><mi>G</mi></math></span> 的因次為何？（M、L、T 分別為質量、長度、時間的因次）</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">M</mi></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>3</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">M</mi></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">M</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>3</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>3</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mo>−</mo><mn>3</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>"
],
"a": "A",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><mi>G</mi><mo>=</mo><mfrac><mrow><mi>F</mi><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><mi>M</mi><mi>m</mi></mrow></mfrac></math></span>，因次為 <span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">L</mi><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>乘以 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span> 再除以 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">M</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>，得 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">M</mi></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">L</mi></mrow><mrow><mn>3</mn></mrow></msup><msup><mrow><mi mathvariant=\"normal\">T</mi></mrow><mrow><mo>−</mo><mn>2</mn></mrow></msup></math></span>。</p>"
},
"講-2170": {
"kind": "multi",
"q": "<p>下列哪些物理量的單位可以寫成 kg·m²/s²？</p>",
"op": [
"功率",
"動能",
"力矩",
"功",
"重力位能"
],
"a": "BCDE",
"sol": "<p>(A)×：功率的單位為 J/s＝kg·m²/s³。力矩的單位 N·m 也等於 kg·m²/s²。</p>"
},
"講-284": {
"kind": "multi",
"q": "<p>位移 <span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi></math></span>、初速 <span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>v</mi></mrow><mrow><mn>0</mn></mrow></msub></math></span>、速度 <span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi></math></span>、加速度 <span class=\"mt\"><math displaystyle=\"true\"><mi>a</mi></math></span>、時間 <span class=\"mt\"><math displaystyle=\"true\"><mi>t</mi></math></span> 為描述運動的物理量。只由因次判斷，下列哪些方程式可能是正確的？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi>v</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><msubsup><mrow><mi>v</mi></mrow><mrow><mn>0</mn></mrow><mrow><mn>2</mn></mrow></msubsup><mo>+</mo><mn>2</mn><mi>a</mi><mi>x</mi></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><msub><mrow><mi>v</mi></mrow><mrow><mn>0</mn></mrow></msub><mi>t</mi><mo>+</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mi>a</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mi>v</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi>t</mi><mo>=</mo><msqrt><mrow><mfrac><mrow><mn>2</mn><mi>x</mi></mrow><mrow><mi>a</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi><mo>=</mo><msqrt><mrow><mi>a</mi><mi>x</mi></mrow></msqrt></math></span>"
],
"a": "ABDE",
"sol": "<p>等號兩邊與相加的每一項，因次都必須相同。</p><p>(C)×：左邊的因次為 <span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">L</mi></math></span>，右邊為 <span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">L</mi><mi mathvariant=\"normal\">T</mi></math></span>，不可能正確。因次相符只表示「可能」正確，例如 (E) 就少了常數。</p>"
},
"講-2176": {
"kind": "single",
"q": "<p>下列公式中，<span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi></math></span> 為速率、<span class=\"mt\"><math displaystyle=\"true\"><mi>a</mi></math></span> 為加速度、<span class=\"mt\"><math displaystyle=\"true\"><mi>t</mi></math></span> 為時間、<span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi></math></span> 為位移。只由因次判斷，哪一個一定是錯的？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mi>v</mi><mi>t</mi><mo>+</mo><mi>a</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi>v</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>=</mo><mi>a</mi><mi>x</mi></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi>t</mi><mo>=</mo><mfrac><mrow><mi>v</mi></mrow><mrow><mi>a</mi></mrow></mfrac></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi>a</mi><mo>=</mo><mfrac><mrow><msup><mrow><mi>v</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><mi>x</mi></mrow></mfrac></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mi>v</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>"
],
"a": "E",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span> 的因次為 <span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">L</mi><mi mathvariant=\"normal\">T</mi></math></span>，與位移的因次 <span class=\"mt\"><math displaystyle=\"true\"><mi mathvariant=\"normal\">L</mi></math></span> 不同，所以這個式子一定錯。</p>"
},
"講-2175": {
"kind": "single",
"q": "<p>質點的位置與時間的關係為 <span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi><mo>=</mo><mi>A</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup><mo>+</mo><mi>B</mi><msup><mrow><mi>t</mi></mrow><mrow><mn>3</mn></mrow></msup></math></span>，<span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi></math></span> 的單位為 m、<span class=\"mt\"><math displaystyle=\"true\"><mi>t</mi></math></span> 的單位為 s。<span class=\"mt\"><math displaystyle=\"true\"><mi>A</mi></math></span> 與 <span class=\"mt\"><math displaystyle=\"true\"><mi>B</mi></math></span> 的單位依序為何？</p>",
"op": [
"m·s²、m·s³",
"m/s²、m/s³",
"m/s、m/s²",
"m/s³、m/s²",
"s²/m、s³/m"
],
"a": "B",
"sol": "<p>等式中每一項的因次都要和 <span class=\"mt\"><math displaystyle=\"true\"><mi>x</mi></math></span> 相同，所以 <span class=\"mt\"><math displaystyle=\"true\"><mi>A</mi></math></span> 的單位為 m/s²，<span class=\"mt\"><math displaystyle=\"true\"><mi>B</mi></math></span> 的單位為 m/s³。</p>"
},
"講-282": {
"kind": "single",
"q": "<p>物體由高 <span class=\"mt\"><math displaystyle=\"true\"><mi>h</mi></math></span> 處自由落下，重力加速度為 <span class=\"mt\"><math displaystyle=\"true\"><mi>g</mi></math></span>。由因次分析，落地速率 <span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi></math></span> 應與下列何者成正比？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><mi>g</mi><mi>h</mi></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><mi>h</mi></mrow><mrow><mi>g</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><mi>g</mi></mrow><mrow><mi>h</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mi>g</mi><mi>h</mi></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi>g</mi></mrow><mrow><mi>h</mi></mrow></mfrac></math></span>"
],
"a": "D",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><mi>g</mi><mi>h</mi></math></span> 的單位為 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">m</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mo>/</mo><mi mathvariant=\"normal\">s</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>，開根號得 m/s，故 <span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi><mo>∝</mo><msqrt><mrow><mi>g</mi><mi>h</mi></mrow></msqrt></math></span>。實際上 <span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi><mo>=</mo><msqrt><mrow><mn>2</mn><mi>g</mi><mi>h</mi></mrow></msqrt></math></span>，因次分析不能求出常數 <span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mn>2</mn></mrow></msqrt></math></span>。</p>"
},
"講-285": {
"kind": "single",
"q": "<p>繃緊的弦上，波速 <span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi></math></span> 只與弦的張力 <span class=\"mt\"><math displaystyle=\"true\"><mi>F</mi></math></span> 及單位長度的質量 <span class=\"mt\"><math displaystyle=\"true\"><mi>μ</mi></math></span> 有關。由因次分析，<span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi></math></span> 可能與下列何者成正比？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi>F</mi></mrow><mrow><mi>μ</mi></mrow></mfrac></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mi>F</mi><mi>μ</mi></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><mi>μ</mi></mrow><mrow><mi>F</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><mi>F</mi></mrow><mrow><mi>μ</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mi>F</mi><mi>μ</mi></math></span>"
],
"a": "D",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi>F</mi></mrow><mrow><mi>μ</mi></mrow></mfrac></math></span> 的單位為 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><msup><mrow><mi mathvariant=\"normal\">kg</mi><mo>⋅</mo><mi mathvariant=\"normal\">m</mi><mo>/</mo><mi mathvariant=\"normal\">s</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><mi mathvariant=\"normal\">kg</mi><mo>/</mo><mi mathvariant=\"normal\">m</mi></mrow></mfrac><mo>=</mo><msup><mrow><mi mathvariant=\"normal\">m</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mo>/</mo><mi mathvariant=\"normal\">s</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>，開根號後為 m/s，故 <span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi><mo>∝</mo><msqrt><mrow><mfrac><mrow><mi>F</mi></mrow><mrow><mi>μ</mi></mrow></mfrac></mrow></msqrt></math></span>。</p>"
},
"講-287": {
"kind": "single",
"q": "<p>衛星繞質量 <span class=\"mt\"><math displaystyle=\"true\"><mi>M</mi></math></span> 的行星作半徑 <span class=\"mt\"><math displaystyle=\"true\"><mi>r</mi></math></span> 的圓周運動，重力常數 <span class=\"mt\"><math displaystyle=\"true\"><mi>G</mi></math></span> 的單位為 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">N</mi><mo>⋅</mo><mi mathvariant=\"normal\">m</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mo>/</mo><mi mathvariant=\"normal\">kg</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>。由因次分析，衛星的週期可能與下列何者成正比？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow><mrow><mi>G</mi><mi>M</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>2</mn></mrow></msup></mrow><mrow><mi>G</mi><mi>M</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow><mrow><mi>G</mi><mi>M</mi></mrow></mfrac></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mi>G</mi><mi>M</mi><mi>r</mi></mrow></msqrt></math></span>"
],
"a": "B",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><mi>G</mi><mi>M</mi></math></span> 的單位為 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">m</mi></mrow><mrow><mn>3</mn></mrow></msup><msup><mrow><mo>/</mo><mi mathvariant=\"normal\">s</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>，故 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><msup><mrow><mi>r</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow><mrow><mi>G</mi><mi>M</mi></mrow></mfrac></math></span> 的單位為 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">s</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>，開根號後為時間的單位。</p><p>結果與克卜勒第三定律相符。</p>"
},
"科-007": {
"kind": "single",
"q": "<p>下列有關2019年5月20日公布的國際單位制的新定義何者正確？</p>",
"op": [
"電量為國際單位制的基本量之一，單位為庫侖",
"目前國際單位制共有7個導出量",
"目前可以製造出更加精準的1公斤原器",
"普朗克常數的應用使1公斤人造原器退場",
"發光強度為國際單位制的基本量之一，單位為流明"
],
"a": "D",
"sol": "<p>(A)╳：電量是導出量，電流才是基本量且單位為安培<br>(B)╳：目前國際單位制共有七個基本量<br>(C)╳、(D)○：普朗克常數的應用使1公斤人造原器退場<br>(E)╳：發光強度的單位為燭光</p>"
},
"講-288": {
"kind": "single",
"q": "<p>海洋深處的波浪，波速 <span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi></math></span> 只與波長 <span class=\"mt\"><math displaystyle=\"true\"><mi>λ</mi></math></span> 及重力加速度 <span class=\"mt\"><math displaystyle=\"true\"><mi>g</mi></math></span> 有關。若波長變為 4 倍，由因次分析，波速變為原來的幾倍？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math></span>",
"2",
"4",
"16"
],
"a": "C",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><mi>g</mi><mi>λ</mi></math></span> 的單位為 <span class=\"mt\"><math displaystyle=\"true\"><msup><mrow><mi mathvariant=\"normal\">m</mi></mrow><mrow><mn>2</mn></mrow></msup><msup><mrow><mo>/</mo><mi mathvariant=\"normal\">s</mi></mrow><mrow><mn>2</mn></mrow></msup></math></span>，開根號為 m/s，故 <span class=\"mt\"><math displaystyle=\"true\"><mi>v</mi><mo>∝</mo><msqrt><mrow><mi>g</mi><mi>λ</mi></mrow></msqrt></math></span>。波長變 4 倍，波速變 <span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mn>4</mn></mrow></msqrt><mo>=</mo><mn>2</mn></math></span> 倍。</p>"
},
"講-2178": {
"kind": "single",
"q": "<p>液滴受到擾動後會振動，週期 <span class=\"mt\"><math displaystyle=\"true\"><mi>T</mi></math></span> 只與液滴的密度 <span class=\"mt\"><math displaystyle=\"true\"><mi>ρ</mi></math></span>、半徑 <span class=\"mt\"><math displaystyle=\"true\"><mi>R</mi></math></span>、表面張力 <span class=\"mt\"><math displaystyle=\"true\"><mi>σ</mi></math></span>（單位 N/m）有關。由因次分析，<span class=\"mt\"><math displaystyle=\"true\"><mi>T</mi></math></span> 可能與下列何者成正比？</p>",
"op": [
"<span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi>ρ</mi><msup><mrow><mi>R</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow><mrow><mi>σ</mi></mrow></mfrac></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><mi>ρ</mi><msup><mrow><mi>R</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow><mrow><mi>σ</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><mi>σ</mi></mrow><mrow><mi>ρ</mi><msup><mrow><mi>R</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mfrac><mrow><mi>ρ</mi><mi>R</mi></mrow><mrow><mi>σ</mi></mrow></mfrac></mrow></msqrt></math></span>",
"<span class=\"mt\"><math displaystyle=\"true\"><msqrt><mrow><mi>ρ</mi><mi>R</mi><mi>σ</mi></mrow></msqrt></math></span>"
],
"a": "B",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi>ρ</mi><msup><mrow><mi>R</mi></mrow><mrow><mn>3</mn></mrow></msup></mrow><mrow><mi>σ</mi></mrow></mfrac></math></span> 的單位為 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi mathvariant=\"normal\">kg</mi></mrow><mrow><mi mathvariant=\"normal\">kg</mi><mo>/</mo><mi mathvariant=\"normal\">s</mi><mo>²</mo></mrow></mfrac></math></span>＝s²，開根號後為時間的單位。</p>"
},
"講-254": {
"kind": "single",
"q": "<p>游標尺的最小刻度為 0.05 mm。僅考慮 B 類評估時，用它測量一次的不確定度為多少 mm？（不確定度以無條件進位法保留 2 位有效數字，第 3 位為 0 時捨去）</p>",
"op": [
"0.014",
"0.015",
"0.025",
"0.029",
"0.050"
],
"a": "B",
"sol": "<p><span class=\"mt\"><math displaystyle=\"true\"><msub><mrow><mi>u</mi></mrow><mrow><mi>B</mi></mrow></msub><mo>=</mo><mfrac><mrow><mn>0.05</mn></mrow><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></mfrac><mo>=</mo><mn>0.01443</mn><mo>…</mo></math></span>（mm），無條件進位取 0.015 mm。</p>"
},
"講-2161": {
"kind": "single",
"q": "<p>用同一把捲尺，把一段路分成 <span class=\"mt\"><math displaystyle=\"true\"><mi>n</mi></math></span> 段獨立測量再相加，每一段的不確定度都相同。若總長度的不確定度為單一段的 3 倍，則 <span class=\"mt\"><math displaystyle=\"true\"><mi>n</mi></math></span> 為多少？</p>",
"op": [
"2",
"3",
"6",
"9",
"12"
],
"a": "D",
"sol": "<p>總不確定度 <span class=\"mt\"><math displaystyle=\"true\"><mo>=</mo><msqrt><mrow><mi>n</mi></mrow></msqrt><mi>u</mi><mo>=</mo><mn>3</mn><mi>u</mi></math></span>，得 <span class=\"mt\"><math displaystyle=\"true\"><mi>n</mi><mo>=</mo><mn>9</mn></math></span>。</p>"
},
"講-251": {
"kind": "single",
"q": "<p>五組同學測量同一段長度，標準差與測量次數分別為：甲 0.30 cm、4 次；乙 0.40 cm、16 次；丙 0.36 cm、9 次；丁 0.60 cm、25 次；戊 0.22 cm、4 次。若僅考慮 A 類評估，哪一組的測量品質最好？</p>",
"op": [
"甲",
"乙",
"丙",
"丁",
"戊"
],
"a": "B",
"sol": "<p>比較 <span class=\"mt\"><math displaystyle=\"true\"><mfrac><mrow><mi>s</mi></mrow><mrow><msqrt><mrow><mi>n</mi></mrow></msqrt></mrow></mfrac></math></span>：甲 0.15、乙 0.10、丙 0.12、丁 0.12、戊 0.11（cm）。乙的不確定度最小，品質最好。</p><p>標準差最小的不一定最好，還要看測量次數。</p>"
}
};
