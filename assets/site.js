// リンクと動画IDは index.html 冒頭の window.NEST_CONFIG で差し替える
(function () {
  var c = window.NEST_CONFIG || {};

  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = c[a.getAttribute('data-link')];
    if (!url) return;
    // LINEなどのアプリ内ブラウザでは新しいタブが開けないことがあるため、同じタブで開く
    a.href = url;
  });

  // 目次：埋め込みをその時刻から再生（JSが無ければリンクどおりYouTubeが開く）
  var frame = document.querySelector('[data-youtube] iframe');
  if (frame && c.youtubeId) {
    document.querySelectorAll('[data-start]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(c.youtubeId) +
          '?rel=0&playsinline=1&autoplay=1&start=' + a.getAttribute('data-start');
        frame.parentNode.scrollIntoView({ block: 'center' });
      });
    });
  }
})();
