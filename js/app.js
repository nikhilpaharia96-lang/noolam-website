/* NOOLAM — app logic. Content lives in data.js */
(() => {
const D = window.NOOLAM_DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const inr = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wrapIdx = (i, n) => ((i % n) + n) % n;

/* ---------- Placeholder images (shown when a file is missing) ---------- */
const lotus = (cx, cy, s, col) => [-60, -30, 0, 30, 60].map(a =>
  `<ellipse cx="${cx}" cy="${cy - s * .5}" rx="${s * .15}" ry="${s * .48}" transform="rotate(${a} ${cx} ${cy})" fill="${col}"/>`).join('');
function ph(label, shape = 'photo', w = 800, h = 1000) {
  const short = String(label).replace(/^assets\//, '');
  const fs = clamp(w / (short.length * .62), 10, 32);
  const txt = w >= 300 ? `<text x="${w / 2}" y="${h * (shape === 'cutout' ? .985 : .9)}" font-family="ui-monospace,Menlo,monospace" font-size="${fs}" text-anchor="middle" fill="#7d1630" opacity=".8">${short}</text>` : '';
  let body = '';
  if (shape === 'cutout') {
    body = `<g fill="rgba(125,22,48,.07)" stroke="rgba(125,22,48,.4)" stroke-width="3" stroke-dasharray="10 8">
      <circle cx="${w / 2}" cy="${h * .12}" r="${w * .085}"/>
      <path d="M${w * .36} ${h * .22} Q${w / 2} ${h * .19} ${w * .64} ${h * .22} L${w * .7} ${h * .5} L${w * .76} ${h * .95} L${w * .24} ${h * .95} L${w * .3} ${h * .5} Z"/></g>${txt}`;
  } else if (shape === 'hanger') {
    body = `<g fill="none" stroke="#8a5a3c" stroke-width="${w * .012}" stroke-linecap="round"><path d="M${w / 2} ${h * .1} Q${w / 2} ${h * .03} ${w * .56} ${h * .04} Q${w * .6} ${h * .06} ${w * .55} ${h * .1}"/><path d="M${w / 2} ${h * .1} L${w * .12} ${h * .2} Q${w * .08} ${h * .22} ${w * .13} ${h * .225} L${w * .87} ${h * .225} Q${w * .92} ${h * .22} ${w * .88} ${h * .2} Z"/></g>
      <path d="M${w * .15} ${h * .22} H${w * .85} L${w * .9} ${h * .9} H${w * .1} Z" fill="rgba(125,22,48,.09)" stroke="rgba(125,22,48,.4)" stroke-width="3" stroke-dasharray="10 8"/>${txt}`;
  } else if (shape === 'product') {
    body = `<rect width="${w}" height="${h}" fill="#f1ece4"/>${lotus(w / 2, h * .58, Math.min(w, h) * .4, 'rgba(125,22,48,.18)')}${txt}`;
  } else {
    body = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ead8"/><stop offset="1" stop-color="#e2c7a4"/></linearGradient></defs>
      <rect width="${w}" height="${h}" fill="url(#g)"/><rect x="${w * .04}" y="${h * .04}" width="${w * .92}" height="${h * .92}" fill="none" stroke="#c9973f" stroke-width="2" opacity=".6"/>
      ${lotus(w / 2, h * .52, Math.min(w, h) * .34, 'rgba(125,22,48,.22)')}${txt}`;
  }
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`);
}
window.__ph = el => { el.onerror = null; el.dataset.missing = '1'; el.src = ph(el.getAttribute('src'), el.dataset.shape, +el.getAttribute('width'), +el.getAttribute('height')); };
const img = (src, { alt = '', shape = 'photo', w = 800, h = 1000, cls = '', eager = false } = {}) =>
  `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? '' : 'loading="lazy"'} decoding="async" data-shape="${shape}" draggable="false" onerror="__ph(this)">`;

/* Video that fades in once it really loads; missing file = nothing shown */
function video(src, attrs = '') {
  const v = document.createElement('video');
  v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.setAttribute('playsinline', '');
  if (attrs.includes('autoplay')) v.autoplay = true;
  v.src = src;
  v.addEventListener('loadeddata', () => v.classList.add('ready'));
  return v;
}

/* ---------- State (bag + wishlist) ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('noolam:' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('noolam:' + k, JSON.stringify(v)); } catch { /* private mode */ } }
};
let bag = store.get('bag', []);        // [{key,id,size,qty}]
let wish = new Set(store.get('wish', []));
const catalog = {};                    // id -> {name, price, img, shape, sub}
const reg = (id, o) => (catalog[id] = o);

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}
function addToBag(id, size = '', qty = 1) {
  const key = id + '|' + size;
  const line = bag.find(l => l.key === key);
  line ? line.qty += qty : bag.push({ key, id, size, qty });
  syncState(); toast(`Added to bag · ${catalog[id].name}`);
}
function toggleWish(id) {
  wish.has(id) ? wish.delete(id) : wish.add(id);
  syncState(); toast(wish.has(id) ? 'Saved to wishlist' : 'Removed from wishlist');
}
function syncState() {
  store.set('bag', bag); store.set('wish', [...wish]);
  const bc = bag.reduce((a, l) => a + l.qty, 0);
  $('#bagCount').textContent = bc; $('#bagCount').hidden = !bc;
  $('#wishCount').textContent = wish.size; $('#wishCount').hidden = !wish.size;
  $$('[data-wish]').forEach(b => { const on = wish.has(b.dataset.wish); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if ($('#drawer').classList.contains('open')) renderDrawer();
}

/* ---------- Logo ---------- */
const lotusSvg = `<svg viewBox="0 0 26 18" fill="none" stroke="#e6bd6a" stroke-width="1.1" stroke-linecap="round"><path d="M13 2c2.6 3 2.6 8.5 0 13-2.6-4.5-2.6-10 0-13zM13 15C9 14 5.5 11 5 6c3 .6 5.5 2.5 8 9zM13 15c4-1 7.5-4 8-9-3 .6-5.5 2.5-8 9zM13 15c-5 .6-9.5-1-12-5 3-.8 8 .6 12 5zM13 15c5 .6 9.5-1 12-5-3-.8-8 .6-12 5z"/></svg>`;
window.__lotusSvg = lotusSvg;
const logoHTML = `<img class="mark" src="assets/brand/logo-mark.png" alt="" width="480" height="308" onerror="this.outerHTML=window.__lotusSvg"><b>NOOLAM</b><small>KANCHIPURAM SILK</small>`;
$('#logo').innerHTML = logoHTML; $('#footLogo').innerHTML = logoHTML;

/* ---------- Hero ---------- */
(() => {
  const m = $('#heroMedia');
  m.innerHTML = img(D.hero.image, { alt: 'NOOLAM saree showroom', w: 2400, h: 1350, eager: true });
  const v = video(D.hero.video, 'autoplay'); m.appendChild(v);
  v.play?.().catch(() => {});
})();

/* ---------- Ticker ---------- */
(() => {
  const one = D.ticker.map(([b, t]) => `<span><b>${esc(b)}</b>${esc(t)}</span><em>◆</em>`).join('');
  $('#tickerTrack').innerHTML = one + one + one + one;
})();

/* ---------- Six moods ---------- */
const archPath = 'M0 150 L0 72 L7 72 L7 62 L12 62 C22 62 29 52 35 40 C41 28 47 16 50 6 C53 16 59 28 65 40 C71 52 78 62 88 62 L93 62 L93 72 L100 72 L100 150 Z';
$('#moodsGrid').innerHTML = D.moods.map(m => `
  <a class="mood" href="#rack" aria-label="${esc(m.title)}: browse the rack">
    <div class="arch">
      <svg class="finial" viewBox="0 0 24 28" fill="currentColor"><circle cx="12" cy="4" r="2.2"/><path d="M12 6v3M7.500 15Q12 6 16.500 15z"/><rect x="6" y="15" width="12" height="2.500" rx="1"/><rect x="8" y="19" width="8" height="2" rx="1"/></svg>
      <div class="photo">${img(m.img, { alt: m.title, w: 1200, h: 1800 })}</div>
      <svg class="arch-line" viewBox="0 0 100 150" preserveAspectRatio="none"><path d="${archPath}" fill="none" stroke="#c9973f" stroke-width="1.6" vector-effect="non-scaling-stroke"/><path transform="translate(5 8) scale(.9 .92)" d="${archPath}" fill="none" stroke="#e6bd6a" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".8"/></svg>
    </div>
    <h3>${esc(m.title)}</h3>
    <p class="mood-note">${esc(m.note || '')}</p>
    <span class="mood-cta">Browse the rack</span>
  </a>`).join('');

/* ---------- Generic drag helper ---------- */
function draggable(el, { onDrag, onRelease }) {
  let sx = 0, on = false, dx = 0;
  el.addEventListener('pointerdown', e => { if (e.button > 0) return; on = true; sx = e.clientX; dx = 0; });
  addEventListener('pointermove', e => { if (!on) return; dx = e.clientX - sx; if (Math.abs(dx) > 4) el.setPointerCapture?.(e.pointerId); onDrag(dx); });
  const end = () => { if (!on) return; on = false; onRelease(dx); };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
}
function hWheel(el, go) {
  let last = 0;
  el.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 24) {
      e.preventDefault(); const t = Date.now(); if (t - last > 500) { last = t; go(e.deltaX > 0 ? 1 : -1); }
    }
  }, { passive: false });
}

/* ---------- Try the look ---------- */
const looks = D.looks.map((l, i) => {
  const n = String(i + 1).padStart(2, '0');
  const items = l.items.map(([kind, name, price]) => {
    const id = `look${n}-${kind}`;
    reg(id, { name, price, img: `assets/looks/items/look-${n}-${kind}.jpg`, shape: 'product' });
    return { id, kind, name, price };
  });
  const total = items.reduce((a, x) => a + x.price, 0);
  const bundle = Math.round(total * (1 - D.bundleDiscount) / 100) * 100;
  const model = `assets/looks/look-${n}.webp`;
  reg(`look${n}-bundle`, { name: `Full look · ${l.name}`, price: bundle, img: model, shape: 'cutout', sub: `${items.length} pieces · ${Math.round(D.bundleDiscount * 100)}% off`, contain: true });
  return { ...l, n, items, total, bundle, model };
});
let lookI = 0;
const lookStage = $('#lookStage');
lookStage.innerHTML = looks.map(l => `<div class="model">${img(l.model, { alt: l.name + ' look', shape: 'cutout', w: 900, h: 1600, eager: l.n === '01' })}</div>`).join('');
const models = $$('.model', lookStage);
let lookDrag = 0;
function layoutLooks(dragging) {
  const gap = clamp(lookStage.clientWidth * .24, 130, 330);
  models.forEach((m, i) => {
    const d = i - lookI, a = Math.abs(d);
    m.classList.toggle('dragging', !!dragging);
    m.style.transform = `translateX(calc(-50% + ${d * gap + lookDrag}px)) scale(${1 - a * .13})`;
    m.style.filter = a ? `blur(${Math.min(a * 2.4, 7)}px)` : 'none';
    m.style.opacity = a > 3 ? 0 : 1 - a * .22;
    m.style.zIndex = 10 - a;
    m.style.pointerEvents = a > 3 ? 'none' : '';
    m.setAttribute('aria-hidden', a ? 'true' : 'false');
  });
}
function renderLookPanel() {
  const l = looks[lookI];
  $('#lookItems').innerHTML = l.items.map((it, k) => `
    <li style="animation-delay:${k * 45}ms">
      ${img(catalog[it.id].img, { alt: it.name, shape: 'product', w: 300, h: 300 })}
      <div><div class="item-kind">NOOLAM · ${esc(it.kind)}</div><div class="item-name">${esc(it.name)}</div><div class="item-price">${inr(it.price)}</div></div>
      <div class="item-acts"><button class="mini" data-wish="${it.id}" aria-label="Save ${esc(it.name)}"><svg class="i"><use href="#i-heart"/></svg></button><button class="mini" data-add="${it.id}" aria-label="Add ${esc(it.name)} to bag"><svg class="i"><use href="#i-plus"/></svg></button></div>
    </li>`).join('');
  $('#bundleNote').textContent = `Bundle all ${l.items.length} pieces · save ${Math.round(D.bundleDiscount * 100)}%`;
  $('#bundleWas').textContent = inr(l.total); $('#bundleNow').textContent = inr(l.bundle);
  $('#wishLook').dataset.wish = `look${l.n}-bundle`;
  $('#lookCount').textContent = `${lookI + 1} of ${looks.length} · ${l.name}`;
  const w = 100 / looks.length; $('#lookBar').style.cssText = `left:${lookI * w}%;width:${w}%`;
  syncState();
}
function goLook(i) { lookI = clamp(i, 0, looks.length - 1); lookDrag = 0; layoutLooks(); renderLookPanel(); }
$('#lookPrev').onclick = () => goLook(lookI - 1);
$('#lookNext').onclick = () => goLook(lookI + 1);
$('#addLook').onclick = () => addToBag(`look${looks[lookI].n}-bundle`);
lookStage.addEventListener('keydown', e => { if (e.key === 'ArrowRight') goLook(lookI + 1); if (e.key === 'ArrowLeft') goLook(lookI - 1); });
models.forEach((m, i) => m.addEventListener('click', () => { if (Math.abs(lookDrag) < 6 && i !== lookI) goLook(i); }));
draggable(lookStage, {
  onDrag: dx => { lookDrag = dx; layoutLooks(true); },
  onRelease: dx => { const d = dx; lookDrag = 0; d < -60 ? goLook(lookI + 1) : d > 60 ? goLook(lookI - 1) : layoutLooks(); }
});
hWheel(lookStage, dir => goLook(lookI + dir));
addEventListener('resize', () => layoutLooks());
goLook(0);

/* ---------- Pick a silk ---------- */
D.silks.forEach((s, i) => reg(`silk${i + 1}`, { name: s.title.join(' '), price: s.price, img: `assets/silks/silk-0${i + 1}.webp`, shape: 'cutout', contain: true }));
$('#silkFan').innerHTML = D.silks.map((s, i) => {
  const t = i - (D.silks.length - 1) / 2, id = `silk${i + 1}`;
  return `<article class="silk-card" style="--c1:${s.c1};--c2:${s.c2};--tc:${s.tc};--rot:${(t * 5.5).toFixed(2)}deg;--ty:${(t * t * 9).toFixed(1)}px">
    <h3 class="silk-title">${s.title.map(x => `<span>${esc(x)}</span>`).join('')}</h3>
    <div class="silk-model">${img(catalog[id].img, { alt: s.title.join(' ') + ' saree', shape: 'cutout', w: 800, h: 1200 })}</div>
    <button class="silk-heart" data-wish="${id}" aria-label="Save ${esc(s.title.join(' '))}"><svg class="i"><use href="#i-heart"/></svg></button>
    <span class="silk-price">${inr(s.price)}</span>
    <button class="silk-add" data-add="${id}" aria-label="Add ${esc(s.title.join(' '))} to bag"><svg class="i"><use href="#i-plus"/></svg></button>
  </article>`;
}).join('');
$('#silkFan').addEventListener('click', e => { const b = e.target.closest('.silk-add'); if (!b) return; b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1400); });
$$('.silk-card').forEach(c => {
  if (reduce) return;
  c.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || innerWidth < 900) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg'); c.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
    c.style.setProperty('--tx', (x * 2).toFixed(2)); c.style.setProperty('--tyy', (y * 2).toFixed(2));
  });
  c.addEventListener('pointerleave', () => ['--rx', '--ry', '--tx', '--tyy', '--s'].forEach(p => c.style.removeProperty(p)));
  c.addEventListener('pointerdown', () => c.style.setProperty('--s', '.97'));
  c.addEventListener('pointerup', () => c.style.removeProperty('--s'));
});

/* ---------- The rack ---------- */
const rack = D.rack.map(([slug, name, price, cat, sleeve]) => {
  const id = 'rack-' + slug;
  const sizes = (cat === 'blouse' || cat === 'half') ? D.blouseSizes : ['Free size'];
  reg(id, { name, price, img: `assets/rack/${slug}-front.webp`, shape: 'hanger' });
  return { id, slug, name, price, cat, sizes, front: `assets/rack/${slug}-front.webp`, back: `assets/rack/${slug}-back.webp` };
});
let rackCat = 'all';
$('#rackChips').innerHTML = D.rackCats.filter(([k]) => k === 'all' || rack.some(r => r.cat === k)).map(([k, label]) => {
  const n = k === 'all' ? rack.length : rack.filter(r => r.cat === k).length;
  return `<button class="chip${k === 'all' ? ' on' : ''}" data-cat="${k}" role="tab" aria-selected="${k === 'all'}">${esc(label)} <em>${n}</em></button>`;
}).join('');
$('#railTrack').innerHTML = rack.map(r => `<button class="hanger" data-id="${r.id}" aria-label="${esc(r.name)}, ${inr(r.price)}">${img(r.front, { alt: '', shape: 'hanger', w: 900, h: 1200 })}<span class="tag"><b>${esc(r.name.replace(/^Noolam\s+/, ''))}</b><i>${inr(r.price)}</i></span></button>`).join('');
const visibleRack = () => rack.filter(r => rackCat === 'all' || r.cat === rackCat);
function applyRack() {
  const vis = new Set(visibleRack().map(r => r.id));
  $$('.hanger').forEach(h => h.classList.toggle('off', !vis.has(h.dataset.id)));
  $$('.chip').forEach(c => { const on = c.dataset.cat === rackCat; c.classList.toggle('on', on); c.setAttribute('aria-selected', on); });
  $('#rackCount').textContent = `Explore the collection · ${vis.size} pieces`;
  cap(null); $('#rail').scrollLeft = 0; railBtns();
}
$('#rackChips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { rackCat = c.dataset.cat; applyRack(); } });
const RACK_HINT = 'Drag, scroll or use the arrows. Tap a piece to see it up close.';
const cap = r => { $('#rackCaption').textContent = r ? `${r.name} · ${inr(r.price)}` : RACK_HINT; };
function railBtns() {
  const el = $('#rail'), max = el.scrollWidth - el.clientWidth;
  $('#railPrev').hidden = el.scrollLeft < 8; $('#railNext').hidden = el.scrollLeft > max - 8;
  const w = $('.rail-wrap'); w.classList.toggle('fade-l', el.scrollLeft >= 8); w.classList.toggle('fade-r', el.scrollLeft <= max - 8);
}
$('#rail').addEventListener('scroll', railBtns, { passive: true }); addEventListener('resize', railBtns);
$('#railPrev').addEventListener('click', () => $('#rail').scrollBy({ left: -$('#rail').clientWidth * .7, behavior: 'smooth' }));
$('#railNext').addEventListener('click', () => $('#rail').scrollBy({ left: $('#rail').clientWidth * .7, behavior: 'smooth' }));
$('#railTrack').addEventListener('mouseover', e => { const h = e.target.closest('.hanger'); if (h) cap(rack.find(r => r.id === h.dataset.id)); });
$('#railTrack').addEventListener('focusin', e => { const h = e.target.closest('.hanger'); if (h) cap(rack.find(r => r.id === h.dataset.id)); });
$('#railTrack').addEventListener('mouseleave', () => cap(null));
applyRack(); setTimeout(railBtns, 300);
// drag to scroll rail
(() => {
  const rail = $('#rail'); let on = false, sx = 0, sl = 0, moved = 0;
  rail.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; on = true; sx = e.clientX; sl = rail.scrollLeft; moved = 0; });
  addEventListener('pointermove', e => { if (!on) return; moved = e.clientX - sx; rail.scrollLeft = sl - moved; });
  addEventListener('pointerup', () => { on = false; });
  rail.addEventListener('click', e => { if (Math.abs(moved) > 6) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);
})();

/* Rack detail */
const detail = $('#detail');
let dList = [], dI = 0, dView = 'front', dSize = '', dOpener = null;
function renderDetail(first) {
  const r = dList[dI];
  $('#detailName').textContent = r.name;
  $('#detailPrice').textContent = inr(r.price);
  $('#detailImg').innerHTML = img(dView === 'front' ? r.front : r.back, { alt: r.name, shape: 'hanger', w: 900, h: 1200, eager: true });
  const back = $('#detailImg img');
  if (dView === 'back') back.addEventListener('error', () => { back.src = r.front; }, { once: true });
  $$('#detailSeg button').forEach(b => b.classList.toggle('on', b.dataset.v === dView));
  dSize = r.sizes.length === 1 ? r.sizes[0] : dSize && r.sizes.includes(dSize) ? dSize : '';
  $('#detailSizes').innerHTML = r.sizes.map(s => `<button class="size${s === dSize ? ' on' : ''}" data-size="${s}" aria-pressed="${s === dSize}">${s}</button>`).join('');
  syncDetailBtn();
  const wb = $('#detailWish'); wb.dataset.wish = r.id; wb.classList.toggle('on', wish.has(r.id));
  const msg = encodeURIComponent(`Hi NOOLAM, is "${r.name}" available${dSize && dSize !== 'Free size' ? ' in size ' + dSize : ''}?`);
  $('#detailAvail').href = `https://wa.me/${D.store.whatsapp}?text=${msg}`;
}
function syncDetailBtn() {
  const b = $('#detailAdd'); b.disabled = !dSize; b.textContent = dSize ? 'Add to bag' : 'Select a size';
}
function openDetail(id) {
  dList = visibleRack(); dI = Math.max(0, dList.findIndex(r => r.id === id)); dView = 'front'; dSize = '';
  const hang = $(`.hanger[data-id="${id}"]`), from = hang.querySelector('img').getBoundingClientRect();
  dOpener = hang;
  renderDetail(true);
  detail.hidden = false; document.body.style.overflow = 'hidden';
  if (!reduce) {
    const to = $('#detailImg img').getBoundingClientRect();
    const fly = document.createElement('div'); fly.className = 'fly';
    fly.innerHTML = hang.querySelector('img').outerHTML;
    Object.assign(fly.style, { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px' });
    document.body.appendChild(fly); hang.classList.add('lift'); $('#detailImg').style.opacity = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(fly.style, { left: to.left + 'px', top: to.top + 'px', width: to.width + 'px', height: to.height + 'px' })));
    setTimeout(() => { fly.remove(); $('#detailImg').style.opacity = 1; }, 620);
  }
  $('#detailClose').focus();
}
function closeDetail() {
  detail.hidden = true; document.body.style.overflow = '';
  $$('.hanger.lift').forEach(h => h.classList.remove('lift')); dOpener?.focus();
}
function stepDetail(d) { dI = wrapIdx(dI + d, dList.length); dView = 'front'; renderDetail(); $$('.hanger.lift').forEach(h => h.classList.remove('lift')); }
$('#railTrack').addEventListener('click', e => { const h = e.target.closest('.hanger'); if (h && !h.classList.contains('off')) openDetail(h.dataset.id); });
$('#detailClose').onclick = closeDetail; $('#detailBg').onclick = closeDetail;
$('#detailPrev').onclick = () => stepDetail(-1); $('#detailNext').onclick = () => stepDetail(1);
$('#detailSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { dView = b.dataset.v; renderDetail(); } });
$('#detailSizes').addEventListener('click', e => { const b = e.target.closest('.size'); if (b) { dSize = b.dataset.size; renderDetail(); } });
$('#detailAdd').onclick = () => { if (dSize) addToBag(dList[dI].id, dSize === 'Free size' ? '' : dSize); };

/* ---------- The Muse film ---------- */
(() => {
  const f = D.film, inner = $('#filmInner');
  inner.innerHTML = img(f.poster, { alt: 'NOOLAM brand film', w: 1920, h: 1080 });
  const v = video(f.video); inner.appendChild(v);
  const pill = document.createElement('button'); pill.className = 'sound';
  const setPill = () => pill.innerHTML = `<svg class="i"><use href="#i-vol-${v.muted ? 'off' : 'on'}"/></svg>Sound ${v.muted ? 'off' : 'on'}`;
  pill.onclick = () => { v.muted = !v.muted; v.play?.().catch(() => {}); setPill(); };
  setPill(); pill.hidden = true; inner.appendChild(pill); v.addEventListener('loadeddata', () => { pill.hidden = false; });
  new IntersectionObserver(([e]) => e.isIntersecting ? v.play?.().catch(() => {}) : v.pause?.(), { threshold: .35 }).observe(inner);
  const col = list => { const h = list.map((s, i) => img(s, { alt: '', w: 800, h: 1000 })).join(''); return h + h; };
  $('#colLeft').innerHTML = col(f.left); $('#colRight').innerHTML = col(f.right);
})();

/* ---------- Muse reels (3D arc) ---------- */
const reelsStage = $('#reelsStage');
const REPEAT = 2, reelCards = [];
D.reels.concat(D.reels).forEach((r, i) => reelCards.push({ ...r, idx: i }));
reelsStage.innerHTML = reelCards.map(r => `
  <article class="reel" data-i="${r.idx}" tabindex="0" role="button" aria-label="Reel ${r.n}: ${esc(r.title)}">
    ${img(r.poster, { alt: '', w: 720, h: 1280 })}
    <div class="reel-top"><span>REEL ${String(r.n).padStart(2, '0')}</span><span>${esc(r.dur)}</span></div>
    <div class="reel-play"><svg class="i" style="width:26px;height:26px"><use href="#i-play"/></svg></div>
    <div class="reel-bot"><small>${esc(r.fabric)}</small><b>${esc(r.title)}</b><span>${esc(r.place)}</span><div class="reel-bar"><i></i></div></div>
  </article>`).join('');
const reelEls = $$('.reel', reelsStage), N = reelEls.length;
let reelI = 3, reelPlaying = true, reelTimer, reelInView = false;
const X = [0, 1.02, 1.74, 2.28, 2.7, 3.02], S = [1, .84, .7, .59, .5, .44], R = [0, 28, 40, 48, 54, 58];
function layoutReels() {
  const w = reelEls[0].offsetWidth;
  reelEls.forEach((el, i) => {
    let d = wrapIdx(i - reelI + N / 2, N) - N / 2, a = Math.abs(d), s = Math.sign(d);
    const k = Math.min(a, 5);
    el.style.transform = `translateX(calc(-50% + ${s * X[k] * w * 1.04}px)) translateY(${a * 8}px) translateZ(${-a * 70}px) rotateY(${-s * R[k]}deg) scale(${S[k]})`;
    el.style.opacity = a > 4 ? 0 : 1 - a * .06; el.style.pointerEvents = a > 4 ? 'none' : '';
    el.style.zIndex = 20 - a; el.style.filter = a ? 'saturate(.9)' : 'none';
    const was = el.classList.contains('center'), now = a === 0;
    el.classList.toggle('center', now);
    const bar = $('.reel-bar i', el);
    if (now) {
      bar.classList.remove('run'); void bar.offsetWidth; bar.style.setProperty('--dur', '5s'); if (reelPlaying) bar.classList.add('run');
      if (!D.showReels) { /* reels off */ } else if (!el.querySelector('video')) { const v = video(reelCards[i].video, 'autoplay'); v.style.borderRadius = 'inherit'; el.insertBefore(v, el.children[1]); v.play?.().catch(() => {}); }
      else el.querySelector('video').play?.().catch(() => {});
    } else if (was) { el.querySelector('video')?.pause(); }
  });
}
function goReel(d) { reelI = wrapIdx(reelI + d, N); layoutReels(); restartReelTimer(); }
function restartReelTimer() {
  clearInterval(reelTimer);
  if (reelPlaying && reelInView && !reduce) reelTimer = setInterval(() => goReel(1), 5000);
}
$('#reelPrev').onclick = () => goReel(-1); $('#reelNext').onclick = () => goReel(1);
$('#reelPlay').onclick = () => {
  reelPlaying = !reelPlaying;
  $('#reelPlay').innerHTML = `<svg class="i"><use href="#i-${reelPlaying ? 'pause' : 'play'}"/></svg>`;
  $('#reelPlay').setAttribute('aria-label', reelPlaying ? 'Pause carousel' : 'Play carousel');
  const bar = $('.reel.center .reel-bar i'); bar?.classList.toggle('run', reelPlaying); restartReelTimer();
};
new IntersectionObserver(([e]) => { reelInView = e.isIntersecting; restartReelTimer(); }, { threshold: .3 }).observe(reelsStage);
const reelModal = $('#reelModal');
function openReel(i) {
  const r = reelCards[i], p = $('#reelPlayer');
  p.innerHTML = img(r.poster, { alt: r.title, w: 720, h: 1280, eager: true });
  const v = document.createElement('video'); v.controls = true; v.autoplay = true; v.playsInline = true; v.loop = true; v.src = r.video;
  v.addEventListener('loadeddata', () => { p.querySelector('img')?.remove(); });
  v.addEventListener('error', () => { const m = document.createElement('div'); m.className = 'reel-msg'; m.textContent = `Add ${r.video} to play this reel.`; p.appendChild(m); }, true);
  p.appendChild(v); reelModal.hidden = false; document.body.style.overflow = 'hidden'; $('#reelClose').focus();
  clearInterval(reelTimer);
}
function closeReel() { reelModal.hidden = true; $('#reelPlayer').innerHTML = ''; document.body.style.overflow = ''; restartReelTimer(); }
$('#reelClose').onclick = closeReel; reelModal.addEventListener('click', e => { if (e.target === reelModal) closeReel(); });
reelsStage.addEventListener('click', e => {
  const el = e.target.closest('.reel'); if (!el) return;
  const i = +el.dataset.i; el.classList.contains('center') ? openReel(i) : (reelI = i, layoutReels(), restartReelTimer());
});
reelsStage.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('reel')) e.target.click(); if (e.key === 'ArrowRight') goReel(1); if (e.key === 'ArrowLeft') goReel(-1); });
draggable(reelsStage, { onDrag() {}, onRelease: dx => { if (dx < -60) goReel(1); else if (dx > 60) goReel(-1); } });
hWheel(reelsStage, goReel);
addEventListener('resize', layoutReels);
layoutReels();
if (!D.showReels) { $('.reels-head').hidden = true; reelsStage.hidden = true; }

/* ---------- Bridal ---------- */
D.bridal.forEach((b, i) => reg(`bridal${i + 1}`, { name: b.name, price: Math.round(b.price * (1 - (b.off || 0) / 100)), img: b.img, shape: 'photo', sub: `${b.fabric} · ${b.pallu}` }));
const bStage = $('#bridalStage');
bStage.innerHTML = D.bridal.map(b => `<div class="bride">${b.off ? `<span class="bride-tag">-${b.off}%</span>` : ''}${img(b.img, { alt: b.name, w: 900, h: 1200 })}</div>`).join('');
const brides = $$('.bride', bStage); let bI = 2, bDrag = 0;
function layoutBridal(dragging) {
  const gap = clamp(bStage.clientWidth * .165, 90, 250);
  brides.forEach((el, i) => {
    const d = i - bI, a = Math.abs(d);
    el.classList.toggle('dragging', !!dragging); el.classList.toggle('center', !a);
    el.style.transform = `translateX(calc(-50% + ${d * gap + bDrag}px)) translateY(${a * a * 7 + (a ? 20 : 0)}px) rotate(${d * 9}deg) scale(${a ? 1 - a * .05 : 1.04})`;
    el.style.opacity = a > 3 ? 0 : 1 - a * .2; el.style.zIndex = 10 - a; el.style.pointerEvents = a > 3 ? 'none' : '';
  });
  const b = D.bridal[bI], id = `bridal${bI + 1}`;
  $('#bridalName').textContent = b.name; $('#bridalSub').textContent = `${b.fabric} · ${b.pallu}`; $('#bridalPrice').textContent = inr(catalog[id].price);
  $('#bridalWish').dataset.wish = id; $('#bridalWish').classList.toggle('on', wish.has(id));
}
function goBride(i) { bI = clamp(i, 0, brides.length - 1); bDrag = 0; layoutBridal(); }
$('#bridalPrev').onclick = () => goBride(bI - 1); $('#bridalNext').onclick = () => goBride(bI + 1);
$('#bridalAdd').onclick = () => addToBag(`bridal${bI + 1}`);
brides.forEach((el, i) => el.addEventListener('click', () => { if (Math.abs(bDrag) < 6 && i !== bI) goBride(i); }));
bStage.addEventListener('keydown', e => { if (e.key === 'ArrowRight') goBride(bI + 1); if (e.key === 'ArrowLeft') goBride(bI - 1); });
draggable(bStage, { onDrag: dx => { bDrag = dx; layoutBridal(true); }, onRelease: dx => { bDrag = 0; dx < -60 ? goBride(bI + 1) : dx > 60 ? goBride(bI - 1) : layoutBridal(); } });
hWheel(bStage, d => goBride(bI + d));
addEventListener('resize', () => layoutBridal());
layoutBridal();

/* ---------- Weave, visit, footer ---------- */
$('#weaveGrid').innerHTML = D.weave.map(w => `<figure>${img(w.img, { alt: w.cap, w: 1200, h: 900 })}<figcaption>${esc(w.cap)}</figcaption></figure>`).join('');
const S0 = D.store, wa = (t = 'Hi NOOLAM!') => `https://wa.me/${S0.whatsapp}?text=${encodeURIComponent(t)}`;
$('#visitDetails').innerHTML = `
  <div><dt>Address</dt><dd>${esc(S0.address)} · <a href="${esc(S0.mapUrl)}" target="_blank" rel="noopener">Open map</a></dd></div>
  <div><dt>Hours</dt><dd>${esc(S0.hours)}</dd></div>
  <div><dt>Call</dt><dd><a href="tel:${esc(S0.phone.replace(/\s/g, ''))}">${esc(S0.phone)}</a></dd></div>
  <div><dt>Email</dt><dd><a href="mailto:${esc(S0.email)}">${esc(S0.email)}</a></dd></div>`;
$('#visitImg').innerHTML = img(D.storeImage, { alt: 'NOOLAM store front', w: 1600, h: 900 });
$('#footWa').href = wa(); $('#footIg').href = S0.instagram; $('#footMail').href = 'mailto:' + S0.email;
$('#yr').textContent = new Date().getFullYear();
$('#enquiry').addEventListener('submit', e => {
  e.preventDefault(); const f = new FormData(e.target);
  const t = `Hi NOOLAM, I'm ${f.get('name')}. Looking for a saree for: ${f.get('occasion')}. Budget: ${f.get('budget')}.${f.get('msg') ? ' ' + f.get('msg') : ''}`;
  window.open(wa(t), '_blank', 'noopener');
});

/* ---------- Drawer (bag + wishlist) ---------- */
let tab = 'bag';
const drawer = $('#drawer');
function lineHTML(l, isBag) {
  const c = catalog[l.id];
  return `<div class="line">${img(c.img, { alt: '', shape: c.shape, w: 200, h: 200, cls: c.contain ? 'contain' : '' })}
    <div><h4>${esc(c.name)}</h4><small>${esc([c.sub, l.size && 'Size ' + l.size].filter(Boolean).join(' · '))}</small>
    <div class="line-row">${isBag
      ? `<div class="qty"><button data-q="-1" data-k="${esc(l.key)}" aria-label="Less"><svg class="i"><use href="#i-minus"/></svg></button><span>${l.qty}</span><button data-q="1" data-k="${esc(l.key)}" aria-label="More"><svg class="i"><use href="#i-plus"/></svg></button></div><b>${inr(c.price * l.qty)}</b>`
      : `<b>${inr(c.price)}</b><button class="link-btn" data-add="${l.id}">Add to bag</button>`}
    </div>${isBag ? `<button class="link-btn" data-rm="${esc(l.key)}">Remove</button>` : `<button class="link-btn" data-wish="${l.id}">Remove</button>`}</div></div>`;
}
function renderDrawer() {
  $$('.drawer-head .seg button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  const body = $('#drawerBody'), foot = $('#drawerFoot');
  if (tab === 'bag') {
    if (!bag.length) { body.innerHTML = `<div class="empty"><b>Your bag is empty</b>Add a saree from the rack or a full look.</div>`; foot.innerHTML = ''; return; }
    body.innerHTML = bag.map(l => lineHTML(l, true)).join('');
    const sum = bag.reduce((a, l) => a + catalog[l.id].price * l.qty, 0);
    const text = 'Hi NOOLAM, I would like to order:\n' + bag.map(l => `• ${catalog[l.id].name}${l.size ? ' (' + l.size + ')' : ''} × ${l.qty} — ${inr(catalog[l.id].price * l.qty)}`).join('\n') + `\nTotal: ${inr(sum)}`;
    foot.innerHTML = `<div class="sum"><span>Subtotal</span><span>${inr(sum)}</span></div><a class="btn btn-maroon btn-block" target="_blank" rel="noopener" href="${esc(wa(text))}">Order on WhatsApp <span class="ico"><svg class="i"><use href="#i-whatsapp"/></svg></span></a>`;
  } else {
    const items = [...wish].filter(id => catalog[id]);
    body.innerHTML = items.length ? items.map(id => lineHTML({ id }, false)).join('') : `<div class="empty"><b>Nothing saved yet</b>Tap the heart on any piece to keep it here.</div>`;
    foot.innerHTML = '';
  }
}
function openDrawer(t) { tab = t; renderDrawer(); drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); $('#drawerBg').hidden = false; }
function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); $('#drawerBg').hidden = true; }
$('#openBag').onclick = () => openDrawer('bag'); $('#openWish').onclick = () => openDrawer('wish');
$('#drawerClose').onclick = closeDrawer; $('#drawerBg').onclick = closeDrawer;
$('.drawer-head .seg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.tab; renderDrawer(); } });
drawer.addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
  if (q) { const l = bag.find(x => x.key === q.dataset.k); l.qty += +q.dataset.q; if (l.qty < 1) bag = bag.filter(x => x !== l); syncState(); }
  if (rm) { bag = bag.filter(x => x.key !== rm.dataset.rm); syncState(); }
});

/* ---------- Global delegated actions ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) addToBag(a.dataset.add);
  const w = e.target.closest('[data-wish]'); if (w) toggleWish(w.dataset.wish);
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!detail.hidden) closeDetail(); else if (!reelModal.hidden) closeReel(); else closeDrawer(); }
  if (!detail.hidden) { if (e.key === 'ArrowRight') stepDetail(1); if (e.key === 'ArrowLeft') stepDetail(-1); }
});
syncState();

/* ---------- Nav: scroll-spy, sliding pill, progress, mobile menu ---------- */
const links = $('#navLinks'), navWrap = $('.nav-wrap'), ind = $('.nav-ind'), menuBtn = $('#menuBtn');
function moveInd() {
  const a = $('[data-spy].active', links);
  if (!a || !links.offsetParent || getComputedStyle(links).position === 'absolute') { ind.style.opacity = 0; return; }
  ind.style.opacity = 1; ind.style.width = a.offsetWidth + 'px'; ind.style.transform = `translateX(${a.offsetLeft}px)`;
}
const setMenu = o => { links.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); menuBtn.setAttribute('aria-label', o ? 'Close menu' : 'Menu'); };
menuBtn.onclick = () => setMenu(!links.classList.contains('open'));
links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
addEventListener('pointerdown', e => { if (links.classList.contains('open') && !e.target.closest('.nav')) setMenu(false); });
let tick = false;
function onScroll() {
  tick = false;
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  navWrap.classList.toggle('compact', y > 60);
  $('#navProgress').style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', () => { setMenu(false); moveInd(); });
onScroll();
const spy = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { $$('[data-spy]').forEach(a => { const on = a.dataset.spy === en.target.id; a.classList.toggle('active', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); moveInd(); }
}), { rootMargin: '-45% 0px -50% 0px' });
document.fonts?.ready.then(moveInd); moveInd();
['home', 'moods', 'look', 'silk', 'rack', 'muse', 'bridal', 'weave'].forEach(id => spy.observe($('#' + id)));
})();
