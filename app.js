(function () {
  var KEY = 'dat-theme-mode';
  var root = document.documentElement;

  function apply(mode) {
    root.setAttribute('data-theme-mode', mode === 'dark' ? 'dark' : 'light');
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', mode === 'dark' ? 'الوضع الفاتح' : 'الوضع الليلي');
      btn.innerHTML = mode === 'dark'
        ? '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>'
        : '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved || 'light');

  document.addEventListener('click', function (e) {
    var t = e.target.closest('#theme-toggle');
    if (t) {
      var next = root.getAttribute('data-theme-mode') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (err) {}
      apply(next);
      return;
    }
    var nav = e.target.closest('#nav-toggle');
    if (nav) {
      var pill = document.querySelector('.nav-pill');
      if (pill) pill.classList.toggle('open');
    }
  });
})();
