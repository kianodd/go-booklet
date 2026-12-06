/* چیدمان چاپ (imposition) کتابچه A7 روی برگ A4 — خالص، بدون DOM، تا در تست نود هم چک شود.
   هر روِ برگ A4، ۸ صفحه A7 دارد: ۲ ستون × ۴ ردیف (هر صفحه ۱۰۵×۷۴٫۲۵ میلی‌متر، افقی).
   دو حالت چاپ:
   - 'duplex' (دورو، Flip on long edge): هر برگ ۱۶ صفحه دارد؛ ۸ برگه که هر برگه ۲ صفحه
     پشت‌به‌پشت است. برگه‌ها روی برگ A4 به ترتیب سطری‌اند: ردیف اول چپ، راست؛ …
     بعد از برش، برگه‌ها را به همان ترتیب سطری با رو به بالا روی هم بگذار.
     صفحه‌های زوجِ یک برگه، در PDFِ پشت، در ستونِ آینه‌ای ستونِ جلوشان می‌نشینند:
     چون چاپ دورو با چرخش حول لبه بلند، چپ و راست پشت را جابه‌جا می‌کند.
     جلو (موقعیت ۰ تا ۷): [0, 2, 4, 6, 8, 10, 12, 14]
     پشت (موقعیت ۰ تا ۷): [3, 1, 7, 5, 11, 9, 15, 13]  (جفت‌وجور: p^1)
     دایره پانچ: صفحه فرد لبه راست، صفحه زوج لبه چپ — از نظر فیزیکی همه روی هم می‌افتند.
   - 'single' (یک‌رو، برای برگه باطله که فقط یک طرفش سفید است): هر برگ فقط ۸ صفحه
     دارد، فقط روی یک رو چاپ می‌شود، پشت برگ خالی می‌ماند. برگ‌ها پشت‌سرهم‌اند:
     برگ k صفحه‌های 8k تا 8k+7 را دارد، به ترتیب سطری. بعد از برش، برگه‌ها را
     به همان ترتیب روی هم بگذار. چون همه صفحه‌ها یک‌رو چاپ می‌شوند، لبه صحافی
     همه‌شان یکی است (راست) تا دایره‌های پانچ روی هم بیفتند.
*/
(function (root) {
  var PER_SIDE = 8;
  var PER_SHEET = 16; // duplex
  var SINGLE_PER_SHEET = 8;
  function buildSheets(pageCount, mode) {
    mode = mode || 'duplex';
    if (mode === 'single') {
      var total = Math.ceil(pageCount / SINGLE_PER_SHEET) * SINGLE_PER_SHEET;
      var sheets = [];
      for (var s = 0; s < total / SINGLE_PER_SHEET; s++) {
        var b = s * SINGLE_PER_SHEET;
        var front = [];
        for (var p = 0; p < PER_SIDE; p++) front.push(b + p);
        sheets.push({ front: front, back: null });
      }
      return sheets;
    }
    var totalD = Math.ceil(pageCount / PER_SHEET) * PER_SHEET;
    var sheetsD = [];
    for (var s2 = 0; s2 < totalD / PER_SHEET; s2++) {
      var b2 = s2 * PER_SHEET;
      var frontD = [], backD = [];
      for (var p2 = 0; p2 < PER_SIDE; p2++) {
        frontD.push(b2 + p2 * 2);
        backD.push(b2 + ((p2 ^ 1) * 2 + 1));
      }
      sheetsD.push({ front: frontD, back: backD });
    }
    return sheetsD;
  }
  // شبیه‌سازی برش و چیدن: برگه‌ها را به ترتیب موقعیت روی هم می‌گذاریم و ترتیب صفحه‌ها را برمی‌گردانیم
  function stackingOrder(pageCount, mode) {
    mode = mode || 'duplex';
    if (mode === 'single') {
      var order = [];
      for (var i = 0; i < pageCount; i++) order.push(i);
      return order;
    }
    var sheets = buildSheets(pageCount, 'duplex');
    var orderD = [];
    for (var i2 = 0; i2 < sheets.length; i2++) {
      var sh = sheets[i2];
      for (var q = 0; q < PER_SIDE; q++) {
        orderD.push(sh.front[q]); // روی برگه
        orderD.push(sh.back[q ^ 1]); // پشتِ همان برگه: ستون آینه‌ای
      }
    }
    return orderD.slice(0, pageCount);
  }
  function perSheet(mode) { return mode === 'single' ? SINGLE_PER_SHEET : PER_SHEET; }
  // گروه‌بندی نکته‌ها در صفحه‌ها: هر صفحه حداکثر perPage نکته دارد (۱، ۲، ۴، ۶، ۸ یا ۱۰)
  function groupPages(itemCount, perPage) {
    var pages = [];
    for (var i = 0; i < itemCount; i += perPage) {
      var g = [];
      for (var j = i; j < Math.min(i + perPage, itemCount); j++) g.push(j);
      pages.push(g);
    }
    return pages;
  }
  var api = { buildSheets: buildSheets, stackingOrder: stackingOrder, perSheet: perSheet, groupPages: groupPages, PER_SIDE: PER_SIDE, PER_SHEET: PER_SHEET, SINGLE_PER_SHEET: SINGLE_PER_SHEET };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BOOKLET_IMPOSE = api;
})(typeof window !== 'undefined' ? window : globalThis);
