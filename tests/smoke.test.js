#!/usr/bin/env node
/* تست دود کتابچه نکته‌ها و ترفندهای گو: چیدمان دورو و یک‌رو، داده، و پر بودن هر صفحه A7 */
const assert = require('assert');
const fs = require('fs');
const impose = require('../impose.js');

global.window = {};
eval(fs.readFileSync(__dirname + '/../booklet-data.js', 'utf8'));
const B = window.BOOKLET;

// ۱) داده کامل است: ۱۰۰ نکته، ۱۰ فصل، هر فصل ۱۰ نکته
assert.strictEqual(B.lessons.length, 100, 'tips');
assert.strictEqual(B.chapters.length, 10, 'chapters');
assert.deepStrictEqual(B.lessons.map(l => l.id), Array.from({ length: 100 }, (_, i) => i + 1), 'ids 1..100 in order');
for (const l of B.lessons) {
  assert.ok(l.text && l.text.length >= 100 && l.text.length <= 265, `tip ${l.id} text ${l.text.length}`);
  assert.ok(l.code && l.code.split('\n').length >= 3 && l.code.split('\n').length <= 8, `tip ${l.id} code lines`);
  assert.strictEqual(l.tip, '', `tip ${l.id} must have no gopher tip`);
  // اگر کد با بلاک باز تمام می‌شود، حتماً «…» دارد (گزیده است، نه بریده ناقص)
  const open = (l.code.match(/{/g) || []).length;
  const close = (l.code.match(/}/g) || []).length;
  if (open > close) assert.ok(l.code.includes('…'), `tip ${l.id} truncated code needs ellipsis`);
}
for (const c of B.chapters) {
  assert.strictEqual(B.lessons.filter(l => l.ch === c.id).length, 10, `chapter ${c.id} has 10 tips`);
}

// ۲) چیدمان دورو: بعد از برش و چیدن به ترتیب سطری، ترتیب صفحه‌ها ۰ تا N-1 است
for (const n of [1, 15, 16, 17, 100, 101]) {
  assert.deepStrictEqual(impose.stackingOrder(n, 'duplex'), Array.from({ length: n }, (_, i) => i), `duplex stacking ${n}`);
}
// ۳) هر برگ دورو ۱۶ صفحه دارد و پشت، آینه جلو است (ستون‌ها جابه‌جا می‌شوند)
const sheets = impose.buildSheets(101, 'duplex');
assert.strictEqual(sheets.length, 7, '101 pages duplex = 7 sheets');
assert.deepStrictEqual(sheets[0].front, [0, 2, 4, 6, 8, 10, 12, 14]);
assert.deepStrictEqual(sheets[0].back, [3, 1, 7, 5, 11, 9, 15, 13]);

// ۴) چیدمان یک‌رو (برگه باطله): هر برگ ۸ صفحه پشت‌سرهم، بدون پشت، ترتیب سطری
for (const n of [1, 8, 9, 100, 101]) {
  assert.deepStrictEqual(impose.stackingOrder(n, 'single'), Array.from({ length: n }, (_, i) => i), `single stacking ${n}`);
}
const sSheets = impose.buildSheets(101, 'single');
assert.strictEqual(sSheets.length, 13, '101 pages single = 13 sheets');
assert.deepStrictEqual(sSheets[0].front, [0, 1, 2, 3, 4, 5, 6, 7]);
assert.strictEqual(sSheets[0].back, null, 'single sheet has no back');
assert.deepStrictEqual(sSheets[12].front, [96, 97, 98, 99, 100, 101, 102, 103], 'last single sheet');
assert.strictEqual(impose.perSheet('single'), 8, 'perSheet single');
assert.strictEqual(impose.perSheet('duplex'), 16, 'perSheet duplex');

// ۵) برآورد ارتفاع هر صفحه A7: پر باشد (≥۵۰) و جا شود (≤۶۴) — مثل generate-tips-data.js
function estHeight(text, code) {
  const tl = Math.ceil(text.length / 50);
  const cl = code.split('\n').reduce((a, ln) => a + Math.max(1, Math.ceil(ln.length / 52)), 0);
  return 16 + tl * 5.75 + cl * 3.95;
}
let worst = { h: 0, id: 0 }, emptiest = { h: 999, id: 0 };
for (const l of B.lessons) {
  const h = estHeight(l.text, l.code);
  if (h > worst.h) worst = { h, id: l.id };
  if (h < emptiest.h) emptiest = { h, id: l.id };
  assert.ok(h <= 64, `tip ${l.id} est height ${h.toFixed(1)}mm too full`);
  assert.ok(h >= 52, `tip ${l.id} est height ${h.toFixed(1)}mm too empty`);
}

// ۶) چیدمان گرید باید LTR باشد تا ترتیب DOM دقیقاً سطریِ فیزیکی شود؛
 // در سند RTL، گرید پیش‌فرض اولین خانه را بالا-راست می‌گذارد و ترتیب چیدن برگه‌ها به‌هم می‌خورد
const css = fs.readFileSync(__dirname + '/../styles.css', 'utf8');
assert.ok(/\.sheet\{[^}]*direction:ltr/.test(css), 'sheet must be direction:ltr');
assert.ok(/\.mini-sheet\{[^}]*direction:ltr/.test(css), 'mini-sheet must be direction:ltr');
assert.ok(/\.a7\{[^}]*direction:rtl/.test(css), 'a7 content must stay direction:rtl');
// ۷) دو دایره پانچ در یک‌سوم و دوسوم ارتفاع صفحه
assert.ok(/\.a7 \.punch\.p1\{top:24\.75mm\}/.test(css), 'punch p1 at 1/3 height');
assert.ok(/\.a7 \.punch\.p2\{top:49\.5mm\}/.test(css), 'punch p2 at 2/3 height');

// ۸) پیش‌نمایش تمام‌صفحه + انتخاب حالت چاپ یک‌رو/دورو
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
assert.ok(html.includes('id="previewBtn"'), 'preview button');
assert.ok(html.includes('id="viewer"'), 'viewer overlay');
assert.ok(html.includes('id="viewerFsBtn"'), 'fullscreen button');
assert.ok(html.includes('name="printMode" value="single"'), 'single-sided mode option');
assert.ok(html.includes('id="guideSingle"'), 'single-sided guide');
assert.ok(!html.includes('نکته گوفر'), 'no gopher tip in UI');
const appJs = fs.readFileSync(__dirname + '/../app.js', 'utf8');
assert.ok(appJs.includes('function openViewer'), 'openViewer');
assert.ok(appJs.includes('requestFullscreen'), 'fullscreen toggle');
assert.ok(appJs.includes("printMode === 'single'"), 'single mode handling');
assert.ok(css.indexOf('.a7{') !== -1 && css.indexOf('.a7{') < css.indexOf('@media print'), 'a7 rules must live outside @media print so the viewer can use them');

console.log(`SMOKE OK: 100 tips, 10 chapters, 7 duplex sheets / 13 single sheets, est height ${emptiest.h.toFixed(1)}–${worst.h.toFixed(1)}mm (emptiest tip ${emptiest.id}, fullest tip ${worst.id})`);
