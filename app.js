/* کتابچه نکته‌ها و ترفندهای گو — انتخاب نکته‌ها و ساخت چیدمان چاپ A4 (دورو یا یک‌رو روی برگه باطله) */
(function () {
  'use strict';
  var B = window.BOOKLET;
  var IMPOSE = window.BOOKLET_IMPOSE;
  var LS_KEY = 'gobooklet-sel-v2'; // v2: شماره نکته‌ها در نسخه ۱٫۴٫۰ از اول شماره‌گذاری شدند
  var DENSITY_KEY = 'gobooklet-density-v1';
  var MODE_KEY = 'gobooklet-mode-v1';
  var DIV_KEY = 'gobooklet-div-v1';

  function faNum(n) {
    return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[+d]; });
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var selected = new Set(B.lessons.map(function (l) { return l.id; }));
  try {
    var saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if (Array.isArray(saved) && saved.length) selected = new Set(saved.filter(function (id) { return B.lessons.some(function (l) { return l.id === id; }); }));
  } catch (e) {}
  var coverOn = true, punchOn = true, query = '';
  var printMode = 'duplex'; // 'duplex' = دورو، 'single' = یک‌رو روی برگه باطله
  var density = 1; // تعداد نکته در هر صفحه A7: ۱، ۲، ۴، ۶، ۸ یا ۱۰
  var divisions = 8; // تعداد خانه (تقسیم‌بندی) در هر سمت برگه A4: ۲، ۴، ۶، ۸ یا ۱۲
  // حالت چاپ و تراکم را می‌شود با ?mode=single و ?density=4 و ?div=4 در آدرس هم انتخاب کرد
  try {
    var modeParam = new URLSearchParams(location.search).get('mode');
    if (modeParam === 'single' || modeParam === 'duplex') printMode = modeParam;
    var savedMode = localStorage.getItem(MODE_KEY);
    if (modeParam !== 'single' && modeParam !== 'duplex' && (savedMode === 'single' || savedMode === 'duplex')) printMode = savedMode;
    var densityParam = +(new URLSearchParams(location.search).get('density') || 0);
    var savedDensity = +(localStorage.getItem(DENSITY_KEY) || 0);
    if ([1, 2, 4, 6, 8, 10].indexOf(densityParam) !== -1) density = densityParam;
    else if ([1, 2, 4, 6, 8, 10].indexOf(savedDensity) !== -1) density = savedDensity;
    var divParam = +(new URLSearchParams(location.search).get('div') || 0);
    var savedDiv = +(localStorage.getItem(DIV_KEY) || 0);
    if ([2, 4, 6, 8, 12].indexOf(divParam) !== -1) divisions = divParam;
    else if ([2, 4, 6, 8, 12].indexOf(savedDiv) !== -1) divisions = savedDiv;
  } catch (e) {}

  function save() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(Array.from(selected)));
      localStorage.setItem(DENSITY_KEY, String(density));
      localStorage.setItem(MODE_KEY, printMode);
      localStorage.setItem(DIV_KEY, String(divisions));
    } catch (e) {}
  }

  // صفحه‌های کتابچه به ترتیب ساده به سخت (id صعودی)، صرف‌نظر از ترتیب کلیک؛
  // هر صفحه تا density نکته دارد (۱ = هر نکته یک صفحه، مثل قبل)
  function buildPages() {
    var pages = [];
    if (coverOn) pages.push({ kind: 'cover', num: pages.length + 1 });
    var lessons = B.lessons.filter(function (l) { return selected.has(l.id); })
      .sort(function (a, b) { return a.id - b.id; });
    IMPOSE.groupPages(lessons.length, density).forEach(function (group) {
      pages.push({ kind: 'page', tips: group.map(function (i) { return lessons[i]; }), num: pages.length + 1 });
    });
    return pages;
  }

  function tipHeadHtml(l) {
    var ch = B.chapters.find(function (c) { return c.id === l.ch; });
    return '<div class="pg-head"><div class="pg-ch">فصل ' + faNum(l.ch) + ' • ' + esc(ch ? ch.title : '') + ' • ' + esc(l.level) + '</div>' +
      '<h4>' + faNum(l.id) + '. ' + esc(l.title) + '</h4></div>';
  }

  function a7Html(page, total) {
    // در حالت یک‌رو همه صفحه‌ها یک‌طرف چاپ می‌شوند، پس لبه صحافی همه‌شان راست است
    // تا دایره‌های پانچ روی هم بیفتند؛ در حالت دورو فرد راست، زوج چپ است.
    var odd = printMode === 'single' ? true : page.num % 2 === 1;
    var cls = 'a7 div' + divisions + ' ' + (odd ? 'odd' : 'even');
    var punch = punchOn ? '<span class="punch p1" aria-hidden="true"></span><span class="punch p2" aria-hidden="true"></span>' : '';
    var foot = '<div class="pg-foot">' + faNum(page.num) + '</div>';
    if (page.kind === 'blank') {
      return '<div class="' + cls + ' blank">' + punch + '</div>';
    }
    if (page.kind === 'cover') {
      return '<div class="' + cls + ' cover">' + punch +
        '<h4>کتابچه نکته‌ها و ترفندهای گو</h4>' +
        foot + '</div>';
    }
    // صفحه چندنکته‌ای (تراکم ۲ به بالا): هر نکته یک بلوک فشرده؛ متن و کد با CSS بریده می‌شوند
    if (page.tips.length > 1) {
      return '<div class="' + cls + ' multi d' + density + '">' + punch +
        page.tips.map(function (l) {
          var codeHtml = density === 2 ? '<pre class="tip-code">' + esc(l.code) + '</pre>' : '';
          return '<div class="tip">' + tipHeadHtml(l) +
            '<p class="tip-text">' + esc(l.text) + '</p>' + codeHtml + '</div>';
        }).join('') + foot + '</div>';
    }
    var l = page.tips[0];
    return '<div class="' + cls + '">' + punch + tipHeadHtml(l) +
      '<p class="pg-text">' + esc(l.text) + '</p>' +
      '<pre class="pg-code">' + esc(l.code) + '</pre>' +
      foot + '</div>';
  }

  function renderPrint() {
    var pages = buildPages();
    var total = pages.length;
    var perSheet = IMPOSE.perSheet(printMode, divisions);
    var padded = pages.slice();
    while (padded.length % perSheet !== 0) padded.push({ kind: 'blank', num: padded.length + 1 });
    var sheets = IMPOSE.buildSheets(padded.length, printMode, divisions);
    var html = '';
    sheets.forEach(function (sh) {
      html += '<div class="sheet">';
      sh.front.forEach(function (idx) { html += a7Html(padded[idx], total); });
      html += '</div>';
      if (sh.back) {
        html += '<div class="sheet">';
        sh.back.forEach(function (idx) { html += a7Html(padded[idx], total); });
        html += '</div>';
      }
    });
    var pa = document.getElementById('printArea');
    pa.className = 'div' + divisions;
    pa.innerHTML = html;
    return { pages: total, sheets: sheets.length, pdfPages: printMode === 'single' ? sheets.length : sheets.length * 2 };
  }

  function renderStats() {
    var info = renderPrint();
    var sheetLabel = printMode === 'single' ? 'برگ A4 یک‌رو' : 'برگ A4 دورو';
    var cell = IMPOSE.cellSize(divisions);
    document.getElementById('stats').innerHTML =
      '<span class="stat"><b>' + faNum(selected.size) + '</b> نکته انتخاب‌شده</span>' +
      '<span class="stat"><b>' + faNum(info.pages) + '</b> صفحه' + (density > 1 ? ' (' + faNum(density) + ' نکته در هر صفحه)' : '') + '</span>' +
      '<span class="stat"><b>' + faNum(divisions) + '</b> خانه در هر سمت برگه (' + faNum(Math.round(cell.w)) + '×' + faNum(Math.round(cell.h * 100) / 100) + ' میلی‌متر)</span>' +
      '<span class="stat"><b>' + faNum(info.sheets) + '</b> ' + sheetLabel + '</span>' +
      '<span class="stat">PDF: <b>' + faNum(info.pdfPages) + '</b> صفحه A4</span>';
    // پیش‌نمایش برگ اول
    var pages = buildPages();
    var perSheet = IMPOSE.perSheet(printMode, divisions);
    var padded = pages.slice();
    while (padded.length % perSheet !== 0) padded.push({ kind: 'blank', num: padded.length + 1 });
    var sh = IMPOSE.buildSheets(padded.length, printMode, divisions)[0];
    function cellLabel(idx) {
      var p = padded[idx];
      return p.kind === 'blank' ? 'خالی' : faNum(p.num);
    }
    var miniFront = document.getElementById('miniFront');
    miniFront.className = 'mini-sheet div' + divisions;
    miniFront.innerHTML = sh.front.map(function (i) {
      return '<div class="mini-cell' + (padded[i].kind === 'blank' ? ' blank' : '') + '">' + cellLabel(i) + '</div>';
    }).join('');
    document.getElementById('miniBackWrap').style.display = sh.back ? '' : 'none';
    if (sh.back) {
      var miniBack = document.getElementById('miniBack');
      miniBack.className = 'mini-sheet div' + divisions;
      miniBack.innerHTML = sh.back.map(function (i) {
        return '<div class="mini-cell' + (padded[i].kind === 'blank' ? ' blank' : '') + '">' + cellLabel(i) + '</div>';
      }).join('');
    }
    var g = IMPOSE.grid(divisions);
    var rowWords = g.cols === 1 ? 'هر ردیف ۱ خانه' : g.cols === 2 ? 'ردیف اول چپ، راست؛ ردیف دوم چپ، راست؛ و همین‌طور تا ردیف ' + faNum(g.rows) + 'م' : 'هر ردیف ۳ خانه: چپ، وسط، راست';
    document.getElementById('sheetHint').innerHTML = printMode === 'single'
      ? 'در حالت یک‌رو، هر برگ A4 فقط ' + faNum(divisions) + ' صفحه دارد و پشت برگ خالی می‌ماند. بعد از برش، برگه‌ها را به ترتیب سطری روی هم بگذار: <strong>' + rowWords + '</strong>.'
      : 'روی برگ A4، جلو و پشت، ' + faNum(g.cols) + ' ستون در ' + faNum(g.rows) + ' ردیف صفحه است. بعد از برش، برگه‌ها را به ترتیب سطری روی هم بگذار: <strong>' + rowWords + '</strong>.';
    var cutLine = 'هر برگ A4 را به ' + faNum(divisions) + ' تیکه برش بزن؛ ' + faNum(g.cols) + ' ستون در ' + faNum(g.rows) + ' ردیف.';
    var cutDuplex = document.getElementById('guideCutDuplex');
    if (cutDuplex) cutDuplex.textContent = cutLine;
    var cutSingle = document.getElementById('guideCutSingle');
    if (cutSingle) cutSingle.textContent = cutLine;
    document.getElementById('guideDuplex').hidden = printMode !== 'duplex';
    document.getElementById('guideSingle').hidden = printMode !== 'single';
  }

  function renderChapters() {
    var wrap = document.getElementById('chapters');
    var q = query.trim();
    var anyVisible = false;
    wrap.innerHTML = '';
    B.chapters.forEach(function (ch) {
      var lessons = B.lessons.filter(function (l) { return l.ch === ch.id; });
      var shown = lessons.filter(function (l) { return !q || l.title.indexOf(q) !== -1 || (ch.title.indexOf(q) !== -1); });
      if (!shown.length) return;
      anyVisible = true;
      var selCount = lessons.filter(function (l) { return selected.has(l.id); }).length;
      var sec = document.createElement('section');
      sec.className = 'chapter';
      sec.innerHTML =
        '<div class="chapter-head" role="button" tabindex="0"><h2>فصل ' + faNum(ch.id) + ' • ' + esc(ch.title) + '</h2>' +
        '<span class="count">' + faNum(selCount) + ' از ' + faNum(lessons.length) + ' انتخاب شده</span></div>' +
        '<div class="chapter-body" hidden>' +
        '<div class="chapter-tools"><button class="mini-btn" data-act="all">همه این فصل</button>' +
        '<button class="mini-btn" data-act="none">هیچ‌کدام</button></div>' +
        shown.map(function (l) {
          return '<div class="lesson"><input type="checkbox" data-id="' + l.id + '"' + (selected.has(l.id) ? ' checked' : '') + '>' +
            '<span class="t"><span class="num">' + faNum(l.id) + '. </span>' + esc(l.title) + '</span>' +
            '<span class="lvl">' + esc(l.level) + '</span>' +
            '<button class="mini-btn" data-show="' + l.id + '">نمایش</button></div>';
        }).join('') + '</div>';
      var head = sec.querySelector('.chapter-head');
      var body = sec.querySelector('.chapter-body');
      head.addEventListener('click', function () { body.hidden = !body.hidden; });
      head.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); body.hidden = !body.hidden; } });
      sec.querySelector('[data-act="all"]').addEventListener('click', function () {
        lessons.forEach(function (l) { selected.add(l.id); }); save(); refresh();
      });
      sec.querySelector('[data-act="none"]').addEventListener('click', function () {
        lessons.forEach(function (l) { selected.delete(l.id); }); save(); refresh();
      });
      sec.querySelectorAll('[data-show]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var pages = buildPages();
          var want = +btn.getAttribute('data-show');
          var pg = pages.find(function (p) { return p.tips && p.tips.some(function (t) { return t.id === want; }); });
          openViewer(pg ? pg.num : null);
        });
      });
      sec.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
        cb.addEventListener('change', function () {
          var id = +cb.getAttribute('data-id');
          if (cb.checked) selected.add(id); else selected.delete(id);
          save(); refresh();
        });
      });
      wrap.appendChild(sec);
    });
    document.getElementById('noResults').hidden = anyVisible;
  }

  var printTimer = null;
  function refresh() {
    renderChapters();
    clearTimeout(printTimer);
    printTimer = setTimeout(renderStats, 150); // ساخت چیدمان چاپ سنگین است؛ با تاخیر کوتاه
  }

  document.getElementById('selectAllBtn').addEventListener('click', function () {
    B.lessons.forEach(function (l) { selected.add(l.id); }); save(); refresh();
  });
  document.getElementById('clearBtn').addEventListener('click', function () {
    selected.clear(); save(); refresh();
  });
  document.getElementById('coverOpt').addEventListener('change', function (e) { coverOn = e.target.checked; refresh(); });
  document.getElementById('punchOpt').addEventListener('change', function (e) { punchOn = e.target.checked; refresh(); });
  document.querySelectorAll('input[name="printMode"]').forEach(function (r) {
    r.checked = r.value === printMode;
    r.addEventListener('change', function () { printMode = document.querySelector('input[name="printMode"]:checked').value; save(); refresh(); });
  });
  document.querySelectorAll('input[name="density"]').forEach(function (r) {
    r.checked = +r.value === density;
    r.addEventListener('change', function () { density = +document.querySelector('input[name="density"]:checked').value; save(); refresh(); });
  });
  document.querySelectorAll('input[name="divisions"]').forEach(function (r) {
    r.checked = +r.value === divisions;
    r.addEventListener('change', function () { divisions = +document.querySelector('input[name="divisions"]:checked').value; save(); refresh(); });
  });
  document.getElementById('searchInput').addEventListener('input', function (e) { query = e.target.value; renderChapters(); });
  document.getElementById('printBtn').addEventListener('click', function () {
    if (!selected.size) { alert('اول حداقل یک نکته را انتخاب کن.'); return; }
    renderStats();
    setTimeout(function () { window.print(); }, 50);
  });
  window.addEventListener('beforeprint', renderStats);

  /* پیش‌نمایش تمام‌صفحه صفحه‌های کتابچه */
  var viewerIdx = 0;
  function openViewer(pageNum) {
    var pages = buildPages();
    if (!pages.length) { alert('اول حداقل یک نکته را انتخاب کن.'); return; }
    viewerIdx = 0;
    if (pageNum) {
      var i = pages.findIndex(function (p) { return p.num === pageNum; });
      if (i >= 0) viewerIdx = i;
    }
    document.getElementById('viewer').classList.add('open');
    renderViewer();
  }
  function closeViewer() {
    document.getElementById('viewer').classList.remove('open');
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  }
  function renderViewer() {
    var pages = buildPages();
    if (viewerIdx < 0) viewerIdx = 0;
    if (viewerIdx >= pages.length) viewerIdx = pages.length - 1;
    var stage = document.getElementById('viewerStage');
    stage.innerHTML = a7Html(pages[viewerIdx], pages.length);
    document.getElementById('viewerCount').textContent = 'صفحه ' + faNum(pages[viewerIdx].num) + ' از ' + faNum(pages.length);
    requestAnimationFrame(fitViewer);
  }
  function fitViewer() {
    var stage = document.getElementById('viewerStage');
    var page = stage.querySelector('.a7');
    if (!page) return;
    page.style.transform = '';
    var s = Math.min((stage.clientWidth - 8) / page.offsetWidth, (stage.clientHeight - 8) / page.offsetHeight);
    s = Math.max(0.3, Math.min(s, 2));
    page.style.transform = 'scale(' + s + ')';
    page.style.transformOrigin = 'top center';
  }
  document.getElementById('previewBtn').addEventListener('click', function () { openViewer(); });
  document.getElementById('viewerCloseBtn').addEventListener('click', closeViewer);
  document.getElementById('viewerPrevBtn').addEventListener('click', function () { viewerIdx--; renderViewer(); });
  document.getElementById('viewerNextBtn').addEventListener('click', function () { viewerIdx++; renderViewer(); });
  document.getElementById('viewerFsBtn').addEventListener('click', function () {
    var el = document.getElementById('viewer');
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    else if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
  });
  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('viewer').classList.contains('open')) return;
    if (e.key === 'Escape') closeViewer();
    else if (e.key === 'ArrowLeft') { viewerIdx++; renderViewer(); } // در راست‌چین، چپ = صفحه بعد
    else if (e.key === 'ArrowRight') { viewerIdx--; renderViewer(); }
  });
  window.addEventListener('resize', function () {
    if (document.getElementById('viewer').classList.contains('open')) fitViewer();
  });


  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  refresh();
  var hm = location.hash.match(/^#preview-(\d+)$/);
  if (hm) openViewer(+hm[1]);
})();
