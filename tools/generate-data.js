#!/usr/bin/env node
/* ساخت داده خلاصه کتابچه از go-learn/lessons.js — منبع حقیقت همین اسکریپت است.
   هر درس = دقیقاً یک صفحه A6:
   - text: پاراگراف اول درس (اگر کوتاه بود، ادامه پاراگراف دوم)، سقف ~۵۶۰ کاراکتر
   - code: کوتاه‌ترین قطعه‌کد درون‌متنی درس (سقف ۱۲ خط) — نه کد اصلی بلند
   - tip: نکته گوفر پایانی درس، بدون پیشوند «گوفر: »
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
// برآورد ارتفاع صفحه A6 (میلی‌متر) با فونت‌های چاپ: متن ۹pt، کد ۷٫۵pt، نکته ۸٫۵pt
function estHeight(text, code, tip) {
  const textLines = Math.ceil(text.length / 38);
  const codeLines = code.split('\n').reduce((a, ln) => a + Math.max(1, Math.ceil(ln.length / 52)), 0);
  const tipLines = Math.ceil(tip.length / 38);
  return { h: 18 + textLines * 5.0 + codeLines * 3.7 + tipLines * 4.4, textLines, codeLines, tipLines };
}

const lessons = LESSONS.map(l => {
  const ps = paras(l.body);
  let text = ps[0] || l.summary || '';
  if (text.length < 320 && ps[1]) text = (text + ' ' + ps[1]).trim();
  text = truncateAtSentence(text, 500);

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
  if (lines.length > 12) lines = lines.slice(0, 12);
  code = lines.join('\n').trim();

  const tip = (l.tip || '').replace(/^گوفر:\s*/, '').trim();

  // جا کردن در یک صفحه A6: اول متن را کوتاه کن، بعد خط‌های آخر کد را کم کن
  let est = estHeight(text, code, tip);
  while (est.h > 133 && text.length > 300) {
    text = truncateAtSentence(text, text.length - 80);
    est = estHeight(text, code, tip);
  }
  while (est.h > 133 && code.split('\n').length > 4) {
    code = code.split('\n').slice(0, -1).join('\n').trim();
    est = estHeight(text, code, tip);
  }
  return { id: l.id, ch: l.ch, title: l.title, level: l.level, text, code, tip, _h: Math.round(est.h) };
});

// اعتبارسنجی‌ها — اگر چیزی از قاعده «یک صفحه» بیرون زد، ساخت متوقف می‌شود
if (lessons.length !== 480) throw new Error('expected 480 lessons, got ' + lessons.length);
const bad = [];
for (const l of lessons) {
  if (!l.text || l.text.length > 520) bad.push(`lesson ${l.id}: text ${l.text.length}`);
  if (!l.code) bad.push(`lesson ${l.id}: no code`);
  if (l.code.split('\n').length > 12) bad.push(`lesson ${l.id}: code lines`);
  if (!l.tip) bad.push(`lesson ${l.id}: no tip`);
  if (l._h > 133) bad.push(`lesson ${l.id}: est height ${l._h}mm`);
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
