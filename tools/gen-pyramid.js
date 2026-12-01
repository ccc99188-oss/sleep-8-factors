// 產生「七種因子 × 由下往上」金字塔示意圖，替換 index.html 中 .seven 與 .updown 兩張卡
const fs = require("fs");
const file = process.argv[2];
let h = fs.readFileSync(file, "utf8");

// ===== PPT 風格：薄荷綠金字塔 + 線條圖示 =====
const cx = 320, top = 18, base = 392, half = 205;
const hw = y => (y - top) / (base - top) * half;
const band = (y1, y2) => y1 === top
  ? `${cx},${top} ${cx + hw(y2)},${y2} ${cx - hw(y2)},${y2}`
  : `${cx - hw(y1)},${y1} ${cx + hw(y1)},${y1} ${cx + hw(y2)},${y2} ${cx - hw(y2)},${y2}`;

// 圖示（以 0,0 為中心，約 56px）
const ICON = {
  meditate: `<circle cx="0" cy="-20" r="8"/>
    <path d="M-7 -8 Q0 -11 7 -8 L9 8 L-9 8 Z"/>
    <path d="M-7 -6 Q-17 4 -8 11 M7 -6 Q17 4 8 11"/>
    <path d="M-26 16 Q-12 4 0 12 Q12 4 26 16 Q0 26 -26 16 Z"/>`,
  brain: `<path d="M0 -20 C-9 -25 -22 -18 -22 -7 C-29 -1 -25 12 -16 15 C-14 22 -5 23 0 18 C5 23 14 22 16 15 C25 12 29 -1 22 -7 C22 -18 9 -25 0 -20 Z"/>
    <path d="M0 -20 L0 18 M-13 -10 q6 4 0 9 q-5 4 1 8 M13 -10 q-6 4 0 9 q5 4 -1 8"/>`,
  wave: `<path d="M-30 2 L-20 2 L-15 -16 L-9 14 L-4 -22 L1 20 L6 -12 L11 12 L15 -6 L19 4 L30 2"/>
    <path d="M-30 -2 L-22 -2 L-17 10 L-11 -12 L-6 16 L-1 -16 L4 14 L9 -8 L14 8 L30 -2" stroke-width="1.6"/>`,
  pelvis: `<g><path d="M-7 -17 C-13 -24 -27 -28 -35 -21 C-41 -15 -39 -4 -32 3 C-27 8 -23 10 -21 15"/><path d="M-8 -12 C-12 -6 -15 0 -16 6" stroke-width="1.6"/><path d="M-26 9 A6 6 0 0 0 -19 17" stroke-width="1.8"/><path d="M-21 15 C-23 24 -16 31 -7 30 L-2 27"/><ellipse cx="-12" cy="22" rx="3.6" ry="4.6" transform="rotate(-25 -12 22)" stroke-width="1.8"/><path d="M-26 -16 C-30 -12 -31 -6 -29 -2" stroke-width="1.4"/></g><g transform="scale(-1 1)"><path d="M-7 -17 C-13 -24 -27 -28 -35 -21 C-41 -15 -39 -4 -32 3 C-27 8 -23 10 -21 15"/><path d="M-8 -12 C-12 -6 -15 0 -16 6" stroke-width="1.6"/><path d="M-26 9 A6 6 0 0 0 -19 17" stroke-width="1.8"/><path d="M-21 15 C-23 24 -16 31 -7 30 L-2 27"/><ellipse cx="-12" cy="22" rx="3.6" ry="4.6" transform="rotate(-25 -12 22)" stroke-width="1.8"/><path d="M-26 -16 C-30 -12 -31 -6 -29 -2" stroke-width="1.4"/></g>
    <path d="M-7 -17 L7 -17 L5 4 L0 10 L-5 4 Z"/>
    <circle cx="-3" cy="-11" r="1.1"/><circle cx="3" cy="-11" r="1.1"/><circle cx="-2.5" cy="-4" r="1.1"/><circle cx="2.5" cy="-4" r="1.1"/>
    <path d="M-2 26 L-2 31 M2 26 L2 31"/>
    <rect x="-8" y="-26" width="16" height="7" rx="2.5"/><rect x="-8" y="-35" width="16" height="7" rx="2.5"/>
    <path d="M34 -40 L46 -19 L22 -19 Z" fill="var(--mint)"/><path d="M34 -34 L34 -27 M34 -23.5 L34 -23"/>`,
  skull: `<path d="M-24 10 L24 28 M24 10 L-24 28" stroke-width="5"/>
    <path d="M-14 4 C-20 -4 -18 -24 0 -24 C18 -24 20 -4 14 4 L12 12 L-12 12 Z" fill="var(--paper)"/>
    <circle cx="-6" cy="-6" r="4"/><circle cx="6" cy="-6" r="4"/><path d="M-2 3 L0 0 L2 3 M-7 12 L-7 8 M-2 12 L-2 8 M3 12 L3 8 M8 12 L8 8"/>`,
  food: `<path d="M-30 0 Q-18 -16 -6 0 Z"/><path d="M-30 5 Q-26 1 -22 5 Q-18 9 -14 5 Q-10 1 -6 5"/>
    <path d="M-30 10 L-6 10 Q-6 18 -18 18 Q-30 18 -30 10 Z"/>
    <path d="M0 -14 L16 -14 L14 18 L2 18 Z"/><path d="M11 -14 L15 -26 L20 -26"/>
    <path d="M22 0 L34 20 L10 20 Z" fill="var(--paper)"/><path d="M22 6 L22 13 M22 16 L22 16.5"/>`,
  molecule: `<g transform="translate(-4 2)"><path d="M-10 -8 L2.12 -1 M2.12 -1 L2.12 13 M2.12 13 L-10 20 M-10 20 L-22.12 13 M-22.12 3.48 L-22.12 13 M-18.24 -3.24 L-10 -8 M2.12 -1 L12.51 -7 M10.309999999999999 -7 L10.309999999999999 -18 M14.71 -7 L14.71 -18 M12.51 -7 L22.04 -1.5"/><path d="M-8.34 -3.68 L-2.45 -0.28 M-2.45 12.28 L-8.34 15.68 M-19.21 9.4 L-19.21 5.47" stroke-width="2"/><text x="-22.12" y="3" font-size="12" font-weight="700" text-anchor="middle" stroke="none" fill="var(--mint-ink)">N</text><text x="12.51" y="-21" font-size="12" font-weight="700" text-anchor="middle" stroke="none" fill="var(--mint-ink)">O</text><text x="23.04" y="3.5" font-size="11" font-weight="700" stroke="none" fill="var(--mint-ink)">NH<tspan font-size="8" dy="3">2</tspan></text></g>`,
  magnet: `<g transform="rotate(-40)"><path d="M-14 16 L-14 -2 A14 14 0 0 1 14 -2 L14 16" stroke-width="12"/>
    <path d="M-14 16 L-14 -2 A14 14 0 0 1 14 -2 L14 16" stroke="var(--paper)" stroke-width="6"/>
    <path d="M-20 8 L-8 8 M8 8 L20 8"/></g>`
};
const icon = (name, x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="var(--mint-ink)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICON[name]}</g>`;
const label = (x, y, a, b, anchor = "start") =>
  `<text x="${x}" y="${y}" font-size="19" fill="var(--mint-ink)" text-anchor="${anchor}" letter-spacing="2">${a}</text>
   <text x="${x}" y="${y + 25}" font-size="19" fill="var(--mint-ink)" text-anchor="${anchor}" letter-spacing="2">${b}</text>`;
const circ = (x, y, ic, a, b) => `
    <circle cx="${x}" cy="${y}" r="64" fill="var(--mint)" opacity=".55" filter="url(#glow)"/>
    <circle cx="${x}" cy="${y}" r="60" fill="var(--paper)"/>
    ${icon(ic, x, y - 18, .85)}
    <text x="${x}" y="${y + 24}" text-anchor="middle" font-size="17" fill="var(--mint-ink)" letter-spacing="2">${a}</text>
    <text x="${x}" y="${y + 45}" text-anchor="middle" font-size="17" fill="var(--mint-ink)" letter-spacing="2">${b}</text>`;
const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mint-ink)" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ah)"/>`;

const midY = 228, mx = hw(midY);
const L = 92, R = 548, T = 104, D = 322;
const svg = `<svg viewBox="0 0 640 410" role="img" aria-label="金字塔示意圖：最下層結構異常、中層能量紊亂、最上層靈性問題與情緒創傷；毒素累積、食物不耐、營養缺乏、地場壓力四個因子以箭頭指向能量紊亂；由下往上探索">
      <defs>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
        <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--mint-ink)"/></marker>
        <marker id="ahUp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--night)"/></marker>
      </defs>
      <g font-family="sans-serif">
        <polygon points="${band(top, 168)}" fill="var(--mint)"/>
        <polygon points="${band(178, 278)}" fill="var(--mint)"/>
        <polygon points="${band(288, base)}" fill="var(--mint)"/>

        ${icon("meditate", 292, 132, .9)}
        ${icon("brain", 348, 132, .9)}
        ${label(262, 116, "靈性", "問題", "end")}
        ${label(378, 116, "情緒", "創傷")}

        ${icon("wave", 290, 228)}
        ${label(336, 222, "能量", "紊亂")}

        ${icon("pelvis", 280, 344, 1.05)}
        ${label(336, 334, "結構", "異常")}

        ${circ(L, T, "skull", "毒素", "累積")}
        ${circ(L, D, "food", "食物", "不耐")}
        ${circ(R, T, "molecule", "營養", "缺乏")}
        ${circ(R, D, "magnet", "地場", "壓力")}
        ${arrow(L + 48, T + 42, cx - mx - 4, midY - 14)}
        ${arrow(L + 54, D - 32, cx - mx - 4, midY + 14)}
        ${arrow(R - 48, T + 42, cx + mx + 4, midY - 14)}
        ${arrow(R - 54, D - 32, cx + mx + 4, midY + 14)}

        <line x1="12" y1="398" x2="12" y2="24" stroke="var(--night)" stroke-width="4" marker-end="url(#ahUp)"/>
        <text x="28" y="214" font-size="15" font-weight="700" fill="var(--night)" writing-mode="tb" letter-spacing="4">由下往上探索</text>
      </g>
    </svg>`;

const card = `    <div class="card pyramid">
      <h3 style="margin-top:0">當過去治療效果比較有限時，應該考慮：由下往上找原因</h3>
      <p class="seven-quote">可以從「阻礙慢性疾病調節的七種因子」這個角度去釐清。</p>
      <figure class="diagram" style="margin:0">
        ${svg}
      </figure>
      <p class="muted small" style="margin:14px 0 0">任何疾病，都先判斷它源於哪一個層面，並從相同的層面治療；從底層往上探索，先盡己所能、徹底研究生理方面的病因。</p>
      <div class="ud-warn">
        <div><b>⬆ 誤判得太「高」</b>把生理問題當成情緒或靈性問題<em>→ 可能助長病人的罪惡感</em></div>
        <div><b>⬇ 誤判得太「低」</b>把更高層面的問題只當成身體問題<em>→ 可能增加病人的絕望感</em></div>
      </div>
      <p class="ref" style="margin-top:14px">來源：七種因子 —— <a href="klinghardt.html">Dr. Dietrich Klinghardt</a>；由下往上 —— 肯恩・威爾伯《恩寵與勇氣：生與死的靈性與療癒》</p>
    </div>`;

const s = h.indexOf('    <div class="card seven">');
const u = h.indexOf('    <div class="card updown">');
const pStart = h.indexOf('    <div class="card pyramid">');
let start, end;
if (pStart >= 0) { start = pStart; end = h.indexOf("\n    </div>", h.indexOf("來源：七種因子", pStart)) + 11; }
else {
  if (s < 0 || u < 0) throw new Error("cards not found");
  start = s;
  end = h.indexOf("\n    </div>", h.indexOf("來源：肯恩", u)) + 11;
}
h = h.slice(0, start) + card + h.slice(end);
fs.writeFileSync(file, h);
console.log("ok");
