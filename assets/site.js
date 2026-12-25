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

/* ---------- honeycomb: the chosen cell rises and pushes its neighbours away ---------- */
$$('.comb,.letters').forEach(comb => {
  const cells = $$('.cell', comb), told = $('#' + comb.dataset.tells);
  const push = c => cells.forEach(o => {
    if (o.tagName === 'BUTTON') o.setAttribute('aria-pressed', o === c);
    const dx = o.style.getPropertyValue('--x') - c.style.getPropertyValue('--x'), dy = o.style.getPropertyValue('--y') - c.style.getPropertyValue('--y');
    const far = Math.hypot(dx, dy) || 1, by = o === c ? 0 : 9 / far;
    o.style.setProperty('--px', dx / far * by); o.style.setProperty('--py', dy / far * by);
  });
  const choose = c => {
    if (c.getAttribute('aria-pressed') === 'true') return;
    push(c);
    told.classList.remove('go'); told.innerHTML = $('template', c).innerHTML; void told.offsetWidth; told.classList.add('go');
  };
  push($('[aria-pressed=true]', comb));
  cells.filter(c => c.tagName === 'BUTTON').forEach(c => {
    c.onclick = () => choose(c); c.onfocus = () => choose(c);
    c.onpointerenter = e => e.pointerType === 'mouse' && choose(c);
  });
});

/* ---------- cards: the example flows out of the card you point at or tap ---------- */
const popCards = $$('.card[data-pop]');
if (popCards.length) {
  const pop = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'pop', id: 'pop' }));
  pop.setAttribute('role', 'status');
  let on = null, pinned = false, wait = 0;
  const place = () => {
    const r = on.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, g = 13;
    let x = r.right - 34, y = r.top + 21, ox = '0', oy = '34px';
    if (x + w > innerWidth - 16) { x = clamp(r.right - w, 16, innerWidth - w - 16); ox = '90%'; y = r.bottom - g; oy = '0';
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

/* ---------- ambition: rings ---------- */
$$('.rings').forEach(box => {
  const told = $('#ringtold'), rs = $$('.ring', box);
  const choose = r => {
    if (r.classList.contains('on')) return;
    const at = rs.indexOf(r);
    rs.forEach((o, i) => { o.classList.toggle('on', o === r); o.setAttribute('aria-pressed', o === r); $('path', o).style.transform = i < at ? 'scale(1.03)' : ''; });
    told.classList.remove('go'); told.innerHTML = $('#' + r.dataset.t).innerHTML; void told.offsetWidth; told.classList.add('go');
  };
  rs.forEach(r => { r.onclick = r.onfocus = () => choose(r); r.onpointerenter = e => e.pointerType === 'mouse' && choose(r); r.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(r); } }; });
});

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
}
