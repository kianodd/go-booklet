/* چیدمان چاپ (imposition) کتابچه روی برگ A4 — خالص، بدون DOM، تا در تست نود هم چک شود.
   هر سمت برگ A4 به چند خانه تقسیم می‌شود (تقسیم‌بندی قابل انتخاب: ۲، ۴، ۶، ۸ یا ۱۲):
   - ۲ خانه: ۱ ستون × ۲ ردیف، هر خانه ۲۱۰×۱۴۸٫۵ میلی‌متر (A5 افقی)
   - ۴ خانه: ۲ ستون × ۲ ردیف، هر خانه ۱۰۵×۱۴۸٫۵ میلی‌متر (A5)
   - ۶ خانه: ۲ ستون × ۳ ردیف، هر خانه ۱۰۵×۹۹ میلی‌متر
   - ۸ خانه: ۲ ستون × ۴ ردیف، هر خانه ۱۰۵×۷۴٫۲۵ میلی‌متر (A7 افقی) — پیش‌فرض
   - ۱۲ خانه: ۳ ستون × ۴ ردیف، هر خانه ۷۰×۷۴٫۲۵ میلی‌متر
   دو حالت چاپ:
   - 'duplex' (دورو، Flip on long edge): هر برگ ۲ برابر خانه‌ها صفحه دارد؛ صفحه‌های زوجِ
     یک برگه، در PDFِ پشت، در ستونِ آینه‌ای ستونِ جلوشان می‌نشینند: چون چاپ دورو با
     چرخش حول لبه بلند، چپ و راست پشت را جابه‌جا می‌کند. برای ۸ خانه:
     جلو (موقعیت ۰ تا ۷): [0, 2, 4, 6, 8, 10, 12, 14]
     پشت (موقعیت ۰ تا ۷): [3, 1, 7, 5, 11, 9, 15, 13]  (جفت‌وجور: p^1)
     دایره پانچ: صفحه فرد لبه راست، صفحه زوج لبه چپ — از نظر فیزیکی همه روی هم می‌افتند.
   - 'single' (یک‌رو، برای برگه باطله که فقط یک طرفش سفید است): هر برگ فقط به‌اندازه
     خانه‌ها صفحه دارد، فقط روی یک رو چاپ می‌شود، پشت برگ خالی می‌ماند. برگ‌ها
     پشت‌سرهم‌اند: برگ k صفحه‌های k×N تا k×N+N-1 را دارد، به ترتیب سطری. بعد از برش،
     برگه‌ها را به همان ترتیب روی هم بگذار. چون همه صفحه‌ها یک‌رو چاپ می‌شوند، لبه
     صحافی همه‌شان یکی است (راست) تا دایره‌های پانچ روی هم بیفتند.
*/
(function (root) {
  var DIVISIONS = {
    2: { cols: 1, rows: 2 },
    4: { cols: 2, rows: 2 },
    6: { cols: 2, rows: 3 },
    8: { cols: 2, rows: 4 },
    12: { cols: 3, rows: 4 }
  };
  var DEFAULT_DIV = 8;
  function grid(div) {
    div = +div;
    return DIVISIONS[div] || DIVISIONS[DEFAULT_DIV];
  }
  function perSide(div) {
    var g = grid(div);
    return g.cols * g.rows;
  }
  // اندازه هر خانه به میلی‌متر
  function cellSize(div) {
    var g = grid(div);
    return { w: 210 / g.cols, h: 297 / g.rows };
  }
  function perSheet(mode, div) {
    var n = perSide(div);
    return mode === 'single' ? n : n * 2;
  }
  function buildSheets(pageCount, mode, div) {
    mode = mode || 'duplex';
    div = div || DEFAULT_DIV;
    var n = perSide(div);
    var g = grid(div);
    var cols = g.cols;
    var total = Math.ceil(pageCount / perSheet(mode, div)) * perSheet(mode, div);
    var sheets = [];
    for (var s = 0; s < total / perSheet(mode, div); s++) {
      var b = s * perSheet(mode, div);
      var front = [];
      for (var p = 0; p < n; p++) front.push(mode === 'single' ? b + p : b + p * 2);
      if (mode === 'single') {
        sheets.push({ front: front, back: null });
        continue;
      }
      // پشت: در هر ردیف، ستون‌ها وارونه می‌شوند (آینه چپ‌وراست)
      var back = [];
      for (var r = 0; r < g.rows; r++) {
        for (var c = cols - 1; c >= 0; c--) {
          back.push(b + (r * cols + c) * 2 + 1);
        }
      }
      sheets.push({ front: front, back: back });
    }
    return sheets;
  }
  // شبیه‌سازی برش و چیدن: برگه‌ها را به ترتیب موقعیت روی هم می‌گذاریم و ترتیب صفحه‌ها را برمی‌گردانیم
  function stackingOrder(pageCount, mode, div) {
    mode = mode || 'duplex';
    div = div || DEFAULT_DIV;
    var n = perSide(div);
    var cols = grid(div).cols;
    if (mode === 'single') {
      var order = [];
      for (var i = 0; i < pageCount; i++) order.push(i);
      return order;
    }
    var sheets = buildSheets(pageCount, 'duplex', div);
    var orderD = [];
    for (var i2 = 0; i2 < sheets.length; i2++) {
      var sh = sheets[i2];
      for (var q = 0; q < n; q++) {
        orderD.push(sh.front[q]); // روی برگه
        // پشتِ همان برگه: خانه آینه‌ای ستون (همان ردیف، ستون وارونه)
        var mirror = (q - (q % cols)) + (cols - 1 - (q % cols));
        orderD.push(sh.back[mirror]);
      }
    }
    return orderD.slice(0, pageCount);
  }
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
  var api = {
    buildSheets: buildSheets, stackingOrder: stackingOrder, perSheet: perSheet,
    groupPages: groupPages, perSide: perSide, cellSize: cellSize, grid: grid,
    DIVISIONS: DIVISIONS, DEFAULT_DIV: DEFAULT_DIV,
    PER_SIDE: 8, PER_SHEET: 16, SINGLE_PER_SHEET: 8
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BOOKLET_IMPOSE = api;
})(typeof window !== 'undefined' ? window : globalThis);
