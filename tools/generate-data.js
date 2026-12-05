#!/usr/bin/env node
/* ساخت داده خلاصه کتابچه از go-learn/lessons.js — منبع حقیقت همین اسکریپت است.
   هر درس = دقیقاً یک صفحه A7 افقی (۱۰۵×۷۴٫۲۵ میلی‌متر):
   - text: پاراگراف اول درس، سقف ~۲۲۰ کاراکتر (صفحه نصف A6 است، پس خلاصه‌تر)
   - code: کوتاه‌ترین قطعه‌کد درون‌متنی درس (سقف ۸ خط) — نه کد اصلی بلند
   - tip: نکته گوفر پایانی درس، بدون پیشوند «گوفر: »، سقف ~۹۵ کاراکتر
   خروجی: booklet-data.js با window.BOOKLET = { chapters, lessons }
   اجرا: node tools/generate-data.js
*/
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', '..', 'go-learn', 'lessons.js');
const OUT = path.join(__dirname, '..', 'booklet-data.js');

global.window = {};
eval(fs.readFileSync(SRC, 'utf8'));
const CHAPTERS = window.CHAPTERS;
const LESSONS = window.LESSONS;

function decode(s) {
  return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}
function paras(body) {
  return [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)]
    .map(m => decode(m[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}
function samples(body) {
  return [...body.matchAll(/<pre class="code-sample"[^>]*><code>([\s\S]*?)<\/code><\/pre>/g)]
    .map(m => decode(m[1]).replace(/\n\s*\n/g, '\n').trim());
}
// کوتاه کردن در مرز جمله، نه وسط کلمه
function truncateAtSentence(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const ends = ['.', '؟', '!', '؛', ':'];
  let best = -1;
  for (const e of ends) best = Math.max(best, cut.lastIndexOf(e));
  // جمله فارسی معمولاً با «.» تمام می‌شود؛ اگر مرز جمله خیلی عقب بود، همان سقف را بگیر
  if (best > max * 0.55) return cut.slice(0, best + 1).trim();
  return cut.trim() + '…';
}
// برآورد ارتفاع صفحه A7 افقی (میلی‌متر) با فونت‌های چاپ: متن ۸٫۵pt، کد ۷pt، نکته ۸pt
function estHeight(text, code, tip) {
  const textLines = Math.ceil(text.length / 40);
  const codeLines = code.split('\n').reduce((a, ln) => a + Math.max(1, Math.ceil(ln.length / 52)), 0);
  const tipLines = Math.ceil(tip.length / 40);
  return { h: 14 + textLines * 4.5 + codeLines * 3.45 + tipLines * 4.0, textLines, codeLines, tipLines };
}

const lessons = LESSONS.map(l => {
  const ps = paras(l.body);
  let text = ps[0] || l.summary || '';
  if (text.length < 140 && ps[1]) text = (text + ' ' + ps[1]).trim();
  text = truncateAtSentence(text, 220);

  let code = '';
  const ss = samples(l.body);
  if (ss.length) {
    // کوتاه‌ترین نمونه از نظر ارتفاع واقعی (با احتساب شکستن خط‌های بلند)
    ss.sort((a, b) => {
      const w = s => s.split('\n').reduce((x, ln) => x + Math.max(1, Math.ceil(ln.length / 52)), 0);
      return w(a) - w(b);
    });
    code = ss[0];
  } else {
    code = (l.code || '').trim();
  }
  let lines = code.split('\n');
  if (lines.length > 8) lines = lines.slice(0, 8);
  code = lines.join('\n').trim();

  let tip = (l.tip || '').replace(/^گوفر:\s*/, '').trim();
  if (tip.length > 95) tip = tip.slice(0, 92).trim() + '…';

  // جا کردن در یک صفحه A7: اول متن را کوتاه کن، بعد خط‌های آخر کد را کم کن، بعد نکته را
  let est = estHeight(text, code, tip);
  while (est.h > 58 && text.length > 140) {
    text = truncateAtSentence(text, text.length - 50);
    est = estHeight(text, code, tip);
  }
  while (est.h > 58 && code.split('\n').length > 3) {
    code = code.split('\n').slice(0, -1).join('\n').trim();
    est = estHeight(text, code, tip);
  }
  while (est.h > 58 && tip.length > 50) {
    tip = tip.slice(0, tip.length - 20).trim() + '…';
    est = estHeight(text, code, tip);
  }
  // اگر کوتاه کردن کد، بلاکی را باز گذاشت (مثلاً for بدون })، در یک خط «…» بگذار و بلاک‌ها را
  // همان‌جا ببند تا قطعه‌کد ناقص به نظر نرسد؛ این یک گزیده است، نه برنامه کامل.
  // عمداً یک خط است، نه چند خط جدا، تا ارتفاع صفحه را پس نگیرد.
  const openBraces = (code.match(/{/g) || []).length;
  const closeBraces = (code.match(/}/g) || []).length;
  if (openBraces > closeBraces) {
    code += '\n\t… ' + '}'.repeat(openBraces - closeBraces);
  }
  // خط‌های «…}» هم ارتفاع می‌گیرند؛ اگر هنوز جا نشد، متن را باز هم کوتاه کن
  est = estHeight(text, code, tip);
  while (est.h > 64 && text.length > 100) {
    text = truncateAtSentence(text, text.length - 40);
    est = estHeight(text, code, tip);
  }
  return { id: l.id, ch: l.ch, title: l.title, level: l.level, text, code, tip, _h: Math.round(est.h) };
});

// اعتبارسنجی‌ها — اگر چیزی از قاعده «یک صفحه» بیرون زد، ساخت متوقف می‌شود
if (lessons.length !== 480) throw new Error('expected 480 lessons, got ' + lessons.length);
const bad = [];
for (const l of lessons) {
  if (!l.text || l.text.length > 230) bad.push(`lesson ${l.id}: text ${l.text.length}`);
  if (!l.code) bad.push(`lesson ${l.id}: no code`);
  if (l.code.split('\n').length > 10) bad.push(`lesson ${l.id}: code lines`); // ۸ خط + حداکثر ۲ خط بستن بلاک «…}»
  if (!l.tip) bad.push(`lesson ${l.id}: no tip`);
  if (l._h > 64) bad.push(`lesson ${l.id}: est height ${l._h}mm`);
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
for (const l of lessons) delete l._h;

const out = '/* داده خلاصه کتابچه — ساخته‌شده با tools/generate-data.js از go-learn/lessons.js — دستی ویرایش نکن */\n' +
  'window.BOOKLET = ' + JSON.stringify({ chapters: CHAPTERS, lessons }, null, 1) + ';\n';
fs.writeFileSync(OUT, out, 'utf8');
const textLens = lessons.map(l => l.text.length).sort((a, b) => a - b);
const codeLens = lessons.map(l => l.code.split('\n').length).sort((a, b) => a - b);
console.log(`OK: ${lessons.length} lessons, chapters ${CHAPTERS.length}`);
console.log(`text chars: median ${textLens[240]}, max ${textLens[479]}`);
console.log(`code lines: median ${codeLens[240]}, max ${codeLens[479]}`);
console.log('bytes:', Buffer.byteLength(out));
