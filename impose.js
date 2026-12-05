/* چیدمان چاپ (imposition) کتابچه A6 روی برگ A4 — خالص، بدون DOM، تا در تست نود هم چک شود.
   قانون‌ها (با پرینتر دورو، Flip on long edge):
   - هر برگ A4، جلو و پشت، ۸ صفحه A6 دارد: ۴ برگه (leaf) که هر برگه ۲ صفحه پشت‌به‌پشت است.
   - برگه‌ها روی برگ A4 در ۴ ربع‌اند: بالا-چپ، بالا-راست، پایین-چپ، پایین-راست.
   - بعد از برش، برگه‌ها را به همان ترتیب ربع‌ها (بالا-چپ، بالا-راست، پایین-چپ، پایین-راست)
     با رو به بالا روی هم بگذار؛ ترتیب صفحه‌ها درست درمی‌آید.
   - برای همین، صفحه‌های زوجِ یک برگه، در PDFِ پشت، در ربعِ آینه‌ای ربعِ جلوشان می‌نشینند:
     چون چاپ دورو با چرخش حول لبه بلند، چپ و راست پشت را جابه‌جا می‌کند.
     جلو: [0, 2, 4, 6]  پشت: [3, 1, 7, 5]  (ربع‌ها به ترتیب TL, TR, BL, BR)
   - دایره پانچ هم با همین منطق روی لبه صحافی می‌افتد: صفحه فرد راست، صفحه زوج چپ.
*/
(function (root) {
  function buildSheets(pageCount) {
    const total = Math.ceil(pageCount / 8) * 8;
    const sheets = [];
    for (let s = 0; s < total / 8; s++) {
      const b = s * 8;
      sheets.push({
        front: [b + 0, b + 2, b + 4, b + 6], // TL, TR, BL, BR
        back: [b + 3, b + 1, b + 7, b + 5]   // TL, TR, BL, BR — آینه‌ایِ جلو
      });
    }
    return sheets;
  }
  // شبیه‌سازی برش و چیدن: برگه‌ها را به ترتیب ربع روی هم می‌گذاریم و ترتیب صفحه‌ها را برمی‌گردانیم
  function stackingOrder(pageCount) {
    const sheets = buildSheets(pageCount);
    const order = [];
    for (const sh of sheets) {
      for (let q = 0; q < 4; q++) {
        order.push(sh.front[q]); // روی برگه
        order.push(sh.back[[1, 0, 3, 2][q]]); // پشتِ همان برگه: ربع آینه‌ای
      }
    }
    return order.slice(0, pageCount);
  }
  const api = { buildSheets, stackingOrder };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BOOKLET_IMPOSE = api;
})(typeof window !== 'undefined' ? window : globalThis);
