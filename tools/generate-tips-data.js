#!/usr/bin/env node
/* ساخت داده کتابچه از tools/tips-source.js — منبع حقیقت همین اسکریپت + tips-source.js است.
   محتوا دیگر از go-learn نمی‌آید: ۱۰۰۰ نکته و ترفند گو در ۱۵ فصل (ساده→پیشرفته، مرتبط‌ها کنار هم)،
   بدون نکته گوفر. در تراکم ۱، هر نکته = دقیقاً یک صفحه A7 افقی (۱۰۵×۷۴٫۲۵ میلی‌متر).
   صفحه باید پر باشد، بدون فضای خالی زیاد:
   برآورد ارتفاع صفحه (میلی‌متر) با فونت‌های چاپ: متن ۱۰٫۵pt، کد ۸pt — هدف ۵۲ تا ۶۴.
   اگر متن+کد از ۶۴ گذشت، متن در مرز جمله کوتاه می‌شود (کد دست نمی‌خورد)؛
   اگر هنوز جا نشد یا صفحه خیلی خالی ماند (زیر ۵۲)، ساخت با خطا متوقف می‌شود تا نکته اصلاح شود.
   خروجی: booklet-data.js با window.BOOKLET = { chapters, lessons } (tip خالی می‌ماند).
   اجرا: node tools/generate-tips-data.js
*/
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'tips-source.js');
const OUT = path.join(__dirname, '..', 'booklet-data.js');

global.window = {};
eval(fs.readFileSync(SRC, 'utf8'));
const CHAPTERS = window.TIP_CHAPTERS;
const TIPS = window.TIPS;

// کوتاه کردن در مرز جمله، نه وسط کلمه — اما مرز جمله فقط وقتی قبول است که خیلی نزدیکِ سقف باشد
// (۲۵ کاراکتر)؛ وگرنه برش سخت با «…» می‌زنیم تا برش یک‌دفعه یک خط کامل متن را حذف نکند
function truncateAtSentence(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const ends = ['.', '؟', '!', '؛', ':'];
  let best = -1;
  for (const e of ends) best = Math.max(best, cut.lastIndexOf(e));
  if (best > max - 25) return cut.slice(0, best + 1).trim();
  return cut.trim() + '…';
}
// برآورد ارتفاع صفحه A7 افقی (میلی‌متر) با فونت‌های چاپ: متن ۱۰٫۵pt، کد ۸pt — هدف ۵۲ تا ۶۴؛ نکته‌های بالای ۶۲ یک خط متن کم می‌شوند چون در رندر واقعی ~۱٫۶ میلی‌متر بلندتر از برآورد درمی‌آیند
function estHeight(text, code) {
  const textLines = Math.ceil(text.length / 46);
  const codeLines = code.split('\n').reduce((a, ln) => a + Math.max(1, Math.ceil(ln.length / 49)), 0);
  return { h: 16 + textLines * 5.75 + codeLines * 3.95, textLines, codeLines };
}

const EXPECTED_PER_CH = { 1: 60, 2: 50, 3: 50, 4: 50, 5: 50, 6: 70, 7: 69, 8: 60, 9: 51, 10: 70, 11: 90, 12: 90, 13: 100, 14: 80, 15: 67 };

if (!Array.isArray(CHAPTERS) || CHAPTERS.length !== 15) throw new Error('expected 15 chapters, got ' + (CHAPTERS && CHAPTERS.length));
if (!Array.isArray(TIPS) || TIPS.length !== 1007) throw new Error('expected 1007 tips, got ' + (TIPS && TIPS.length));

const lessons = TIPS.map((t, i) => {
  const id = i + 1;
  let text = String(t.text || '').replace(/\s+/g, ' ').trim();
  let code = String(t.code || '').replace(/\n\s*\n/g, '\n').trim();
  const title = String(t.title || '').trim();
  const level = String(t.level || '').trim();
  const ch = +t.ch;
  // جا کردن در یک صفحه: فقط متن کوتاه می‌شود، کد دست نمی‌خورد.
  // برش قدم‌به‌قدم با قدم کوتاه؛ مرز جمله فقط وقتی نزدیک سقف است قبول می‌شود
  // (در truncateAtSentence) وگرنه برش سخت می‌خورد تا متن یک‌دفعه خیلی کوتاه نشود.
  let est = estHeight(text, code);
  while (est.h > 64 && text.length > 120) {
    text = truncateAtSentence(text, text.length - 20);
    est = estHeight(text, code);
  }
  return { id, ch, title, level, text, code, tip: '', _h: Math.round(est.h), _textLen: text.length, _codeLines: code.split('\n').length };
});

// اعتبارسنجی‌ها
const bad = [];
for (const l of lessons) {
  if (!CHAPTERS.some(c => c.id === l.ch)) bad.push(`tip ${l.id}: bad chapter ${l.ch}`);
  if (!l.title || l.title.length > 45) bad.push(`tip ${l.id}: title ${l.title.length} chars`);
  if (!['مبتدی', 'متوسط', 'پیشرفته'].includes(l.level)) bad.push(`tip ${l.id}: bad level ${l.level}`);
  if (l._textLen < 100) bad.push(`tip ${l.id}: text too short (${l._textLen})`);
  if (!l.code) bad.push(`tip ${l.id}: no code`);
  if (l._codeLines < 3 || l._codeLines > 8) bad.push(`tip ${l.id}: code lines ${l._codeLines}`);
  for (const ln of l.code.split('\n')) if (ln.length > 55) bad.push(`tip ${l.id}: code line too long (${ln.length})`);
  if (l._h > 64) bad.push(`tip ${l.id}: page too full, est height ${l._h}mm — shorten text or code`);
  if (l._h < 52) bad.push(`tip ${l.id}: page too empty, est height ${l._h}mm — add text or code lines`);
}
const perCh = {};
for (const l of lessons) perCh[l.ch] = (perCh[l.ch] || 0) + 1;
for (const c of CHAPTERS) if (perCh[c.id] !== EXPECTED_PER_CH[c.id]) bad.push(`chapter ${c.id}: ${perCh[c.id] || 0} tips, expected ${EXPECTED_PER_CH[c.id]}`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
for (const l of lessons) { delete l._h; delete l._textLen; delete l._codeLines; }

const out = '/* داده کتابچه — ۱۰۰۰ نکته و ترفند گو، ساخته‌شده با tools/generate-tips-data.js از tools/tips-source.js — دستی ویرایش نکن */\n' +
  'window.BOOKLET = ' + JSON.stringify({ chapters: CHAPTERS, lessons }, null, 1) + ';\n';
fs.writeFileSync(OUT, out, 'utf8');
console.log(`OK: ${lessons.length} tips, chapters ${CHAPTERS.length}`);
console.log('bytes:', Buffer.byteLength(out));
