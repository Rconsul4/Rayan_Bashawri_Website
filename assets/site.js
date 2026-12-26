/* rayanbashawri.com: every movement on the site. Each part finds its own markup and does nothing on pages without it. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)');
const rtl = document.documentElement.dir === 'rtl';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- a row of choices with a sliding fill ---------- */
function seg(el, pick) {
  const fill = el.appendChild(document.createElement('i')), bs = $$('button', el);
  const key = el.getAttribute('role') === 'tablist' ? 'aria-selected' : 'aria-pressed';
  const place = () => { const b = bs.find(b => b.getAttribute(key) === 'true'); fill.style.width = b.offsetWidth + 'px'; fill.style.transform = `translateX(${b.offsetLeft}px)`; };
  const set = b => { bs.forEach(x => { x.setAttribute(key, x === b); if (key === 'aria-selected') x.tabIndex = x === b ? 0 : -1; }); place(); pick(b); };
  bs.forEach((b, i) => {
    b.onclick = () => set(b);
    if (key === 'aria-selected') b.onkeydown = e => {
      const d = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      if (d) { const n = bs[(i + d + bs.length) % bs.length]; set(n); n.focus(); }
    };
  });
  new ResizeObserver(place).observe(el);
  return set;
}

/* ---------- cards: the example flows out of the card you point at or tap ---------- */
const popCards = $$('.card[data-pop]');
if (popCards.length) {
  const pop = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'pop', id: 'pop' }));
  pop.setAttribute('role', 'status');
  let on = null, pinned = false, wait = 0;
  const place = () => {
    const r = on.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, g = 13;
    let x = rtl ? r.left + 34 - w : r.right - 34, y = r.top + 21, ox = rtl ? '100%' : '0', oy = '34px';
    if (x < 16 || x + w > innerWidth - 16) { x = clamp(rtl ? r.left : r.right - w, 16, innerWidth - w - 16); ox = rtl ? '10%' : '90%'; y = r.bottom - g; oy = '0';
      if (y + h > innerHeight - 16) { y = r.top - h + g; oy = '100%'; } }
    pop.style.left = x + 'px'; pop.style.top = clamp(y, 76, Math.max(76, innerHeight - h - 16)) + 'px'; pop.style.transformOrigin = `${ox} ${oy}`;
  };
  const hide = () => { clearTimeout(wait); pop.classList.remove('show'); on?.classList.remove('on'); $('.see', on || document)?.setAttribute('aria-expanded', 'false'); on = null; pinned = false; };
  const show = c => {
    clearTimeout(wait); if (on === c) return; hide(); on = c; c.classList.add('on');
    $('.see', c).setAttribute('aria-expanded', 'true');
    pop.replaceChildren(Object.assign(document.createElement('strong'), { textContent: $('h3', c).textContent }), $('.more', c).textContent);
    place(); pop.classList.add('show');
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

/* ---------- the other language opens at the same place of the page ---------- */
if (!$('.story') && $('.lang')) {
  const marks = $$('main section,.card,.job,.words>div'), id = /^p(\d+)$/.exec(location.hash.slice(1));
  $('.lang').addEventListener('click', e => { const n = marks.map(m => m.getBoundingClientRect().top < 100).lastIndexOf(true); e.currentTarget.hash = scrollY > 40 && n > 0 ? 'p' + n : ''; });
  if (id && marks[id[1]]) {
    const go = () => scrollTo({ top: marks[id[1]].getBoundingClientRect().top + scrollY - 89, behavior: 'instant' }); go(); document.fonts?.ready.then(go);
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  }
}

/* ---------- arriving: titles rise word by word, rows and blocks come up as the page reaches them ---------- */
$$('.intro h1,.hero h1,.band h2,.say-step h2,.foot h2').forEach(h => {
  const words = h.textContent.trim().match(rtl ? /[A-Za-z][\w.]*(?:\s+[A-Za-z][\w.]*)*[^\s\w]*|\S+/g : /\S+/g); /* a name in Latin letters stays in one piece on an Arabic page */ h.setAttribute('aria-label', words.join(' ')); 
  h.replaceChildren(...words.flatMap((t, i) => { const w = document.createElement('span'), s = w.appendChild(document.createElement('span')); w.className = 'w'; w.setAttribute('aria-hidden', 'true'); s.textContent = t; s.style.setProperty('--i', i); return i ? [' ', w] : [w]; }));
});
if (!still.matches && 'IntersectionObserver' in window) {
  const blocks = $$('.head p,.head .seg,.hero .lead,.hero .text>p:not(.lead),.hero .row,.intro .lead,.intro .row,.card,.words>div,.quote,.sheet>p,.sheet>h2,.job,.aside>div:not(.dotart),.chips li,.foot p,.foot nav a,.told');
  const all = [...blocks, ...$$('.intro h1,.hero h1,.band h2,.foot h2')], seen = new IntersectionObserver(es => {
    let n = 0; es.filter(e => e.isIntersecting || e.boundingClientRect.height && e.boundingClientRect.top < 0).forEach(({ target: t }) => { seen.unobserve(t); if (!/^H/.test(t.tagName)) t.style.setProperty('--i', Math.min(n++, 6)); requestAnimationFrame(() => t.classList.remove('wait'));
      t.addEventListener('transitionend', e => e.target === t && t.classList.remove('come')); });
  }, { rootMargin: '0px 0px -1% 0px' });
  blocks.forEach(b => b.classList.add('come')); all.forEach(b => { b.classList.add('wait'); seen.observe(b); });
}
}
