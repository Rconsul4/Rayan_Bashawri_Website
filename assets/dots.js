/* The dots that shape the site.
   A picture is a few drawing lines in a square of 100 by 100. It is painted once, unseen, and the dots take their places from it.
   Every painted part has a colour from KEYS and, where it has something to say, a part number that matches data-p in the page. */
{
const KEYS = { SKY: 0, PALE: 1, WHITE: 2, RED: 3, AMBER: 4, DEEP: 5 };
const { SKY, PALE, WHITE, RED, AMBER, DEEP } = KEYS;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const onNavy = ['#8fb4dc', '#dbe6f0', '#ffffff', '#f9393e', '#fea52f', '#4f7fb5'].map(rgb), onPaper = ['#17365d', '#6f9bcb', '#9dbbe0', '#d2262c', '#f29a1f', '#44709f'].map(rgb);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const still = matchMedia('(prefers-reduced-motion:reduce)'), night = matchMedia('(prefers-color-scheme:dark)');
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : night.matches; };

/* ---------- the pictures ---------- */
const ink = (key, part = 0) => `rgb(${key * 20 + 10},${part * 20 + 10},0)`;
const shape = (c, d, key, part) => { c.fillStyle = ink(key, part); c.fill(new Path2D(d)); };
const line = (c, d, width, key, part) => { c.strokeStyle = ink(key, part); c.lineWidth = width; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d)); };
const disc = (c, x, y, r, key, part) => { c.fillStyle = ink(key, part); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const cut = (c, draw) => { c.globalCompositeOperation = 'destination-out'; draw(); c.globalCompositeOperation = 'source-over'; };
const pictures = {
  umbrella(c) {
    line(c, 'M50 46V80Q50 90 59 90T68 81', 4.6, PALE, 3);
    shape(c, 'M50 6A43 43 0 0 0 7 49Q14.500 41 22 49Q30 41 38 49Q44 42 50 47z', SKY, 1); shape(c, 'M50 6A43 43 0 0 1 93 49Q85.500 41 78 49Q70 41 62 49Q56 42 50 47z', SKY, 1);
    shape(c, 'M50 6C40 16 37 34 38 49Q44 41 50 41Q56 41 62 49C63 34 60 16 50 6z', RED, 2);
    line(c, 'M50 2V8', 3.4, PALE);
  },
  trolley(c) {
    line(c, 'M5 20H15L31 69H82', 4.6, PALE);
    shape(c, 'M36 12H52V32H36z', AMBER, 1); shape(c, 'M55 19H69V32H55z', WHITE); shape(c, 'M72 8H83V32H72z', RED, 2);
    shape(c, 'M21.500 35H93L83 62H30.500z', SKY, 3);
    for (const x of [39, 75]) { disc(c, x, 81, 7.4, PALE); cut(c, () => disc(c, x, 81, 2.4, 0)); }
  },
  drop(c) { shape(c, 'M50 3C56 20 77 38 77 57A27 27 0 0 1 23 57C23 38 44 20 50 3z', AMBER, 1); line(c, 'M33 57A17 17 0 0 0 46 73', 5, WHITE, 2); },
  knight(c) {
    shape(c, 'M31 80C31 66 47 60 48 45C42 52 33 52 27 59C24 62 20 61 17 57C13 52 15 48 19 43C25 35 27 29 32 22L31 8L42 16C66 17 80 38 76 64C75 71 73 75 73 80z', PALE, 1);
    shape(c, 'M57 21C73 28 81 45 76 64C75 71 73 75 73 80H62C70 60 70 38 57 21z', SKY, 2);
    shape(c, 'M25 83H79V89H25z', SKY, 3); shape(c, 'M20 91H84V98H20z', RED, 3);
    cut(c, () => disc(c, 38, 31, 2.6, 0));
  },
  mark(c) {
    line(c, 'M50 6 88.500 28V72L50 94 11.500 72V28z', 5.4, SKY, 4);
    shape(c, 'M29 47H40V71H29z', WHITE, 1); shape(c, 'M44.500 33H55.500V71H44.500z', RED, 2); shape(c, 'M60 40H71V71H60z', AMBER, 3);
  },
  envelope(c) { shape(c, 'M5 20H95V82H5z', SKY); cut(c, () => { line(c, 'M5 22 50 56 95 22', 3.4, 0); line(c, 'M6 81 37 48M94 81 63 48', 2.6, 0); disc(c, 50, 54, 12.5, 0); }); disc(c, 50, 54, 9.5, RED); },
  pencil(c) { c.save(); c.translate(50, 50); c.rotate(.62); shape(c, 'M-11-50H11V-41H-11z', RED, 2); shape(c, 'M-11-38H11V20H-11z', AMBER, 1); cut(c, () => shape(c, 'M-4.500-38H-2.500V20H-4.500zM2.500-38H4.500V20H2.500z', 0)); shape(c, 'M-11 23H11L4.200 39H-4.200z', PALE, 3); shape(c, 'M-3.800 41H3.800L0 51z', SKY, 3); c.restore(); },
  compass(c) { c.strokeStyle = ink(SKY, 2); c.lineWidth = 7; c.beginPath(); c.arc(50, 50, 43, 0, 7); c.stroke(); shape(c, 'M70 20 59 59 41 41z', RED, 1); shape(c, 'M30 80 41 41 59 59z', PALE, 1); },
  eye(c) { shape(c, 'M2 50Q50 4 98 50Q50 96 2 50z', SKY); cut(c, () => shape(c, 'M14 50Q50 18 86 50Q50 82 14 50z', 0)); disc(c, 50, 50, 14, RED); },
  shield(c) { shape(c, 'M50 4 90 18V48C90 73 71 89 50 97C29 89 10 73 10 48V18z', SKY, 1); cut(c, () => line(c, 'M31 50 45 64 70 36', 13, 0)); line(c, 'M31 50 45 64 70 36', 7, AMBER, 2); },
  sprout(c) { line(c, 'M50 88V46', 6, PALE); shape(c, 'M48 64C22 66 10 47 10 28C36 27 48 43 48 64z', SKY, 2); shape(c, 'M52 50C52 25 68 9 92 8C94 34 78 50 52 50z', RED, 1); line(c, 'M24 93H76', 6, AMBER); },
  bubbles(c) { shape(c, 'M4 8H68V48H34L20 62V48H4z', SKY); cut(c, () => shape(c, 'M38 45H100V92H38z', 0)); shape(c, 'M42 52H96V84H86V97L72 84H42z', AMBER); },
  bulb(c) { shape(c, 'M50 3A32 32 0 0 0 31 61Q37 66 37 73H63Q63 66 69 61A32 32 0 0 0 50 3z', AMBER); shape(c, 'M37 77H63V83H37z', SKY); shape(c, 'M41 87H59V94H41z', SKY); },
  target(c) { c.lineWidth = 8; for (const [r, k] of [[43, SKY], [26, PALE]]) { c.strokeStyle = ink(k); c.beginPath(); c.arc(50, 50, r, 0, 7); c.stroke(); } disc(c, 50, 50, 10, RED); },
  briefcase(c) { line(c, 'M36 34V21H64V34', 6, PALE); shape(c, 'M6 32H94V56H6z', SKY, 1); shape(c, 'M6 59H94V86H6z', SKY, 2); cut(c, () => shape(c, 'M41 49H59V67H41z', 0)); shape(c, 'M45 52H55V64H45z', AMBER); }
};
/* pictures drawn dot by dot: rows of dots along a six-sided line */
const six = (cx, cy, R, count, key, part, out) => { for (let i = 0; i < count; i++) { const u = i / count * 6, k = Math.floor(u), t = u - k, a = k * Math.PI / 3 - Math.PI / 2, b = a + Math.PI / 3; out.push([cx + mix(Math.cos(a), Math.cos(b), t) * R, cy + mix(Math.sin(a), Math.sin(b), t) * R, key, part]); } };
const made = {
  comb() {
    const pts = [], R = 16.6, w = R * 1.732 + 2.6;
    [[0, 0], [-.5, -.866], [.5, -.866], [1, 0], [.5, .866], [-.5, .866], [-1, 0]].forEach(([x, y], i) => { const cx = 50 + x * w, cy = 50 + y * w; six(cx, cy, R, 54, i ? SKY : RED, i + 1, pts); six(cx, cy, R - 1.9, 48, i ? SKY : RED, i + 1, pts); });
    return { pts, s: 1.9 };
  },
  /* four stops on the way up, joined by a row of dots */
  path() {
    const pts = [], stops = [[14, 88, SKY], [46, 72, AMBER], [40, 40, PALE], [80, 14, RED]];
    stops.forEach(([x, y, key], i) => { pts.push([x, y, key, i + 1]); for (let k = 1; k < 6; k++) six(x, y, k * 2.2, k * 6, key, i + 1, pts); });
    const way = [...stops, [99, 0]]; way.slice(1).forEach(([x, y], i) => { const [a, b] = way[i], n = Math.round(Math.hypot(x - a, y - b) / 3.4); for (let k = 0; k <= n; k++) { const u = a + (x - a) * k / n, v = b + (y - b) * k / n; if (stops.every(q => Math.hypot(q[0] - u, q[1] - v) > 14)) pts.push([u, v, DEEP, 0]); } });
    return { pts, s: 2.15 };
  },
  rings() {
    const pts = [[50, 50, RED, 1]]; [[1, 4, RED], [6, 8, PALE], [10, 12, SKY], [14, 16, DEEP]].forEach(([a, b, key], k) => { for (let n = a; n <= b; n++) six(50, 50, n * 3, n * 6, key, k + 1, pts); });
    return { pts, s: 2.75 };
  }
};
/* rows of dots, each row shifted by half a step, as in a honeycomb */
const PX = 6, sample = (draw, want) => {
  const o = document.createElement('canvas'); o.width = o.height = 100 * PX; const c = o.getContext('2d', { willReadFrequently: true }); c.scale(PX, PX); draw(c);
  const d = c.getImageData(0, 0, 100 * PX, 100 * PX).data, pure = i => d[i + 3] === 255 && d[i] % 20 === 10 && d[i + 1] % 20 === 10;
  const read = (x, y) => { let i = (y * 100 * PX + x) * 4; if (!pure(i)) for (const q of [-8, 8, -8 * 100 * PX / 1, 8 * 100 * PX]) if (pure(i + q)) { i += q; break; } return [Math.floor(d[i] / 20), Math.floor(d[i + 1] / 20)]; };
  const take = s => { const out = []; let row = 0; for (let y = s / 2; y < 100; y += s * .866, row++) for (let x = (50 + (row % 2 ? s / 2 : 0)) % s; x < 100; x += s) { const X = x * PX | 0, Y = y * PX | 0; if (d[(Y * 100 * PX + X) * 4 + 3] > 128) out.push([x, y, X, Y]); } return out; };
  let lo = .8, hi = 9; for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; take(m).length > want ? lo = m : hi = m; }
  return { pts: take(hi).map(([x, y, X, Y]) => [x, y, ...read(X, Y)]), s: hi };
};
const tidy = p => p.sort((a, b) => a.x - b.x || a.y - b.y);

/* a scene: a picture, and sometimes loose dots that keep moving around it (more) */
const scene = (N, name, { more, paper } = {}) => {
  const extra = more ? more.n : 0, { pts, s } = made[name] ? made[name]() : sample(pictures[name], N - extra), r = seeded(name.length * 7);
  while (pts.length > N - extra) pts.splice(Math.floor(r() * pts.length), 1);
  while (pts.length < N - extra) pts.push([...pts[Math.floor(r() * pts.length)].slice(0, 4), 1]); /* spare dots wait, unseen, behind the others */
  const seeds = Array.from({ length: extra }, () => [r(), r(), r()]);
  return {
    paper, move: more && more.move, place(art, pal) {
      const out = pts.map(([x, y, c, k, spare]) => ({ x: art.x + x * art.s, y: art.y + y * art.s, r: s * art.s * .41, c: pal[c], a: spare ? 0 : 1, k, z: 1 - Math.hypot(x - 50, y - 50) / 60 }));
      seeds.forEach((q, i) => { const p = { x: art.x + q[0] * 100 * art.s, y: art.y, r: s * art.s * .3, c: pal[more.c], a: 1, k: more.k, z: 0, q, i }; more.move(p, 0, art); out.push(p); });
      return tidy(out);
    }
  };
};
const put = (art, p, u, v) => { p.x = art.x + u * art.s; p.y = art.y + v * art.s; };

/* ---------- the engine: one canvas, its dots, the parts to point at ---------- */
function field(stage, { N, scenes, box, where, lists = [], told, first }) {
  const canvas = stage.querySelector('canvas'), g = canvas.getContext('2d'), rnd = seeded(3);
  const dots = Array.from({ length: N }, () => ({ x: 0, y: 0, r: 2, a: 1, d: 1, l: 0, c: [...onNavy[0]], late: rnd(), bend: rnd() - .5, kx: 0, ky: 0 }));
  let W = 0, H = 0, art, places = [], mids = [], seen = true, placed = false, pointer = null, tilt = [0, 0], raf = 0, last = 0, lit = told ? 1 : 0, at = -1, rest = false, wait = 0, tour = 0;

  const saying = told ? null : stage.appendChild(Object.assign(document.createElement('p'), { className: 'saying' })); saying?.setAttribute('aria-hidden', 'true');
  const spots = lists.map(list => {
    if (!list) return null; const el = stage.appendChild(document.createElement('div')); el.className = 'spots ' + (list.dataset.as || 'beside');
    [...list.children].forEach((li, n) => {
      const b = el.appendChild(document.createElement('button')), name = li.querySelector('b'), text = li.querySelector('span'); b.type = 'button'; b.className = 'spot ' + (li.dataset.side || ''); b.style.setProperty('--n', n);
      b.p = +li.dataset.p; b.at = [+li.dataset.x, +li.dataset.y]; b.li = li;
      if (told) b.innerHTML = `<span>${name.textContent}</span>`; else b.innerHTML = `<b${li.dataset.short ? ` data-short="${li.dataset.short}"` : ''}><u>${li.dataset.label || name.textContent}</u></b><span>${text.textContent}</span><i></i>`;
      b.onpointerenter = e => e.pointerType === 'mouse' && show(b); b.onpointerleave = () => later(); b.onfocus = () => b.matches(':focus-visible') && show(b); b.onblur = () => later();
      b.onclick = e => { e.stopPropagation(); show(b); if (!told) wait = setTimeout(hide, 2600); };
    });
    return el;
  });
  const spotOf = p => spots[at] && [...spots[at].children].find(b => b.p === p);
  const show = b => {
    clearTimeout(wait); clearTimeout(tour); if (lit === b.p && b.classList.contains('lit')) return; lit = b.p; [...b.parentNode.children].forEach(o => o.classList.toggle('lit', o === b));
    if (told) { told.classList.remove('go'); told.querySelector('h3').textContent = b.li.querySelector('b').textContent; told.querySelector('p').textContent = b.li.querySelector('span').textContent; void told.offsetWidth; told.classList.add('go'); }
    else { saying.textContent = (b.closest('.tiny') ? b.li.querySelector('b').textContent + '. ' : '') + b.li.querySelector('span').textContent; saying.style.marginTop = b.closest('.tiny') ? '-44px' : ''; saying.classList.add('on'); }
    wake();
  };
  const hide = () => { clearTimeout(wait); clearTimeout(tour); if (told || !lit) return; lit = 0; saying.classList.remove('on'); stage.querySelectorAll('.spot.lit').forEach(b => b.classList.remove('lit')); wake(); };
  const tourOn = () => tour && !stage.querySelector('.spot:hover');
  const later = () => { if (told || !lit) return; clearTimeout(wait); wait = setTimeout(hide, 260); };
  /* once a picture stands, its parts introduce themselves one after another and step back */
  const introduce = () => {
    clearTimeout(tour); const el = spots[at]; if (told || !el || still.matches) return; const bs = [...el.children], hold = el.classList.contains('cells') ? 1150 : 1900;
    const step = i => { if (i === bs.length) return hide(); show(bs[i]); tour = setTimeout(step, hold, i + 1); }; tour = setTimeout(step, 900, 0);
  };
  document.addEventListener('keydown', e => e.key === 'Escape' && hide());

  const pal = s => s.paper && !isDark() ? onPaper : onNavy;
  const measure = () => {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    const d = Math.min(devicePixelRatio || 1, 2); canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); hide();
    art = box(W, H); saying && (saying.style.top = canvas.offsetTop + art.y + (W < 760 ? 100 * art.s + 54 : 103 * art.s) + 'px', saying.style.left = art.x + 50 * art.s + 'px'); places = scenes.map(s => s.place(art, pal(s), W, H));
    mids = places.map(ps => { const m = []; ps.forEach(p => { if (!p.k || p.q) return; const o = m[p.k] ||= [0, 0, 0]; o[0] += p.x; o[1] += p.y; o[2]++; }); return m.map(o => [o[0] / o[2], o[1] / o[2]]); });
    spots.forEach(el => { if (!el) return; const row = el.classList.contains('beside') && W < 760; el.classList.toggle('row', row); el.classList.toggle('tiny', el.classList.contains('cells') && art.s < 2.1); el.style.top = row ? art.y + 101 * art.s + 'px' : '';
      [...el.children].forEach(b => {
        const x = art.x + b.at[0] * art.s, y = art.y + b.at[1] * art.s; b.style.setProperty('--u', art.s + 'px'); b.style.left = b.style.top = b.style.width = ''; if (row) return;
        if (!b.matches('.left,.right')) { b.style.left = canvas.offsetLeft + x + 'px'; b.style.top = canvas.offsetTop + y + 'px'; return; }
        const left = b.matches('.left'), edge = left ? art.x - 8 : art.x + 100 * art.s + 8; b.style.width = art.lab + 'px'; b.style.top = y + 'px'; b.style.left = (left ? edge - art.lab : edge) + 'px'; b.style.setProperty('--lead', Math.max(0, Math.abs(x - edge) - 8) + 'px');
      }); });
    if (!placed) { placed = true; const [i, j, f] = where(0), to = places[f > .5 ? j : i], q = seeded(8); dots.forEach((o, k) => { const p = to[k]; o.x = first && !still.matches ? q() * W : p.x; o.y = first && !still.matches ? -q() * H * .8 : p.y; o.r = p.r; o.c = [...p.c]; }); }
    wake();
  };
  const settle = (now, calm) => {
    if (now === at && calm === rest) return;
    if (now !== at) hide(); at = now; rest = calm; if (!calm) hide(); stage.classList.toggle('paper', !!scenes[now].paper);
    spots.forEach((el, k) => el && el.classList.toggle('on', k === now && calm)); if (calm) introduce();
  };
  function frame(t) {
    raf = 0; const dt = Math.min(50, t - last || 16); last = t;
    const calm = still.matches; let [i, j, f] = where(t); if (calm) f = Math.round(f);
    const A = places[i], B = places[j]; if (!A) return;
    settle(f > .55 ? j : i, f <= 0 || f >= 1);
    let moving = f > 0 && f < 1;
    if (!calm) for (const k of new Set([i, j])) if (scenes[k].move && (k === i ? f < 1 : f > 0)) { moving = true; places[k].forEach(p => p.q && scenes[k].move(p, t, art)); }
    const want = pointer && !calm && !scenes[at].flat ? [(pointer.x - art.x) / art.s / 50 - 1, (pointer.y - art.y) / art.s / 50 - 1].map(v => clamp(v, -1.4, 1.4)) : [0, 0];
    tilt = tilt.map((v, k) => { const n = v + (want[k] - v) * .09; if (Math.abs(n - want[k]) > .004) moving = true; return n; });
    const follow = calm ? 1 : 1 - Math.pow(first && t < 2600 ? .02 : .000004, dt / 1000), soft = calm ? 1 : 1 - Math.pow(.0004, dt / 1000), decay = Math.pow(.02, dt / 1000), reach = Math.min(74, art.s * 14), mid = mids[at], strong = lit && !told ? 9 : 30;
    g.clearRect(0, 0, W, H);
    for (let k = 0; k < N; k++) {
      const o = dots[k], a = A[k], b = B[k], u = ease(clamp(f * 1.6 - o.late * .6, 0, 1)), arc = Math.sin(u * Math.PI) * o.bend * H * .5, z = mix(a.z, b.z, u), part = (f > .55 ? b : a).k;
      let x = mix(a.x, b.x, u) + arc * .6 - tilt[0] * z * art.s * 4.5, y = mix(a.y, b.y, u) + arc - tilt[1] * z * art.s * 4.5;
      const on = rest && lit && part === lit, dim = rest && lit && !on ? told ? .5 : .42 : 1; o.l += ((on ? 1 : 0) - o.l) * soft; o.d += (dim - o.d) * soft; if (Math.abs(dim - o.d) > .01) moving = true;
      if (o.l > .01 && mid && mid[part]) { x += (x - mid[part][0]) * .07 * o.l; y += ((y - mid[part][1]) * .07 - art.s * (told ? 0 : 1.4)) * o.l; }
      if (pointer && !calm) { const dx = x - pointer.x, dy = y - pointer.y, d = Math.hypot(dx, dy) || 1; if (d < reach) { const q = (1 - d / reach) ** 2 * strong * Math.min(1, reach / 60); x += dx / d * q; y += dy / d * q; } }
      if (Math.abs(o.kx) + Math.abs(o.ky) > .3) { x += o.kx; y += o.ky; o.kx *= decay; o.ky *= decay; moving = true; }
      const r = mix(a.r, b.r, u) * (1 + o.l * .14);
      if (Math.abs(x - o.x) + Math.abs(y - o.y) > .15 || Math.abs(r - o.r) > .02) moving = true;
      o.x += (x - o.x) * follow; o.y += (y - o.y) * follow; o.r += (r - o.r) * follow;
      for (let q = 0; q < 3; q++) { const v = mix(a.c[q], b.c[q], u); if (Math.abs(v - o.c[q]) > 1) moving = true; o.c[q] += (v - o.c[q]) * follow; }
      const al = mix(a.a, b.a, u) * o.d; if (al < .02) continue;
      g.globalAlpha = al; g.fillStyle = `rgb(${o.c[0] | 0},${o.c[1] | 0},${o.c[2] | 0})`; g.beginPath(); g.arc(o.x, o.y, Math.max(.4, o.r), 0, 6.2832); g.fill();
    }
    g.globalAlpha = 1; if (moving) wake();
  }
  function wake() { if (!raf && seen) raf = requestAnimationFrame(frame); }

  /* pointing lifts a part, a press scatters the dots, a tap on a part reads it */
  const spotAt = e => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.x, y: e.clientY - b.y }; };
  const partAt = p => { if (!rest || !spots[at]) return null; let near = (art.s * 5) ** 2, hit = 0; places[at].forEach(q => { if (!q.k || q.q) return; const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < near) { near = d; hit = q.k; } }); return hit && spotOf(hit); };
  stage.addEventListener('pointermove', e => { pointer = spotAt(e); if (e.pointerType === 'mouse' && e.target === canvas) { const b = partAt(pointer); if (b) show(b); else if (!tourOn()) later(); } wake(); }, { passive: true });
  canvas.addEventListener('click', e => {
    const p = spotAt(e), b = e.pointerType !== 'mouse' && partAt(p); if (b && lit !== b.p) { show(b); if (!told) wait = setTimeout(hide, 2600); pointer = null; return; }
    hide(); if (still.matches) return; const size = art.s * 62;
    dots.forEach(o => { const dx = o.x - p.x, dy = o.y - p.y, d = Math.hypot(dx, dy) || 1; if (d < size) { const q = (1 - d / size) * size * (.5 + o.late); o.kx = dx / d * q; o.ky = dy / d * q; } });
    if (e.pointerType !== 'mouse') pointer = null; wake();
  });
  const away = () => { pointer = null; if (!tourOn()) later(); wake(); };
  stage.addEventListener('pointerleave', away); stage.addEventListener('pointercancel', away); stage.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') { pointer = null; wake(); } });
  new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(stage);
  new ResizeObserver(measure).observe(stage);
  const repaint = () => { if (art) { places = scenes.map(s => s.place(art, pal(s), W, H)); wake(); } };
  new MutationObserver(repaint).observe(document.documentElement, { attributeFilter: ['data-theme'] }); night.addEventListener('change', repaint);
  return { measure, wake };
}

/* ---------- home: the page is one story, moved by the scroll ---------- */
const story = document.querySelector('.story');
if (story) {
  const stage = story.querySelector('.stage'), steps = [...story.querySelectorAll('.say-step')], rail = [...story.querySelectorAll('.rail button')], links = [...document.querySelectorAll('.links a')], N = 900;
  const tall = matchMedia('(max-width:1100px) and (orientation:portrait)');
  const wave = { flat: true, place(art, pal, W, H) {
    const small = W < 760, x0 = small ? 0 : W * .382, w = W - x0, cols = N / 6, gap = w / cols, q = seeded(9), step = small ? 7 : 11, base = H - (small ? 12 : 26);
    return tidy(Array.from({ length: N }, (_, i) => { const c = i % cols, r = Math.floor(i / cols), k = q(); return { x: x0 + (c + (r % 2 ? .75 : .25)) * gap, y: base - r * step, r: small ? .95 : 2, c: pal[k > .93 ? RED : k > .86 ? AMBER : k > .5 ? SKY : DEEP], a: 1, k: 0, z: 0, q: [c / cols, r], base: base - r * step, up: small ? 6 : 15 }; }));
  }, move(p, t) { p.y = p.base - Math.max(0, Math.sin(p.q[0] * 9 - t * .0011)) ** 6 * p.up * (p.q[1] + 1) / 3; } };
  const around = {
    /* rain that the umbrella stops */
    umbrella: { n: 110, c: SKY, k: 4, move(p, t, art) { const x = -14 + p.q[0] * 128, roof = Math.abs(x - 50) < 43 ? 49 - Math.sqrt(43 * 43 - (x - 50) ** 2) - 2 : 100, y = -14 + (p.q[1] + t * .00022 * (.8 + p.q[2] * .5)) % 1 * 118; put(art, p, x, Math.min(y, roof)); p.a = y >= roof ? 0 : Math.min(1, (y + 14) / 14) * .8; } },
    /* the ground runs under the trolley */
    trolley: { n: 90, c: SKY, k: 0, move(p, t, art) { const u = 1 - (p.q[0] + t * .00016 * (1 + p.q[2])) % 1; put(art, p, -14 + u * 128, 92 + p.q[1] * 7); p.a = Math.min(1, u * 6, (1 - u) * 6) * .75; } },
    /* rings spread where the drop lands */
    drop: { n: 210, c: AMBER, k: 3, move(p, t, art) { const u = (p.i % 3 / 3 + t * .00013) % 1, a = p.q[0] * 6.2832; put(art, p, 50 + Math.cos(a) * (8 + u * 48), 93 + Math.sin(a) * (1.2 + u * 6.5)); p.a = (1 - u) * .9; } }
  };
  const scenes = [wave, ...steps.map(s => scene(N, s.dataset.art, { more: around[s.dataset.art], paper: 'paper' in s.dataset }))], LAST = scenes.length - 1, first = steps.map(s => s.dataset.part);
  let pos = 0, active = -1, H = 0; const seg = () => H * .82;
  const where = () => { const i = Math.min(LAST, Math.floor(pos)); return i === LAST ? [LAST, LAST, 0] : [i, i + 1, clamp((pos - i - .4) / .52, 0, 1)]; };
  const f = field(stage, { N, scenes, where, first: scrollY < 200, lists: [null, ...steps.map(s => s.querySelector('.parts'))], box(W, h) {
    H = h; const small = W < 760, stacked = small || tall.matches, gut = Math.max(small ? 16 : 34, (W - 1180) / 2), full = W - gut * 2, wide = stacked ? full : full * .62, lab = small ? 0 : clamp(wide * .22, 118, 165);
    const s = Math.min(wide - lab * 2 - 16, small ? H * (H < 560 ? .29 : .37) : stacked ? H * .46 : H * .64) / 100;
    story.style.height = H + seg() * LAST + H * .3 + 'px'; pos = clamp((stage.offsetTop - H * .2) / seg(), 0, LAST);
    return { s, lab, x: stacked ? W / 2 - 50 * s : W - gut - wide / 2 - 50 * s, y: small ? H * .045 : stacked ? H * .09 : (H - 76 - 100 * s) / 2 + 13 };
  } });
  const read = () => {
    if (!H) return; pos = clamp((stage.offsetTop - H * .2) / seg(), 0, LAST); const [i, j, t] = where(), now = t > .55 ? j : i;
    if (now !== active) { active = now; steps.forEach(s => s.classList.toggle('on', +s.dataset.i === now)); const part = first[Math.max(0, now - 1)]; rail.forEach(b => b.setAttribute('aria-current', b.dataset.part === part)); links.forEach(a => a.hash.slice(1) === (part === 'index' ? '' : part) || a.hash === '#' + part ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); document.querySelector('.links')?.dispatchEvent(new Event('pointerleave')); stage.classList.toggle('begun', now > 0); }
    rail.forEach(b => { const from = first.indexOf(b.dataset.part) + 1, n = first.filter(k => k === b.dataset.part).length; b.style.setProperty('--done', clamp((pos - from + 1) / n, 0, 1)); });
    f.wake();
  };
  addEventListener('scroll', read, { passive: true }); new ResizeObserver(() => requestAnimationFrame(read)).observe(stage);
  const jump = k => scrollTo({ top: story.getBoundingClientRect().top + scrollY - 65 + (k ? k * seg() + H * .27 : 0), behavior: still.matches ? 'instant' : 'smooth' });
  const partOf = id => id === 'index' || id === '' ? 0 : first.indexOf(id) + 1;
  rail.forEach(b => b.onclick = () => jump(first.indexOf(b.dataset.part) + 1));
  story.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); jump(+b.dataset.jump); }));
  /* links to a part of this page travel there, and an address that ends in a part opens on it */
  document.addEventListener('click', e => { const a = e.target.closest('a[href*="#"],.links a,.me'); if (!a || a.pathname !== location.pathname && !/(^|\/)index\.html$/.test(a.pathname) || a.host !== location.host) return; const id = a.hash.slice(1), k = partOf(id); if (k < 0 || k === 0 && id && id !== 'index') return; e.preventDefault(); try { history.replaceState(null, '', k ? '#' + id : location.pathname + location.search); } catch {} jump(k); });
  const open = () => { const k = partOf(location.hash.slice(1)); if (k > 0) scrollTo({ top: story.offsetTop - 65 + k * seg() + H * .27, behavior: 'instant' }); };
  addEventListener('hashchange', open); f.measure(); open(); read();
}

/* ---------- other pages: a picture gathers itself when it comes into view ---------- */
document.querySelectorAll('.dotart').forEach(el => {
  const names = el.dataset.art.split(' '), N = +el.dataset.n || 300, paper = !el.closest('.navy'), list = el.querySelector('.parts'), told = el.dataset.tells && document.getElementById(el.dataset.tells), r0 = seeded(4);
  const loose = { flat: true, paper, place: (art, pal) => tidy(Array.from({ length: N }, (_, i) => { const a = r0() * 6.2832, d = Math.sqrt(r0()) * 58; return { x: art.x + (50 + Math.cos(a) * d) * art.s, y: art.y + (50 + Math.sin(a) * d) * art.s, r: art.s * .9, c: pal[[SKY, PALE, RED, AMBER][i % 7] ?? SKY], a: .4, k: 0, z: 0 }; })) };
  const scenes = [loose, ...names.map(n => scene(N, n, { paper }))]; let from = 0, to = 0, t0 = 0;
  const where = t => { if (from === to) return [to, to, 0]; if (!t0) t0 = t; const f = clamp((t - t0) / 1100, 0, 1); if (f === 1) from = to; return [f === 1 ? to : from, to, f]; };
  const f = field(el, { N, scenes, where, told, lists: list ? [null, list] : [], box: (W, H) => { const s = Math.min(W, H) / 129; return { x: W / 2 - 50 * s, y: H / 2 - 50 * s, s }; } });
  const go = k => { if (k === to) return; from = to; to = k; t0 = 0; f.wake(); };
  f.measure(); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (!to) go(1); } }, { threshold: .35 }).observe(el);
});
}
