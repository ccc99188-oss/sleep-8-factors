// 產生「干擾場 → 症狀」時序示意圖，放進八大因素「能量紊亂」的干擾場解說中（<!--IFIELD-->…<!--/IFIELD-->）
const fs = require("fs");
const file = process.argv[2];
let h = fs.readFileSync(file, "utf8");

const svg = `<figure class="diagram ifield-fig"><svg viewBox="0 0 640 380" role="img" aria-label="干擾場示意圖：先前的疾病、外傷、手術、感染、發炎形成干擾場；干擾場到症狀的時序變化大，可能即時、也可能多年後；重金屬汙染、化學毒素、內科的疾病、精神壓力是加重因子">
  <defs><marker id="ifAh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="var(--muted)"/></marker></defs>
  <g font-family="sans-serif">
    <!-- 干擾場的來源 -->
    <g font-size="19" fill="var(--muted)" text-anchor="middle">
      <text x="130" y="34">先前的疾病</text>
      <text x="130" y="64">外傷、手術</text>
      <text x="130" y="94">感染、發炎</text>
    </g>
    <!-- 干擾場 -->
    <circle cx="130" cy="178" r="64" fill="var(--line)"/>
    <text x="130" y="186" text-anchor="middle" font-size="24" font-weight="700" fill="var(--ink)">干擾場</text>
    <!-- 時序 -->
    <line x1="214" y1="178" x2="420" y2="178" stroke="var(--muted)" stroke-width="5" stroke-dasharray="3 6" stroke-linecap="round" marker-end="url(#ifAh)"/>
    <text x="318" y="152" text-anchor="middle" font-size="21" font-weight="800" fill="var(--alert)">時序變化大！</text>
    <text x="318" y="210" text-anchor="middle" font-size="16" font-weight="600" fill="var(--alert)">可能即時、也可能多年後</text>
    <!-- 症狀 -->
    <circle cx="500" cy="178" r="70" fill="none" stroke="#f3cdb5" stroke-width="1.5"/>
    <circle cx="500" cy="178" r="60" fill="#f6c7a8"/>
    <text x="500" y="186" text-anchor="middle" font-size="24" font-weight="700" fill="#3a2a20">症狀</text>
    <!-- 加重因子 -->
    <path d="M318 226 L346 254 L332 254 L332 282 L304 282 L304 254 L290 254 Z" fill="var(--ink)" fill-opacity=".7"/>
    <g font-size="19" fill="var(--ink)" text-anchor="middle" font-weight="600">
      <text x="318" y="316">重金屬汙染、化學毒素</text>
      <text x="318" y="346">內科的疾病、精神壓力</text>
    </g>
    <text x="318" y="372" text-anchor="middle" font-size="13" fill="var(--muted)">（加重因子）</text>
  </g>
</svg></figure>`;

const re = /<!--IFIELD-->[\s\S]*?<!--\/IFIELD-->/;
if (!re.test(h)) throw new Error("IFIELD marker not found");
h = h.replace(re, `<!--IFIELD-->${svg}<!--/IFIELD-->`);
fs.writeFileSync(file, h);
console.log("ok");
