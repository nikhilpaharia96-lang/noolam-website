/* NOOLAM motion layer. Progressive enhancement: the site works without it. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  if (reduce) return;
  root.classList.add('fx');

  /* 1. Hero: headline words rise in, supporting copy follows */
  const h1 = $('.hero h1');
  if (h1) {
    h1.innerHTML = h1.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');
    $$('.hero-copy > :not(h1)').forEach((el, i) => { el.classList.add('hero-in'); el.style.setProperty('--d', (0.55 + i * 0.12) + 's'); });
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('hero-go')));
  }

  /* 2. Scroll reveal with stagger (uses the independent `translate` property, so it never fights tilt/hover transforms) */
  const groups = ['.reveal', '.moods-grid > *', '.weave-grid > *', '.bridal-grid > *', '.visit-grid > *', '.chips > *', '.section .title', '.section .lede'];
  const seen = new Set();
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; io.unobserve(en.target); en.target.classList.add('in');
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  groups.forEach(sel => $$(sel).forEach(el => {
    if (seen.has(el) || el.closest('.hero')) return; seen.add(el);
    const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.matches(sel)) : [el];
    el.style.setProperty('--d', Math.min(sibs.indexOf(el), 7) * 0.09 + 's');
    el.classList.add('rv'); io.observe(el);
  }));

  /* 3. Hero parallax: media drifts slower than the page, copy fades up as you leave */
  const hero = $('.hero'), media = $('.hero-media'), copy = $('.hero-copy');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY, h = hero ? hero.offsetHeight : 0;
    if (!hero || y > h) return;
    const p = y / h;
    media.style.translate = `0 ${y * 0.22}px`;
    copy.style.translate = `0 ${y * -0.08}px`;
    copy.style.opacity = String(1 - p * 1.1);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* 4. Back to top, with a progress ring */
  const top = document.createElement('button');
  top.className = 'to-top'; top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle class="trk" cx="22" cy="22" r="20"/><circle class="bar" cx="22" cy="22" r="20" pathLength="100"/></svg><svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(top);
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  const bar = $('.bar', top);
  const upd = () => {
    const h = root.scrollHeight - innerHeight;
    top.classList.toggle('show', scrollY > 900);
    bar.style.strokeDashoffset = String(100 - (h > 0 ? scrollY / h : 0) * 100);
  };
  addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd();

  /* 5. Count-up bump on bag and wishlist badges when they change */
  ['#bagCount', '#wishCount'].forEach(s => {
    const b = $(s); if (!b) return;
    new MutationObserver(() => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }).observe(b, { childList: true, characterData: true, subtree: true });
  });

  /* 6. Click ripple on buttons */
  document.addEventListener('pointerdown', e => {
    const t = e.target.closest('.btn, .btn-size, .chip');
    if (!t) return;
    const r = t.getBoundingClientRect(), d = Math.max(r.width, r.height) * 1.6;
    const s = document.createElement('span'); s.className = 'ripple';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
    t.style.overflow = 'hidden'; t.appendChild(s); setTimeout(() => s.remove(), 700);
  });

  if (!fine) return;

  /* 7. Magnetic buttons */
  $$('.btn:not(.btn-block)').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .14}px ${(e.clientY - r.top - r.height / 2) * .25}px`;
    });
    b.addEventListener('pointerleave', () => { b.style.translate = ''; });
  });

  /* 8. Mood arches follow the pointer in 3D, and a gold sheen tracks it */
  $$('.mood .arch').forEach(a => {
    a.addEventListener('pointermove', e => {
      const r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      a.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 8}deg)`;
    });
    a.addEventListener('pointerleave', () => { a.style.transform = ''; });
  });

  /* 9. Soft gold glow that trails the cursor */
  const glow = document.createElement('div'); glow.className = 'cursor-glow'; document.body.appendChild(glow);
  let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy, on = false;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; if (!on) { on = true; glow.classList.add('on'); loop(); } });
  document.addEventListener('pointerleave', () => glow.classList.remove('on'));
  function loop() {
    gx += (tx - gx) * .14; gy += (ty - gy) * .14;
    glow.style.transform = `translate3d(${gx - 160}px,${gy - 160}px,0)`;
    requestAnimationFrame(loop);
  }
})();
