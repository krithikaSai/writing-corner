/* mobile.js — menu button for the phone layout */
(function () {
  const bar = document.querySelector('.topbar');
  const side = document.querySelector('.sidebar');
  if (!bar || !side) return;

  const btn = document.createElement('button');
  btn.className = 'menu-btn';
  btn.setAttribute('aria-label', 'Menu');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  bar.insertBefore(btn, bar.firstChild);

  const back = document.createElement('div');
  back.className = 'menu-backdrop';
  // Lives inside the app shell so the menu can sit above it (the shell has its own stacking layer)
  document.querySelector('.app-shell').appendChild(back);

  const set = open => { side.classList.toggle('open', open); back.classList.toggle('open', open); };
  btn.addEventListener('click', () => set(!side.classList.contains('open')));
  back.addEventListener('click', () => set(false));
  // Choosing a page (or Project Settings) closes the menu
  side.addEventListener('click', e => { if (e.target.closest('.nav-btn, .project-chip')) set(false); });

  /* ── Write page: "Details" button, bottom sheet and the "Start writing" line ── */
  const stats = document.querySelector('.write-stats');
  const inner = document.querySelector('.panel-writing-inner');
  const sheet = document.querySelector('.chapter-sidebar-col > .card:nth-child(2)');
  if (stats && inner && sheet) {
    const det = document.createElement('button');
    det.className = 'stats-link details-link';
    det.textContent = 'Details';
    stats.insertBefore(det, stats.firstChild);

    const head = document.createElement('div');
    head.className = 'details-close';
    head.innerHTML = '<span>Details</span><button type="button" aria-label="Close">✕</button>';
    sheet.insertBefore(head, sheet.firstChild);

    const dback = document.createElement('div');
    dback.className = 'details-backdrop';
    document.querySelector('.app-shell').appendChild(dback);

    const setDet = open => document.body.classList.toggle('details-open', open);
    det.addEventListener('click', () => setDet(true));
    head.querySelector('button').addEventListener('click', () => setDet(false));
    dback.addEventListener('click', () => setDet(false));

    const hello = document.createElement('div');
    hello.className = 'start-writing';
    hello.textContent = 'Start writing…!';
    inner.insertBefore(hello, inner.querySelector('.chapter-editor-col'));
  }
})();
