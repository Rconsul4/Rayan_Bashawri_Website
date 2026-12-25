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
    if (x + w > innerWidth - 16) { x = r.left - w + 8; ox = '100%'; }
    if (x < 16) { x = clamp(r.left, 16, innerWidth - w - 16); ox = '50%'; y = r.bottom - g; oy = '0';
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

/* ---------- workbench ---------- */
const NS = 'http://www.w3.org/2000/svg';
const add = (p, tag, at = {}, text) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (text != null) e.textContent = text; p.append(e); return e; };
const rand = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.28318 * r());
const paint = i => i.style.setProperty('--fill', (i.value - i.min) / (i.max - i.min) * 100 + '%');
const sized = (svg, draw) => new ResizeObserver(() => { const w = svg.clientWidth, h = svg.clientHeight; if (w && h) { svg.setAttribute('viewBox', `0 0 ${w} ${h}`); draw(w, h); } }).observe(svg);
const signed = (v, d = 0) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d);

$$('.bench').forEach(bench => {
  const panes = $$('.pane', bench);
  seg($('.seg', bench.parentNode), b => { panes.forEach(p => p.hidden = p.id !== b.getAttribute('aria-controls')); bench.parentNode.querySelector('.steptext').textContent = b.dataset.text; });
});

/* 1. the average against every customer */
$$('.see-it').forEach(pane => {
  const svg = $('svg', pane), say = $('.say', pane), r = rand(11), N = 40, TOP = 40;
  const make = f => { let a = Array.from({ length: N }, f), m = a.reduce((x, y) => x + y) / N; return a.map(v => clamp(v - m + 20, 2, 38)); };
  const groups = [['Retail', make(() => normal(r) * 2.4)], ['Wholesale', make(() => normal(r) * 6)], ['Key accounts', make((_, i) => (i % 2 ? 8 : -8) + normal(r) * 2.2)]];
  let spread = true, floor = 12, y, paintFloor;
  const tell = () => {
    const low = groups.map(g => g[1].filter(v => v < floor).length), t = low.reduce((a, b) => a + b);
    say.innerHTML = spread
      ? `All three groups average 20%. Below a floor of ${floor}% there are <b>${t} customers</b>: ${groups.map((g, i) => `${g[0].toLowerCase()} ${low[i]}`).join(', ')}.`
      : 'All three groups earn a 20% margin. On this view, nothing needs attention.';
  };
  sized(svg, (W, H) => {
    svg.replaceChildren();
    const L = 40, R = 26, B = 34, T = 14, cw = (W - L - R) / 3, rad = clamp(cw / 26, 4, 6.5);
    y = v => T + (1 - v / TOP) * (H - T - B);
    for (const v of [0, 10, 20, 30, 40]) { add(svg, 'line', { class: 'axis', x1: L, x2: W - R, y1: y(v), y2: y(v) }); add(svg, 'text', { x: 0, y: y(v) + 4 }, v + '%'); }
    const dots = [], bars = [];
    groups.forEach(([name, vals], g) => {
      const cx = L + cw * (g + .5), placed = [];
      bars.push(add(svg, 'rect', { class: 'avg', x: cx - cw * .31, width: cw * .62, y: y(20), height: y(0) - y(20), rx: 4 }));
      add(svg, 'text', { class: 'strong', x: cx, y: H - 8, 'text-anchor': 'middle' }, name);
      [...vals].sort((a, b) => a - b).forEach(v => {
        const py = y(v); let k = 0, px;
        do { px = cx + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * rad * 1.05; k++; } while (placed.some(p => Math.hypot(p[0] - px, p[1] - py) < rad * 2.06));
        placed.push([px, py]);
        dots.push([add(svg, 'circle', { class: 'dot', r: rad - .4 }), v, px, py, cx]);
      });
    });
    const f = add(svg, 'g', { class: 'floor' }), line = add(f, 'line', { x1: L, x2: W - R });
    const h = add(f, 'g', { class: 'grab', tabindex: 0, role: 'slider', 'aria-label': 'Margin floor in percent', 'aria-valuemin': 0, 'aria-valuemax': 30 });
    add(h, 'circle', { r: 22, fill: 'transparent' }); add(h, 'circle', { r: 12, class: 'knob' }); add(h, 'path', { d: 'M-3.5-2 0-5.5 3.5-2M-3.5 2 0 5.5 3.5 2' });
    paintFloor = () => {
      line.setAttribute('y1', y(floor)); line.setAttribute('y2', y(floor));
      h.setAttribute('transform', `translate(${W - R + 2} ${y(floor)})`); h.setAttribute('aria-valuenow', floor);
      f.style.display = spread ? '' : 'none';
      dots.forEach(([c, v, px, py, cx]) => { c.classList.toggle('low', spread && v < floor); c.style.transform = spread ? `translate(${px}px,${py}px)` : `translate(${cx}px,${y(20)}px) scale(.01)`; });
      bars.forEach(b => { b.style.opacity = spread ? .1 : 1; });
      tell();
    };
    const to = v => { floor = clamp(Math.round(v), 0, 30); paintFloor(); };
    h.onpointerdown = e => { h.setPointerCapture(e.pointerId); h.onpointermove = m => { const b = svg.getBoundingClientRect(); to((1 - (m.clientY - b.top - T) / (H - T - B)) * TOP); }; };
    h.onpointerup = h.onpointercancel = () => h.onpointermove = null;
    h.onkeydown = e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); to(floor + d); } };
    paintFloor();
  });
  seg($('.seg', pane), b => { spread = b.dataset.v === 'all'; $('.hint', pane).hidden = !spread; paintFloor?.(); });
});

/* 2. price, volume and cost */
$$('.move-it').forEach(pane => {
  const svg = $('svg', pane), say = $('.say', pane), [cost, react] = $$('input', pane), P = 100, C = 70, V = 1000, S = 15;
  let price = 0, draw = () => {};
  const vol = p => V * Math.pow(1 + p / 100, -react.value), unit = () => C * (1 + cost.value / 100);
  const gp = p => vol(p) * (P * (1 + p / 100) - unit()) / 1000;
  const update = () => {
    [cost, react].forEach(paint);
    $('#costOut').textContent = signed(+cost.value) + '%'; $('#reactOut').textContent = (+react.value).toFixed(1);
    const v = vol(price), parts = [[v * P * price / 100, 'Price'], [(v - V) * (P - C), 'Volume'], [v * (C - unit()), 'Cost']].map(([a, n]) => [a / 1000, n]);
    $$('.bridge div', pane).forEach((d, i) => {
      const a = parts[i][0], w = clamp(Math.abs(a) / 24 * 50, 0, 50), u = $('u', d);
      u.style.left = (a < 0 ? 50 - w : 50) + '%'; u.style.width = w + '%'; u.style.background = a < 0 ? 'var(--red)' : 'var(--mark)'; $('b', d).textContent = Math.abs(a) < .05 ? '0' : signed(a, 1);
    });
    let best = -S; for (let p = -S; p <= S; p += .5) if (gp(p) > gp(best)) best = p;
    const now = gp(price), diff = now - 30;
    say.textContent = `Price ${signed(price, price % 1 ? 1 : 0)}% leaves a gross profit of ${now.toFixed(1)}, ${Math.abs(diff) < .05 ? 'the same as before' : `${Math.abs(diff).toFixed(1)} ${diff > 0 ? 'more' : 'less'} than before`}. ` +
      (Math.abs(best) === S ? `In this range, profit keeps rising up to ${signed(best)}%.` : `In this range, ${signed(best, best % 1 ? 1 : 0)}% earns the most.`);
    draw(best);
  };
  sized(svg, (W, H) => {
    svg.replaceChildren();
    const L = 34, R = 20, T = 24, B = 40, x = p => L + (p + S) / (2 * S) * (W - L - R), y = g => T + (1 - clamp(g, 0, 60) / 60) * (H - T - B);
    for (const g of [0, 20, 40, 60]) { add(svg, 'line', { class: 'axis', x1: L, x2: W - R, y1: y(g), y2: y(g) }); add(svg, 'text', { x: 0, y: y(g) + 4 }, g); }
    for (const p of [-15, 0, 15]) add(svg, 'text', { x: x(p), y: H - 14, 'text-anchor': p < 0 ? 'start' : p ? 'end' : 'middle' }, p ? signed(p) + '%' : "Today's price");
    add(svg, 'text', { x: L, y: 14 }, 'Gross profit');
    add(svg, 'line', { class: 'axis', x1: x(0), x2: x(0), y1: T, y2: H - B });
    const curve = add(svg, 'path', { class: 'curve' }), ring = add(svg, 'circle', { r: 8, fill: 'none', stroke: 'var(--mark-2)', 'stroke-width': 2 }), bt = add(svg, 'text', { 'text-anchor': 'middle' }, 'Best');
    const h = add(svg, 'g', { class: 'grab', tabindex: 0, role: 'slider', 'aria-label': 'Price change in percent', 'aria-valuemin': -S, 'aria-valuemax': S });
    add(h, 'circle', { r: 24, fill: 'transparent' }); add(h, 'circle', { r: 13, class: 'knob' }); add(h, 'path', { d: 'M-2-3.5-5.5 0-2 3.5M2-3.5 5.5 0 2 3.5' });
    draw = best => {
      let d = ''; for (let p = -S; p <= S; p += .5) d += (d ? 'L' : 'M') + x(p).toFixed(1) + ' ' + y(gp(p)).toFixed(1);
      curve.setAttribute('d', d); ring.setAttribute('cx', x(best)); ring.setAttribute('cy', y(gp(best)));
      const bx = clamp(x(best), L + 16, W - R - 16); bt.setAttribute('x', bx); bt.setAttribute('y', y(gp(best)) + 34);
      h.setAttribute('transform', `translate(${x(price)} ${y(gp(price))})`); h.setAttribute('aria-valuenow', price);
    };
    const to = p => { price = clamp(Math.round(p * 2) / 2, -S, S); update(); };
    const at = e => to((e.clientX - svg.getBoundingClientRect().left - L) / (W - L - R) * 2 * S - S);
    svg.onpointerdown = e => { svg.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse' || h.contains(e.target)) at(e); svg.onpointermove = at; };
    svg.onpointerup = svg.onpointercancel = () => svg.onpointermove = null;
    h.onkeydown = e => { const d = { ArrowRight: .5, ArrowUp: .5, ArrowLeft: -.5, ArrowDown: -.5 }[e.key]; if (d) { e.preventDefault(); to(price + d); } };
    update();
  });
  cost.oninput = react.oninput = update; update();
});

/* 3. sixty possible years */
$$('.ready-for-it').forEach(pane => {
  const svg = $('svg', pane), say = $('.say', pane), [shock, reserve] = $$('input', pane), M = 12, N = 60;
  let seed = 7, noise, hit, draw = () => {};
  const roll = () => { const r = rand(seed); noise = Array.from({ length: N }, () => Array.from({ length: M }, () => normal(r))); hit = Array.from({ length: N }, () => .5 + r()); };
  const update = grow => {
    [shock, reserve].forEach(paint);
    $('#shockOut').textContent = shock.value + '%'; $('#reserveOut').textContent = reserve.value;
    const flow = noise.map((n, i) => { let c = 0; return [0, ...n.map((e, m) => c += 2 + e * 3.5 - (m > 2 && m < 7 ? shock.value * .32 * hit[i] : 0))]; });
    const need = flow.map(f => -Math.min(...f)).sort((a, b) => a - b), start = +reserve.value, broke = need.filter(v => v > start).length;
    say.innerHTML = `<b>${broke} of 60</b> possible years run out of cash. A starting reserve of ${Math.max(0, Math.ceil(need[56]))} would carry 57 of the 60.`;
    draw(flow.map(f => f.map(v => v + start)), grow === true);
  };
  roll();
  sized(svg, (W, H) => {
    svg.replaceChildren();
    const L = 34, R = 10, T = 26, B = 34, lo = -70, hi = 130, x = m => L + m / M * (W - L - R), y = v => T + (hi - clamp(v, lo, hi)) / (hi - lo) * (H - T - B);
    add(svg, 'rect', { x: x(3), y: T, width: x(7) - x(3), height: H - T - B, fill: 'var(--red)', opacity: .09 });
    add(svg, 'text', { x: (x(3) + x(7)) / 2, y: 16, 'text-anchor': 'middle' }, 'Shock');
    for (const v of [-50, 0, 50, 100]) { add(svg, 'line', { class: 'axis', x1: L, x2: W - R, y1: y(v), y2: y(v), ...(v ? {} : { style: 'stroke:var(--red);stroke-width:2' }) }); add(svg, 'text', { x: 0, y: y(v) + 4 }, v < 0 ? '−' + -v : v); }
    add(svg, 'text', { x: L, y: H - 8 }, 'Today'); add(svg, 'text', { x: W - R, y: H - 8, 'text-anchor': 'end' }, 'Month 12');
    const ps = noise.map(() => add(svg, 'path', { class: 'path', pathLength: 1 }));
    draw = (flow, grow) => flow.forEach((f, i) => {
      const p = ps[i]; p.setAttribute('d', 'M' + f.map((v, m) => x(m).toFixed(1) + ' ' + y(v).toFixed(1)).join('L')); p.classList.toggle('broke', Math.min(...f) < 0);
      if (grow && !still.matches) p.animate({ strokeDasharray: ['0 1', '1 0'] }, { duration: 700, delay: i * 6, easing: 'ease-out', fill: 'backwards' });
    });
    update();
  });
  shock.oninput = reserve.oninput = update;
  $('.again', pane).onclick = () => { seed += 13; roll(); update(true); };
  update();
});

/* ---------- board: panels to drag, widen and fit to a screen ---------- */
$$('.board').forEach(board => {
  const box = board.parentNode, tiles = () => $$('.tile', board).sort((a, b) => a.style.order - b.style.order), live = $('.boardlive');
  tiles().forEach((t, i) => { t.style.order = i; });
  const cols = () => { const w = board.clientWidth, c = w < 700 ? 2 : 4; board.style.setProperty('--cols', c); };
  /* every change goes through flip, so panels glide to their new place */
  const flip = (change, except) => {
    const ts = tiles(), was = ts.map(t => t.getBoundingClientRect()); change();
    if (still.matches) return;
    ts.forEach((t, i) => {
      if (t === except) return;
      t.getAnimations().forEach(a => a.id === 'flip' && a.cancel());
      const n = t.getBoundingClientRect(), dx = was[i].x - n.x, dy = was[i].y - n.y;
      if (dx || dy) t.animate({ transform: [`translate(${dx}px,${dy}px)`, 'none'] }, { duration: 260, easing: 'cubic-bezier(.2,.7,.3,1)', id: 'flip' });
    });
  };
  const move = (t, to, except) => { const o = tiles().filter(x => x !== t); o.splice(to, 0, t); flip(() => o.forEach((x, i) => x.style.order = i), except); };
  const settle = () => tiles().forEach(t => board.append(t));
  new ResizeObserver(cols).observe(board);
  tiles().forEach(t => {
    const bar = $('.bar', t), wide = $('.wide', t);
    wide.onclick = () => { const w = t.style.getPropertyValue('--span') === '2'; flip(() => t.style.setProperty('--span', w ? 1 : 2)); wide.setAttribute('aria-pressed', !w); };
    bar.onkeydown = e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault();
      const n = clamp(+t.style.order + d, 0, tiles().length - 1); move(t, n); live.textContent = `${bar.textContent.trim()} is now panel ${n + 1}`;
      settle(); bar.focus();
    };
    bar.onpointerdown = e => {
      if (e.button) return;
      const r = t.getBoundingClientRect(), gx = e.clientX - r.x, gy = e.clientY - r.y; let last = 0;
      t.classList.add('lift'); bar.setPointerCapture(e.pointerId);
      const follow = m => { t.style.transform = ''; const h = t.getBoundingClientRect(); t.style.transform = `translate(${m.clientX - gx - h.x}px,${m.clientY - gy - h.y}px) rotate(1deg)`; };
      bar.onpointermove = m => {
        const cx = m.clientX - gx + r.width / 2, cy = m.clientY - gy + r.height / 2;
        const over = tiles().find(o => { if (o === t) return false; const q = o.getBoundingClientRect(); return cx > q.x && cx < q.right && cy > q.y && cy < q.bottom; });
        if (over && performance.now() - last > 280) { last = performance.now(); t.style.transform = ''; move(t, +over.style.order, t); }
        follow(m);
      };
      bar.onpointerup = bar.onpointercancel = () => {
        bar.onpointermove = bar.onpointerup = bar.onpointercancel = null;
        const from = t.style.transform; t.style.transform = ''; settle();
        const done = () => t.classList.remove('lift');
        if (from && !still.matches) t.animate({ transform: [from, 'none'] }, { duration: 240, easing: 'cubic-bezier(.2,.7,.3,1)' }).finished.then(done, done); else done();
      };
    };
  });
  const sizes = { phone: 375, tablet: 768, desk: 0 };
  const width = w => { box.style.width = w ? w + 'px' : '100%'; };
  const tools = $('.boardtools .seg', box.parentNode);
  const pick = seg(tools, b => { if (!pulling) width(sizes[b.dataset.v]); });
  let pulling = false;
  const edge = $('.edge', box);
  const nearest = w => { const b = $(`[data-v=${w < 560 ? 'phone' : w < 900 ? 'tablet' : 'desk'}]`, tools); if (b.getAttribute('aria-pressed') !== 'true') { pulling = true; pick(b); pulling = false; } };
  const pullTo = w => { w = clamp(w, 340, box.parentNode.clientWidth); width(w); nearest(w); };
  edge.onpointerdown = e => {
    edge.setPointerCapture(e.pointerId); box.classList.add('pull'); const x0 = e.clientX, w0 = box.offsetWidth;
    edge.onpointermove = m => pullTo(w0 + 2 * (m.clientX - x0));
    edge.onpointerup = edge.onpointercancel = () => { box.classList.remove('pull'); edge.onpointermove = null; };
  };
  edge.onkeydown = e => { const d = { ArrowLeft: -55, ArrowRight: 55 }[e.key]; if (d) { e.preventDefault(); pullTo(box.offsetWidth + d); } };
  cols();
});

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
