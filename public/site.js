{
  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    const set = (open) => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
      document.body.style.overflow = open ? 'hidden' : '';
    };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    window.matchMedia('(min-width:1241px)').addEventListener('change', (m) => { if (m.matches) set(false); });
  }

  // Inquiry form
  const form = document.getElementById('inquiry-form');
  if (form) {
    const EMAIL = form.dataset.email;
    const select = form.querySelector('#need');
    const routes = [...form.querySelectorAll('.routes button')];
    const status = form.querySelector('.status');
    const pick = (value) => {
      routes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === value)));
      if (value) select.value = value;
    };
    routes.forEach((b) => b.addEventListener('click', () => pick(b.dataset.value)));
    select.addEventListener('change', () => pick(select.value));

    // Prefill from links such as contact?service=...&item=...
    let params;
    try { params = new URLSearchParams(location.search); } catch (e) { params = new URLSearchParams(); }
    const service = params.get('service');
    const item = params.get('item');
    if (service && [...select.options].some((o) => o.value === service)) pick(service);
    if (item) form.querySelector('#details').value = item + '\n\n';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const v = (id) => (form.querySelector('#' + id).value || '').trim();
      const lines = [
        'Route: ' + (v('need') || 'Not chosen'),
        'Name: ' + v('name'),
        'Company: ' + v('company'),
        'Email: ' + v('email'),
        'Phone: ' + (v('phone') || 'Not given'),
        'Event dates: ' + v('dates'),
        'City / venue: ' + v('venue'),
        'Budget or rate range: ' + (v('budget') || 'Not given'),
        '',
        'Project details:',
        v('details'),
      ];
      const subject = 'Show inquiry: ' + (v('company') || v('name')) + (v('dates') ? ' (' + v('dates') + ')' : '');
      const href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      status.hidden = false;
      status.textContent = 'Your email app should open with the details filled in. Press send there. If nothing opens, email ' + EMAIL + '.';
      window.location.href = href;
    });
  }

  // Photo lightbox
  const tiles = [...document.querySelectorAll('[data-lb]')];
  if (tiles.length) {
    const lb = document.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML = '<div class="lb-top"><span class="lb-count"></span><button type="button" class="lb-close" aria-label="Close">Close ✕</button></div><div class="lb-stage"><img alt=""></div><div class="lb-bar"><span class="lb-cap"></span><div class="lb-nav"><button type="button" class="lb-prev" aria-label="Previous photo">←</button><button type="button" class="lb-next" aria-label="Next photo">→</button></div></div>';
    document.body.appendChild(lb);
    const img = lb.querySelector('img');
    let i = 0;
    let last = null;
    const show = (n) => {
      i = (n + tiles.length) % tiles.length;
      const t = tiles[i];
      img.src = t.getAttribute('href');
      img.alt = t.querySelector('img') ? t.querySelector('img').alt : '';
      lb.querySelector('.lb-cap').textContent = t.dataset.cap || '';
      lb.querySelector('.lb-count').textContent = String(i + 1).padStart(2, '0') + ' / ' + String(tiles.length).padStart(2, '0');
    };
    const open = (n) => { last = document.activeElement; show(n); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lb-close').focus(); };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; if (last) last.focus(); };
    tiles.forEach((t, n) => t.addEventListener('click', (e) => { e.preventDefault(); open(n); }));
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', () => show(i - 1));
    lb.querySelector('.lb-next').addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

// YouTube: load the player only when someone presses play (youtube-nocookie)
document.querySelectorAll('[data-yt]').forEach((box) => {
  const btn = box.querySelector('button.yt-play');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(box.dataset.yt) + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    f.title = box.dataset.title || 'YouTube video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(f);
  });
});

// Menu dropdowns (Production > Permanent LED, Graduations)
document.querySelectorAll('.nav-group').forEach((g) => {
  const t = g.querySelector('.nav-toggle');
  if (!t) return;
  const set = (open) => { g.classList.toggle('open', open); t.setAttribute('aria-expanded', String(open)); };
  t.addEventListener('click', (e) => { e.stopPropagation(); set(!g.classList.contains('open')); });
  g.addEventListener('keydown', (e) => { if (e.key === 'Escape' && g.classList.contains('open')) { set(false); t.focus(); e.stopPropagation(); } });
  g.addEventListener('focusout', (e) => { if (!g.contains(e.relatedTarget)) set(false); });
  document.addEventListener('click', (e) => { if (!g.contains(e.target)) set(false); });
});
