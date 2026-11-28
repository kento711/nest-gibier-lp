// リンクと動画IDは index.html 冒頭の window.NEST_CONFIG で差し替える
(function () {
  var c = window.NEST_CONFIG || {};

  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = c[a.getAttribute('data-link')];
    if (!url) return;
    // LINEなどのアプリ内ブラウザでは新しいタブが開けないことがあるため、同じタブで開く
    a.href = url;
  });

  // 動画IDが入ったら、サムネ風の面をYouTube埋め込みに置き換える
  var frame = document.querySelector('[data-youtube]');
  if (frame && c.youtubeId) {
    frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(c.youtubeId) +
      '" title="山本先生とジビエの話" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
  }
})();
