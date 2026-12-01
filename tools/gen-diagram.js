// 產生「深睡：慢波 + 腦脊髓液」示意圖 SVG，並替換 index.html 內 figure.diagram 的 <svg>
const fs = require("fs");
const file = process.argv[2];

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
const f1 = n => n.toFixed(1);

function wave(x0, y0, w, fn, step = 2) {
  let d = "";
  for (let x = 0; x <= w; x += step) d += (x ? " L" : "M") + f1(x0 + x) + " " + f1(y0 + fn(x));
  return d;
}

const W = 480, colW = 228, gap = 14, X = [5, 5 + colW + gap];
const cx = i => X[i] + colW / 2;

// 行位置
const R1 = 62, R2 = 184, R3 = 404;   // 腦波、腦、腦脊髓液 列的上緣
const H = 502;

// 波形
const eegAwake = x => rnd() * 18 + Math.sin(x / 4) * 4;
const eegNrem = x => -Math.sin(x / 70 * 2 * Math.PI) * 20 + Math.sin(x / 17 * 2 * Math.PI) * 5 + rnd() * 4;
const csfAwake = x => rnd() * 5;
const csfNrem = x => { const p = (x % 48) / 48; return -Math.exp(-Math.pow((p - 0.4) / 0.08, 2)) * 26 + rnd() * 3; };

// 腦（面向右，額葉在右）——設計在 200x165 的框內
const cerebrum = "M28 88 C18 60 35 25 75 14 C105 4 150 6 175 25 C196 40 202 66 192 84 C186 96 176 100 168 98 C166 110 154 120 138 118 C124 117 112 110 104 104 C90 104 70 104 52 102 C38 100 30 96 28 88 Z";
const sulci = ["M60 30 C70 45 64 58 76 68","M112 10 C108 28 118 40 112 52","M152 18 C142 34 152 44 142 58","M180 44 C168 54 174 66 162 76","M38 58 C54 62 58 74 48 86","M168 94 C150 86 130 89 112 98"].map(d=>'<path d="'+d+'"/>').join("");
const cerebellum = '<ellipse cx="66" cy="114" rx="28" ry="15"/>';
const stem = "M102 100 C105 120 103 140 99 162 L116 162 C120 140 122 120 124 104 Z";
const ventricle = "M70 62 C88 42 132 40 150 56 C132 52 100 54 88 72 Z";
const canal = "M110 72 L108 162";

function brain(i, nrem) {
  const id = nrem ? "n" : "a";
  const tx = cx(i) - 100, ty = R2 + 8;
  const blobs = nrem
    ? [[60, 55, 55], [120, 40, 55], [170, 70, 45], [95, 90, 50]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)" opacity=".85"/>`).join("")
    : [[70, 40, 30], [150, 38, 24]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)" opacity=".7"/>`).join("");
  const csfW = nrem ? 7 : 3;
  return `
  <g transform="translate(${tx} ${ty})">
    <clipPath id="clip-${id}"><path d="${cerebrum}"/></clipPath>
    <!-- 腦脊髓液（外圍） -->
    <path d="${cerebrum}" fill="none" stroke="var(--calm)" stroke-opacity="${nrem ? .35 : .2}" stroke-width="${csfW + 6}"/>
    <path d="${cerebrum}" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5"/>
    <g clip-path="url(#clip-${id})">${blobs}<g fill="none" stroke="var(--muted)" stroke-opacity=".45" stroke-width="1.2">${sulci}</g></g>
    <path d="${cerebrum}" fill="none" stroke="var(--muted)" stroke-width="1.5"/>
    <g fill="var(--paper)" stroke="var(--muted)" stroke-width="1.5">${cerebellum}<path d="${stem}"/></g>
    <path d="${ventricle}" fill="var(--calm)" fill-opacity="${nrem ? .75 : .4}"/>
    <path d="${canal}" stroke="var(--calm)" stroke-width="${nrem ? 4 : 2}" stroke-opacity="${nrem ? .8 : .4}"/>
    ${nrem ? `
    <path class="flow" d="${cerebrum}" fill="none" stroke="var(--calm)" stroke-width="2.5" stroke-dasharray="6 10"/>
    <path class="flow" d="M108 160 L110 74 C100 66 90 66 82 70" fill="none" stroke="var(--calm)" stroke-width="2.5" stroke-dasharray="6 10"/>` : ""}
  </g>`;
}

const t = (x, y, s, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" ${extra}>${s}</text>`;

function column(i, nrem) {
  const x = X[i], c = cx(i);
  const fill = nrem ? "var(--night-soft)" : "var(--bg)";
  const ink = nrem ? "var(--night)" : "var(--muted)";
  return `
  <rect x="${x}" y="6" width="${colW}" height="${H - 12}" rx="16" fill="${fill}" stroke="var(--line)"/>
  ${t(c, 34, nrem ? "深層睡眠 NREM" : "清醒", `font-size="19" font-weight="700" fill="${ink}"`)}

  ${t(c, R1 + 2, "腦波", 'font-size="14" fill="var(--muted)"')}
  <path d="${wave(x + 12, R1 + 40, colW - 24, nrem ? eegNrem : eegAwake)}" fill="none" stroke="${nrem ? "var(--night)" : "var(--muted)"}" stroke-width="${nrem ? 2 : 1.4}" stroke-linejoin="round"/>
  ${t(c, R1 + 88, nrem ? "慢波連續、有節奏" : "快而雜亂", 'font-size="16" fill="var(--ink)"')}

  ${t(c, R2 + 2, "慢波分布", 'font-size="14" fill="var(--muted)"')}
  ${brain(i, nrem)}
  ${t(c, R2 + 196, nrem ? "遍布全腦" : "零星、局部", 'font-size="16" fill="var(--ink)"')}

  ${t(c, R3 + 2, "腦脊髓液訊號", 'font-size="14" fill="var(--muted)"')}
  <path d="${wave(x + 12, R3 + 42, colW - 24, nrem ? csfNrem : csfAwake)}" fill="none" stroke="var(--calm)" stroke-width="${nrem ? 2.2 : 1.4}" stroke-linejoin="round"/>
  ${t(c, R3 + 76, nrem ? "大幅、規律地流動" : "流動微弱", `font-size="16" fill="${nrem ? "var(--calm)" : "var(--ink)"}"`)}`;
}

const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="清醒時腦波快而雜亂、慢波只零星出現、腦脊髓液流動微弱；深層睡眠時慢波連續有節奏並遍布全腦，帶動腦脊髓液大幅規律流動">
        <defs>
          <radialGradient id="glow"><stop offset="0" style="stop-color:var(--night);stop-opacity:.75"/><stop offset="1" style="stop-color:var(--night);stop-opacity:0"/></radialGradient>
        </defs>
        <style>
          .flow { animation: flow 1.6s linear infinite; }
          @keyframes flow { to { stroke-dashoffset: -32; } }
          @media (prefers-reduced-motion: reduce) { .flow { animation: none; } }
        </style>
        <g font-family="sans-serif">${column(0, false)}${column(1, true)}
        </g>
      </svg>`;

let h = fs.readFileSync(file, "utf8");
const re = /(<figure class="diagram">\s*)<svg[\s\S]*?<\/svg>/;
if (!re.test(h)) throw new Error("diagram not found");
h = h.replace(re, `$1${svg}`);
h = h.replace(/(<figure class="diagram">[\s\S]*?<figcaption>)[^<]*(<\/figcaption>)/,
  "$1示意圖：深睡時，大腦的慢波越來越同步，腦脊髓液也跟著大幅、規律地流動，把代謝廢物帶走。（綠色為腦脊髓液）$2");
fs.writeFileSync(file, h);
console.log("ok", svg.length);
