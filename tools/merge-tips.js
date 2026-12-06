#!/usr/bin/env node
/* ادغام ۱۰۰ نکته قدیمی (با بازچینی فصل‌ها) + ۹۰۰ نکته تازه (بخش‌های A تا K) در یک tips-source.js.
   فصل‌های تازه (۱۵ فصل، ساده→پیشرفته، مرتبط‌ها کنار هم):
   ۱ شروع و اصول اولیه (۶۰) • ۲ اسلایس، آرایه و مپ (۵۰) • ۳ استراکت و اینترفیس (۵۰)
   ۴ توابع، متدها و جنریک (۵۰) • ۵ مدیریت خطا (۵۰) • ۶ هم‌روندی (۷۰)
   ۷ ماژول‌ها و پکیج‌ها (۶۹) • ۸ ابزارها، تست و دیباگ (۶۰) • ۹ کارایی و بهینه‌سازی (۵۱)
   ۱۰ بست‌پرکتیس‌ها و تمیز نوشتن (۷۰) • ۱۱ طراحی REST API (۹۰) • ۱۲ Fiber (۹۰)
   ۱۳ GORM و کار با دیتابیس (۱۰۰) • ۱۴ امنیت (۸۰) • ۱۵ معماری و الگوهای طراحی (۶۰)
   بازچینی نکته‌های قدیمی: فصل ۳ و ۴ قدیم جابه‌جا می‌شوند (توابع→۴، اینترفیس→۳)؛
   فصل ۷ قدیم («ابزارها و پکیج‌ها») تقسیم می‌شود: go mod tidy/build tags/embed/نسخه‌بندی→۷،
   go vet/go build/go doc/go run/gofmt→۸، pprof→۹.
   خروجی: tools/tips-source.js تازه (window.TIP_CHAPTERS + window.TIPS با idهای ۱ تا ۱۰۰۰).
   اجرا: node tools/merge-tips.js — قبلش از tips-source.js قدیمی نسخه پشتیبان در /tmp می‌گیرد.
   بعد از ادغام موفق و گذشتن generate-tips-data.js، فایل‌های بخش (tips-new-*.js) حذف می‌شوند.
*/
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC_OLD = path.join(__dirname, 'tips-source.js');

const CHAPTERS = [
  { id: 1, title: 'شروع و اصول اولیه' },
  { id: 2, title: 'اسلایس، آرایه و مپ' },
  { id: 3, title: 'استراکت و اینترفیس' },
  { id: 4, title: 'توابع، متدها و جنریک' },
  { id: 5, title: 'مدیریت خطا' },
  { id: 6, title: 'هم‌روندی' },
  { id: 7, title: 'ماژول‌ها و پکیج‌ها' },
  { id: 8, title: 'ابزارها، تست و دیباگ' },
  { id: 9, title: 'کارایی و بهینه‌سازی' },
  { id: 10, title: 'بست‌پرکتیس‌ها و تمیز نوشتن' },
  { id: 11, title: 'طراحی REST API' },
  { id: 12, title: 'Fiber' },
  { id: 13, title: 'GORM و کار با دیتابیس' },
  { id: 14, title: 'امنیت' },
  { id: 15, title: 'معماری و الگوهای طراحی' },
];
const EXPECTED = { 1: 60, 2: 50, 3: 50, 4: 50, 5: 50, 6: 70, 7: 69, 8: 60, 9: 51, 10: 70, 11: 90, 12: 90, 13: 100, 14: 80, 15: 60 };
// نگاشت فصل قدیم → تازه (برای فصل ۷ قدیم، بازنویسی بر اساس id قدیمی)
const OLD_CH = { 1: 1, 2: 2, 3: 4, 4: 3, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10 };
const OLD_CH7_OVERRIDE = { 61: 8, 62: 7, 63: 7, 64: 7, 65: 8, 66: 9, 67: 8, 68: 7, 69: 8, 70: 8 };

function loadWindowVar(file, name) {
  global.window = {};
  eval(fs.readFileSync(file, 'utf8'));
  const v = global.window[name];
  if (!v) throw new Error(file + ': missing ' + name);
  return v;
}

// پشتیبان از فایل قدیمی
fs.copyFileSync(SRC_OLD, '/tmp/tips-source-v1.3.0.js');
const oldTips = loadWindowVar(SRC_OLD, 'TIPS');
if (oldTips.length !== 100) throw new Error('expected 100 old tips, got ' + oldTips.length);

const merged = [];
oldTips.forEach((t, i) => {
  const oldId = i + 1;
  const ch = t.ch === 7 ? OLD_CH7_OVERRIDE[oldId] : OLD_CH[t.ch];
  if (!ch) throw new Error('old tip ' + oldId + ': bad chapter ' + t.ch);
  merged.push({ ch, title: t.title, level: t.level, text: t.text, code: t.code, _src: 'old-' + oldId });
});

const PARTS = [
  ['tips-new-a.js', 'TIPS_NEW_A', { 1: 50, 2: 40 }],
  ['tips-new-b.js', 'TIPS_NEW_B', { 3: 40, 4: 40 }],
  ['tips-new-c.js', 'TIPS_NEW_C', { 5: 40, 6: 60 }],
  ['tips-new-d.js', 'TIPS_NEW_D', { 7: 65 }],
  ['tips-new-e.js', 'TIPS_NEW_E', { 8: 45, 9: 40 }],
  ['tips-new-f.js', 'TIPS_NEW_F', { 10: 60 }],
  ['tips-new-g.js', 'TIPS_NEW_G', { 11: 90 }],
  ['tips-new-h.js', 'TIPS_NEW_H', { 12: 90 }],
  ['tips-new-i.js', 'TIPS_NEW_I', { 13: 100 }],
  ['tips-new-j.js', 'TIPS_NEW_J', { 14: 80 }],
  ['tips-new-k.js', 'TIPS_NEW_K', { 15: 60 }],
];
for (const [file, varName, expected] of PARTS) {
  const f = path.join(__dirname, file);
  if (!fs.existsSync(f)) throw new Error('missing part file: ' + file);
  const tips = loadWindowVar(f, varName);
  const counts = {};
  for (const t of tips) counts[t.ch] = (counts[t.ch] || 0) + 1;
  for (const [ch, n] of Object.entries(expected)) {
    if (counts[ch] !== n) throw new Error(`${file}: chapter ${ch} has ${counts[ch] || 0}, expected ${n}`);
  }
  const extra = Object.keys(counts).filter(c => !(c in expected));
  if (extra.length) throw new Error(`${file}: unexpected chapters ${extra}`);
  for (const t of tips) merged.push({ ch: t.ch, title: t.title, level: t.level, text: t.text, code: t.code, _src: file });
}

// مرتب‌سازی: فصل به فصل، و داخل هر فصل همان ترتیبی که آمده (ساده→پیشرفته)
merged.sort((a, b) => a.ch - b.ch);
const byCh = {};
for (const t of merged) byCh[t.ch] = (byCh[t.ch] || 0) + 1;
for (const c of CHAPTERS) {
  if (byCh[c.id] !== EXPECTED[c.id]) throw new Error(`chapter ${c.id}: ${byCh[c.id] || 0} tips, expected ${EXPECTED[c.id]}`);
}
if (merged.length !== 1000) throw new Error('expected 1000 tips, got ' + merged.length);

// اعتبارسنجی محتوا + تیتر تکراری
const bad = [];
const titles = new Map();
merged.forEach((t, i) => {
  const id = i + 1;
  const text = String(t.text || '').replace(/\s+/g, ' ').trim();
  const code = String(t.code || '').replace(/\n\s*\n/g, '\n').trim();
  if (!t.title || t.title.length > 45) bad.push(`tip ${id} (${t._src}): title ${String(t.title || '').length}`);
  if (!['مبتدی', 'متوسط', 'پیشرفته'].includes(t.level)) bad.push(`tip ${id}: bad level ${t.level}`);
  if (text.length < 170 || text.length > 260) bad.push(`tip ${id} (${t._src}): text ${text.length}`);
  const lines = code.split('\n');
  if (lines.length < 4 || lines.length > 7) bad.push(`tip ${id}: code lines ${lines.length}`);
  for (const ln of lines) if (ln.length > 55) bad.push(`tip ${id}: code line too long (${ln.length})`);
  const key = t.title.trim();
  if (titles.has(key)) bad.push(`duplicate title "${key}" (tips ${titles.get(key)} and ${id})`);
  else titles.set(key, id);
  t.text = text; t.code = code;
});
if (bad.length) { console.error(bad.slice(0, 40).join('\n')); if (bad.length > 40) console.error(`... and ${bad.length - 40} more`); process.exit(1); }

const tips = merged.map((t, i) => ({ ch: t.ch, title: t.title, level: t.level, text: t.text, code: t.code }));
const out = '/* ۱۰۰۰ نکته و ترفند گو — ۱۵ فصل، ساخته‌شده با tools/merge-tips.js از نکته‌های قدیمی + بخش‌های A تا K — دستی ویرایش نکن */\n' +
  'window.TIP_CHAPTERS = ' + JSON.stringify(CHAPTERS, null, 1) + ';\n' +
  'window.TIPS = ' + JSON.stringify(tips, null, 1) + ';\n';
fs.writeFileSync(SRC_OLD, out, 'utf8');
console.log('OK: merged 1000 tips into tools/tips-source.js (old backup: /tmp/tips-source-v1.3.0.js)');
console.log('per chapter:', JSON.stringify(byCh));
