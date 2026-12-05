/* Cassandra Robinson · interactions
   The nav firms up once you scroll, the menu opens on phones, the current section is marked,
   sections ease in, the timeline fills as you read, and "Your three lines" builds a first post. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- nav ---------- */
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');
  const toggleUse = toggle.querySelector('use');
  const setSolid = () => nav.classList.toggle('is-solid', window.scrollY > 12);
  setSolid();
  window.addEventListener('scroll', setSolid, { passive: true });

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    toggleUse.setAttribute('href', '#i-menu');
  };
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggleUse.setAttribute('href', open ? '#i-close' : '#i-menu');
  });
  links.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); } });
  window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

  /* ---------- mark the section you are reading ---------- */
  const navLinks = [...links.querySelectorAll('a[href^="#"]:not(.btn)')];
  const sections = navLinks
    .map(a => ({ a, el: a.getAttribute('href') === '#top' ? document.querySelector('.hero') : document.querySelector(a.getAttribute('href')) }))
    .filter(s => s.el);
  let spyQueued = false;
  const spy = () => {
    spyQueued = false;
    const mark = window.innerHeight * 0.4;
    const current = sections.find(s => { const r = s.el.getBoundingClientRect(); return r.top <= mark && r.bottom > mark; });
    navLinks.forEach(a => a.classList.toggle('is-here', !!current && a === current.a));
  };
  const askSpy = () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); } };
  spy();
  window.addEventListener('scroll', askSpy, { passive: true });
  window.addEventListener('resize', askSpy);

  /* ---------- reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        // stagger siblings that arrive together
        const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
        const i = Math.max(0, sibs.indexOf(el));
        el.style.transitionDelay = (Math.min(i, 4) * 70) + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ---------- timeline fills as you read ---------- */
  const tl = document.getElementById('timeline');
  if (tl) {
    const items = [...tl.children];
    let queued = false;
    const paint = () => {
      queued = false;
      const mark = window.innerHeight * 0.62;
      const r = tl.getBoundingClientRect();
      const fill = Math.min(1, Math.max(0, (mark - r.top) / r.height));
      tl.style.setProperty('--fill', reduce ? 1 : fill.toFixed(4));
      items.forEach(li => li.classList.toggle('on', reduce || li.getBoundingClientRect().top + 14 < mark));
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    paint();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
  }

  /* ---------- your three lines ---------- */
  const name = document.getElementById('f-name');
  const passion = document.getElementById('f-passion');
  const oName = document.getElementById('o-name');
  const oPassion = document.getElementById('o-passion');
  const copy = document.getElementById('copy');
  const copyLabel = document.getElementById('copy-label');
  const copyUse = document.querySelector('#copy-ico use');
  if (name && passion && copy) {
    const fallback = { name: 'your name', passion: 'what lights you up' };
    const sync = (input, out, key) => {
      const v = input.value.trim();
      out.textContent = v || fallback[key];
      out.classList.toggle('empty', !v);
      if (!reduce) { out.classList.add('flash'); clearTimeout(out._t); out._t = setTimeout(() => out.classList.remove('flash'), 300); }
    };
    oName.classList.add('empty'); oPassion.classList.add('empty');
    name.addEventListener('input', () => sync(name, oName, 'name'));
    passion.addEventListener('input', () => sync(passion, oPassion, 'passion'));

    const script = () => `Hi, I'm ${name.value.trim() || fallback.name}. Here's what I'm passionate about: ${passion.value.trim() || fallback.passion}. I look forward to connecting.`;
    let reset = null;
    const say = (label, ok) => {
      copyLabel.textContent = label;
      copy.classList.toggle('ok', ok);
      copyUse.setAttribute('href', ok ? '#i-check' : '#i-copy');
      clearTimeout(reset);
      reset = setTimeout(() => { copyLabel.textContent = 'Copy my script'; copy.classList.remove('ok'); copyUse.setAttribute('href', '#i-copy'); }, 2400);
    };
    copy.addEventListener('click', async () => {
      if (!name.value.trim()) { name.focus(); say('Add your name first', false); return; }
      const text = script();
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; }
      catch {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand('copy'); } catch { ok = false; }
        ta.remove();
      }
      say(ok ? 'Copied. Now hit Post.' : 'Select the text above to copy', ok);
    });
  }
})();
