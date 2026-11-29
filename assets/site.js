// リンクと動画IDは index.html 冒頭の window.NEST_CONFIG で差し替える
(function () {
  var c = window.NEST_CONFIG || {};

  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = c[a.getAttribute('data-link')];
    if (!url) return;
    a.href = url;
    // 外部サイトは新しいタブで開き、LPを残す
    if (/^https?:/.test(url)) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });

  // 目次：同じセクションの埋め込みをその時刻から再生（JSが無ければリンクどおりYouTubeが開く）
  // 動画IDは data-youtube の値、空なら NEST_CONFIG.youtubeId
  document.querySelectorAll('[data-youtube]').forEach(function (box) {
    var frame = box.querySelector('iframe');
    var id = box.getAttribute('data-youtube') || c.youtubeId;
    var sec = box.closest('section');
    if (!frame || !id || !sec) return;
    sec.querySelectorAll('[data-start]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
          '?rel=0&playsinline=1&autoplay=1&start=' + a.getAttribute('data-start');
        box.scrollIntoView({ block: 'center' });
      });
    });
  });

  // スマホの固定ボタン：ヒーローを過ぎたら出し、注文欄・個人の方へ・フッターが見えている間は隠す
  var sticky = document.querySelector('.sticky-line');
  var hero = document.querySelector('.hero');
  if (sticky && hero && 'IntersectionObserver' in window) {
    var heroVisible = true, blockers = new Set();
    var update = function () { sticky.classList.toggle('show', !heroVisible && blockers.size === 0); };
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { heroVisible = e.isIntersecting; });
      update();
    }).observe(hero);
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? blockers.add(e.target) : blockers.delete(e.target); });
      update();
    });
    document.querySelectorAll('.voices-cta, .order-cta, .personal, footer').forEach(function (el) { io.observe(el); });
  }
})();
