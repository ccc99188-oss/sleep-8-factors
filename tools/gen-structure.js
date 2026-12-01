// 產生「結構異常」兩個舉例的圖文卡（以 Wikimedia Commons 自由授權插圖為底圖，疊上中文標籤）
// 放進八大因素「結構異常」說明中（<!--STRUCT-->…<!--/STRUCT-->）
// 底圖：img/suboccipital-muscles.jpg（BodyParts3D, CC BY-SA 2.1 JP，已裁切縮小）
//       img/paranasal-sinuses.svg（Michał Komorniczak / Patrick J. Lynch，已移除波蘭文標籤）
const fs = require("fs");
const file = process.argv[2];
let h = fs.readFileSync(file, "utf8");

// ========== 舉例一：枕下肌群與肌硬膜橋（矢狀切面，參考 PPT 原圖構圖、採舉例二插圖風格）==========
const P = {
  skin: "#e6e6e6", skinLine: "#c9cbcc",
  bone: "#fff6d5", line: "#a05a2c", boneDark: "#f3e3b3",
  brain: "#fdf6f2", sulcus: "#ead8d0",
  disc: "#d6dde8", cord: "#fff0b3", dura: "#2f9fd6",
  mus: "#ff8080", mus2: "#ffb3a7", bridge: "#a868d8", dark: "#4d4d4d", tongue: "#f4b6b6"
};
const L = `stroke="${P.line}" stroke-width="1.3" stroke-linejoin="round"`;

// 頸椎前凸曲線上的位置（C2–C7）
const spine = [
  [230, 232, -6], [226, 254, -3], [222, 276, 0], [220, 298, 3], [220, 320, 6], [222, 342, 8]
];
const cerv = spine.map(([x, y, r], i) => `
    <g transform="rotate(${r} ${x + 17} ${y + 7})">
      <rect x="${x}" y="${y}" width="34" height="15" rx="4" fill="${P.bone}" ${L}/>
      <rect x="${x + 2}" y="${y + 15.5}" width="30" height="5" rx="2.5" fill="${P.disc}"/>
      <path d="M${x + 36} ${y + 2} L${x + 46} ${y + 1} L${x + 46} ${y + 13} L${x + 36} ${y + 13} Z" fill="${P.boneDark}" ${L}/>
      <path d="M${x + 62} ${y + 1} C${x + 76} ${y + 2} ${x + 86} ${y + 8} ${x + 92} ${y + 16} C${x + 86} ${y + 18} ${x + 74} ${y + 14} ${x + 62} ${y + 12} Z" fill="${P.bone}" ${L}/>
    </g>`).join("");

const ex1 = `<svg viewBox="30 10 640 380" role="img" aria-label="矢狀切面示意圖：枕下肌群（頭後小直肌、頭後大直肌）透過肌硬膜橋連接硬腦膜，能避免硬腦膜與黃韌帶在頭後仰時產生皺褶">
  <defs><clipPath id="ex1Zoom"><circle cx="452" cy="262" r="86"/></clipPath></defs>
  <g font-family="sans-serif">
    <!-- 皮膚輪廓（面向左） -->
    <path d="M180 30 C250 22 318 60 330 130 C336 170 322 200 306 222 C300 252 302 310 310 390 L168 390 C166 330 160 282 150 254 C130 248 112 242 102 236 C84 232 72 228 70 218 C68 208 66 202 64 198 C68 194 70 192 66 188 C62 184 64 178 68 174 C60 170 50 164 52 158 C58 148 66 138 70 128 C72 118 74 104 80 92 C96 54 132 34 180 30 Z"
      fill="${P.skin}" stroke="${P.skinLine}" stroke-width="1.5"/>

    <!-- 顱骨＋顏面骨 -->
    <path d="M94 122 C92 74 136 42 190 40 C252 38 312 74 318 136 C322 172 308 198 290 214 L262 216 C250 210 236 208 222 212 L204 214 L200 238 C188 246 162 250 140 246 C120 242 106 232 102 222 L100 208 L104 198 L96 190 L100 178 L90 170 L84 158 L92 142 Z"
      fill="${P.bone}" ${L}/>
    <!-- 鼻腔、硬顎、牙齒、舌 -->
    <path d="M94 146 C104 142 118 144 126 150 L134 186 L102 188 L98 176 L88 166 Z" fill="${P.boneDark}" ${L}/>
    <path d="M100 189 L178 196" stroke="${P.line}" stroke-width="1.3"/>
    <path d="M100 190 L132 192 L132 199 L102 198 Z M104 204 L132 204 L132 211 L106 211 Z" fill="#fffdf4" ${L}/>
    <path d="M134 198 C150 192 176 196 190 206 C184 222 158 226 136 218 Z" fill="${P.tongue}" stroke="${P.line}" stroke-width="1"/>
    <!-- 下顎 -->
    <path d="M104 212 C104 228 116 240 138 242 C160 244 184 242 196 234 L200 214" fill="none" stroke="${P.line}" stroke-width="1.3"/>

    <!-- 腦（藍線為硬腦膜） -->
    <path d="M110 114 C114 72 154 52 196 52 C254 52 300 84 302 136 C304 168 290 190 268 196 C240 200 210 198 186 190 C158 182 132 166 118 146 C112 136 108 126 110 114 Z"
      fill="${P.brain}" stroke="${P.dura}" stroke-width="2.6"/>
    <g fill="none" stroke="${P.sulcus}" stroke-width="2" stroke-linecap="round">
      <path d="M150 86 C170 70 204 66 230 74"/><path d="M140 118 C168 100 206 96 240 104 C258 108 274 116 284 128"/>
      <path d="M160 148 C186 136 222 134 252 146"/><path d="M246 170 C262 172 276 168 286 160"/>
    </g>
    <!-- 小腦 -->
    <path d="M246 168 C262 160 288 160 296 176 C298 188 286 194 270 194 C256 194 246 184 246 168 Z" fill="#f8ebe6" stroke="${P.sulcus}" stroke-width="1.6"/>

    <!-- 頸椎（前凸）與 C1 前弓、齒突 -->
    <ellipse cx="226" cy="220" rx="8" ry="6" fill="${P.bone}" ${L}/>
    <path d="M236 214 C238 206 246 204 250 212 L250 232 L236 232 Z" fill="${P.bone}" ${L}/>
    ${cerv}

    <!-- 脊髓與硬脊膜 -->
    <path d="M258 194 C262 220 266 260 264 300 C262 340 262 360 264 390" fill="none" stroke="${P.cord}" stroke-width="12"/>
    <path d="M250 196 C254 222 258 260 256 300 C254 340 254 362 256 390 M266 194 C270 220 274 260 272 300 C270 340 270 362 272 390" fill="none" stroke="${P.dura}" stroke-width="2"/>

    <!-- 枕骨底、C1 後弓、C2 棘突 -->
    <path d="M270 214 C282 216 296 214 310 206" fill="none" stroke="${P.line}" stroke-width="1.3"/>
    <ellipse cx="294" cy="230" rx="11" ry="6" fill="${P.bone}" ${L}/>
    <!-- 頭後小直肌、頭後大直肌、肌硬膜橋 -->
    <path d="M284 216 C280 220 282 226 288 226 L298 214 Z" fill="${P.mus}" ${L}/>
    <path d="M300 214 C314 220 318 240 308 252 L298 250 C306 240 306 226 296 218 Z" fill="${P.mus2}" ${L}/>
    <path d="M283 219 L272 220 M285 225 L272 228" stroke="${P.bridge}" stroke-width="2.6" stroke-linecap="round"/>

    <!-- 放大圈與連線 -->
    <circle cx="292" cy="228" r="28" fill="none" stroke="${P.dark}" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="318" y1="216" x2="374" y2="226" stroke="${P.dark}" stroke-width="1" stroke-opacity=".55"/>
    <line x1="306" y1="252" x2="390" y2="320" stroke="${P.dark}" stroke-width="1" stroke-opacity=".55"/>
    <circle cx="452" cy="262" r="88" fill="#fff" stroke="${P.skinLine}" stroke-width="2"/>
    <g clip-path="url(#ex1Zoom)">
      <rect x="360" y="170" width="190" height="190" fill="${P.skin}"/>
      <!-- 脊髓／硬膜 -->
      <path d="M380 170 L380 360" stroke="${P.cord}" stroke-width="30"/>
      <path d="M398 170 L398 360" stroke="${P.dura}" stroke-width="5"/>
      <!-- 枕骨 -->
      <path d="M400 196 C440 190 500 176 560 164 L560 214 C510 216 456 220 404 226 Z" fill="${P.bone}" ${L}/>
      <!-- C1 後弓 -->
      <ellipse cx="440" cy="280" rx="24" ry="13" fill="${P.bone}" ${L}/>
      <!-- C2 棘突 -->
      <path d="M440 340 C470 334 510 336 560 348 L560 370 L436 370 Z" fill="${P.bone}" ${L}/>
      <!-- 頭後小直肌 -->
      <path d="M424 228 C416 246 420 264 432 270 L452 268 C452 252 450 238 446 226 Z" fill="${P.mus}" ${L}/>
      <!-- 頭後大直肌 -->
      <path d="M452 226 C480 250 500 300 494 340 L476 342 C474 304 462 266 444 232 Z" fill="${P.mus2}" ${L}/>
      <!-- 肌硬膜橋 -->
      <path d="M423 240 L400 240 M426 258 L400 262" stroke="${P.bridge}" stroke-width="7" stroke-linecap="round"/>
    </g>

    <!-- 標籤（同舉例二：色條＋文字） -->
    <g font-size="17" font-weight="700" fill="var(--ink)">
      <line x1="398" y1="190" x2="556" y2="138" stroke="${P.dark}" stroke-width="1" stroke-opacity=".7"/>
      <rect x="556" y="126" width="8" height="22" fill="${P.dura}"/><text x="570" y="143">硬腦膜</text>
      <line x1="438" y1="246" x2="556" y2="210" stroke="${P.dark}" stroke-width="1" stroke-opacity=".7"/>
      <rect x="556" y="198" width="8" height="22" fill="${P.mus}"/><text x="570" y="215">頭後小直肌</text>
      <line x1="486" y1="310" x2="556" y2="282" stroke="${P.dark}" stroke-width="1" stroke-opacity=".7"/>
      <rect x="556" y="270" width="8" height="22" fill="${P.mus2}"/><text x="570" y="287">頭後大直肌</text>
      <line x1="410" y1="262" x2="372" y2="362" stroke="${P.dark}" stroke-width="1" stroke-opacity=".7"/>
      <rect x="334" y="356" width="8" height="22" fill="${P.bridge}"/><text x="348" y="373">肌硬膜橋</text>
    </g>
  </g>
</svg>`;

// ========== 舉例二：鼻竇正面與側面 ==========
const SIN = [["額竇", "#8fd49a", 108], ["篩竇", "#c79ae6", 151], ["蝶竇", "#f08a7e", 195], ["上頷竇", "#86d3df", 238]];
const ex2 = `<svg viewBox="0 -52 646.562 420" role="img" aria-label="鼻竇正面與側面：額竇、篩竇、蝶竇、上頷竇，以及額竇、篩竇、上頷竇的觸診檢測點">
  <defs><marker id="palpAh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#d7372f"/></marker></defs>
  <image href="img/paranasal-sinuses.svg" x="0" y="0" width="646.562" height="367.604"/>
  <g font-family="sans-serif">
    ${SIN.map(([n, c, y]) => `<rect x="470" y="${y - 11}" width="8" height="22" fill="${c}"/>
    <text x="486" y="${y + 6}" font-size="17" font-weight="700" fill="var(--ink)">${n}</text>`).join("")}
    <text x="236" y="-24" text-anchor="middle" font-size="22" font-weight="800" fill="#d7372f">觸診檢測點</text>
    <g fill="none" stroke="#d7372f" stroke-width="2.6" marker-end="url(#palpAh)">
      <path d="M196 -18 C180 20 176 90 168 128"/>
      <path d="M214 -14 C200 40 176 110 156 162"/>
      <path d="M244 -14 C256 70 224 170 196 206"/>
    </g>
  </g>
</svg>`;

const credit = (t) => `<figcaption class="credit">${t}</figcaption>`;

const html = `<div class="examples">
          <div class="ex-card">
            <div class="ex-tag">舉例一</div>
            <figure class="diagram ex">${ex1}</figure>
            <p class="ex-note">枕下肌群與肌硬膜橋，能夠有效<b class="hl">避免</b>硬腦膜與黃韌帶在頭後仰時產生皺褶。<span class="muted small">（肌硬膜橋位於頭後小直肌等枕下肌的深層，與硬腦膜相連）</span></p>
            <p>車禍或創傷性腦傷後出現失眠，可能與硬脊膜受損相關。</p>
          </div>
          <div class="ex-card">
            <div class="ex-tag">舉例二</div>
            <figure class="diagram ex">${ex2}
              ${credit('底圖：<a href="https://commons.wikimedia.org/wiki/File:Paranasal_sinuses.svg" target="_blank" rel="noopener">Michał Komorniczak</a>，改繪自 Patrick J. Lynch，CC BY-SA 3.0；經移除原文標籤並加註中文')}
            </figure>
            <p>隱性慢性鼻竇炎容易導致失眠或睡眠中斷。</p>
          </div>
        </div>`;

const re = /<!--STRUCT-->[\s\S]*?<!--\/STRUCT-->/;
const block = `<!--STRUCT-->${html}<!--/STRUCT-->`;
if (!re.test(h)) throw new Error("STRUCT block not found");
h = h.replace(re, block);
fs.writeFileSync(file, h);
console.log("ok");
