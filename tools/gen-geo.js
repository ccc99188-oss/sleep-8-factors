// 產生「地場壓力」示意圖：臥室床位與地下水脈、地下斷層、Benker 網格線交叉（<!--GEO-->…<!--/GEO-->）
const fs = require("fs");
const file = process.argv[2];
let h = fs.readFileSync(file, "utf8");

// 地板座標 (u,v) → 畫面座標；A 左上角、B 右上角、D 左下角
const A = [70, 200], B = [480, 84], D = [250, 440];
const P = (u, v, lift = 0) => [A[0] + u * (B[0] - A[0]) + v * (D[0] - A[0]), A[1] + u * (B[1] - A[1]) + v * (D[1] - A[1]) - lift];
const pt = p => p.map(n => n.toFixed(1)).join(",");
const quad = (u0, v0, u1, v1, lift = 0) => [P(u0, v0, lift), P(u1, v0, lift), P(u1, v1, lift), P(u0, v1, lift)].map(pt).join(" ");

// 立體方塊：頂面＋兩個側面
const block = (u0, v0, u1, v1, hgt, top, side, side2) => `
    <polygon points="${[P(u0, v1), P(u1, v1), P(u1, v1, hgt), P(u0, v1, hgt)].map(pt).join(" ")}" fill="${side}" stroke="#a08a3c" stroke-width="1"/>
    <polygon points="${[P(u1, v0), P(u1, v1), P(u1, v1, hgt), P(u1, v0, hgt)].map(pt).join(" ")}" fill="${side2}" stroke="#a08a3c" stroke-width="1"/>
    <polygon points="${quad(u0, v0, u1, v1, hgt)}" fill="${top}" stroke="#a08a3c" stroke-width="1"/>`;

const C = P(1, 1);
const bedC = P(0.525, 0.34, 14);
const wallH = 70;

const water = [-12, 0, 12].map(d =>
  `<path d="M10 ${46 + d} C120 ${56 + d} 230 ${170 + d} ${bedC[0]} ${bedC[1] + d} S560 ${330 + d} 700 ${452 + d}" fill="none" stroke="#2f7fd6" stroke-width="3.2" stroke-linecap="round"/>`).join("");
const faultPts = Array.from({ length: 15 }, (_, i) => { const x = 10 + i * 49.3; const y = bedC[1] + (bedC[0] - x) * 0.55 + (i % 2 ? -9 : 9); return [x, y]; });
const fault = [-12, 0, 12].map(d =>
  `<polyline points="${faultPts.map(([x, y]) => `${x},${y + d}`).join(" ")}" fill="none" stroke="#d43a2f" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>`).join("");


const svg = `<svg viewBox="0 0 710 500" role="img" aria-label="地場壓力示意圖：臥室中的床位，剛好位於地下水脈、地下斷層與 Benker 網格線三者交叉之處">
  <defs>
    <radialGradient id="geoHot"><stop offset="0" stop-color="#ff5a3c" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a3c" stop-opacity="0"/></radialGradient>
  </defs>
  <g font-family="sans-serif">
    <!-- 房間：地板與兩面牆 -->
    <polygon points="${[A, B, P(1, 0, wallH), P(0, 0, wallH)].map(pt).join(" ")}" fill="#fff6c4" stroke="#8a7a3a" stroke-width="1.6"/>
    <polygon points="${[A, D, P(0, 1, wallH), P(0, 0, wallH)].map(pt).join(" ")}" fill="#fff0b0" stroke="#8a7a3a" stroke-width="1.6"/>
    <polygon points="${[A, B, C, D].map(pt).join(" ")}" fill="#fffbe0" stroke="#8a7a3a" stroke-width="2"/>
    <!-- 窗 -->
    <polygon points="${[P(0.84, 0, 22), P(0.96, 0, 22), P(0.96, 0, 58), P(0.84, 0, 58)].map(pt).join(" ")}" fill="#dff1fb" stroke="#8a7a3a" stroke-width="1.4"/>

    <!-- Benker 網格線（垂直色帶） -->
    <rect x="300" y="0" width="74" height="500" fill="#e0218a" fill-opacity=".28"/>
    <rect x="300" y="0" width="74" height="30" fill="#e0218a" fill-opacity=".75"/>
    <rect x="300" y="470" width="74" height="30" fill="#e0218a" fill-opacity=".75"/>

    <!-- 家具：衣櫃、床頭櫃、床 -->
    ${block(0.0, 0.50, 0.09, 0.88, 60, "#fde58a", "#f2d36a", "#e8c650")}
    ${block(0.30, 0.04, 0.40, 0.14, 20, "#fde58a", "#f2d36a", "#e8c650")}
    ${block(0.66, 0.04, 0.76, 0.14, 20, "#fde58a", "#f2d36a", "#e8c650")}
    <circle cx="${P(0.35, 0.09, 30)[0]}" cy="${P(0.35, 0.09, 30)[1]}" r="9" fill="#fff" stroke="#999" stroke-width="1"/>
    <circle cx="${P(0.71, 0.09, 30)[0]}" cy="${P(0.71, 0.09, 30)[1]}" r="9" fill="#fff" stroke="#999" stroke-width="1"/>
    ${block(0.41, 0.03, 0.64, 0.62, 14, "#fbe3e3", "#efd0c8", "#e6bfb5")}
    <polygon points="${quad(0.43, 0.05, 0.52, 0.13, 16)}" fill="#fff" stroke="#c9a" stroke-width="1"/>
    <polygon points="${quad(0.53, 0.05, 0.62, 0.13, 16)}" fill="#fff" stroke="#c9a" stroke-width="1"/>
    <polygon points="${quad(0.42, 0.18, 0.63, 0.60, 15)}" fill="#f6c8c0" stroke="#c9a" stroke-width="1"/>

    <!-- 地下水脈、地下斷層 -->
    <g opacity=".85">${water}</g>
    <g opacity=".85">${fault}</g>

    <!-- 交叉熱點 -->
    <circle cx="${bedC[0]}" cy="${bedC[1]}" r="70" fill="url(#geoHot)"/>

    <!-- 標籤 -->
    <g font-size="18" font-weight="800">
      <text x="16" y="24" fill="#2f7fd6">地下水脈</text>
      <text x="16" y="452" fill="#d43a2f">地下斷層</text>
      <text x="386" y="482" fill="#c0186f">Benker 網格線</text>
    </g>
    <g font-size="15" font-weight="700" fill="var(--ink)">
      <line x1="${bedC[0] + 40}" y1="${bedC[1] + 20}" x2="560" y2="410" stroke="var(--ink)" stroke-width="1.2"/>
      <text x="564" y="416">床位剛好</text>
      <text x="564" y="436">位在交叉處</text>
    </g>
  </g>
</svg>`;

const html = `<figure class="diagram geo">${svg}<figcaption>示意圖：幾個不同的地理壓力場交叉在同一地點時，會產生更強的壓力</figcaption></figure>`;

const re = /<!--GEO-->[\s\S]*?<!--\/GEO-->/;
const block_ = `<!--GEO-->${html}<!--/GEO-->`;
if (re.test(h)) h = h.replace(re, block_);
else {
  const anchor = "換個床位或換個地方睡，是否有差別。</p>";
  if (!h.includes(anchor)) throw new Error("geo anchor not found");
  h = h.replace(anchor, anchor + "\n        " + block_);
}
fs.writeFileSync(file, h);
console.log("ok");
