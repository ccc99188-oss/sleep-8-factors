// 產生「賀爾蒙晝夜節律」示意圖，放進八大因素「褪黑激素節律」說明中（<!--CLOCK-->…<!--/CLOCK-->）
const fs = require("fs");
const file = process.argv[2];
let h = fs.readFileSync(file, "utf8");

const X0 = 56, X1 = 584, Y0 = 250, Y1 = 86;           // 繪圖區
const x = t => X0 + (t - 7) / 24 * (X1 - X0);         // t：時鐘小時，7 → 31（隔天 7 點）
const y = v => Y0 - v * (Y0 - Y1);
const f = n => n.toFixed(1);
const curve = fn => { let d = ""; for (let t = 7; t <= 31.001; t += 0.25) d += (d ? " L" : "M") + f(x(t)) + " " + f(y(fn(t))); return d; };

const mel = t => 0.04 + 0.92 * Math.exp(-Math.pow((t - 26) / (t < 26 ? 3.2 : 2.2), 2));
const cor = t => 0.08 + 0.82 * (Math.exp(-Math.pow((t - 8.5) / (t < 8.5 ? 1.5 : 4.8), 2)) + Math.exp(-Math.pow((t - 32.5) / 1.5, 2)));
const tmp = t => 0.42 + 0.14 * Math.cos(2 * Math.PI * (t - 18) / 24);

const ticks = [[7, "07:00"], [12, "12:00"], [18, "18:00"], [23, "23:00"], [27, "03:00"], [31, "07:00"]];

const svg = `<figure class="diagram clock"><svg viewBox="0 0 600 316" role="img" aria-label="賀爾蒙晝夜節律示意圖：皮質醇在清晨起床後達到高峰、白天逐漸下降；褪黑激素晚上開始上升、半夜達到高峰、清晨下降；體溫傍晚最高、清晨最低。">
  <g font-family="sans-serif">
    <rect x="${f(x(23))}" y="${Y1 - 54}" width="${f(x(31) - x(23))}" height="${Y0 - Y1 + 54}" fill="var(--night-soft)" rx="8"/>
    <text x="${f((x(23) + x(31)) / 2)}" y="${Y1 - 36}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--night)">睡眠期</text>
    <line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="var(--muted)" stroke-width="1.2"/>
    ${ticks.map(([t, s]) => `<line x1="${f(x(t))}" y1="${Y0}" x2="${f(x(t))}" y2="${Y0 + 5}" stroke="var(--muted)"/>
    <text x="${f(x(t))}" y="${Y0 + 21}" text-anchor="middle" font-size="13" fill="var(--muted)">${s}</text>`).join("")}

    <path d="${curve(tmp)}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 5"/>
    <path d="${curve(cor)}" fill="none" stroke="var(--moon)" stroke-width="3"/>
    <path d="${curve(mel)}" fill="none" stroke="var(--night)" stroke-width="3.5"/>

    <text x="${f(x(10.2))}" y="${f(y(cor(10.2)) - 8)}" font-size="14" font-weight="700" fill="var(--moon)">皮質醇（壓力荷爾蒙）</text>
    <text x="${f(x(12.4))}" y="${f(y(0.66))}" font-size="13" fill="var(--moon)">↘ 白天逐漸下降</text>
    <text x="${f(x(21.6))}" y="${f(y(0.2))}" text-anchor="end" font-size="14" font-weight="700" fill="var(--night)">褪黑激素上升 →</text>
    <text x="${f(x(26))}" y="${f(y(mel(26)) - 8)}" text-anchor="middle" font-size="13" fill="var(--night)">半夜高峰</text>
    <text x="${f(x(20.4))}" y="${f(y(tmp(20.4)) - 8)}" text-anchor="middle" font-size="13" fill="var(--muted)">體溫（傍晚最高）</text>

    <g font-size="14" font-weight="700">
      <text x="${f(x(7))}" y="${Y0 + 44}" fill="var(--moon)">☀️ 醒時照光：起床就照日光</text>
      <text x="${f(x(31))}" y="${Y0 + 44}" text-anchor="end" fill="var(--night)">睡前避光：睡前調暗燈光 🌙</text>
    </g>
  </g>
</svg>
<figcaption>示意圖：一天 24 小時的賀爾蒙與體溫變化（由上午 7 點到隔天上午 7 點）</figcaption></figure>`;

// ===== 對照圖：節律被打亂 =====
const bad = t => 0.2 + 0.5 * Math.exp(-Math.pow((t - 28.5) / (t < 28.5 ? 2.2 : 2.6), 2));
const svg2 = `<figure class="diagram clock"><svg viewBox="0 0 600 316" role="img" aria-label="對照圖：正常節律下，白天褪黑激素降到最低、晚上開始上升；節律被打亂時，白天褪黑激素沒有降到最低，晚上 11 點也沒有上升，高峰延後且變弱。">
  <defs><marker id="ahAlert" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--alert)"/></marker></defs>
  <g font-family="sans-serif">
    <rect x="${f(x(23))}" y="${Y1 - 54}" width="${f(x(31) - x(23))}" height="${Y0 - Y1 + 54}" fill="var(--night-soft)" rx="8"/>
    <text x="${f((x(23) + x(31)) / 2)}" y="${Y1 - 36}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--night)">睡眠期</text>
    <line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="var(--muted)" stroke-width="1.2"/>
    ${ticks.map(([t, s]) => `<line x1="${f(x(t))}" y1="${Y0}" x2="${f(x(t))}" y2="${Y0 + 5}" stroke="var(--muted)"/>
    <text x="${f(x(t))}" y="${Y0 + 21}" text-anchor="middle" font-size="13" fill="var(--muted)">${s}</text>`).join("")}

    <line x1="${f(x(23))}" y1="${Y1 - 10}" x2="${f(x(23))}" y2="${Y0}" stroke="var(--alert)" stroke-width="1.5" stroke-dasharray="3 4"/>
    <path d="${curve(mel)}" fill="none" stroke="var(--night)" stroke-opacity=".3" stroke-width="3.5"/>
    <path d="${curve(bad)}" fill="none" stroke="var(--alert)" stroke-width="3.5" stroke-dasharray="9 6"/>

    <!-- ① 白天沒有降到最低 -->
    <line x1="${f(x(10))}" y1="${f(y(mel(10)) - 3)}" x2="${f(x(10))}" y2="${f(y(bad(10)) + 5)}" stroke="var(--alert)" stroke-width="1.6" marker-end="url(#ahAlert)"/>
    <text x="${f(x(7.6))}" y="${f(y(bad(10)) - 14)}" font-size="14" font-weight="700" fill="var(--alert)">① 白天日照不足：褪黑激素沒有降到最低</text>

    <!-- ② 晚上 11 點沒有上升 -->
    <circle cx="${f(x(23))}" cy="${f(y(mel(23)))}" r="5" fill="var(--night)" fill-opacity=".35"/>
    <circle cx="${f(x(23))}" cy="${f(y(bad(23)))}" r="5" fill="var(--alert)"/>
    <text x="${f(x(22.6))}" y="${f(y(0.62))}" text-anchor="end" font-size="14" font-weight="700" fill="var(--alert)">② 晚上 11 點：</text>
    <text x="${f(x(22.6))}" y="${f(y(0.62) + 19)}" text-anchor="end" font-size="14" font-weight="700" fill="var(--alert)">褪黑激素沒有上升</text>
    <text x="${f(x(22.6))}" y="${f(y(0.62) + 37)}" text-anchor="end" font-size="12" fill="var(--alert)">（螢幕藍光與明亮燈光）</text>

    <g font-size="13" font-weight="700">
      <line x1="${X0}" y1="${Y0 + 40}" x2="${X0 + 26}" y2="${Y0 + 40}" stroke="var(--night)" stroke-opacity=".3" stroke-width="3.5"/>
      <text x="${X0 + 32}" y="${Y0 + 45}" fill="var(--muted)">正常節律</text>
      <line x1="${X0 + 120}" y1="${Y0 + 40}" x2="${X0 + 146}" y2="${Y0 + 40}" stroke="var(--alert)" stroke-width="3.5" stroke-dasharray="9 6"/>
      <text x="${X0 + 152}" y="${Y0 + 45}" fill="var(--alert)">節律被打亂（高峰延後、變弱）</text>
    </g>
  </g>
</svg>
<figcaption>對照圖：褪黑激素的日夜落差變小、上升時間延後</figcaption></figure>`;

const re = /<!--CLOCK-->[\s\S]*?<!--\/CLOCK-->/;
const block = `<!--CLOCK-->${svg}${svg2}<!--/CLOCK-->`;
if (re.test(h)) h = h.replace(re, block);
else {
  const anchor = "節律就會被打亂。</p>";
  if (!h.includes(anchor)) throw new Error("anchor not found");
  h = h.replace(anchor, anchor + "\n        " + block);
}
fs.writeFileSync(file, h);
console.log("ok");
