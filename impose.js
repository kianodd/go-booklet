/* چیدمان چاپ (imposition) کتابچه A7 روی برگ A4 — خالص، بدون DOM، تا در تست نود هم چک شود.
   قانون‌ها (با پرینتر دورو، Flip on long edge):
   - هر روِ برگ A4، ۸ صفحه A7 دارد: ۲ ستون × ۴ ردیف (هر صفحه ۱۰۵×۷۴٫۲۵ میلی‌متر، افقی).
     هر برگ دورو ۱۶ صفحه A7 دارد: ۸ برگه (leaf) که هر برگه ۲ صفحه پشت‌به‌پشت است.
   - برگه‌ها روی برگ A4 به ترتیب سطری‌اند: ردیف اول چپ، راست؛ ردیف دوم چپ، راست؛ …
   - بعد از برش، برگه‌ها را به همان ترتیب سطری (از بالا به پایین، در هر ردیف چپ بعد راست)
     با رو به بالا روی هم بگذار؛ ترتیب صفحه‌ها درست درمی‌آید.
   - برای همین، صفحه‌های زوجِ یک برگه، در PDFِ پشت، در ستونِ آینه‌ای ستونِ جلوشان می‌نشینند:
     چون چاپ دورو با چرخش حول لبه بلند، چپ و راست پشت را جابه‌جا می‌کند.
     جلو (موقعیت ۰ تا ۷): [0, 2, 4, 6, 8, 10, 12, 14]
     پشت (موقعیت ۰ تا ۷): [3, 1, 7, 5, 11, 9, 15, 13]  (جفت‌وجور: p^1)
   - دایره پانچ: دو دایره در هر صفحه، روی لبه صحافی (صفحه فرد راست، صفحه زوج چپ)،
     در یک‌سوم و دوسوم ارتفاع صفحه — از نظر فیزیکی همه دایره‌ها روی هم می‌افتند.
*/
(function (root) {
  var PER_SIDE = 8;
  var PER_SHEET = 16;
  function buildSheets(pageCount) {
    var total = Math.ceil(pageCount / PER_SHEET) * PER_SHEET;
    var sheets = [];
    for (var s = 0; s < total / PER_SHEET; s++) {
      var b = s * PER_SHEET;
      var front = [], back = [];
      for (var p = 0; p < PER_SIDE; p++) {
        front.push(b + p * 2);
        back.push(b + ((p ^ 1) * 2 + 1));
      }
      sheets.push({ front: front, back: back });
    }
    return sheets;
  }
  // شبیه‌سازی برش و چیدن: برگه‌ها را به ترتیب موقعیت روی هم می‌گذاریم و ترتیب صفحه‌ها را برمی‌گردانیم
  function stackingOrder(pageCount) {
    var sheets = buildSheets(pageCount);
    var order = [];
    for (var i = 0; i < sheets.length; i++) {
      var sh = sheets[i];
      for (var q = 0; q < PER_SIDE; q++) {
        order.push(sh.front[q]); // روی برگه
        order.push(sh.back[q ^ 1]); // پشتِ همان برگه: ستون آینه‌ای
      }
    }
    return order.slice(0, pageCount);
  }
  var api = { buildSheets: buildSheets, stackingOrder: stackingOrder, PER_SIDE: PER_SIDE, PER_SHEET: PER_SHEET };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BOOKLET_IMPOSE = api;
})(typeof window !== 'undefined' ? window : globalThis);
