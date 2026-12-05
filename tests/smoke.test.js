#!/usr/bin/env node
/* تست دود کتابچه گو: چیدمان، داده، و جا شدن هر درس در یک صفحه A6 */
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
  assert.ok(l.text && l.text.length <= 520, `lesson ${l.id} text`);
  assert.ok(l.code && l.code.split('\n').length <= 12, `lesson ${l.id} code lines`);
  assert.ok(l.tip, `lesson ${l.id} tip`);
}

// ۲) چیدمان: بعد از برش و چیدن به ترتیب ربع‌ها، ترتیب صفحه‌ها ۰ تا N-1 است
for (const n of [1, 7, 8, 9, 16, 100, 480, 481]) {
  assert.deepStrictEqual(impose.stackingOrder(n), Array.from({ length: n }, (_, i) => i), `stacking ${n}`);
}
// ۳) هر برگ ۸ صفحه دارد و پشت، آینه جلو است
const sheets = impose.buildSheets(480);
assert.strictEqual(sheets.length, 60, '480 pages = 60 sheets');
assert.deepStrictEqual(sheets[0].front, [0, 2, 4, 6]);
assert.deepStrictEqual(sheets[0].back, [3, 1, 7, 5]);

// ۴) برآورد ارتفاع هر صفحه A6 زیر سقف است (مثل generate-data.js)
function estHeight(text, code, tip) {
  const tl = Math.ceil(text.length / 38);
  const cl = code.split('\n').reduce((a, ln) => a + Math.max(1, Math.ceil(ln.length / 52)), 0);
  const pl = Math.ceil(tip.length / 38);
  return 18 + tl * 5.0 + cl * 3.7 + pl * 4.4;
}
let worst = { h: 0, id: 0 };
for (const l of B.lessons) {
  const h = estHeight(l.text, l.code, l.tip);
  if (h > worst.h) worst = { h, id: l.id };
  assert.ok(h <= 133, `lesson ${l.id} est height ${h}mm`);
}
// ۵) چیدمان گرید باید LTR باشد تا ترتیب DOM دقیقاً TL,TR,BL,BR فیزیکی شود؛
 // در سند RTL، گرید پیش‌فرض اولین خانه را بالا-راست می‌گذارد و ترتیب چیدن برگه‌ها به‌هم می‌خورد
const css = fs.readFileSync(__dirname + '/../styles.css', 'utf8');
assert.ok(/\.sheet\{[^}]*direction:ltr/.test(css), 'sheet must be direction:ltr');
assert.ok(/\.mini-sheet\{[^}]*direction:ltr/.test(css), 'mini-sheet must be direction:ltr');
assert.ok(/\.a6\{[^}]*direction:rtl/.test(css), 'a6 content must stay direction:rtl');

console.log(`SMOKE OK: 480 lessons, 60 sheets, worst est height ${worst.h.toFixed(1)}mm (lesson ${worst.id})`);
