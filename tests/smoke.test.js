#!/usr/bin/env node
/* تست دود کتابچه گو: چیدمان، داده، و جا شدن هر درس در یک صفحه A7 */
const assert = require('assert');
const fs = require('fs');
const impose = require('../impose.js');

global.window = {};
eval(fs.readFileSync(__dirname + '/../booklet-data.js', 'utf8'));
const B = window.BOOKLET;

// ۱) داده کامل است
assert.strictEqual(B.lessons.length, 480, 'lessons');
assert.strictEqual(B.chapters.length, 18, 'chapters');
assert.deepStrictEqual(B.lessons.map(l => l.id), Array.from({ length: 480 }, (_, i) => i + 1), 'ids 1..480 in order');
for (const l of B.lessons) {
  assert.ok(l.text && l.text.length <= 230, `lesson ${l.id} text`);
  assert.ok(l.code && l.code.split('\n').length <= 10, `lesson ${l.id} code lines`);
  assert.ok(l.tip && l.tip.length <= 95, `lesson ${l.id} tip`);
  // اگر کد با بلاک باز تمام می‌شود، حتماً «…» دارد (گزیده است، نه بریده ناقص)
  const open = (l.code.match(/{/g) || []).length;
  const close = (l.code.match(/}/g) || []).length;
  if (open > close) assert.ok(l.code.includes('…'), `lesson ${l.id} truncated code needs ellipsis`);
}

// ۲) چیدمان: بعد از برش و چیدن به ترتیب سطری، ترتیب صفحه‌ها ۰ تا N-1 است
for (const n of [1, 15, 16, 17, 100, 480, 481]) {
  assert.deepStrictEqual(impose.stackingOrder(n), Array.from({ length: n }, (_, i) => i), `stacking ${n}`);
}
// ۳) هر برگ ۱۶ صفحه دارد و پشت، آینه جلو است (ستون‌ها جابه‌جا می‌شوند)
const sheets = impose.buildSheets(480);
assert.strictEqual(sheets.length, 30, '480 pages = 30 sheets');
assert.deepStrictEqual(sheets[0].front, [0, 2, 4, 6, 8, 10, 12, 14]);
assert.deepStrictEqual(sheets[0].back, [3, 1, 7, 5, 11, 9, 15, 13]);
assert.strictEqual(impose.buildSheets(481).length, 31, '481 pages (with cover) = 31 sheets');

// ۴) برآورد ارتفاع هر صفحه A7 زیر سقف است (مثل generate-data.js)
function estHeight(text, code, tip) {
  const tl = Math.ceil(text.length / 40);
  const cl = code.split('\n').reduce((a, ln) => a + Math.max(1, Math.ceil(ln.length / 52)), 0);
  const pl = Math.ceil(tip.length / 40);
  return 14 + tl * 4.5 + cl * 3.45 + pl * 4.0;
}
let worst = { h: 0, id: 0 };
for (const l of B.lessons) {
  const h = estHeight(l.text, l.code, l.tip);
  if (h > worst.h) worst = { h, id: l.id };
  assert.ok(h <= 65, `lesson ${l.id} est height ${h}mm`);
}

// ۵) چیدمان گرید باید LTR باشد تا ترتیب DOM دقیقاً سطریِ فیزیکی شود؛
 // در سند RTL، گرید پیش‌فرض اولین خانه را بالا-راست می‌گذارد و ترتیب چیدن برگه‌ها به‌هم می‌خورد
const css = fs.readFileSync(__dirname + '/../styles.css', 'utf8');
assert.ok(/\.sheet\{[^}]*direction:ltr/.test(css), 'sheet must be direction:ltr');
assert.ok(/\.mini-sheet\{[^}]*direction:ltr/.test(css), 'mini-sheet must be direction:ltr');
assert.ok(/\.a7\{[^}]*direction:rtl/.test(css), 'a7 content must stay direction:rtl');
// ۶) دو دایره پانچ در یک‌سوم و دوسوم ارتفاع صفحه
assert.ok(/\.a7 \.punch\.p1\{top:24\.75mm\}/.test(css), 'punch p1 at 1/3 height');
assert.ok(/\.a7 \.punch\.p2\{top:49\.5mm\}/.test(css), 'punch p2 at 2/3 height');

// ۷) پیش‌نمایش تمام‌صفحه: دکمه، لایه، دکمه تمام‌صفحه، و قانون‌های .a7 بیرون از @media print
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
assert.ok(html.includes('id="previewBtn"'), 'preview button');
assert.ok(html.includes('id="viewer"'), 'viewer overlay');
assert.ok(html.includes('id="viewerFsBtn"'), 'fullscreen button');
const appJs = fs.readFileSync(__dirname + '/../app.js', 'utf8');
assert.ok(appJs.includes('function openViewer'), 'openViewer');
assert.ok(appJs.includes('requestFullscreen'), 'fullscreen toggle');
assert.ok(css.indexOf('.a7{') !== -1 && css.indexOf('.a7{') < css.indexOf('@media print'), 'a7 rules must live outside @media print so the viewer can use them');

console.log(`SMOKE OK: 480 lessons, 30 sheets, worst est height ${worst.h.toFixed(1)}mm (lesson ${worst.id})`);
