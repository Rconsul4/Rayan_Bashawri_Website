/* rayanbashawri.com: every movement on the site. Each part finds its own markup and does nothing on pages without it. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)');
const root = document.documentElement;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- light and dark, opening as a circle from the button ---------- */
$$('.theme').forEach(b => b.onclick = () => {
  const now = root.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  const next = now === 'dark' ? 'light' : 'dark';
  const set = () => { root.dataset.theme = next; try { localStorage.setItem('theme', next); } catch {} };
  if (!document.startViewTransition || still.matches) return set();
  const r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
  document.startViewTransition(set).ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(Math.max(x, innerWidth - x), innerHeight)}px at ${x}px ${y}px)`] },
    { duration: 420, easing: 'cubic-bezier(.2,.7,.3,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
});

/* ---------- menu: a highlight that slides under the links ---------- */
$$('.top').forEach(top => {
  const box = $('.links', top), btn = $('.menu', top), pill = box.appendChild(document.createElement('i'));
  const close = () => { box.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.onclick = () => btn.setAttribute('aria-expanded', box.classList.toggle('open'));
  box.addEventListener('click', e => e.target.closest('a') && close());
  document.addEventListener('click', e => top.contains(e.target) || close());
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('open')) { close(); btn.focus(); } });
  const go = a => { pill.style.opacity = a ? 1 : 0; if (a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; } };
  const rest = () => go($('[aria-current]', box));
  $$('a', box).forEach(a => { a.onpointerenter = () => go(a); a.onfocus = () => go(a); });
  box.onpointerleave = rest; box.addEventListener('focusout', rest);
  new ResizeObserver(rest).observe(box);
  document.fonts?.ready.then(rest);
});

/* ---------- a row of choices with a sliding fill ---------- */
function seg(el, pick) {
  const fill = el.appendChild(document.createElement('i')), bs = $$('button', el);
  const key = el.getAttribute('role') === 'tablist' ? 'aria-selected' : 'aria-pressed';
  const place = () => { const b = bs.find(b => b.getAttribute(key) === 'true'); fill.style.width = b.offsetWidth + 'px'; fill.style.transform = `translateX(${b.offsetLeft}px)`; };
  const set = b => { bs.forEach(x => { x.setAttribute(key, x === b); if (key === 'aria-selected') x.tabIndex = x === b ? 0 : -1; }); place(); pick(b); };
  bs.forEach((b, i) => {
    b.onclick = () => set(b);
    if (key === 'aria-selected') b.onkeydown = e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) { const n = bs[(i + d + bs.length) % bs.length]; set(n); n.focus(); }
    };
  });
  new ResizeObserver(place).observe(el);
  return set;
}

/* ---------- cards: the example flows out of the card you point at or tap ---------- */
const popCards = $$('.card[data-pop],.term');
if (popCards.length) {
  const pop = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'pop', id: 'pop' }));
  pop.setAttribute('role', 'status');
  let on = null, pinned = false, wait = 0;
  const place = () => {
    if (on.matches('.term')) { const r = on.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, x = clamp(r.left - 21, 16, innerWidth - w - 16), up = r.bottom + 10 + h > innerHeight - 16; pop.style.left = x + 'px'; pop.style.top = (up ? r.top - 10 - h : r.bottom + 10) + 'px'; pop.style.transformOrigin = `${r.left + r.width / 2 - x}px ${up ? '100%' : '0'}`; return; }
    const r = on.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, g = 13;
    let x = r.right - 34, y = r.top + 21, ox = '0', oy = '34px';
    if (x + w > innerWidth - 16) { x = clamp(r.right - w, 16, innerWidth - w - 16); ox = '90%'; y = r.bottom - g; oy = '0';
      if (y + h > innerHeight - 16) { y = r.top - h + g; oy = '100%'; } }
    pop.style.left = x + 'px'; pop.style.top = clamp(y, 76, Math.max(76, innerHeight - h - 16)) + 'px'; pop.style.transformOrigin = `${ox} ${oy}`;
  };
  const hide = () => { clearTimeout(wait); pop.classList.remove('show'); on?.classList.remove('on'); (on?.matches('.term') ? on : $('.see', on || document))?.setAttribute('aria-expanded', 'false'); on = null; pinned = false; };
  const show = c => {
    clearTimeout(wait); if (on === c) return; hide(); on = c; c.classList.add('on');
    const word = c.matches('.term'); (word ? c : $('.see', c)).setAttribute('aria-expanded', 'true');
    pop.replaceChildren(Object.assign(document.createElement('strong'), { textContent: (word ? c : $('h3', c)).textContent }), word ? c.dataset.more : $('.more', c).textContent);
    pop.classList.toggle('light', word && !!c.closest('.navy') && !c.closest('.paper')); place(); pop.classList.add('show');
  };
  const later = () => { clearTimeout(wait); if (!pinned) wait = setTimeout(hide, 140); };
  popCards.forEach(c => {
    c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !pinned) { clearTimeout(wait); wait = setTimeout(() => show(c), 90); } });
    c.addEventListener('pointerleave', e => e.pointerType === 'mouse' && later());
    c.addEventListener('click', e => { e.stopPropagation(); if (on === c && pinned) hide(); else { show(c); pinned = true; } });
  });
  pop.onpointerenter = () => clearTimeout(wait); pop.onpointerleave = later; pop.onclick = e => e.stopPropagation();
  document.addEventListener('click', () => on && hide());
  document.addEventListener('keydown', e => e.key === 'Escape' && on && hide());
  addEventListener('scroll', () => { if (!on) return; const r = on.getBoundingClientRect(); r.bottom < 76 || r.top > innerHeight ? hide() : place(); }, { passive: true });
  addEventListener('resize', () => on && hide());
}

/* ---------- the same work in three vocabularies ---------- */
$$('.inwords').forEach(box => {
  const dds = $$('.words dd', box);
  seg($('.seg', box), b => dds.forEach((d, n) => {
    const s = $('span', d); s.textContent = d.dataset[b.dataset.v]; d.style.setProperty('--n', n);
    d.classList.remove('turn'); void d.offsetWidth; d.classList.add('turn');
  }));
});

/* ---------- personality: loose ideas become a ranked list ---------- */
$$('.ideas').forEach(list => {
  const items = $$('li', list); let ranked = false;
  const loose = [[.02, .06], [.5, .0], [.2, .27], [.62, .34], [.0, .52], [.42, .6], [.12, .82]];
  const lay = () => {
    const W = list.clientWidth, H = list.clientHeight; if (!W) return;
    list.classList.toggle('ranked', ranked);
    items.forEach((li, i) => {
      const rank = +li.dataset.rank, [a, b] = loose[i];
      li.style.width = ranked ? Math.max(W * (1 - (rank - 1) * .07), 200) + 'px' : '';
      const w = li.offsetWidth;
      li.style.transform = ranked ? `translate(0,${(rank - 1) * 58}px)` : `translate(${clamp(a * W, 0, Math.max(0, W - w - 8))}px,${b * H}px) rotate(${[-4, 3, 2, -3, 4, -2, 3][i]}deg)`;
    });
  };
  seg($('.seg', list.parentNode.parentNode), b => { ranked = b.dataset.v === 'plan'; lay(); });
  new ResizeObserver(lay).observe(list);
});

/* ---------- arriving: titles rise word by word, rows and blocks come up as the page reaches them ---------- */
$$('.intro h1,.hero h1,.band h2,.say-step h2,.foot h2').forEach(h => {
  const words = h.textContent.trim().split(/\s+/); h.setAttribute('aria-label', words.join(' ')); 
  h.replaceChildren(...words.flatMap((t, i) => { const w = document.createElement('span'), s = w.appendChild(document.createElement('span')); w.className = 'w'; w.setAttribute('aria-hidden', 'true'); s.textContent = t; s.style.setProperty('--i', i); return i ? [' ', w] : [w]; }));
});
if (!still.matches && 'IntersectionObserver' in window) {
  const blocks = $$('.head p,.head .seg,.hero .lead,.hero .text>p:not(.lead),.hero .row,.intro .lead,.intro .row,.card,.words>div,.quote,.sheet>p,.sheet>h2,.job,.aside>div:not(.dotart),.chips li,.ideas,.foot p,.foot nav a,.told,.keys');
  const all = [...blocks, ...$$('.intro h1,.hero h1,.band h2,.foot h2')], seen = new IntersectionObserver(es => {
    let n = 0; es.filter(e => e.isIntersecting || e.boundingClientRect.height && e.boundingClientRect.top < 0).forEach(({ target: t }) => { seen.unobserve(t); if (!/^H/.test(t.tagName)) t.style.setProperty('--i', Math.min(n++, 6)); requestAnimationFrame(() => t.classList.remove('wait'));
      t.addEventListener('transitionend', e => e.target === t && t.classList.remove('come')); });
  }, { rootMargin: '0px 0px -1% 0px' });
  blocks.forEach(b => b.classList.add('come')); all.forEach(b => { b.classList.add('wait'); seen.observe(b); });
}
}
