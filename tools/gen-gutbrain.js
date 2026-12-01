// 產生「情緒創傷・靈性困擾」中的腸腦軸說明與兩張示意圖（<!--GUT-->…<!--/GUT-->）
// 圖一改繪自 Mayer EA. Nat Rev Neurosci 2011；圖二改繪自 Mol Psychiatry 2023
const fs = require("fs");
const file = process.argv[2];
let h = fs.readFileSync(file, "utf8");

const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.fs || 14}" font-weight="${o.w || 600}" fill="${o.c || "var(--ink)"}">${s}</text>`;
const box = (cx, y, w, lines, fill, ink) => {
  const hh = lines.length * 18 + 12;
  return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${hh}" rx="8" fill="${fill}" stroke="${ink}" stroke-opacity=".35"/>
    ${lines.map((l, i) => T(cx, y + 21 + i * 18, l, { fs: 13.5, c: "var(--ink)" })).join("")}`;
};
const up = (x, y1, y2, c = "var(--muted)") => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${c}" stroke-width="2.2" marker-end="url(#gbAh)"/>`;
const bigUp = (x, y, c) => `<path d="M${x} ${y} l14 16 h-8 v16 h-12 v-16 h-8 Z" fill="${c}" fill-opacity=".55"/>`;

// ========== 圖一：腸腦軸（腸道訊號如何上傳大腦）==========
const villi = Array.from({ length: 11 }, (_, i) => {
  const x = 210 + i * 34;
  return `C${x + 4} 318 ${x + 4} 262 ${x + 13} 262 C${x + 22} 262 ${x + 22} 318 ${x + 26} 318`;
}).join(" ");
const BLUE = "#d6ecf6", BLUEi = "#3a8fbf", PURP = "#e4def2", PURPi = "#6d5d9c", NERVE = "#2f9a5a";

const fig1 = `<svg viewBox="0 0 780 450" role="img" aria-label="腸腦軸示意圖：腸道中的微生物、抗原、營養素、毒素與刺激物、機械牽拉力，經由免疫訊號、神經傳導物質與力學訊號，透過迷走神經與脊椎神經的傳入纖維傳到腦幹與脊髓；腸道健康時帶來體內恆定、飽足感與愉悅，受擾時則可能出現痛、噁、餓，以及心因性疼痛、憂鬱焦慮、疲倦反感與難以抑制的渴求">
  <defs><marker id="gbAh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--muted)"/></marker></defs>
  <g font-family="sans-serif">
    <!-- 腦幹、脊髓 -->
    <path d="M300 18 C318 10 342 10 360 18 C372 24 368 40 356 44 L346 62 L314 62 L304 44 C292 40 288 24 300 18 Z" fill="var(--bg)" stroke="var(--muted)" stroke-width="1.6"/>
    ${T(330, 36, "腦幹", { fs: 15, w: 800 })}
    <ellipse cx="500" cy="38" rx="34" ry="24" fill="#f6ead8" stroke="var(--muted)" stroke-width="1.6"/>
    <path d="M488 26 C496 34 496 42 488 50 M512 26 C504 34 504 42 512 50" fill="none" stroke="#c7a27a" stroke-width="5" stroke-linecap="round"/>
    ${T(500, 78, "脊髓", { fs: 15, w: 800 })}

    <!-- 傳入神經 -->
    <path d="M300 300 C300 230 262 160 270 110 C276 80 300 66 316 56" fill="none" stroke="${NERVE}" stroke-width="3"/>
    <path d="M330 300 C334 230 300 170 304 120 C306 90 318 72 326 60" fill="none" stroke="${NERVE}" stroke-width="3"/>
    <circle cx="272" cy="112" r="6" fill="${NERVE}"/><circle cx="305" cy="122" r="6" fill="${NERVE}"/>
    ${T(214, 106, "迷走神經", { fs: 14, w: 700, c: NERVE })}${T(214, 124, "傳入纖維", { fs: 14, w: 700, c: NERVE })}
    <path d="M520 304 C520 240 556 180 548 120 C544 90 526 70 512 58" fill="none" stroke="${NERVE}" stroke-width="3"/>
    <circle cx="548" cy="122" r="6" fill="${NERVE}"/>
    ${T(612, 116, "脊椎神經", { fs: 14, w: 700, c: NERVE })}${T(612, 134, "傳入纖維", { fs: 14, w: 700, c: NERVE })}

    <!-- 訊號 -->
    ${box(250, 176, 128, ["免疫與", "組織防禦訊號"], BLUE, BLUEi)}
    ${box(420, 150, 112, ["神經傳導物質"], BLUE, BLUEi)}
    ${box(600, 176, 128, ["力學訊號與", "組織防禦訊號"], BLUE, BLUEi)}
    ${up(250, 258, 228)}${up(420, 258, 186)}${up(600, 258, 228)}

    <!-- 腸道壁 -->
    <path d="M200 318 ${villi} L590 318 L590 344 L200 344 Z" fill="#efe4cf" stroke="#b39a6c" stroke-width="1.6"/>
    <circle cx="238" cy="300" r="3" fill="${BLUEi}"/><circle cx="246" cy="292" r="3" fill="${BLUEi}"/><circle cx="230" cy="306" r="3" fill="${BLUEi}"/>
    <rect x="356" y="298" width="9" height="13" rx="3" fill="#b9a6e0"/><rect x="430" y="298" width="9" height="13" rx="3" fill="#f2c38a"/>
    ${T(360, 334, "腸泌細胞", { fs: 11, w: 500, c: "var(--muted)" })}${T(436, 334, "腸嗜鉻細胞", { fs: 11, w: 500, c: "var(--muted)" })}
    ${T(194, 336, "腸道壁", { fs: 14, w: 700, a: "end" })}

    <!-- 輸入 -->
    ${up(240, 388, 350)}${up(345, 388, 350)}${up(450, 388, 350)}
    <path d="M610 300 C628 316 628 336 612 352" fill="none" stroke="var(--muted)" stroke-width="2.2" marker-start="url(#gbAh)" marker-end="url(#gbAh)"/>
    ${box(240, 390, 104, ["微生物、抗原"], PURP, PURPi)}
    ${box(345, 390, 76, ["營養素"], PURP, PURPi)}
    ${box(462, 390, 112, ["毒素與刺激物"], PURP, PURPi)}
    ${T(610, 378, "機械牽拉力", { fs: 13, w: 600 })}

    <!-- 左：腸道健康時 -->
    ${T(74, 30, "腸道健康時", { fs: 13, w: 700, c: "var(--calm)" })}
    ${T(74, 80, "健康愉悅", { fs: 17, w: 800, c: "var(--calm)" })}
    ${bigUp(74, 104, "var(--calm)")}
    ${T(74, 172, "飽足感", { fs: 17, w: 800, c: "var(--calm)" })}
    ${bigUp(74, 196, "var(--calm)")}
    ${T(74, 264, "體內恆定", { fs: 17, w: 800, c: "var(--calm)" })}

    <!-- 右：腸道受擾時 -->
    ${T(706, 30, "腸道受擾時", { fs: 13, w: 700, c: "var(--alert)" })}
    ${T(706, 58, "心因性疼痛", { fs: 15, w: 800, c: "var(--alert)" })}
    ${T(706, 80, "憂鬱、焦慮", { fs: 15, w: 800, c: "var(--alert)" })}
    ${T(706, 102, "疲倦、反感", { fs: 15, w: 800, c: "var(--alert)" })}
    ${T(706, 124, "難抑的渴求", { fs: 15, w: 800, c: "var(--alert)" })}
    ${bigUp(706, 140, "var(--alert)")}
    ${T(706, 206, "痛、噁、餓", { fs: 17, w: 800, c: "var(--alert)" })}
    ${bigUp(706, 224, "var(--alert)")}
    ${T(706, 284, "黏膜發炎", { fs: 15, w: 800, c: "var(--alert)" })}
    ${T(706, 306, "毒素刺激", { fs: 15, w: 800, c: "var(--alert)" })}
    ${T(706, 328, "缺乏營養", { fs: 15, w: 800, c: "var(--alert)" })}
  </g>
</svg>`;

// ========== 圖二：慢性壓力老鼠的腸道菌叢移植實驗 ==========
const mouse = (x, y, s = 1, fill = "var(--ink)") => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-34 6 C-40 -12 -16 -22 6 -18 C20 -16 30 -10 36 -2 L44 2 C46 6 42 8 38 8 L-28 10 C-34 10 -34 8 -34 6 Z" fill="${fill}" fill-opacity=".85"/>
    <circle cx="18" cy="-16" r="7" fill="${fill}" fill-opacity=".85"/><circle cx="18" cy="-16" r="3.5" fill="#f2b8c6"/>
    <circle cx="34" cy="-4" r="1.6" fill="#fff"/>
    <path d="M-34 4 C-50 2 -56 14 -70 10" fill="none" stroke="${fill}" stroke-opacity=".85" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
const bugs = (cx, cy, ring) => `<circle cx="${cx}" cy="${cy}" r="17" fill="var(--paper)" stroke="${ring}" stroke-width="2.4"/>
    ${[["#e0533d", -7, -6, 30], ["#3c8dd6", 4, -8, -20], ["#3faa5a", 6, 4, 40], ["#f0a830", -6, 6, -40], ["#9a5cc8", 0, 0, 80]].map(([c, dx, dy, r]) =>
      `<rect x="${cx + dx - 4}" y="${cy + dy - 1.6}" width="8" height="3.2" rx="1.6" fill="${c}" transform="rotate(${r} ${cx + dx} ${cy + dy})"/>`).join("")}`;
const down = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="var(--muted)" stroke-width="5" stroke-opacity=".55" marker-end="url(#fmAh)"/>`;

const ORANGE = "#e8692a", GREY = "#9aa0a8";
const cx0 = 470, cw = 230, cyB = 280, cyT = 60;        // 長條圖座標
const yv = v => cyB - v / 1.5 * (cyB - cyT);
const bars = [["Th", 0.56, "*", "多巴胺合成"], ["Ddc", 0.62, "**", "多巴胺／|血清素合成"], ["GluR1", 0.61, "**", "麩胺酸受體"]];
const barsSvg = bars.map(([n, v, star, note], i) => {
  const gx = cx0 + 22 + i * 72;
  return `<rect x="${gx}" y="${yv(1)}" width="24" height="${cyB - yv(1)}" fill="${GREY}"/>
    <rect x="${gx + 26}" y="${yv(v)}" width="24" height="${cyB - yv(v)}" fill="${ORANGE}"/>
    ${T(gx + 38, yv(v) - 8, star, { fs: 18, w: 800 })}
    ${T(gx + 25, cyB + 18, n, { fs: 13, w: 700 })}
    ${note.split("|").map((l, k) => T(gx + 25, cyB + 33 + k * 13, l, { fs: 10.5, w: 500, c: "var(--muted)" })).join("")}`;
}).join("");

const fig2 = `<svg viewBox="0 0 720 400" role="img" aria-label="動物實驗示意圖：把長期慢性壓力老鼠的腸道菌叢移植給正常老鼠，兩小時後腦幹孤束核的神經活化明顯增加；大腦中與多巴胺、血清素合成相關的基因（Th、Ddc）及麩胺酸受體 GluR1 的表現約降為對照組的六成">
  <defs><marker id="fmAh" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="var(--muted)" fill-opacity=".8"/></marker>
    <radialGradient id="ntsHot"><stop offset="0" stop-color="#ff3b2f" stop-opacity=".95"/><stop offset="1" stop-color="#7a0f0a" stop-opacity=".25"/></radialGradient></defs>
  <g font-family="sans-serif">
    <!-- 供菌老鼠 -->
    ${mouse(120, 66)}${bugs(84, 30, "#e0533d")}
    <path d="M140 20 l-8 14 h8 l-6 14" fill="none" stroke="#e0331d" stroke-width="3" stroke-linejoin="round"/>
    ${T(120, 100, "長期慢性壓力", { fs: 14, w: 800, c: "var(--alert)" })}
    ${mouse(310, 66)}${bugs(274, 30, GREY)}
    ${T(310, 100, "正常環境長大", { fs: 14, w: 800 })}

    <!-- 移植 -->
    ${down(120, 110, 146)}${down(310, 110, 146)}
    ${T(215, 134, "移植腸道菌叢給正常老鼠", { fs: 13, w: 700, c: "var(--muted)" })}
    ${mouse(120, 186)}${mouse(310, 186)}
    <path d="M104 178 C112 168 126 166 134 172" fill="none" stroke="#f2b8c6" stroke-width="2.2"/>${T(118, 210, "迷走神經", { fs: 11, w: 500, c: "var(--muted)" })}
    <path d="M294 178 C302 168 316 166 324 172" fill="none" stroke="#f2b8c6" stroke-width="2.2"/>${T(308, 210, "迷走神經", { fs: 11, w: 500, c: "var(--muted)" })}

    ${down(120, 220, 252)}${down(310, 220, 252)}
    ${T(215, 242, "兩小時後", { fs: 13, w: 700, c: "var(--muted)" })}

    <!-- 腦幹孤束核 -->
    <rect x="48" y="266" width="144" height="70" rx="6" fill="#1a1010"/>
    <ellipse cx="88" cy="300" rx="34" ry="28" fill="url(#ntsHot)"/><ellipse cx="152" cy="300" rx="34" ry="28" fill="url(#ntsHot)"/>
    ${T(88, 330, "NTS", { fs: 10, w: 700, c: "#fff" })}${T(152, 330, "NTS", { fs: 10, w: 700, c: "#fff" })}
    <rect x="238" y="266" width="144" height="70" rx="6" fill="#140f1c"/>
    ${T(278, 330, "NTS", { fs: 10, w: 700, c: "#bbb" })}${T(342, 330, "NTS", { fs: 10, w: 700, c: "#bbb" })}
    ${T(120, 356, "腦幹（孤束核）", { fs: 13, w: 700 })}${T(120, 374, "神經活化明顯增加", { fs: 13, w: 800, c: "var(--alert)" })}
    ${T(310, 356, "腦幹（孤束核）", { fs: 13, w: 700 })}${T(310, 374, "無明顯活化", { fs: 13, w: 600, c: "var(--muted)" })}

    <!-- 長條圖 -->
    ${T(cx0 + 118, 34, "大腦基因表現（相對值）", { fs: 14, w: 800 })}
    <line x1="${cx0}" y1="${cyT - 6}" x2="${cx0}" y2="${cyB}" stroke="var(--ink)" stroke-width="1.6"/>
    <line x1="${cx0}" y1="${cyB}" x2="${cx0 + cw}" y2="${cyB}" stroke="var(--ink)" stroke-width="1.6"/>
    ${[0, 0.5, 1, 1.5].map(v => `<line x1="${cx0 - 5}" y1="${yv(v)}" x2="${cx0}" y2="${yv(v)}" stroke="var(--ink)"/>${T(cx0 - 9, yv(v) + 4, v.toFixed(1), { fs: 11, w: 500, a: "end" })}`).join("")}
    <line x1="${cx0}" y1="${yv(1)}" x2="${cx0 + cw}" y2="${yv(1)}" stroke="var(--muted)" stroke-dasharray="4 4"/>
    ${barsSvg}
    <rect x="${cx0}" y="340" width="14" height="14" fill="${GREY}"/>${T(cx0 + 20, 352, "接受正常老鼠的菌叢", { fs: 12.5, w: 600, a: "start" })}
    <rect x="${cx0}" y="362" width="14" height="14" fill="${ORANGE}"/>${T(cx0 + 20, 374, "接受慢性壓力老鼠的菌叢", { fs: 12.5, w: 600, a: "start" })}
    ${T(cx0 + cw, 392, "* p&lt;0.05　** p&lt;0.01", { fs: 10.5, w: 500, a: "end", c: "var(--muted)" })}
  </g>
</svg>`;

const html = `<details class="more"><summary>延伸：壓力如何透過「腸腦軸」影響身體？（含研究證據）</summary>
        <p><b>壓力會透過「腸腦軸」影響身體：</b>腸道與大腦透過迷走神經與脊椎神經雙向溝通。長期的心理壓力會改變腸道菌叢與腸道環境，這些變化又會經由神經回傳大腦，可能表現為疼痛、噁心、疲倦，或憂鬱、焦慮、難以抑制的渴求等身心症狀。</p>
        <figure class="diagram gut">${fig1}<figcaption>腸腦軸示意圖。改繪自 Mayer EA. Gut feelings: the emerging biology of gut–brain communication. <i>Nat Rev Neurosci</i>. 2011;12(8):453–466.</figcaption></figure>
        <p><b>動物研究的證據：</b>把「長期承受慢性壓力」老鼠的腸道菌叢移植給正常老鼠，兩小時後，受移植老鼠的腦幹（孤束核）神經活化明顯增加；大腦中與多巴胺、血清素合成相關的基因表現也顯著下降。這些效應需要迷走神經完整，顯示壓力的影響可以透過腸道菌叢與迷走神經「傳遞」到大腦。</p>
        <figure class="diagram gut">${fig2}<figcaption>慢性壓力老鼠的腸道菌叢移植實驗。改繪自 Gut microbiota changes require vagus nerve integrity to promote depressive-like behaviors in mice. <i>Mol Psychiatry</i>. 2023;28(7):3002–3012.</figcaption></figure>
        </details>`;

const re = /<!--GUT-->[\s\S]*?<!--\/GUT-->/;
const block = `<!--GUT-->${html}<!--/GUT-->`;
if (re.test(h)) h = h.replace(re, block);
else {
  const m = h.match(/<p><b>腸腦相通：<\/b>[^\n]*<\/p>/);
  if (!m) throw new Error("gut paragraph not found");
  h = h.replace(m[0], block);
}
fs.writeFileSync(file, h);
console.log("ok");
