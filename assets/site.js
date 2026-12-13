// 動画は再生ボタンか目次を選んだときだけ読み込む。
document.querySelectorAll('[data-youtube]').forEach(box => {
  const section = box.closest('section');
  const title = section.querySelector('h3').textContent;
  section.querySelectorAll('.play, [data-start]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const frame = document.createElement('iframe');
      const id = encodeURIComponent(box.dataset.youtube);
      const start = Number(link.dataset.start || 0);
      frame.title = title;
      frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id +
        '?rel=0&playsinline=1&autoplay=1&start=' + start;
      box.replaceChildren(frame);
      box.scrollIntoView({block:'center'});
      frame.focus({preventScroll:true});
    });
  });
});

// LINEのボタンが画面内にあるときは追従リンクを隠す。
const sticky = document.querySelector('.sticky-line');
if ('IntersectionObserver' in window) {
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    sticky.classList.toggle('show', visible.size === 0);
  });
  document.querySelectorAll('.hero, .order, .end, footer').forEach(el => observer.observe(el));
}

// クリップボードの利用が制限された場合は文例を選択する。
const button = document.querySelector('#copy');
if (navigator.clipboard) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const sample = document.querySelector('#sample');
    try {
      await navigator.clipboard.writeText(sample.textContent);
      button.textContent = 'コピーしました';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(sample);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = '選択した文をコピーしてください';
    }
  });
}
