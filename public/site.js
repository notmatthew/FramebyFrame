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
    window.matchMedia('(min-width:1021px)').addEventListener('change', (m) => { if (m.matches) set(false); });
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

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
