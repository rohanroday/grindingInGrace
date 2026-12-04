/* Grinding in Grace — On Air. Every behaviour here enhances a page that already reads without it. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Cold open: the prompter rolls her old script and rests on the offer ---------- */
  const prompter = document.querySelector('.open .prompter');
  const list = document.getElementById('hero-lines');
  const cue = prompter.querySelector('.cue');
  const lines = [...list.children];
  let active = 2;
  function place(i, instant) {
    lines.forEach((li, k) => li.classList.toggle('is-on', k === i));
    const mid = prompter.clientHeight / 2;
    const li = lines[i];
    /* at rest on the offer, the whole script sits in view when it fits, so her name reads too */
    const fits = list.offsetHeight <= prompter.clientHeight - 24;
    const y = (i === 2 && fits) ? mid - list.offsetHeight / 2 : mid - (li.offsetTop + li.offsetHeight / 2);
    if (instant) list.style.transition = 'none';
    list.style.transform = `translateY(${y}px)`;
    if (cue) cue.style.top = `${y + li.offsetTop + li.offsetHeight / 2}px`;
    if (instant) { void list.offsetHeight; list.style.transition = ''; }
    list.classList.add('placed');
  }
  if (reduce) {
    place(active, true);
  } else {
    active = 0;
    place(0, true);
    const seq = [[0, 900], [1, 1900], [2, 3000]];
    seq.forEach(([i, t]) => setTimeout(() => { active = i; place(i); }, t));
  }
  addEventListener('resize', () => place(active, true));
  document.fonts && document.fonts.ready.then(() => place(active, true));

  /* ---------- 1b. Tape counter: the visitor's own take runs from the moment they arrive ---------- */
  const tc = document.getElementById('tc');
  const tcSub = document.getElementById('tc-sub');
  const open = document.querySelector('.open');
  const goLive = () => { open.classList.add('is-live'); startTc(); };
  function startTc() {
  if (tc && !reduce) {
    const t0 = Date.now(), limit = 20 * 60;
    const pad = n => String(n).padStart(2, '0');
    const tickTc = () => {
      const e = Math.min(limit, Math.floor((Date.now() - t0) / 1000));
      tc.textContent = `00:${pad(Math.floor(e / 60))}:${pad(e % 60)}`;
      if (e >= limit) { clearInterval(tcTimer); tcTimer = null; done = true; tcSub.textContent = 'Twenty minutes. Time to post.'; }
    };
    let tcTimer = setInterval(tickTc, 1000), done = false;
    /* the counter only ticks while the cold open is on screen; elapsed time is kept from the start */
    new IntersectionObserver(([e]) => {
      if (done) return;
      if (e.isIntersecting && !tcTimer) { tickTc(); tcTimer = setInterval(tickTc, 1000); }
      else if (!e.isIntersecting && tcTimer) { clearInterval(tcTimer); tcTimer = null; }
    }).observe(open);
  } else if (tc) {
    tc.textContent = '00:20:00';
  }
  }
  /* the lamp's flicker settles at about 0.82s (power keyframe: 48% of 1.4s after a 0.15s delay) */
  if (reduce) goLive(); else setTimeout(goLive, 820);

  /* ---------- 2. Your turn: record, twenty minutes, the prompter walks your lines ---------- */
  const studio = document.getElementById('studio');
  const lamp = document.getElementById('rec-lamp');
  const rec = document.getElementById('rec');
  const recLabel = document.getElementById('rec-label');
  const copy = document.getElementById('copy');
  const copyLabel = document.getElementById('copy-label');
  const copyIco = document.getElementById('copy-ico');
  const count = document.getElementById('count');
  const note = document.getElementById('studio-note');
  const name = document.getElementById('f-name');
  const passion = document.getElementById('f-passion');
  const slines = [...studio.querySelectorAll('.sline')];
  let tick = null, walk = null, endAt = 0;

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const script = () => {
    const n = name.value.trim() || 'your name';
    const p = passion.value.trim() || 'what lights you up';
    return `Hi, I'm ${n}. Here's what I'm passionate about: ${p}. I look forward to connecting.`;
  };
  function stop(msg) {
    clearInterval(tick); clearInterval(walk); tick = walk = null;
    studio.classList.remove('is-rec'); lamp.classList.remove('is-lit');
    slines.forEach(l => l.classList.remove('is-on'));
    recLabel.textContent = 'Record my 20 minutes';
    if (msg) note.textContent = msg;
  }
  function render() {
    const left = Math.max(0, Math.round((endAt - Date.now()) / 1000));
    count.textContent = fmt(left);
    if (left === 0) {
      const who = name.value.trim();
      stop(`That’s your twenty minutes${who ? ', ' + who : ''}. Now hit Post. She did, and it changed everything.`);
    }
  }
  rec.addEventListener('click', () => {
    if (tick) { stop('Paused. Your script is still here when you’re ready.'); count.textContent = '20:00'; return; }
    if (!name.value.trim()) { name.focus(); note.textContent = 'Start with your name. That’s the first line.'; return; }
    endAt = Date.now() + 20 * 60 * 1000;
    studio.classList.add('is-rec'); lamp.classList.add('is-lit');
    recLabel.textContent = 'Stop recording';
    note.textContent = 'You’re live. Read it once, from the top.';
    let i = 0;
    const step = () => { slines.forEach((l, k) => l.classList.toggle('is-on', k === i)); i = (i + 1) % slines.length; };
    step(); walk = setInterval(step, 3200);
    render(); tick = setInterval(render, 1000);
  });
  copy.addEventListener('click', async () => {
    const text = script();
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; }
    catch {
      /* older or locked-down browsers: copy through a hidden field */
      const ta = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
    }
    if (ok) { copyLabel.textContent = 'Copied. Now say it out loud.'; copy.classList.add('ok'); copyIco.firstElementChild.setAttribute('href', '#i-check'); }
    else { note.textContent = 'Your browser blocked copying. Select your three lines above and copy them yourself.'; return; }
    setTimeout(() => { copyLabel.textContent = 'Copy my script'; copy.classList.remove('ok'); copyIco.firstElementChild.setAttribute('href', '#i-copy'); }, 2800);
  });
  [name, passion].forEach(inp => inp.addEventListener('input', () => {
    if (matchMedia('(max-width: 720px)').matches) return;
    const min = inp === name ? 10 : 17;
    inp.style.width = `${Math.max(min, inp.value.length + 1)}ch`;
  }));

  /* the silent loop rests under reduced motion */
  if (reduce) document.querySelectorAll('video.loop').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
  else document.querySelectorAll('video.loop').forEach(v => {
    /* the loop plays only while it is on screen */
    new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }).observe(v);
  });

  /* ---------- 3. Tape: drag to scrub on desktop ---------- */
  const tape = document.getElementById('tape');
  let down = false, sx = 0, sl = 0, moved = false;
  tape.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = tape.scrollLeft; });
  addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 4) { moved = true; tape.classList.add('dragging'); }
    tape.scrollLeft = sl - dx;
  });
  addEventListener('pointerup', () => { down = false; tape.classList.remove('dragging'); });
  tape.addEventListener('click', e => { if (moved) e.preventDefault(); }, true);

  /* ---------- 4. The audience figure counts up once, from zero ---------- */
  const num = document.querySelector('.big-num');
  const target = 58600;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      if (e.target === num) {
        if (reduce) return;
        const t0 = performance.now(), dur = 1800;
        const frame = t => {
          const p = Math.min(1, (t - t0) / dur);
          const v = Math.round(target * (1 - Math.pow(1 - p, 4)) / 100) * 100;
          num.textContent = v.toLocaleString('en-US');
          if (p < 1) requestAnimationFrame(frame);
        };
        num.textContent = '0';
        requestAnimationFrame(frame);
      } else {
        e.target.classList.add('in');
      }
    });
  }, { threshold: 0.25 });
  io.observe(num);

  /* ---------- 5. House lights: the close brings the lights up ---------- */
  const lights = document.querySelector('.lights');
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { lights.classList.add('up'); o.disconnect(); } }), { threshold: 0.3 }).observe(lights);

  /* ---------- 6. Quiet rises for section content ---------- */
  /* only content that arrives as a list rises in sequence; headings and single statements are simply there */
  const rises = document.querySelectorAll('.sheet .row, .call, .episodes li');
  const groups = new Map();
  rises.forEach(el => {
    el.classList.add('rise');
    const p = el.parentElement;
    const i = groups.get(p) || 0;
    el.style.setProperty('--d', `${Math.min(i, 6) * 70}ms`);
    groups.set(p, i + 1);
    io.observe(el);
  });

  /* ---------- 7. Tape position: a thumb shows how much of the story is left ---------- */
  const thumb = document.querySelector('.track-thumb');
  const track = thumb && thumb.parentElement;
  const syncTrack = () => {
    const vis = tape.clientWidth / tape.scrollWidth;
    const tw = track.clientWidth, w = Math.max(40, tw * vis);
    const max = tape.scrollWidth - tape.clientWidth;
    const p = max > 0 ? tape.scrollLeft / max : 0;
    track.style.visibility = max > 0 ? '' : 'hidden';
    thumb.style.setProperty('--w', `${w}px`);
    thumb.style.setProperty('--x', `${p * (tw - w)}px`);
  };
  if (thumb) {
    tape.addEventListener('scroll', () => requestAnimationFrame(syncTrack), { passive: true });
    addEventListener('resize', syncTrack);
    syncTrack();
  }

  /* ---------- 8. Console: a tally dot marks the section you are in ---------- */
  const nav = document.querySelector('.console nav');
  const dot = nav && nav.querySelector('.nav-dot');
  const navLinks = nav ? [...nav.querySelectorAll('a[href^="#"]')] : [];
  const targets = navLinks.map(a => document.querySelector(a.getAttribute('href')));
  const navEnd = document.querySelector('.next');
  let current = null, spyQueued = false;
  const spy = () => {
    spyQueued = false;
    const line = innerHeight * 0.4;
    let idx = -1;
    targets.forEach((t, k) => { if (t && t.getBoundingClientRect().top <= line) idx = k; });
    if (navEnd && navEnd.getBoundingClientRect().top <= line) idx = -1;
    const link = navLinks[idx] || null;
    if (link === current) return;
    navLinks.forEach(a => a.removeAttribute('aria-current'));
    current = link;
    if (!link) { dot.classList.remove('on'); return; }
    link.setAttribute('aria-current', 'true');
    const nr = nav.getBoundingClientRect(), lr = link.getBoundingClientRect();
    dot.style.setProperty('--x', `${lr.left - nr.left + lr.width / 2}px`);
    dot.classList.add('on');
  };
  if (dot) {
    addEventListener('scroll', () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); } }, { passive: true });
    addEventListener('resize', () => { current = null; spy(); });
    spy();
  }

  /* ---------- 9. The LIVE lamp strikes as the training comes into view ---------- */
  const live = document.getElementById('live-lamp');
  if (live) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { live.classList.add('is-lit'); o.disconnect(); } }), { threshold: 1, rootMargin: '0px 0px -20% 0px' }).observe(live);
})();
