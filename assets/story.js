/* The home page story. The same 900 dots become each picture as the visitor scrolls.
   Every picture is drawn once on a small hidden canvas, in a square of 100 by 100, and the dots take their places and colours from it. */
{
const story = document.querySelector('.story');
if (story) {
const N = 900, SKY = '#8fb4dc', PALE = '#dbe6f0', WHITE = '#ffffff', RED = '#f9393e', AMBER = '#fea52f', DEEP = '#4f7fb5';
const $ = s => story.querySelector(s), $$ = s => [...story.querySelectorAll(s)];
const stage = $('.stage'), canvas = $('canvas'), g = canvas.getContext('2d'), steps = $$('.say-step'), rail = $$('.rail button');
const still = matchMedia('(prefers-reduced-motion:reduce)');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
let W = 0, H = 0, small = false, art = { x: 0, y: 0, s: 1 };

/* ---------- the pictures ---------- */
const shape = (c, d, fill) => { c.fillStyle = fill; c.fill(new Path2D(d)); };
const line = (c, d, width, color) => { c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(new Path2D(d)); };
const pictures = {
  umbrella(c) {
    line(c, 'M50 46V80Q50 90 59 90T68 81', 4.6, PALE);
    shape(c, 'M50 6A43 43 0 0 0 7 49Q14.500 41 22 49Q30 41 38 49Q44 42 50 47z', SKY); shape(c, 'M50 6A43 43 0 0 1 93 49Q85.500 41 78 49Q70 41 62 49Q56 42 50 47z', SKY);
    shape(c, 'M50 6C40 16 37 34 38 49Q44 41 50 41Q56 41 62 49C63 34 60 16 50 6z', RED);
    line(c, 'M50 2V8', 3.4, PALE);
  },
  trolley(c) {
    line(c, 'M5 20H15L31 69H82', 4.6, PALE);
    shape(c, 'M36 12H52V32H36z', AMBER); shape(c, 'M55 19H69V32H55z', WHITE); shape(c, 'M72 8H83V32H72z', RED);
    shape(c, 'M21.500 35H93L83 62H30.500z', SKY);
    for (const [x, y] of [[39, 81], [75, 81]]) { c.fillStyle = PALE; c.beginPath(); c.arc(x, y, 7.4, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(x, y, 2.4, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; }
  },
  drop(c) {
    shape(c, 'M50 3C56 20 77 38 77 57A27 27 0 0 1 23 57C23 38 44 20 50 3z', AMBER);
    line(c, 'M33 57A17 17 0 0 0 46 73', 5, WHITE);
  },
  knight(c) {
    shape(c, 'M31 80C31 66 47 60 48 45C42 52 33 52 27 59C24 62 20 61 17 57C13 52 15 48 19 43C25 35 27 29 32 22L31 8L42 16C66 17 80 38 76 64C75 71 73 75 73 80z', PALE);
    shape(c, 'M57 21C73 28 81 45 76 64C75 71 73 75 73 80H62C70 60 70 38 57 21z', SKY);
    shape(c, 'M25 83H79V89H25z', SKY); shape(c, 'M20 91H84V98H20z', RED);
    c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(38, 31, 2.6, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over';
  },
  mark(c) {
    line(c, 'M50 6 88.500 28V72L50 94 11.500 72V28z', 5.4, SKY);
    shape(c, 'M29 47H40V71H29z', WHITE); shape(c, 'M44.500 33H55.500V71H44.500z', RED); shape(c, 'M60 40H71V71H60z', AMBER);
  }
};
/* rows of dots, each row shifted by half a step, as in a honeycomb */
const PX = 6, sample = (draw, want) => {
  const o = document.createElement('canvas'); o.width = o.height = 100 * PX; const c = o.getContext('2d', { willReadFrequently: true }); c.scale(PX, PX); draw(c);
  const d = c.getImageData(0, 0, 100 * PX, 100 * PX).data;
  const take = s => { const out = []; let row = 0; for (let y = s / 2; y < 100; y += s * .866, row++) for (let x = (50 + (row % 2 ? s / 2 : 0)) % s; x < 100; x += s) { const i = ((y * PX | 0) * 100 * PX + (x * PX | 0)) * 4; if (d[i + 3] > 128) out.push([x, y, [d[i], d[i + 1], d[i + 2]]]); } return out; };
  let lo = .8, hi = 6; for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; take(m).length > want ? lo = m : hi = m; }
  return { pts: take(hi), s: hi };
};
const tidy = p => p.sort((a, b) => a.x - b.x || a.y - b.y);
const scene = (name, extra = 0, move) => {
  const { pts, s } = sample(pictures[name], N - extra), r = seeded(name.length * 7);
  while (pts.length < N - extra) pts.push(pts[Math.floor(r() * pts.length)]);
  const seeds = Array.from({ length: extra }, () => [r(), r(), r()]);
  return {
    move, place() {
      const out = pts.map(([x, y, c]) => ({ x: art.x + x * art.s, y: art.y + y * art.s, r: s * art.s * .41, c, a: 1, z: 1 - Math.hypot(x - 50, y - 50) / 60 }));
      seeds.forEach((q, i) => { const p = { x: art.x + q[0] * 100 * art.s, y: art.y, r: s * art.s * .3, c: rgb(SKY), a: 1, z: 0, q, i }; move(p, 0); out.push(p); });
      return tidy(out);
    }
  };
};
const fall = (p, u, v) => { p.x = art.x + u * art.s; p.y = art.y + v * art.s; };
const scenes = [
  /* a tidy row waiting at the foot of the first screen */
  { place() {
    const x0 = small ? 0 : W * .382, w = W - x0, rows = small ? 6 : 6, cols = N / rows, gap = w / cols, q = seeded(9), tall = small ? 7 : 11;
    return tidy(Array.from({ length: N }, (_, i) => { const c = i % cols, r = Math.floor(i / cols), k = q(); return { x: x0 + (c + (r % 2 ? .75 : .25)) * gap, y: H - (small ? 12 : 26) - r * tall, r: small ? .95 : 2, c: rgb(k > .93 ? RED : k > .86 ? AMBER : k > .5 ? SKY : DEEP), a: 1, z: 0, q: [c / cols, r] }; }));
  }, move(p, t) { p.y = H - (small ? 12 : 26) - p.q[1] * (small ? 7 : 11) - Math.max(0, Math.sin(p.q[0] * 9 - t * .0011)) ** 6 * (small ? 6 : 15) * (p.q[1] + 1) / 3; } },
  /* rain that the umbrella stops */
  scene('umbrella', 110, (p, t) => { const x = -14 + p.q[0] * 128, roof = Math.abs(x - 50) < 43 ? 49 - Math.sqrt(43 * 43 - (x - 50) ** 2) - 2 : 100, y0 = -14, u = (p.q[1] + t * .00022 * (.8 + p.q[2] * .5)) % 1, y = y0 + u * 118; fall(p, x, Math.min(y, roof)); p.a = y >= roof ? 0 : Math.min(1, u * 8) * .8; }),
  /* the ground runs under the trolley */
  scene('trolley', 90, (p, t) => { const u = 1 - (p.q[0] + t * .00016 * (1 + p.q[2])) % 1; fall(p, -14 + u * 128, 92 + p.q[1] * 7); p.a = Math.min(1, u * 6, (1 - u) * 6) * .75; }),
  /* rings spread where the drop lands */
  scene('drop', 210, (p, t) => { const ring = p.i % 3, u = (ring / 3 + t * .00013) % 1, a = p.q[0] * 6.2832; fall(p, 50 + Math.cos(a) * (8 + u * 48), 93 + Math.sin(a) * (1.200 + u * 6.500)); p.a = (1 - u) * .9; p.c = rgb(AMBER); }),
  scene('knight'),
  scene('mark')
], LAST = scenes.length - 1;

/* ---------- the engine ---------- */
const rnd = seeded(3), dots = Array.from({ length: N }, () => ({ x: 0, y: 0, r: 2, a: 1, c: rgb(SKY), late: rnd(), bend: rnd() - .5, kx: 0, ky: 0 }));
let places = [], pos = 0, active = -1, seen = true, placed = false, pointer = null, tilt = [0, 0], raf = 0, last = 0;
const seg = () => H * 1.1;
const measure = () => {
  W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
  small = W < 760; const stacked = small || matchMedia('(max-width:1100px) and (orientation:portrait)').matches; const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  const gut = Math.max(small ? 16 : 34, (W - 1180) / 2), wide = stacked ? W - gut * 2 : (W - gut * 2) * .55, high = small ? H * (H < 560 ? .37 : .46) : stacked ? H * .5 : H * .72, s = Math.min(wide, high) / 100;
  art = stacked ? { x: (W - 100 * s) / 2, y: H * (small ? .05 : .08), s } : { x: W - gut - wide / 2 - 50 * s, y: (H - 76 - 100 * s) / 2 + 13, s };
  story.style.height = H + seg() * LAST + H * .3 + 'px';
  places = scenes.map(s => s.place()); read();
  if (!placed) { placed = true; const [i, t] = where(); dots.forEach((o, k) => { const p = places[t > .5 ? i + 1 : i][k]; o.x = p.x; o.y = p.y; o.r = p.r; o.c = [...p.c]; }); }
};
const where = () => { const i = Math.min(LAST, Math.floor(pos)); return i === LAST ? [LAST, 0] : [i, clamp((pos - i - .4) / .52, 0, 1)]; };
const read = () => {
  if (!H) return;
  pos = clamp(stage.offsetTop / seg(), 0, LAST);
  const [i, t] = where(), now = t > .55 ? i + 1 : i;
  if (now !== active) {
    active = now; steps.forEach(s => s.classList.toggle('on', +s.dataset.i === now));
    rail.forEach((b, k) => { b.classList.toggle('past', k + 1 < now); b.setAttribute('aria-current', k + 1 === now ? 'step' : 'false'); });
    stage.classList.toggle('begun', now > 0);
  }
  wake();
};
function frame(t) {
  raf = 0; const dt = Math.min(50, t - last || 16); last = t;
  const calm = still.matches, [i, raw] = where(), f = calm ? Math.round(raw) : raw, j = Math.min(LAST, i + 1), A = places[i], B = places[j];
  if (!A) return;
  let moving = false;
  if (!calm) for (const k of new Set([i, j])) if (scenes[k].move && (k === i ? f < 1 : f > 0)) { moving = true; places[k].forEach(p => p.q && scenes[k].move(p, t)); }
  const want = pointer && !calm && active > 0 ? [(pointer.x - art.x) / art.s / 50 - 1, (pointer.y - art.y) / art.s / 50 - 1].map(v => clamp(v, -1.4, 1.4)) : [0, 0];
  tilt = tilt.map((v, k) => { const n = v + (want[k] - v) * .09; if (Math.abs(n - want[k]) > .004) moving = true; return n; });
  const follow = calm ? 1 : 1 - Math.pow(.000004, dt / 1000), decay = Math.pow(.02, dt / 1000), reach = small ? 40 : 74;
  g.clearRect(0, 0, W, H);
  for (let k = 0; k < N; k++) {
    const o = dots[k], a = A[k], b = B[k], u = ease(clamp(f * 1.6 - o.late * .6, 0, 1)), arc = Math.sin(u * Math.PI) * o.bend * H * .5, z = mix(a.z, b.z, u);
    let x = mix(a.x, b.x, u) + arc * .6 - tilt[0] * z * art.s * 4.500, y = mix(a.y, b.y, u) + arc - tilt[1] * z * art.s * 4.500;
    if (pointer && !calm) { const dx = x - pointer.x, dy = y - pointer.y, d = Math.hypot(dx, dy) || 1; if (d < reach) { const q = (1 - d / reach) ** 2 * 30; x += dx / d * q; y += dy / d * q; } }
    if (Math.abs(o.kx) + Math.abs(o.ky) > .3) { x += o.kx; y += o.ky; o.kx *= decay; o.ky *= decay; moving = true; }
    const r = mix(a.r, b.r, u), al = mix(a.a, b.a, u);
    if (Math.abs(x - o.x) + Math.abs(y - o.y) > .15 || Math.abs(r - o.r) > .02) moving = true;
    o.x += (x - o.x) * follow; o.y += (y - o.y) * follow; o.r += (r - o.r) * follow; o.a = al;
    for (let q = 0; q < 3; q++) { const v = mix(a.c[q], b.c[q], u); if (Math.abs(v - o.c[q]) > 1) moving = true; o.c[q] += (v - o.c[q]) * follow; }
    if (o.a < .02) continue;
    g.globalAlpha = o.a; g.fillStyle = `rgb(${o.c[0] | 0},${o.c[1] | 0},${o.c[2] | 0})`; g.beginPath(); g.arc(o.x, o.y, Math.max(.4, o.r), 0, 6.2832); g.fill();
  }
  g.globalAlpha = 1;
  if (moving) wake();
}
function wake() { if (!raf && seen) raf = requestAnimationFrame(frame); }
new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(stage);
new ResizeObserver(measure).observe(stage);
addEventListener('scroll', read, { passive: true });

/* ---------- jump to a scene ---------- */
const jump = k => scrollTo({ top: story.getBoundingClientRect().top + scrollY - 65 + k * seg() + (k ? seg() * .08 : 0), behavior: still.matches ? 'instant' : 'smooth' });
rail.forEach((b, k) => b.onclick = () => jump(k + 1));
$$('[data-jump]').forEach(b => b.onclick = e => { e.preventDefault(); jump(+b.dataset.jump); });

/* ---------- pointing parts the dots, a press scatters them ---------- */
const at = e => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.x, y: e.clientY - b.y }; };
story.addEventListener('pointermove', e => { pointer = at(e); wake(); }, { passive: true });
canvas.addEventListener('click', e => {
  if (still.matches) return; const p = at(e), far = art.s * 62;
  dots.forEach(o => { const dx = o.x - p.x, dy = o.y - p.y, d = Math.hypot(dx, dy) || 1; if (d < far) { const q = (1 - d / far) * art.s * 62 * (.5 + o.late); o.kx = dx / d * q; o.ky = dy / d * q; } });
  if (e.pointerType !== 'mouse') pointer = null; wake();
});
const away = () => { pointer = null; wake(); };
story.addEventListener('pointerleave', away); story.addEventListener('pointercancel', away); story.addEventListener('pointerup', e => e.pointerType !== 'mouse' && away());
measure();
}
}
