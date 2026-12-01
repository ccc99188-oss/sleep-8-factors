// 產生「情緒創傷・靈性困擾」圖文資訊卡，放在八大因素該項說明的最上方（<!--EMO-->…<!--/EMO-->）
const fs = require("fs");
const file = process.argv[2];
let h = fs.readFileSync(file, "utf8");

const line = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';

// 雙手捧著一顆帶有裂痕的心
const heartHands = `<svg class="emo-ic" viewBox="0 0 96 80" aria-hidden="true">
  <g ${line}>
    <path d="M48 50 C36 42 26 34 26 24 C26 16 32 11 38 11 C43 11 46 14 48 18 C50 14 53 11 58 11 C64 11 70 16 70 24 C70 34 60 42 48 50 Z"/>
    <path d="M48 18 L44 27 L51 32 L45 41" stroke-width="1.8"/>
    <path d="M8 44 C14 52 22 60 34 64 L48 66 L62 64 C74 60 82 52 88 44"/>
    <path d="M8 44 C10 40 15 40 18 44 L26 54"/>
    <path d="M88 44 C86 40 81 40 78 44 L70 54"/>
    <path d="M34 64 L32 74 M62 64 L64 74"/>
  </g>
</svg>`;

// 靜坐的人物與柔和光芒
const meditate = `<svg class="emo-ic" viewBox="0 0 96 80" aria-hidden="true">
  <g ${line}>
    <path d="M48 6 L48 2 M30 12 L27 9 M66 12 L69 9 M22 26 L18 25 M74 26 L78 25" stroke-width="1.6" opacity=".7"/>
    <circle cx="48" cy="20" r="7"/>
    <path d="M48 28 C43 28 40 31 40 37 L40 50 M48 28 C53 28 56 31 56 37 L56 50"/>
    <path d="M41 36 C34 42 30 48 36 54 L44 55 M55 36 C62 42 66 48 60 54 L52 55"/>
    <path d="M20 66 C28 56 40 54 48 60 C56 54 68 56 76 66 C66 72 30 72 20 66 Z"/>
  </g>
  <circle cx="48" cy="40" r="30" fill="currentColor" opacity=".08"/>
</svg>`;

const html = `<div class="emo-card">
          <div class="emo-head">
            <b>情緒創傷・靈性困擾</b>
            <span>Emotional Trauma &amp; Spiritual Distress</span>
          </div>
          <div class="emo-cols">
            <div class="emo-col sage">
              ${heartHands}
              <h5>情緒創傷<small>Emotional Trauma</small></h5>
              <ul><li>童年創傷</li><li>壓抑的情緒</li><li>未解決的心理衝突</li></ul>
            </div>
            <div class="emo-col lav">
              ${meditate}
              <h5>靈性困擾<small>Spiritual Distress</small></h5>
              <ul><li>生命意義的失落</li><li>信仰與價值衝突</li><li>家庭與跨世代議題</li></ul>
            </div>
          </div>
          <svg class="emo-merge" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M100 0 C100 22 200 16 200 34 M300 0 C300 22 200 16 200 34" fill="none" stroke="currentColor" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
          </svg>
          <div class="emo-arrowhead" aria-hidden="true">▾</div>
          <div class="emo-result">
            <b>可能影響身心健康</b>
            <span>慢性壓力・自律神經調節・情緒與身體症狀</span>
          </div>
          <p class="emo-core">「療癒不只是處理身體症狀，也需要關注內在的生命經驗。」</p>
          <p class="emo-src">Adapted from Dr. Dietrich Klinghardt — <a href="klinghardt.html">The Five Levels of Healing</a>.<br>（概念性示意，非已確立的因果機轉。）</p>
        </div>`;

const re = /<!--EMO-->[\s\S]*?<!--\/EMO-->/;
const block = `<!--EMO-->${html}<!--/EMO-->`;
if (re.test(h)) h = h.replace(re, block);
else {
  const i = h.indexOf('id: "emotion"');
  const j = h.indexOf("body: `", i);
  if (i < 0 || j < 0) throw new Error("emotion body not found");
  const k = j + "body: `".length;
  h = h.slice(0, k) + "\n        " + block + h.slice(k);
}
fs.writeFileSync(file, h);
console.log("ok");
