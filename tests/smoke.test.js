#!/usr/bin/env node
/* تست دود کتابچه نکته‌ها و ترفندهای گو: چیدمان دورو و یک‌رو، داده، و پر بودن هر صفحه A7 */
const assert = require('assert');
const fs = require('fs');
const impose = require('../impose.js');

global.window = {};
eval(fs.readFileSync(__dirname + '/../booklet-data.js', 'utf8'));
const B = window.BOOKLET;

// ۱) داده کامل است: ۱۰۰۰ نکته، ۱۵ فصل، هر فصل تعداد مشخص
assert.strictEqual(B.lessons.length, 1000, 'tips');
assert.strictEqual(B.chapters.length, 15, 'chapters');
assert.deepStrictEqual(B.lessons.map(l => l.id), Array.from({ length: 1000 }, (_, i) => i + 1), 'ids 1..1000 in order');
const EXPECTED_PER_CH = { 1: 60, 2: 50, 3: 50, 4: 50, 5: 50, 6: 70, 7: 69, 8: 60, 9: 51, 10: 70, 11: 90, 12: 90, 13: 100, 14: 80, 15: 60 };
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
  assert.strictEqual(B.lessons.filter(l => l.ch === c.id).length, EXPECTED_PER_CH[c.id], `chapter ${c.id} has ${EXPECTED_PER_CH[c.id]} tips`);
}
// عنوان تکراری نباشد
assert.strictEqual(new Set(B.lessons.map(l => l.title)).size, 1000, 'titles unique');

// ۲) چیدمان دورو: بعد از برش و چیدن به ترتیب سطری، ترتیب صفحه‌ها ۰ تا N-1 است — در همه تقسیم‌بندی‌ها
for (const div of [2, 4, 6, 8, 12]) {
  for (const n of [1, 15, 16, 17, 100, 101]) {
    assert.deepStrictEqual(impose.stackingOrder(n, 'duplex', div), Array.from({ length: n }, (_, i) => i), `duplex stacking ${n} div ${div}`);
  }
}
// ۳) هر برگ دورو ۱۶ صفحه دارد و پشت، آینه جلو است (ستون‌ها جابه‌جا می‌شوند)
const sheets = impose.buildSheets(1001, 'duplex');
assert.strictEqual(sheets.length, 63, '1001 pages duplex = 63 sheets');
assert.deepStrictEqual(sheets[0].front, [0, 2, 4, 6, 8, 10, 12, 14]);
assert.deepStrictEqual(sheets[0].back, [3, 1, 7, 5, 11, 9, 15, 13]);
// ۳٫۵) تقسیم‌بندی‌های دیگر: اندازه خانه، تعداد برگه، و آینه پشت
assert.deepStrictEqual(impose.cellSize(2), { w: 210, h: 148.5 }, 'div 2 cell');
assert.deepStrictEqual(impose.cellSize(4), { w: 105, h: 148.5 }, 'div 4 cell');
assert.deepStrictEqual(impose.cellSize(6), { w: 105, h: 99 }, 'div 6 cell');
assert.deepStrictEqual(impose.cellSize(8), { w: 105, h: 74.25 }, 'div 8 cell');
assert.deepStrictEqual(impose.cellSize(12), { w: 70, h: 74.25 }, 'div 12 cell');
assert.strictEqual(impose.perSheet('duplex', 2), 4, 'perSheet duplex div 2');
assert.strictEqual(impose.perSheet('duplex', 4), 8, 'perSheet duplex div 4');
assert.strictEqual(impose.perSheet('duplex', 6), 12, 'perSheet duplex div 6');
assert.strictEqual(impose.perSheet('duplex', 12), 24, 'perSheet duplex div 12');
assert.strictEqual(impose.buildSheets(1001, 'duplex', 2).length, 251, '1001 pages duplex div 2 = 251 sheets');
assert.strictEqual(impose.buildSheets(1001, 'duplex', 4).length, 126, '1001 pages duplex div 4 = 126 sheets');
assert.strictEqual(impose.buildSheets(1001, 'duplex', 6).length, 84, '1001 pages duplex div 6 = 84 sheets');
assert.strictEqual(impose.buildSheets(1001, 'duplex', 12).length, 42, '1001 pages duplex div 12 = 42 sheets');
assert.deepStrictEqual(impose.buildSheets(1001, 'duplex', 2)[0].front, [0, 2]);
assert.deepStrictEqual(impose.buildSheets(1001, 'duplex', 2)[0].back, [1, 3]);
assert.deepStrictEqual(impose.buildSheets(1001, 'duplex', 4)[0].back, [3, 1, 7, 5]);
assert.deepStrictEqual(impose.buildSheets(1001, 'duplex', 6)[0].back, [3, 1, 7, 5, 11, 9]);
assert.deepStrictEqual(impose.buildSheets(1001, 'duplex', 12)[0].back, [5, 3, 1, 11, 9, 7, 17, 15, 13, 23, 21, 19]);
assert.strictEqual(impose.buildSheets(1001, 'single', 2).length, 501, '1001 pages single div 2 = 501 sheets');
assert.strictEqual(impose.buildSheets(1001, 'single', 12).length, 84, '1001 pages single div 12 = 84 sheets');

// ۴) چیدمان یک‌رو (برگه باطله): هر برگ ۸ صفحه پشت‌سرهم، بدون پشت، ترتیب سطری
for (const n of [1, 8, 9, 100, 101]) {
  assert.deepStrictEqual(impose.stackingOrder(n, 'single'), Array.from({ length: n }, (_, i) => i), `single stacking ${n}`);
}
const sSheets = impose.buildSheets(1001, 'single');
assert.strictEqual(sSheets.length, 126, '1001 pages single = 126 sheets');
assert.deepStrictEqual(sSheets[0].front, [0, 1, 2, 3, 4, 5, 6, 7]);
assert.strictEqual(sSheets[0].back, null, 'single sheet has no back');
assert.deepStrictEqual(sSheets[125].front, [1000, 1001, 1002, 1003, 1004, 1005, 1006, 1007], 'last single sheet');
assert.strictEqual(impose.perSheet('single'), 8, 'perSheet single');
assert.strictEqual(impose.perSheet('duplex'), 16, 'perSheet duplex');

// ۴٫۵) گروه‌بندی نکته‌ها در صفحه‌ها بر اساس تراکم (۱، ۲، ۴، ۶، ۸، ۱۰ نکته در هر صفحه A7)
assert.strictEqual(impose.groupPages(1000, 1).length, 1000, 'density 1: 1000 pages');
assert.strictEqual(impose.groupPages(1000, 2).length, 500, 'density 2: 500 pages');
assert.strictEqual(impose.groupPages(1000, 4).length, 250, 'density 4: 250 pages');
assert.strictEqual(impose.groupPages(1000, 6).length, 167, 'density 6: 167 pages');
assert.strictEqual(impose.groupPages(1000, 8).length, 125, 'density 8: 125 pages');
assert.strictEqual(impose.groupPages(1000, 10).length, 100, 'density 10: 100 pages');
assert.deepStrictEqual(impose.groupPages(5, 2), [[0, 1], [2, 3], [4]], 'groupPages remainder');
assert.deepStrictEqual(impose.groupPages(0, 4), [], 'groupPages empty');

// ۵) برآورد ارتفاع هر صفحه A7: پر باشد (≥۵۰) و جا شود (≤۶۴) — مثل generate-tips-data.js
function estHeight(text, code) {
  const tl = Math.ceil(text.length / 46);
  const cl = code.split('\n').reduce((a, ln) => a + Math.max(1, Math.ceil(ln.length / 49)), 0);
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
// ۷) دو دایره پانچ در یک‌سوم و دوسوم ارتفاع صفحه — درصدی تا در هر تقسیم‌بندی درست باشد
assert.ok(/\.a7 \.punch\.p1\{top:33\.333%\}/.test(css), 'punch p1 at 1/3 height');
assert.ok(/\.a7 \.punch\.p2\{top:66\.666%\}/.test(css), 'punch p2 at 2/3 height');
// ۷٫۵) اندازه خانه و مقیاس فونت هر تقسیم‌بندی در CSS باشد
for (const div of [2, 4, 6, 12]) {
  assert.ok(css.includes('.a7.div' + div + '{'), 'a7 div ' + div + ' size');
  assert.ok(css.includes('#printArea.div' + div + ' .sheet'), 'sheet grid div ' + div);
  assert.ok(css.includes('.mini-sheet.div' + div), 'mini-sheet grid div ' + div);
}

// ۸) پیش‌نمایش تمام‌صفحه + انتخاب حالت چاپ یک‌رو/دورو
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
assert.ok(html.includes('id="previewBtn"'), 'preview button');
assert.ok(html.includes('id="viewer"'), 'viewer overlay');
assert.ok(html.includes('id="viewerFsBtn"'), 'fullscreen button');
assert.ok(html.includes('name="printMode" value="single"'), 'single-sided mode option');
assert.ok(html.includes('id="guideSingle"'), 'single-sided guide');
assert.ok(html.includes('name="density" value="10"'), 'density 10 option');
assert.ok(html.includes('name="density" value="1"'), 'density 1 option');
assert.ok(html.includes('name="divisions" value="2"'), 'divisions 2 option');
assert.ok(html.includes('name="divisions" value="12"'), 'divisions 12 option');
assert.ok(html.includes('id="guideCutDuplex"'), 'dynamic duplex cut line');
assert.ok(html.includes('id="guideCutSingle"'), 'dynamic single cut line');
assert.ok(!html.includes('نکته گوفر'), 'no gopher tip in UI');
const appJs = fs.readFileSync(__dirname + '/../app.js', 'utf8');
assert.ok(appJs.includes('function openViewer'), 'openViewer');
assert.ok(appJs.includes('requestFullscreen'), 'fullscreen toggle');
assert.ok(appJs.includes("printMode === 'single'"), 'single mode handling');
assert.ok(appJs.includes('groupPages'), 'density grouping');
assert.ok(appJs.includes('density === 2'), 'code shown only at density 2');
assert.ok(appJs.includes("perSheet(printMode, divisions)"), 'imposition uses divisions');
assert.ok(appJs.includes("'div' + divisions"), 'a7 cells carry division class');
assert.ok(css.includes('.a7.multi'), 'multi-tip page styles');
assert.ok(/\.a7 \.pg-code\{[^}]*tab-size:2/.test(css), 'code tab-size 2 so indented lines do not wrap');
assert.ok(css.includes('-webkit-line-clamp'), 'text clamping for dense pages');
assert.ok(css.indexOf('.a7{') !== -1 && css.indexOf('.a7{') < css.indexOf('@media print'), 'a7 rules must live outside @media print so the viewer can use them');

console.log(`SMOKE OK: 1000 tips, 15 chapters, divisions 2/4/6/8/12, 63 duplex sheets / 126 single sheets at density 1 div 8, est height ${emptiest.h.toFixed(1)}–${worst.h.toFixed(1)}mm (emptiest tip ${emptiest.id}, fullest tip ${worst.id})`);
