// 產生「毒素累積」兩張示意圖（毒物在體內的路徑、劑量與反應），放進八大因素「毒素累積」說明中（<!--TOX-->…<!--/TOX-->）
const fs = require("fs");
const file = process.argv[2];
let h = fs.readFileSync(file, "utf8");

const box = (x, y, w, hh, lines, opt = {}) => {
  const fill = opt.fill || "var(--paper)", stroke = opt.stroke || "var(--muted)";
  const fs_ = opt.fs || 15, lh = fs_ + 4;
  const cy = y + hh / 2 - (lines.length - 1) * lh / 2 + fs_ * 0.35;
  return `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
    ${lines.map((t, i) => `<text x="${x + w / 2}" y="${cy + i * lh}" text-anchor="middle" font-size="${fs_}" font-weight="${opt.bold ? 700 : 600}" fill="var(--ink)">${t}</text>`).join("")}`;
};
const arr = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || "var(--ink)"}" stroke-width="${o.w || 2.4}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} marker-end="url(#${o.m || "tkAh"})"${o.both ? ` marker-start="url(#${o.m || "tkAh"})"` : ""}/>`;
const vtext = (x, y, s, o = {}) => s.split("").map((ch, i) => `<text x="${x}" y="${y + i * (o.fs || 15) * 1.1}" text-anchor="middle" font-size="${o.fs || 15}" fill="${o.c || "var(--ink)"}" font-weight="${o.bold ? 700 : 500}">${ch}</text>`).join("");

// ========== 圖一：毒物在體內的路徑（吸收 → 分布 → 生物轉化 → 排出）==========
const fig1 = `<svg viewBox="0 0 640 540" role="img" aria-label="外來物質經呼吸道吸入、皮膚接觸、食入消化道而被吸收，進入循環系統後分布到組織器官累積或作用，經肝臟生物轉化，最後經汗液、唾液、乳汁、呼氣、尿液、糞便排出">
  <defs>
    <marker id="tkAh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--ink)"/></marker>
    <marker id="tkAhG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--muted)"/></marker>
  </defs>
  <g font-family="sans-serif">
    <!-- 外來物質 -->
    <text x="268" y="24" text-anchor="middle" font-size="17" font-weight="700" fill="var(--alert)">外來物質（Xenobiotics）</text>
    <path d="M218 34 L318 34 L318 52 L338 52 L268 82 L198 52 L218 52 Z" fill="var(--alert)" fill-opacity=".8"/>
    <text x="268" y="106" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ink)" letter-spacing="10">吸收</text>

    <!-- 身體屏障 -->
    <rect x="30" y="150" width="580" height="290" rx="14" fill="var(--night-soft)" stroke="var(--night)" stroke-width="2.4"/>
    <rect x="44" y="140" width="84" height="20" fill="var(--paper)"/>
    <text x="86" y="156" text-anchor="middle" font-size="15" font-weight="700" fill="var(--night)">身體屏障</text>

    <!-- 進入途徑 -->
    ${arr(232, 114, 232, 222)}
    ${vtext(214, 128, "呼吸道吸入", { fs: 14 })}
    ${arr(300, 114, 300, 222)}
    ${vtext(318, 128, "皮膚接觸", { fs: 14 })}
    <text x="540" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">食入</text>
    ${arr(540, 110, 540, 150)}

    <!-- 消化道（右側直通） -->
    <rect x="524" y="150" width="32" height="236" fill="var(--paper)" fill-opacity=".7" stroke="var(--muted)" stroke-width="1.4"/>
    ${vtext(540, 172, "消化道", { fs: 14, bold: true })}

    <!-- 循環系統 -->
    ${box(200, 222, 210, 66, ["循環系統"], { fs: 18, bold: true, stroke: "var(--night)" })}

    <!-- 組織／器官 -->
    ${box(48, 196, 108, 52, ["組織／器官", "（累積）"], { fs: 14 })}
    ${box(48, 262, 108, 52, ["組織／器官", "（作用）"], { fs: 14 })}
    ${arr(162, 230, 194, 244, { both: true, m: "tkAhG", c: "var(--muted)" })}
    ${arr(162, 282, 194, 268, { both: true, m: "tkAhG", c: "var(--muted)" })}

    <!-- 肝臟、膽囊 -->
    ${box(432, 232, 76, 46, ["肝臟"], { fs: 16, bold: true, fill: "var(--moon-soft)" })}
    <text x="470" y="296" text-anchor="middle" font-size="13" fill="var(--moon)" font-weight="700">生物轉化</text>
    ${arr(416, 255, 428, 255, { both: true, m: "tkAhG", c: "var(--muted)" })}
    ${box(440, 168, 60, 38, ["膽囊"], { fs: 15 })}
    ${arr(470, 230, 470, 210, { m: "tkAhG", c: "var(--muted)" })}
    ${arr(502, 187, 522, 187, { m: "tkAhG", c: "var(--muted)" })}

    <!-- 分布 -->
    <text x="305" y="318" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ink)" letter-spacing="10">分布</text>
    ${arr(270, 292, 232, 338, { m: "tkAhG", c: "var(--muted)" })}
    ${arr(305, 326, 305, 338, { m: "tkAhG", c: "var(--muted)" })}
    ${arr(340, 292, 378, 338, { m: "tkAhG", c: "var(--muted)" })}

    <!-- 排出器官 -->
    ${box(206, 342, 52, 70, ["分泌", "腺"], { fs: 15, bold: true })}
    ${box(280, 342, 52, 70, ["肺", "臟"], { fs: 15, bold: true })}
    ${box(354, 342, 52, 70, ["腎", "臟"], { fs: 15, bold: true })}
    ${box(520, 390, 40, 44, ["直腸"], { fs: 13, bold: true })}

    <!-- 排出 -->
    ${arr(232, 412, 232, 492, { c: "var(--calm)", m: "tkAh" })}
    ${arr(306, 412, 306, 492, { c: "var(--calm)", m: "tkAh" })}
    ${arr(380, 412, 380, 492, { c: "var(--calm)", m: "tkAh" })}
    ${arr(540, 434, 540, 492, { c: "var(--calm)", m: "tkAh" })}
    <g font-size="14" font-weight="600" fill="var(--ink)" text-anchor="middle">
      <text x="196" y="462">汗液</text><text x="196" y="480">唾液</text><text x="196" y="498">乳汁</text>
      <text x="326" y="470">呼氣</text><text x="400" y="470">尿液</text><text x="562" y="470" text-anchor="start">糞便</text>
    </g>
    <text x="380" y="528" text-anchor="middle" font-size="18" font-weight="800" fill="var(--calm)" letter-spacing="10">排出</text>
  </g>
</svg>`;

// ========== 圖二：劑量與反應（營養素 vs 非營養性毒物）==========
const X0 = 86, X1 = 560, YD = 52, YH = 214, YB = 352;   // 死亡線、恆定線、基線
const fig2 = `<svg viewBox="0 0 700 410" role="img" aria-label="劑量與反應示意圖：生理必需營養物質呈 U 型曲線，太少或太多都會造成傷害，介於最低安全值與最高安全值之間維持生理恆定；非營養性的毒物則隨劑量增加，反應一路上升">
  <defs>
    <marker id="drAh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--ink)"/></marker>
    <marker id="drAhM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--muted)"/></marker>
  </defs>
  <g font-family="sans-serif">
    <!-- 區間底色 -->
    <rect x="${X0}" y="${YD}" width="${X1 - X0}" height="${YH - YD}" fill="var(--alert)" fill-opacity=".06"/>
    <!-- 座標軸 -->
    <path d="M${X0} ${YD - 18} L${X0} ${YB} L${X1 + 20} ${YB}" fill="none" stroke="var(--ink)" stroke-width="2"/>
    ${vtext(44, 196, "反應", { fs: 17, bold: true })}
    <text x="${X0 - 10}" y="${YD + 5}" text-anchor="end" font-size="15" font-weight="700" fill="var(--alert)">死亡</text>
    <line x1="${X0}" y1="${YD}" x2="${X1 + 30}" y2="${YD}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
    <line x1="${X0}" y1="${YH}" x2="${X1 + 30}" y2="${YH}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/>
    <text x="262" y="${YH - 8}" font-size="14" font-weight="700" fill="var(--muted)">生理恆定狀態（Homeostasis）</text>
    <!-- 劑量增加 -->
    <text x="${X0 + 60}" y="${YB + 36}" font-size="17" font-weight="700" fill="var(--ink)">劑量增加</text>
    <path d="M${X0 + 140} ${YB + 30} L${X0 + 300} ${YB + 30} L${X0 + 300} ${YB + 24} L${X0 + 316} ${YB + 31} L${X0 + 300} ${YB + 38} L${X0 + 300} ${YB + 32} L${X0 + 140} ${YB + 32} Z" fill="var(--ink)"/>

    <!-- 最高安全值垂直線 -->
    <line x1="470" y1="${YH}" x2="470" y2="${YB}" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="5 4"/>

    <!-- 曲線：非營養性毒物（紅） -->
    <path d="M${X0 + 10} ${YB - 2} C230 ${YB - 3} 340 ${YB - 14} 410 328 C446 316 464 282 470 ${YH} C478 150 500 70 540 ${YD}" fill="none" stroke="var(--alert)" stroke-width="3.5"/>
    <!-- 曲線：生理必需營養物質（綠） -->
    <path d="M${X0 + 4} ${YD} L120 ${YD} C190 ${YD} 205 150 220 ${YH} C232 270 250 300 300 302 L420 302 C455 300 466 270 470 ${YH} C478 150 500 70 540 ${YD}" fill="none" stroke="var(--calm)" stroke-width="3.5"/>

    <!-- 曲線標籤 -->
    <text x="238" y="122" font-size="16" font-weight="800" fill="var(--calm)">生理必需營養物質</text>
    <text x="${X0 + 14}" y="${YB - 16}" font-size="16" font-weight="800" fill="var(--alert)">非營養性的毒物</text>

    <!-- 安全值 -->
    <text x="104" y="262" font-size="14" font-weight="700" fill="var(--ink)">最低安全值</text>
    ${arr(178, 258, 214, 226, { w: 1.6, m: "drAh" })}
    <text x="478" y="300" font-size="14" font-weight="700" fill="var(--ink)">最高安全值</text>
    ${arr(500, 306, 474, 330, { w: 1.6, m: "drAh" })}

    <!-- 右側區間 -->
    ${arr(596, YD + 4, 596, YH - 4, { both: true, dash: "4 3", w: 1.6, m: "drAhM", c: "var(--muted)" })}
    ${arr(596, YH + 4, 596, YB - 4, { both: true, dash: "4 3", w: 1.6, m: "drAhM", c: "var(--muted)" })}
    <text x="608" y="${(YD + YH) / 2 + 5}" font-size="15" font-weight="800" fill="var(--alert)">產生毒性</text>
    <text x="608" y="${(YD + YH) / 2 + 24}" font-size="15" font-weight="800" fill="var(--alert)">區間</text>
    <text x="608" y="${(YH + YB) / 2 + 5}" font-size="15" font-weight="800" fill="var(--calm)">無效應</text>
    <text x="608" y="${(YH + YB) / 2 + 24}" font-size="15" font-weight="800" fill="var(--calm)">區間</text>
  </g>
</svg>`;

const html = `<h4 class="fig-title">毒物進入人體後的旅程：吸收 → 分布 → 轉化 → 排出</h4>
        <figure class="diagram tox">${fig1}<figcaption>示意圖：外來物質經呼吸、皮膚、飲食進入人體，在循環系統中分布、累積或作用，經肝臟生物轉化後排出。改繪自陳健民、黃大駿《新編環境毒物學》</figcaption></figure>`;
const html2 = `<h4 class="fig-title">劑量決定反應：營養素與毒物的差別</h4>
        <figure class="diagram tox">${fig2}<figcaption>示意圖：生理必需營養物質太少或太多都有害；非營養性的毒物則劑量越高、反應越大。改繪自陳健民、黃大駿《新編環境毒物學》</figcaption></figure>`;

// 圖一 → 毒素累積
const reTox = /<!--TOX-->[\s\S]*?<!--\/TOX-->/;
if (!reTox.test(h)) throw new Error("TOX block not found");
h = h.replace(reTox, `<!--TOX-->${html}<!--/TOX-->`);

// 圖二 → 營養缺乏
const reNut = /<!--NUT-->[\s\S]*?<!--\/NUT-->/;
const block2 = `<!--NUT-->${html2}<!--/NUT-->`;
if (reNut.test(h)) h = h.replace(reNut, block2);
else {
  const anchor = "都會影響睡眠所需的神經傳導物質。</p>";
  if (!h.includes(anchor)) throw new Error("nutrition anchor not found");
  h = h.replace(anchor, anchor + "\n        " + block2);
}
fs.writeFileSync(file, h);
console.log("ok");
