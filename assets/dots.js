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
/* Arabic pages run from right to left: the page turns round, the pictures themselves do not */
const rtl = document.documentElement.dir === 'rtl', say = document.documentElement.lang === 'ar'
  ? { close: 'إغلاق', next: 'التالي: ', on: 'متابعة: ', of: (n, all) => `، ${n} من ${all}` }
  : { close: 'Close', next: 'Next: ', on: 'Keep scrolling: ', of: (n, all) => `, ${n} of ${all}` };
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
  /* a cube seen from its corner is a hexagon: three faces around one core */
  cube(c) {
    shape(c, 'M50 5 89 27.500 50 50 11 27.500z', AMBER, 2); shape(c, 'M11 27.500 50 50V95L11 72.500z', SKY, 1); shape(c, 'M89 27.500 50 50V95L89 72.500z', RED, 3);
    cut(c, () => { line(c, 'M11 27.500 50 50 89 27.500M50 50V95', 5, 0); shape(c, 'M50 28 69 39V61L50 72 31 61V39z', 0); }); shape(c, 'M50 34 64 42V58L50 66 36 58V42z', WHITE, 4);
  },
  envelope(c) { shape(c, 'M5 20H95V82H5z', SKY, 3); shape(c, 'M5 20H95L50 55z', SKY, 1); cut(c, () => { line(c, 'M5 22 50 56 95 22', 3.4, 0); line(c, 'M6 81 37 48M94 81 63 48', 2.6, 0); disc(c, 50, 54, 12.5, 0); }); disc(c, 50, 54, 9.5, RED, 2); },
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
/* the small pictures of a journey. Here the second number of a part names a piece that moves by itself (see motion) */
const minis = {
  triangle(c) { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const late = x + y > 3; shape(c, `M${5 + x * 23} ${6 + y * 23}h19v19h-19z`, late ? AMBER : SKY, late ? x + y - 3 : 0); } },
  tool(c) { shape(c, 'M18 2H82V98H18z', SKY); cut(c, () => { shape(c, 'M25 10H75V32H25z', 0); for (let k = 0; k < 9; k++) shape(c, `M${25 + k % 3 * 18} ${39 + (k / 3 | 0) * 18}h14v14h-14z`, 0); }); shape(c, 'M29 14H71V28H29z', WHITE, 10); for (let k = 0; k < 9; k++) shape(c, `M${26.5 + k % 3 * 18} ${40.500 + (k / 3 | 0) * 18}h11v11h-11z`, k === 8 ? RED : AMBER, k + 1); },
  bridge(c) { line(c, 'M2 54Q20 46 27 20Q36 56 50 56T73 20Q80 46 98 54', 4.6, PALE, 1); shape(c, 'M20 12H34V92H20z', SKY); shape(c, 'M66 12H80V92H66z', RED); shape(c, 'M0 66H100V76H0z', AMBER, 2); },
  promotion(c) { shape(c, 'M4 34 34 4H94V66H34L4 36z', RED, 1); cut(c, () => { disc(c, 26, 35, 7, 0); line(c, 'M46 54 80 16', 8, 0); disc(c, 51, 22, 9, 0); disc(c, 75, 48, 9, 0); }); disc(c, 51, 22, 5.4, WHITE, 1); disc(c, 75, 48, 5.4, WHITE, 1); line(c, 'M47 53 79 17', 3.4, WHITE, 1); shape(c, 'M14 76H86V84H14zM14 90H62V98H14z', SKY); },
  screen(c) { line(c, 'M5 7H95V61H5z', 6, SKY); shape(c, 'M18 34Q50 4 82 34Q50 64 18 34z', PALE); cut(c, () => shape(c, 'M29 34Q50 16 71 34Q50 52 29 34z', 0)); disc(c, 50, 34, 8, RED, 1); [18, 50, 82].forEach((x, i) => shape(c, `M${x - 13} 78Q${x} 71 ${x + 13} 78V96Q${x} 103 ${x - 13} 96z`, i === 1 ? SKY : AMBER, i + 2)); },
  idea(c) { shape(c, 'M50 5 89 27.500 50 50 11 27.500z', AMBER, 1); shape(c, 'M11 27.500 50 50V95L11 72.500z', SKY, 2); shape(c, 'M89 27.500 50 50V95L89 72.500z', RED, 3); cut(c, () => { line(c, 'M11 27.500 50 50 89 27.500M50 50V95', 5, 0); shape(c, 'M50 28 69 39V61L50 72 31 61V39z', 0); }); shape(c, 'M50 34 64 42V58L50 66 36 58V42z', WHITE, 4); },
  globe(c) {
    c.strokeStyle = ink(SKY); c.lineWidth = 5.4; c.beginPath(); c.arc(50, 53, 43, 0, 7); c.stroke(); line(c, 'M50 10C24 32 24 74 50 96M50 10C76 32 76 74 50 96M9 53H91', 4, SKY);
    [[27, 44, RED], [73, 40, AMBER], [55, 84, WHITE]].forEach(([x, y, k], i) => { cut(c, () => disc(c, x, y - 11, 16, 0)); shape(c, `M${x} ${y + 7}C${x - 4} ${y - 2} ${x - 12} ${y - 5} ${x - 12} ${y - 13}A12 12 0 0 1 ${x + 12} ${y - 13}C${x + 12} ${y - 5} ${x + 4} ${y - 2} ${x} ${y + 7}z`, k, i + 1); });
  },
  scales(c) { shape(c, 'M46 14H54V88H46z', PALE); shape(c, 'M28 88H72V96H28z', PALE); line(c, 'M12 22H88', 6, SKY, 1); disc(c, 50, 12, 6, RED); line(c, 'M14 26 4 56M14 26 24 56', 2.6, SKY, 2); line(c, 'M86 26 76 56M86 26 96 56', 2.6, SKY, 3); shape(c, 'M0 57H29Q27 73 14.500 73T0 57z', AMBER, 2); shape(c, 'M71 57H100Q98 73 85.500 73T71 57z', RED, 3); },
  price(c) { shape(c, 'M1 50 33 14H99V86H33z', RED, 1); cut(c, () => { disc(c, 25, 50, 8, 0); disc(c, 65, 50, 27, 0); }); disc(c, 65, 50, 21, AMBER, 3); cut(c, () => disc(c, 65, 50, 11, 0)); disc(c, 65, 50, 6, WHITE, 2); },
  cells(c) { [[50, 50]].concat([0, 1, 2, 3, 4, 5].map(k => [50 + 31.5 * Math.cos((k * 60 - 90) * Math.PI / 180), 50 + 31.5 * Math.sin((k * 60 - 90) * Math.PI / 180)])).forEach(([x, y], i) => shape(c, 'M' + [0, 1, 2, 3, 4, 5].map(q => `${x + 15.5 * Math.cos(q * Math.PI / 3)} ${y + 15.5 * Math.sin(q * Math.PI / 3)}`).join('L') + 'z', [WHITE, SKY, AMBER, SKY, RED, SKY, AMBER][i], i + 1)); },
  summit(c) { shape(c, 'M2 96 36 40 52 64 62 50 98 96z', SKY); cut(c, () => line(c, 'M14 96 38 72 50 82 62 62', 7, 0)); line(c, 'M14 96 38 72 50 82 62 62', 4, WHITE, 1); line(c, 'M62 50V6', 4.6, PALE); shape(c, 'M65 5H95L86 15 95 25H65z', RED, 2); },
  lens(c) { for (const [x, y, k] of [[26, 26, AMBER], [58, 20, SKY], [84, 44, AMBER], [20, 62, SKY], [52, 56, AMBER], [30, 92, SKY], [84, 84, SKY]]) disc(c, x, y, 7.5, k, 0); cut(c, () => { disc(c, 48, 42, 30, 0); line(c, 'M68 63 90 87', 15, 0); }); c.strokeStyle = ink(PALE, 1); c.lineWidth = 7; c.beginPath(); c.arc(48, 42, 25, 0, 7); c.stroke(); line(c, 'M68 63 90 87', 9, RED, 1); disc(c, 48, 42, 11, AMBER, 2); },
  papers(c) { shape(c, 'M6 4H70V84L59 94 48 84 38 94 28 84 17 94 6 84z', PALE); shape(c, 'M16 16H60V25H16zM16 35H46V44H16z', SKY, 2); cut(c, () => line(c, 'M40 66 58 84 94 42', 26, 0)); line(c, 'M40 66 58 84 94 42', 13, RED, 1); },
  target(c) { c.lineWidth = 7; for (const [r, k, p] of [[42, SKY, 1], [26, PALE, 2]]) { c.strokeStyle = ink(k, p); c.beginPath(); c.arc(46, 54, r, 0, 7); c.stroke(); } disc(c, 46, 54, 11, RED, 3); cut(c, () => line(c, 'M50 50 88 12', 13, 0)); line(c, 'M50 50 88 12', 5, AMBER, 4); shape(c, 'M78 22 80 7 94 0 93 9 100 8 92 21z', AMBER, 4); },
  bell(c) { disc(c, 50, 10, 6, PALE, 1); shape(c, 'M50 12C28 12 24 30 24 48C24 64 18 68 12 76H88C82 68 76 64 76 48C76 30 72 12 50 12z', AMBER, 1); disc(c, 50, 87, 8, RED, 2); line(c, 'M10 20Q2 34 6 50', 4.4, SKY, 3); line(c, 'M90 20Q98 34 94 50', 4.4, SKY, 3); },
  sliders(c) { [18, 50, 82].forEach((x, i) => { line(c, `M${x} 6V94`, 5, SKY); cut(c, () => shape(c, `M${x - 14} ${[58, 22, 42][i]}h28v22h-28z`, 0)); shape(c, `M${x - 12} ${[60, 24, 44][i]}h24v18h-24z`, [AMBER, RED, WHITE][i], i + 1); }); },
  shield(c) { shape(c, 'M50 3 91 17V48C91 73 72 89 50 97C28 89 9 73 9 48V17z', SKY); cut(c, () => shape(c, 'M50 16 79 26V48C79 66 66 78 50 84C34 78 21 66 21 48V26z', 0)); shape(c, 'M50 28 68 38V60L50 70 32 60V38z', AMBER, 1); },
  sprout(c) { line(c, 'M50 88V46', 6, PALE); shape(c, 'M48 64C22 66 10 47 10 28C36 27 48 43 48 64z', SKY, 1); shape(c, 'M52 50C52 25 68 9 92 8C94 34 78 50 52 50z', RED, 2); shape(c, 'M18 88H82V97H18z', AMBER); },
  wrench(c) { shape(c, 'M' + [0, 1, 2, 3, 4, 5].map(q => `${30 + 17 * Math.cos(q * Math.PI / 3)} ${30 + 17 * Math.sin(q * Math.PI / 3)}`).join('L') + 'z', RED, 1); cut(c, () => disc(c, 30, 30, 6, 0)); c.save(); c.translate(30, 30); c.rotate(-Math.PI / 4); c.strokeStyle = ink(PALE, 1); c.lineWidth = 11; c.beginPath(); c.arc(0, 0, 25.5, -.72, 3.86); c.stroke(); shape(c, 'M-8 27H8V84H-8z', PALE, 1); disc(c, 0, 84, 8, PALE, 1); c.restore(); },
  talk(c) { shape(c, 'M2 6H66V48H34L18 63V48H2z', SKY, 1); shape(c, 'M38 54H98V91H84V101L68 91H38z', AMBER, 2); [17, 34, 51].forEach((x, i) => disc(c, x, 27, 5.4, WHITE, i + 3)); },
  truck(c) { shape(c, 'M4 22H60V70H4z', AMBER, 1); shape(c, 'M64 36H82L96 52V70H64z', RED, 1); cut(c, () => { shape(c, 'M70 42H80L88 52H70z', 0); for (const x of [22, 78]) disc(c, x, 74, 14, 0); }); for (const x of [22, 78]) disc(c, x, 74, 10, PALE, 2); shape(c, 'M0 90H100V95H0z', SKY, 3); },
  coins(c) { [[4, 3], [36, 5], [68, 4]].forEach(([x, n], i) => { for (let k = 0; k < n; k++) shape(c, `M${x} ${85 - k * 17}h28v11h-28z`, k === n - 1 ? RED : i % 2 ? AMBER : SKY, i + 1); }); },
  lock(c) { line(c, 'M28 46V28A22 22 0 0 1 72 28V46', 9, PALE, 1); shape(c, 'M12 46H88V97H12z', SKY); cut(c, () => { disc(c, 50, 66, 13, 0); shape(c, 'M44 70H56V90H44z', 0); }); disc(c, 50, 66, 8.5, AMBER, 2); shape(c, 'M46.500 70H53.500V86H46.500z', AMBER, 2); },
  layers(c) { [[74, SKY, 1], [52, PALE, 2], [30, AMBER, 3]].forEach(([y, k, p]) => { cut(c, () => shape(c, `M50 ${y - 30} 98 ${y - 4} 50 ${y + 22} 2 ${y - 4}z`, 0)); shape(c, `M50 ${y - 24} 92 ${y - 3} 50 ${y + 18} 8 ${y - 3}z`, k, p); }); cut(c, () => disc(c, 50, 27, 10, 0)); disc(c, 50, 27, 7, RED, 3); },
  leak(c) { shape(c, 'M6 10H62V78H6z', SKY); shape(c, 'M2 4H66V15H2zM2 73H66V84H2zM6 39H62V48H6z', PALE); shape(c, 'M62 54H88V65H62z', PALE); [[80, 74]].forEach(([x, y]) => shape(c, `M${x} ${y - 5}C${x + 3} ${y + 3} ${x + 11} ${y + 6} ${x + 11} ${y + 13}A11 11 0 0 1 ${x - 11} ${y + 13}C${x - 11} ${y + 6} ${x - 3} ${y + 3} ${x} ${y - 5}z`, RED, 1)); },
  hub(c) { const at = [[16, 18], [84, 18], [16, 82], [84, 82]]; at.forEach(([x, y], i) => line(c, `M50 50 ${x} ${y}`, 5, PALE, 5)); cut(c, () => { disc(c, 50, 50, 21, 0); at.forEach(([x, y]) => disc(c, x, y, 18, 0)); }); disc(c, 50, 50, 17, RED, 6); at.forEach(([x, y], i) => disc(c, x, y, 14, [SKY, AMBER, AMBER, SKY][i], i + 1)); },
  deals(c) { shape(c, 'M0 10H60V56H30L15 72V56H0z', SKY, 1); cut(c, () => shape(c, 'M34 38H100V104H34z', 0)); shape(c, 'M40 44H100V86H88V100L73 86H40z', AMBER, 2); line(c, 'M52 65 65 76 88 53', 9, WHITE, 4); },
  folio(c) { line(c, 'M36 26V12H64V26', 6, PALE); shape(c, 'M4 26H96V94H4z', SKY); cut(c, () => { shape(c, 'M12 34H88V86H12z', 0); }); [[17, 24, RED], [41, 40, AMBER], [65, 32, WHITE]].forEach(([x, h, k], i) => shape(c, `M${x} ${82 - h}h18v${h}h-18z`, k, i + 1)); },
  strait(c) { shape(c, 'M0 0H34L22 14 30 26 14 38 0 34z', AMBER); shape(c, 'M100 0H72L80 16 70 28 88 40 100 34z', AMBER); shape(c, 'M10 62H90L78 80H22z', RED, 1); shape(c, 'M22 46H36V58H22zM40 46H54V58H40z', SKY, 1); shape(c, 'M62 34H76V58H62z', WHITE, 1); line(c, 'M0 90Q12.500 82 25 90T50 90T75 90T100 90', 5, SKY, 2); },
  plane(c) { c.save(); c.translate(50, 38); c.rotate(.2); shape(c, 'M-46 -26H-34L-22 -7H12Q40 -7 46 3Q42 10 24 10H-30Q-40 8 -46 -26z', PALE, 1); shape(c, 'M-10 2H8L-14 32H-26z', RED, 1); shape(c, 'M-6 -10H8L-4 -28H-14z', RED, 1); c.restore(); for (let k = 0; k < 5; k++) shape(c, `M${2 + k * 20} 86h13v9h-13z`, AMBER, k + 2); },
  contract(c) { shape(c, 'M0 4H48V96H0z', PALE); shape(c, 'M9 16H39V25H9zM9 36H39V45H9zM9 56H28V65H9z', SKY, 3); shape(c, 'M77 24 100 32V54C100 70 90 80 77 86C64 80 54 70 54 54V32z', RED, 1); shape(c, 'M77 40 88 46V58L77 65 66 58V46z', AMBER, 2); },
  flow(c) { line(c, 'M26 17H74V50H26V83H78', 5, PALE, 4); cut(c, () => { shape(c, 'M4 1H48V33H4z', 0); shape(c, 'M52 34H96V66H52z', 0); shape(c, 'M4 67H48V99H4z', 0); }); shape(c, 'M8 5H44V29H8z', SKY, 1); shape(c, 'M56 38H92V62H56z', AMBER, 2); shape(c, 'M8 71H44V95H8z', SKY, 3); disc(c, 84, 83, 9, RED, 5); },
  engine(c) { for (let k = 0; k < 8; k++) { c.save(); c.translate(50, 50); c.rotate(k * Math.PI / 4); shape(c, 'M-8 -49H8V-32H-8z', SKY, 1); c.restore(); } disc(c, 50, 50, 38, SKY, 1); cut(c, () => disc(c, 50, 50, 28, 0)); shape(c, 'M35 30H65V70H35z', WHITE, 2); cut(c, () => shape(c, 'M40 38H60V43H40zM40 49H60V54H40z', 0)); shape(c, 'M40 59H52V65H40z', RED, 3); },
  paths(c) { [16, 50, 84].forEach((y, i) => line(c, `M14 50C44 50 44 ${y} 80 ${y}`, 4.6, PALE, i + 1)); cut(c, () => disc(c, 12, 50, 14, 0)); disc(c, 12, 50, 11, SKY); [16, 50, 84].forEach((y, i) => { cut(c, () => disc(c, 86, y, 16, 0)); disc(c, 86, y, 12, [AMBER, RED, SKY][i], i + 1); }); },
  /* three tiers of one whole */
  tiers(c) { shape(c, 'M50 3 64 29H36z', RED, 3); shape(c, 'M33 36H67L81 62H19z', AMBER, 2); shape(c, 'M16 69H84L98 96H2z', SKY, 1); },
  bottles(c) { const one = (x, w, top, k, p) => { const m = x + w / 2; shape(c, `M${m - 5.5} ${top}h11v8h-11z`, WHITE, p); shape(c, `M${m - 5.5} ${top + 11}h11L${x + w} ${top + 24}V88H${x}V${top + 24}z`, k, p); cut(c, () => shape(c, `M${x + 5} ${top + 36}H${x + w - 5}V${top + 42}H${x + 5}z`, 0)); }; one(4, 26, 34, SKY, 1); one(37, 26, 8, RED, 2); one(70, 26, 22, AMBER, 3); shape(c, 'M0 93H100V98H0z', PALE); }
};
const turn = (u, v, x, y, a) => [(u - x) * Math.cos(a) - (v - y) * Math.sin(a) + x - u, (u - x) * Math.sin(a) + (v - y) * Math.cos(a) + y - v], beat = (t, at, w = .5) => Math.max(0, Math.sin((t - at) * 3.1416 / w)) * (((t - at) % 1000 + 1000) % 1000 < w ? 1 : 0);
/* how each piece moves: across, down and strength, in the picture's own square of 100, t in seconds */
const motion = {
  triangle: (k, u, v, t) => [0, 0, k ? .3 + .7 * clamp(Math.sin(t * 1.5 - k * .9) + .5, 0, 1) : 1],
  tool: (k, u, v, t) => { const now = Math.floor(t * 2.4) * 4 % 9 + 1; return k === 10 ? [0, 0, .7 + .3 * Math.sin(t * 5)] : k === now ? [0, 2.4 * beat(t * 2.4 % 1, 0, 1), 1] : [0, 0, k ? .62 : 1]; },
  bridge: (k, u, v, t) => k === 2 ? [0, 0, .4 + .6 * clamp(Math.sin(u * .2 - t * 4) * 2, 0, 1)] : k ? [0, Math.sin(u * .12 + t * 1.6) * 1.2, 1] : [0, 0, 1],
  promotion: (k, u, v, t) => k ? [...turn(u, v, 26, 35, Math.sin(t * 1.5) * .1), 1] : [0, 0, .4 + .6 * clamp(Math.sin(u * .1 - t * 2.4) * 1.5 + .5, 0, 1)],
  screen: (k, u, v, t) => k === 1 ? [Math.sin(t * 1.1) * 9, 0, 1] : k ? [0, -3 * clamp(Math.sin(t * 2.2 - k * 1.1), 0, 1), 1] : [0, 0, 1],
  idea: (k, u, v, t) => { const o = 3.5 + 3.5 * Math.sin(t * 1.2); return [[0, 0], [0, -o], [-o * .87, o * .5], [o * .87, o * .5], [0, 0]][k].concat(1); },
  globe: (k, u, v, t) => k ? [0, -7 * clamp(Math.sin(t * 2 - k * 1.6), 0, 1), 1] : [0, 0, .55 + .45 * Math.sin(u * .09 - t * 1.4)],
  scales: (k, u, v, t) => { const a = Math.sin(t * 1.1) * .13; return k === 1 ? [...turn(u, v, 50, 22, a), 1] : k ? [0, (k === 2 ? -1 : 1) * Math.sin(a) * 37, 1] : [0, 0, 1]; },
  price: (k, u, v, t) => k > 1 ? [0, 0, .4 + .6 * clamp(Math.sin(t * 1.5 - k * 1.1) * 2 + .4, 0, 1)] : [...turn(u, v, 50, 25, Math.sin(t * 1.3) * .05), 1],
  cells: (k, u, v, t) => { const o = k > 1 ? 2.5 + 2.5 * Math.sin(t * 1.3 - k * 1.047) : 0, a = ((k - 2) * 60 - 90) * Math.PI / 180; return [Math.cos(a) * o, Math.sin(a) * o, 1]; },
  summit: (k, u, v, t) => k === 2 ? [0, Math.sin(u * .16 - t * 4) * 1.6 * (u - 64) / 30, 1] : k ? [0, 0, .35 + .65 * clamp(Math.sin(u * .12 - t * 2.4) * 2, 0, 1)] : [0, 0, 1],
  lens: (k, u, v, t) => k === 1 ? [Math.sin(t * 1.1) * 4, Math.cos(t * 1.1) * 3, 1] : k === 2 ? [0, 0, .5 + .5 * Math.sin(t * 2.4)] : [0, 0, .6 + .3 * Math.sin(t * 1.4 + u)],
  papers: (k, u, v, t) => k === 1 ? [0, 0, .15 + .85 * clamp((t * .5 % 1) * 220 - (u - 34) * 2, 0, 1)] : k ? [0, 0, .45 + .55 * Math.sin(t * 2)] : [0, 0, 1],
  target: (k, u, v, t) => { const o = 5 * clamp(Math.sin(t * 1.6) + .3, 0, 1); return k === 4 ? [o, -o, 1] : [0, 0, .55 + .45 * clamp(Math.sin(t * 1.6 + k * .8) * 1.6, 0, 1)]; },
  bell: (k, u, v, t) => { const a = Math.sin(t * 3.4) * .13; return k === 3 ? [0, 0, .3 + .7 * clamp(Math.sin(t * 6.8) * 2, 0, 1)] : [...turn(u, v, 50, 10, k === 2 ? a * 1.7 : a), 1]; },
  sliders: (k, u, v, t) => k ? [0, Math.sin(t * 1.2 + k * 2.1) * 6, 1] : [0, 0, .8],
  shield: (k, u, v, t) => k ? [0, -1.6 * Math.sin(t * 1.8), .75 + .25 * Math.sin(t * 1.8)] : [0, 0, .45 + .55 * clamp(Math.sin((u + v) * .07 - t * 2.2) * 2 + .6, 0, 1)],
  sprout: (k, u, v, t) => k ? [...turn(u, v, 50, k === 1 ? 64 : 50, Math.sin(t * 1.5 + k) * .1), 1] : [0, 0, 1],
  wrench: (k, u, v, t) => [...turn(u, v, 30, 30, Math.sin(t * 1.4) * .16), 1],
  talk: (k, u, v, t) => k > 2 ? [0, -3 * clamp(Math.sin(t * 4 - k * .9), 0, 1), 1] : [0, (k === 1 ? -1 : 1) * Math.sin(t * 1.4) * 1.8, 1],
  truck: (k, u, v, t) => k === 3 ? [0, 0, .25 + .75 * clamp(Math.sin(u * .3 + t * 6) * 2, 0, 1)] : [0, k === 1 ? Math.sin(t * 7) * .7 : 0, 1],
  coins: (k, u, v, t) => v < 85 - ([3, 5, 4][k - 1] - 1) * 17 + 13 ? [0, -7 * clamp(Math.sin(t * 2 - k * 1.05), 0, 1), 1] : [0, 0, 1],
  lock: (k, u, v, t) => k === 1 ? [0, -5 * clamp(Math.sin(t * 1.4) * 1.6, 0, 1), 1] : k ? [0, 0, .5 + .5 * Math.sin(t * 2.8)] : [0, 0, 1],
  layers: (k, u, v, t) => [0, -4.5 * (k - 1) * clamp(Math.sin(t * 1.3) * .8 + .2, 0, 1), 1],
  leak: (k, u, v, t) => { if (!k) return [0, 0, 1]; const f = t * .6 % 1; return [0, -7 + f * f * 17, (1 - f * f) * clamp(f * 7, 0, 1)]; },
  hub: (k, u, v, t) => k === 5 ? [0, 0, .25 + .75 * clamp(Math.sin(Math.hypot(u - 50, v - 50) * .2 - t * 4) * 2, 0, 1)] : k === 6 ? [0, 0, .75 + .25 * Math.sin(t * 4)] : [0, 0, .5 + .5 * clamp(Math.sin(t * 1.8 - k * 1.57) * 2, 0, 1)],
  deals: (k, u, v, t) => k > 2 ? [0, Math.sin(t * 1.5) * 2, .2 + .8 * clamp((t * .5 % 1) * 160 - (u - 50) * 2, 0, 1)] : [0, (k === 1 ? -1 : 1) * Math.sin(t * 1.5) * 2, 1],
  folio: (k, u, v, t) => k ? [0, -5 * clamp(Math.sin(t * 1.7 - k * 1.05), 0, 1), 1] : [0, 0, 1],
  strait: (k, u, v, t) => k === 1 ? [Math.sin(t * .8) * 7, Math.sin(t * 1.9) * 1.2, 1] : k ? [0, Math.sin(u * .25 - t * 3) * 1.6, 1] : [0, 0, .45 + .4 * clamp(Math.sin(t * 2.4) * 2, 0, 1)],
  plane: (k, u, v, t) => k === 1 ? [Math.sin(t * .9) * 3, 5 * Math.sin(t * .9) - 1, 1] : [0, 0, .3 + .7 * clamp(Math.sin(t * 4 - k * 1.1) * 2, 0, 1)],
  contract: (k, u, v, t) => k === 2 ? [0, 0, .5 + .5 * Math.sin(t * 2.4)] : k ? [0, -2 * Math.sin(t * 1.6), 1] : [0, 0, .5 + .5 * clamp(Math.sin(v * .09 - t * 2) * 2 + .6, 0, 1)],
  flow: (k, u, v, t) => { const now = t * .8 % 4; return k === 4 ? [0, 0, .45 + .55 * clamp(Math.sin((u + v) * .16 - t * 4) * 2, 0, 1)] : [0, 0, .55 + .45 * clamp(1.4 - Math.abs(now - [0, 0, 1, 2, 0, 3][k]) * 1.2, 0, 1)]; },
  engine: (k, u, v, t) => k === 1 ? [...turn(u, v, 50, 50, t * .35), 1] : [0, k === 3 ? Math.sin(t * 2.2) * 1.2 : 0, 1],
  paths: (k, u, v, t) => k ? [0, 0, .38 + .62 * clamp(Math.sin(t * 1.3 - k * 2.094) * 2.4, 0, 1)] : [0, 0, 1],
  tiers: (k, u, v, t) => [0, -4 * clamp(Math.sin(t * 1.7 - k * 1.05), 0, 1), 1],
  bottles: (k, u, v, t) => k ? [0, -6 * clamp(Math.sin(t * 1.9 - k * 1.05), 0, 1), 1] : [0, 0, 1]
};
const journeys = { insurance: ['triangle', 'tool', 'bridge'], retail: ['promotion', 'screen', 'idea'], aramco: ['globe', 'layers', 'leak', 'hub'], valvoline: ['deals', 'folio', 'strait', 'plane', 'contract'], josloc: ['bottles', 'tiers', 'flow', 'engine', 'paths'], services: ['screen', 'price', 'cells', 'summit'], visible: ['lens', 'papers', 'target', 'bell'], optimise: ['sliders', 'shield', 'sprout', 'wrench'], synergy: ['talk', 'truck', 'coins', 'lock'] };
/* pictures drawn dot by dot: rows of dots along a six-sided line */
const six = (cx, cy, R, count, key, part, out) => { for (let i = 0; i < count; i++) { const u = i / count * 6, k = Math.floor(u), t = u - k, a = k * Math.PI / 3 - Math.PI / 2, b = a + Math.PI / 3; out.push([cx + mix(Math.cos(a), Math.cos(b), t) * R, cy + mix(Math.sin(a), Math.sin(b), t) * R, key, part]); } };
const made = {
  /* seven hexagons that make one: six at the corners, one in the middle, and arrows that say which way to go */
  comb() {
    const pts = [], R = 14.5, D = 32.4, at = k => [50 + Math.cos((k * 60 - 90) * Math.PI / 180) * D, 50 + Math.sin((k * 60 - 90) * Math.PI / 180) * D];
    [[50, 50], ...[0, 1, 2, 3, 4, 5].map(at)].forEach(([x, y], i) => { six(x, y, R, 48, i ? SKY : RED, i + 1, pts); six(x, y, R - 1.8, 42, i ? SKY : RED, i + 1, pts); });
    for (let k = 0; k < 6; k++) { const [x0, y0] = at(k), [x1, y1] = at(k + 1), a = Math.atan2(y1 - y0, x1 - x0), x = (x0 + x1) / 2, y = (y0 + y1) / 2; for (let n = -2; n <= 2; n++) { const u = 1.4 - Math.abs(n) * 1.3, v = n * 1.45; pts.push([x + Math.cos(a) * u - Math.sin(a) * v, y + Math.sin(a) * u + Math.cos(a) * v, AMBER, 0]); } }
    return { pts, s: 1.8 };
  },
  /* six stops on the way up, joined by a row of dots */
  path() {
    const pts = [], stops = [[13, 89, SKY], [38, 81, AMBER], [26, 55, PALE], [54, 47, SKY], [46, 24, WHITE], [82, 11, RED]];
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
      seeds.forEach((q, i) => { const p = { x: art.x + q[0] * 100 * art.s, y: art.y, r: s * art.s * (more.r || .3), c: pal[more.c], a: 1, k: more.k, z: 0, q, i }; more.move(p, 0, art); out.push(p); });
      return tidy(out);
    }
  };
};
/* a journey: small pictures side by side, each moving in its own way, on a road that runs from the first to the last */
const journey = (N, names) => {
  const ROAD = 132, each = Math.floor((N - ROAD) / names.length), r = seeded(5), sets = names.map(n => { const { pts, s } = sample(minis[n], each); while (pts.length > each) pts.splice(Math.floor(r() * pts.length), 1); while (pts.length < each) pts.push([...pts[Math.floor(r() * pts.length)].slice(0, 4), 1]); return { n, pts, s }; }), road = N - each * names.length;
  return {
    place(art, pal) {
      const { left, cell, y, size, line } = art.strip(names.length), k = size / 100, out = [];
      sets.forEach(({ n, pts, s }, i) => pts.forEach(([u, v, c, piece, spare]) => { const x = left + cell * ((rtl ? names.length - 1 - i : i) + .5) + (u - 50) * k, Y = y + v * k; out.push({ x, y: Y, r: s * k * .41, c: pal[c], a: spare ? 0 : 1, k: i + 1, z: .3, own: [n, piece, u, v, x, Y, k, spare] }); }));
      for (let i = 0; i < road; i++) out.push({ x: left + ((rtl ? road - 1 - i : i) + .5) / road * cell * names.length, y: line, r: Math.max(1, size * .011), c: pal[SKY], a: .4, k: 0, z: 0, q: [i / road] });
      return tidy(out);
    },
    move(p, t) {
      if (p.q) { p.a = .25 + .75 * (((p.q[0] - t * .00016) % .34 + .34) % .34 / .34) ** 5; return; }
      const [n, piece, u, v, x, y, k, spare] = p.own, [dx, dy, a] = motion[n](piece, u, v, t / 1000); p.x = x + dx * k; p.y = y + dy * k; p.a = spare ? 0 : a;
    }
  };
};
const put = (art, p, u, v) => { p.x = art.x + u * art.s; p.y = art.y + v * art.s; };

/* ---------- the surroundings: a floor of dots that runs to the horizon and takes another shape for every scene, and loose bubbles in the air ----------
   x runs from -1 to 1 across the page, z from 0 (far) to 1 (near), d is the distance to the picture, t is in seconds. The answer is height, colour and strength. */
const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); }, ring = (d, at, w) => Math.exp(-(((d - at) / w) ** 2));
const floors = {
  opening: () => [0, DEEP, 0],
  umbrella: (x, z, d, t) => { let h = 0; for (let i = 0; i < 7; i++) { const u = (t * .32 + i / 7) % 1, n = Math.floor(t * .32 + i / 7); h += ring(Math.hypot(x - hash(i, n) * 2 + 1, (z - hash(n, i)) * .7), u * .45, .045) * (1 - u); } return [h * .5, h > .3 ? PALE : SKY, .5 + h]; },
  trolley: (x, z, d, t) => { const lane = Math.floor(z * 4.99), h = Math.max(0, Math.sin(x * 9 + t * 1.6 + lane * 1.7)) ** 6; return [h * .4, h > .5 ? [AMBER, WHITE, RED, SKY, PALE][lane] : DEEP, .55 + h * .5]; },
  drop: (x, z, d, t) => { const h = Math.sin(x * 5 + t * .8) * .5 + Math.sin(z * 7 - t * .9 + x * 2) * .5; return [h * .38, h > .62 ? AMBER : SKY, .6 + h * .35]; },
  knight: (x, z) => { const on = (Math.floor(x * 6 + 20) + Math.floor(z * 3.99)) % 2; return [on * .06, on ? PALE : DEEP, on ? .9 : .35]; },
  mark: (x, z, d, t) => { const a = Math.floor(x * 9), b = Math.floor(z * 2.99), k = hash(a, b); return k < .45 ? [0, DEEP, .5] : [k * (1.05 + Math.sin(t * .7 + k * 40) * .22), [WHITE, RED, AMBER, SKY][Math.floor(k * 97) % 4], .85]; },
  cube: (x, z, d, t) => { const a = Math.floor(x * 7 + (Math.floor(z * 3.99) % 2) * .5), b = Math.floor(z * 3.99), h = (Math.sin(t * .8 + a * .9 + b * 1.3) + 1) * .3; return [h, h > .5 ? WHITE : [SKY, AMBER, RED][((a + b) % 3 + 3) % 3], .5 + h * .7]; },
  insurance: (x, z, d, t) => { const u = (x - t * .16 + z * .3 + 99) % .67, on = u < .16; return [on ? .14 : 0, on ? PALE : DEEP, on ? .9 : .4]; },
  retail: (x, z, d, t) => { const lane = Math.floor(z * 4.99), u = (x - t * .16 + lane * .13 + 99) % .67, on = u < .16; return [on ? .2 : 0, on ? [AMBER, WHITE, RED, SKY, PALE][lane] : DEEP, on ? .9 : .4]; },
  aramco: (x, z, d, t) => { const h = Math.sin(x * 5 - t * .9) * .5 + Math.sin(z * 6 + x * 2) * .5; return [h * .24, h > .55 ? AMBER : SKY, .5 + h * .3]; },
  valvoline: (x, z, d, t) => { const h = Math.sin(z * 9 - t * 1.3 + Math.sin(x * 3)); return [h * .15, h > .8 ? WHITE : SKY, .5 + h * .3]; },
  josloc: (x, z, d, t) => { const lane = Math.floor(x * 5 + 20), u = (z + t * .2 + lane * .23) % 1, on = u < .3; return [on ? .16 : 0, on ? [AMBER, SKY, RED][lane % 3] : DEEP, on ? .85 : .4]; },
  visible: (x, z, d, t) => { const a = Math.sin(t * .5) * .8, on = Math.exp(-(((x - a * (1 - z * .5)) / .28) ** 2)); return [on * .16, on > .5 ? WHITE : SKY, .35 + on * .6]; },
  optimise: (x, z, d, t) => { const a = Math.floor(x * 7), h = (Math.sin(t * .8 + a * 1.9) + 1) * .22; return [h, [SKY, AMBER, PALE][(a % 3 + 3) % 3], .45 + h]; },
  synergy: (x, z, d, t) => { const h = Math.sin(d * 10 - t * 1.4); return [h * .16, h > .5 ? AMBER : SKY, .55 + h * .3]; },
  services: (x, z, d, t) => { const h = Math.sin(x * 4 - t * .8) * Math.cos(z * 5 + t * .5); return [h * .2, h > .5 ? AMBER : h < -.5 ? RED : SKY, .5 + h * .25]; },
  comb: (x, z, d, t) => { const a = (x - Math.abs(z - .5) * -.5 - t * .22 + 90) % .5, on = a < .13; return [(x + 1) * .22 + (on ? .1 : 0), on ? RED : SKY, on ? .95 : .4]; },
  envelope: (x, z, d, t) => { const h = ring(d, (t * .3) % 2, .09); return [h * .5 + Math.sin(x * 4 + t * .4) * .08, h > .4 ? RED : DEEP, .55 + h * .5]; },
  rings: (x, z, d, t) => [Math.sin(d * 15 - t * 1.1) * .22, [RED, PALE, SKY, DEEP][Math.min(3, Math.floor(d * 2.4))], .75],
  compass: (x, z) => { const h = (1 - Math.abs(Math.sin(x * 4.2 + z * 1.4 + 1))) ** 1.5 * (1.15 - z) + (1 - Math.abs(Math.sin(x * 9 + 2))) * .22 * (1 - z); return [h, h > .85 ? RED : h > .45 ? PALE : SKY, .7]; },
  shield: (x, z, d, t) => { const k = clamp((d - .28) * 2.4, 0, 1), h = Math.sin(x * 8 + t * 2) * Math.cos(z * 5 - t * 1.4) * k; return [h * .75, h > .55 ? PALE : k ? SKY : AMBER, .6 + Math.abs(h) * .4]; },
  sprout: (x, z, d, t) => { const h = Math.sin(x * 3 + 1) * .3 + Math.sin(x * 6 + z * 3) * .14, up = hash(Math.floor(x * 24), Math.floor(z * 9)) > .9; return [h + (up ? .34 + Math.sin(t + x * 9) * .05 : 0), up ? RED : SKY, up ? 1 : .6]; },
  path: (x, z) => { const k = Math.floor((x + 1) * 2.499); return [k * .3, [SKY, AMBER, PALE, SKY, RED][k] ?? SKY, .65]; },
  briefcase: (x, z, d, t) => { const a = Math.floor(x * 16), b = Math.floor(z * 3.99), h = (Math.sin(t * .9 + hash(a, b) * 60) + 1) * .3; return [h, h > .5 ? AMBER : h > .3 ? PALE : SKY, .5 + h]; },
  pencil: (x, z, d, t) => { const row = Math.floor(z * 12.99), on = row % 3 === 1, to = (t * .22 + row * .27) % 1.6 * 2 - 1; return [on && x < to ? Math.sin(x * 34 + row) * .16 : 0, on && Math.abs(x - to) < .04 ? RED : on ? SKY : PALE, on ? x < to ? 1 : .22 : .22]; }
};
/* the things that float around a picture, each one line in a square of 24, drawn with bubbles */
const things = {
  drop: 'M12 2C15 8 19 11 19 16A7 7 0 0 1 5 16C5 11 9 8 12 2Z', cloud: 'M6 19A4.5 4.5 0 0 1 6 10A6 6 0 0 1 17 8A5.500 5.500 0 0 1 18 19Z', policy: 'M5 2H15L20 7V22H5ZM9 11H16M9 16H16', car: 'M2 17V12L5 11L8 6H16L19 11L22 12V17ZM5 19A2 2 0 0 0 9 19M15 19A2 2 0 0 0 19 19',
  tag: 'M2 4H13L22 12L13 20H2ZM5.500 12A1.500 1.500 0 1 0 8.500 12A1.500 1.500 0 1 0 5.500 12', box: 'M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22', bag: 'M4 8H20L21.500 22H2.500ZM8 8A4 5 0 0 1 16 8', percent: 'M19 3L5 21M4 6A3 3 0 1 0 10 6A3 3 0 1 0 4 6M14 18A3 3 0 1 0 20 18A3 3 0 1 0 14 18',
  barrel: 'M5 3H19V21H5ZM5 9H19M5 15H19', globe: 'M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M2 12H22M12 2A5 10 0 0 0 12 22A5 10 0 0 0 12 2', pawn: 'M12 2A4 4 0 0 1 14.500 9L16 18H19V22H5V18H8L9.500 9A4 4 0 0 1 12 2Z', rook: 'M4 3H8V6H10V3H14V6H16V3H20V9H17L18 18H20V22H4V18H6L7 9H4Z',
  bars: 'M3 21V13H7V21ZM10 21V4H14V21ZM17 21V9H21V21Z', hexagon: 'M12 2L20.700 7V17L12 22L3.300 17V7Z', onward: 'M3 4L11 12L3 20M12 4L20 12L12 20', letter: 'M2 5H22V19H2ZM2 5L12 13L22 5', plane: 'M2 12L22 3L15 21L11 14ZM11 14L22 3', speech: 'M3 4H21V16H11L6 21V16H3Z',
  tower: 'M5 22V3H19V22ZM9 8H15M9 13H15M9 18H15', coin: 'M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M8 12A4 4 0 1 0 16 12A4 4 0 1 0 8 12', flag: 'M5 22V3H20L15 8L20 13H5', up: 'M12 22V3M5 10L12 3L19 10', bolt: 'M14 2L5 13H11L9 22L19 9H13Z', waves: 'M1 8Q4 3 7 8T13 8T19 8T23 7M1 17Q4 12 7 17T13 17T19 17T23 16',
  leaf: 'M4 20C3 9 10 3 21 3C21 14 15 21 4 20ZM4 20L14 10', code: 'M8 5L1 12L8 19M16 5L23 12L16 19', store: 'M4 6A8 3 0 0 1 20 6A8 3 0 0 1 4 6V18A8 3 0 0 0 20 18V6M4 12A8 3 0 0 0 20 12', table: 'M2 4H22V20H2ZM2 10H22M9 4V20', gear: 'M10 2H14L15 6L19 4.500L21 8L18 11V13L21 16L19 19.500L15 18L14 22H10L9 18L5 19.500L3 16L6 13V11L3 8L5 4.500L9 6Z'
};
const airOf = {
  '': ['umbrella', 'tag', 'drop', 'pawn', 'hexagon'], umbrella: ['cloud', 'policy', 'drop', 'cloud', 'car', 'drop'], trolley: ['tag', 'box', 'percent', 'bag'], drop: ['drop', 'barrel', 'globe'], knight: ['pawn', 'rook'], mark: ['hexagon', 'bars'], cube: ['cube', 'table', 'bars', 'gear'], comb: ['onward'], insurance: ['policy', 'car', 'cloud'], retail: ['tag', 'table', 'store', 'bag'], aramco: ['barrel', 'globe', 'bottle'], valvoline: ['bottle', 'waves', 'plane'], josloc: ['bottle', 'table', 'barrel'], services: ['hexagon', 'table', 'tag'], visible: ['table', 'hexagon', 'bars'], optimise: ['tag', 'gear', 'coin'], synergy: ['speech', 'box', 'hexagon'], envelope: ['letter', 'speech', 'plane'],
  rings: ['coin', 'tower', 'hexagon'], compass: ['flag', 'up'], shield: ['bolt', 'cloud', 'waves'], sprout: ['leaf', 'coin', 'leaf', 'up'], path: ['tower', 'up', 'flag'], briefcase: ['code', 'store', 'bars', 'table'], pencil: ['gear', 'policy', 'bars']
};
things.bottle = 'M9 2H15V6L19 11V22H5V11L9 6ZM5 15H19';
things.cube = 'M12 2L20.700 7V17L12 22L3.300 17V7ZM3.300 7L12 12L20.700 7M12 12V22';
things.umbrella = 'M2 12A10 10 0 0 1 22 12ZM12 12V19A2.500 2.500 0 0 1 7 19';
const EACH = 38, traced = {}, trace = name => traced[name] ||= (() => { const l = document.createElementNS('http://www.w3.org/2000/svg', 'path'); l.setAttribute('d', things[name]); const len = l.getTotalLength(); return Array.from({ length: EACH }, (_, i) => { const q = l.getPointAtLength((i + .5) / EACH * len); return [q.x / 24 - .5, q.y / 24 - .5]; }); })();
const surroundings = names => {
  let W = 0, H = 0, ax = 0, all = [], small = false, quiet = 1, sky = 0, base = 0, page = [], front = [], slots = [], entry = [], size = 0; const across = [0, .09, 1, .87];
  /* a bubble of a thing sits on its line; a loose one drifts to another place for every picture */
  const seat = (p, k, t) => {
    if (p.thing === undefined) return [(p.q + (hash(p.n, k) - .5) * .16) * W, (p.w + (hash(k, p.n) - .5) * .16) * H];
    const set = airOf[k ? names[k] : ''] || ['hexagon'], [u, v] = trace(set[p.thing % set.length])[p.d], [x, y] = (k || small ? slots : entry)[p.thing], a = names[k] === 'comb' ? 0 : Math.sin(t * .35 + p.thing * 2) * .16, c = Math.cos(a), n = Math.sin(a);
    return [x * W + (u * c - v * n) * size + Math.sin(t * .3 + p.thing) * 6, y * H + (u * n + v * c) * size + Math.cos(t * .26 + p.thing * 1.7) * 8];
  };
  return {
    fit(w, h, art, stacked) {
      W = w; H = h; small = W < 760; quiet = small ? .7 : stacked ? .8 : 1; page = small ? [0, .4, 1, .82] : stacked ? [0, .62, 1, .86] : [0, .24, .37, .74]; ax = (art.x + 50 * art.s) / W * 2 - 1; front = small ? [0, .33, 1, .8] : [.4, .2, .9, .68]; sky = H * (small ? .83 : .765); base = H - (small ? 50 : 84);
      const C = small ? 26 : Math.round(clamp(W / 26, 34, 58)), R = small ? 9 : 13, loose = small ? 16 : 40, r = seeded(21); size = small ? 34 : clamp(H * .072, 42, 62);
      entry = [[.44, .1], [.525, .06], [.61, .11], [.695, .06], [.78, .1], [.87, .06], [.965, .13], [.965, .64], [.46, .76], [.63, .78], [.8, .76]]; /* the opening: clear of the photo */
      slots = small ? [[.09, .075], [.91, .075], [.07, .3], [.93, .33], [.1, .79], [.9, .79]] : stacked ? [[.07, .06], [.3, .05], [.7, .05], [.93, .07], [.06, .5], [.94, .52], [.3, .57], [.72, .58], [.9, .7]] : [[.05, .1], [.165, .07], [.285, .12], [.395, .07], [.515, .055], [.87, .06], [.965, .13], [.965, .64], [.36, .77], [.05, .75], [.2, .78]]; all = [];
      if (rtl) { const over = q => [1 - q[2], q[1], 1 - q[0], q[3]]; page = over(page); front = over(front); for (const set of [entry, slots]) set.forEach(q => { q[0] = 1 - q[0]; }); }
      for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) all.push({ x: ((i + (j % 2) / 2) / (C - .5)) * 2 - 1, z: j / (R - 1), late: r(), h: 0, kx: 0, ky: 0 });
      slots.forEach((_, thing) => { for (let d = 0; d < EACH; d++) all.push({ air: true, thing, d, late: r(), size: size * .031, key: [SKY, PALE, SKY, RED, SKY, AMBER][thing % 6], phase: 0 }); });
      for (let n = 0; n < loose; n++) all.push({ air: true, n, q: r(), w: r(), late: r(), size: (small ? .8 : 1.2) + r() ** 4 * (small ? 5 : 9), key: [SKY, DEEP, PALE, SKY, RED, SKY, AMBER][n % 7], phase: r() * 6.283 });
    },
    draw(g, i, j, f, t, pals, pointer, tilt, dim) {
      t /= 1000; const A = floors[i ? names[i] : 'opening'], B = floors[j ? names[j] : 'opening'], rise = Math.sin(f * Math.PI);
      for (const p of all) {
        const u = ease(clamp(f * 1.5 - p.late * .5, 0, 1)), pal = pals[u > .5 ? 1 : 0]; let x, y, r, a, key, hollow = false;
        if (p.air) {
          const own = p.thing !== undefined, [x1, y1] = seat(p, i, t), [x2, y2] = i === j ? [x1, y1] : seat(p, j, t); x = mix(x1, x2, u) / W; y = mix(y1, y2, u) / H; const edge = Math.max(Math.abs(x - .5), Math.abs(y - .5) * .9) * 2;
          a = own ? .72 : clamp(.12 + edge ** 2 * .45, 0, .6); const to = u > .5 ? j : i, q = !to ? front : journeys[names[to]] ? across : page; if (x > q[0] && x < q[2] && y > q[1] && y < q[3] || y > .88) a *= own ? .3 : .15; /* quiet behind the words */ x = x * W + (own ? 0 : Math.sin(t * .3 + p.phase) * 9) - tilt[0] * (own ? 7 : p.size * 3); y = y * H + (own ? 0 : Math.cos(t * .23 + p.phase) * 11) - tilt[1] * (own ? 7 : p.size * 3); r = p.size; key = p.key; hollow = r > 3.4;
        } else {
          const near = p.z ** 1.6, wide = 1.04 + near * .5, X = p.x * wide, d = Math.hypot(p.x - ax, (p.z - .4) * .55), va = A(p.x, p.z, d, t), vb = f > 0 && i !== j ? B(p.x, p.z, d, t) : va;
          const h = mix(va[0], vb[0], u) + rise * Math.sin(p.x * 6 + p.z * 4 + f * 6) * .3; a = mix(va[2], vb[2], u); if (a < .02) continue;
          a *= .55 + near * .45; key = (u > .5 ? vb : va)[1]; x = W / 2 + X * W / 2 - tilt[0] * (4 + near * 14); y = sky + (base - sky) * near - h * H * (small ? .085 : .17) * (.7 + near * .3); if (quiet < 1 && (rtl ? W - x : x) < W * .8 && y < page[3] * H) a *= .3; r = (small ? .9 : 1.25) + near * (small ? 1 : 2);
        }
        if (x < -12 || x > W + 12 || !p.air && y > base + 3) continue;
        if (pointer) { const dx = x - pointer.x, dy = y - pointer.y, d = Math.hypot(dx, dy) || 1; if (d < 90) { const q = (1 - d / 90) ** 2 * 26; x += dx / d * q; y += dy / d * q; } }
        const c = pal[key]; g.globalAlpha = Math.min(1, a) * quiet * dim; g.beginPath(); g.arc(x, y, r, 0, 6.2832);
        if (hollow) { g.strokeStyle = `rgb(${c})`; g.lineWidth = 1.4; g.stroke(); } else { g.fillStyle = `rgb(${c})`; g.fill(); }
      }
      g.globalAlpha = 1;
    }
  };
};

/* ---------- the engine: one canvas, its dots, the parts to point at ---------- */
function field(stage, { N, scenes, box, where, lists = [], told, first, world, opened, moved }) {
  const canvas = stage.querySelector('canvas'), g = canvas.getContext('2d'), rnd = seeded(3);
  const dots = Array.from({ length: N }, () => ({ x: 0, y: 0, r: 2, a: 1, d: 1, l: 0, c: [...onNavy[0]], late: rnd(), bend: rnd() - .5, kx: 0, ky: 0 }));
  let W = 0, H = 0, art, places = [], mids = [], seen = true, placed = false, pointer = null, tilt = [0, 0], raf = 0, last = 0, lit = told ? 1 : 0, at = -1, rest = false, wait = 0, tour = 0, kept = null, idle = 0, hush = 1;
  const picks = {}; /* the step chosen in each journey: it stays lit, and on a phone it is the one whose boxes show */

  const saying = told ? null : stage.appendChild(Object.assign(document.createElement('p'), { className: 'saying' })); saying?.setAttribute('aria-hidden', 'true');
  const spots = lists.map(list => {
    if (!list) return null; const el = stage.appendChild(document.createElement('div')); el.className = 'spots ' + (list.dataset.as || 'beside');
    [...list.children].forEach((li, n) => {
      const b = el.appendChild(document.createElement('button')), name = li.querySelector('b'), text = li.querySelector('span'), did = li.querySelector('em') && el.classList.contains('journey'), tools = li.querySelector('small'); b.type = 'button'; b.className = 'spot ' + (li.dataset.side || ''); b.style.setProperty('--n', n);
      b.p = +li.dataset.p; b.at = [+li.dataset.x, +li.dataset.y]; b.li = li;
      if (told) b.innerHTML = `<span>${name.textContent}</span>`; else if (did) b.innerHTML = `<b data-short="${li.dataset.short}"><u>${name.textContent}</u></b><span class="boxes"><span class="box"><strong>${li.dataset.did}</strong>${tools ? `<small>${tools.textContent.split(', ').map(t => `<i>${t}</i>`).join('')}</small>` : ''}<span>${text.textContent}</span></span><span class="box gain"><strong>${li.dataset.gain}</strong><span>${li.querySelector('em').textContent}</span></span></span>`;
      else b.innerHTML = `${el.classList.contains('cells') && n ? `<em>${n}</em>` : ''}<b${li.dataset.short ? ` data-short="${li.dataset.short}"` : ''}><u>${li.dataset.label || name.textContent}</u></b><span>${text.textContent}</span><i></i>`;
      b.onpointerenter = e => e.pointerType === 'mouse' && show(b); b.onpointerleave = () => later(); b.onfocus = () => b.matches(':focus-visible') && show(b); b.onblur = () => later();
      if (opened) b.setAttribute('aria-haspopup', 'dialog');
      b.onclick = e => { e.stopPropagation(); press(b, e.detail === 0); };
    });
    return el;
  });
  /* on a phone the first tap on a step of a journey chooses it, and the next one opens it */
  const press = (b, keys) => opened && !(W < 760 && b.closest('.journey') && !b.classList.contains('lit')) ? opened(b, keys) : show(b);
  const spotOf = (p, x) => spots[at] && [...spots[at].children].filter(b => b.p === p).sort((a, b) => Math.abs(a.at[0] - x) - Math.abs(b.at[0] - x))[0];
  const show = b => {
    clearTimeout(wait); clearTimeout(tour); if (kept && kept !== b) return; if (lit === b.p && b.classList.contains('lit')) return; lit = b.p; [...b.parentNode.children].forEach(o => o.classList.toggle('lit', o === b)); if (b.closest('.journey')) { picks[at] = b.p; moved?.(); }
    if (told) { told.classList.remove('go'); told.querySelector('h3').textContent = b.li.querySelector('b').textContent; told.querySelector('p').textContent = b.li.querySelector('span').textContent; void told.offsetWidth; told.classList.add('go'); }
    else { saying.textContent = (b.closest('.tiny') ? b.li.querySelector('b').textContent + '. ' : '') + b.li.querySelector('span').textContent; saying.style.marginTop = b.closest('.tiny') ? '-44px' : ''; saying.classList.toggle('on', !kept && !b.closest('.journey')); }
    wake();
  };
  const hide = left => { clearTimeout(wait); clearTimeout(tour); if (told || !lit || kept || left !== true && spots[at]?.classList.contains('journey')) return; lit = 0; saying.classList.remove('on'); stage.querySelectorAll('.spot.lit').forEach(b => b.classList.remove('lit')); wake(); };
  const tourOn = () => tour && !stage.querySelector('.spot:hover');
  const later = () => { if (told || !lit) return; clearTimeout(wait); wait = setTimeout(hide, 260); };
  /* once a picture stands, its parts introduce themselves one after another and step back */
  const introduce = () => {
    clearTimeout(tour); const el = spots[at]; if (el?.classList.contains('journey')) return show(el.children[(picks[at] || 1) - 1]); if (told || !el || still.matches) return; const bs = [...el.children], hold = el.classList.contains('cells') ? 1150 : 1900;
    const step = i => { if (i === bs.length) return hide(); show(bs[i]); tour = setTimeout(step, hold, i + 1); }; tour = setTimeout(step, 900, 0);
  };
  /* the part whose pop-up is open stays lifted */
  const keep = b => { kept = null; if (b) { kept = b; b.classList.remove('lit'); show(b); } else hide(); wake(); };
  document.addEventListener('keydown', e => e.key === 'Escape' && hide());

  const pal = s => s.paper && !isDark() ? onPaper : onNavy;
  const measure = () => {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    const d = Math.min(devicePixelRatio || 1, 2); canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); hide();
    art = box(W, H); world?.fit(W, H, art, art.stacked); saying && (saying.style.top = canvas.offsetTop + art.y + (W < 760 ? 100 * art.s + 54 : 103 * art.s) + 'px', saying.style.left = art.x + 50 * art.s + 'px'); places = scenes.map(s => s.place(art, pal(s), W, H));
    mids = places.map(ps => { const m = []; ps.forEach(p => { if (!p.k || p.q) return; const o = m[p.k] ||= [0, 0, 0]; o[0] += p.x; o[1] += p.y; o[2]++; }); return m.map(o => [o[0] / o[2], o[1] / o[2]]); });
    spots.forEach(el => { if (!el) return; const row = el.classList.contains('beside') && W < 760; el.classList.toggle('row', row); el.classList.toggle('tiny', el.classList.contains('cells') && art.s < 2.1); el.style.top = row ? art.y + 101 * art.s + 'px' : '';
      if (el.classList.contains('journey')) { const m = art.strip(el.children.length); el.style.top = m.words + 'px'; el.style.setProperty('--n', el.children.length); return; }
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
    if (now !== at || !calm) hide(true); at = now; rest = calm; stage.classList.toggle('paper', !!scenes[now].paper);
    spots.forEach((el, k) => el && el.classList.toggle('on', k === now && calm)); if (calm) introduce();
  };
  function frame(t) {
    raf = 0; const dt = Math.min(50, t - last || 16); last = t;
    const calm = still.matches; let [i, j, f] = where(t); if (calm) f = Math.round(f);
    const A = places[i], B = places[j]; if (!A) return;
    settle(f > .55 ? j : i, f <= 0 || f >= 1);
    let moving = f > 0 && f < 1;
    if (!calm) for (const k of new Set([i, j])) if (scenes[k].move && (k === i ? f < 1 : f > 0)) { moving = true; places[k].forEach(p => (p.q || p.own) && scenes[k].move(p, t, art)); }
    const want = pointer && !calm && !scenes[at].flat ? [(pointer.x - art.x) / art.s / 50 - 1, (pointer.y - art.y) / art.s / 50 - 1].map(v => clamp(v, -1.4, 1.4)) : [0, 0];
    tilt = tilt.map((v, k) => { const n = v + (want[k] - v) * .09; if (Math.abs(n - want[k]) > .004) moving = true; return n; });
    const follow = calm ? 1 : 1 - Math.pow(first && t < 2600 ? .02 : .000004, dt / 1000), soft = calm ? 1 : 1 - Math.pow(.0004, dt / 1000), decay = Math.pow(.02, dt / 1000), reach = Math.min(74, art.s * 14), mid = mids[at], strong = lit && !told ? 9 : 30;
    g.clearRect(0, 0, W, H);
    if (world) { hush += ((kept ? .5 : lit ? .85 : 1) - hush) * soft; world.draw(g, i, j, i === j ? 0 : f, calm ? 9000 : t, [pal(scenes[i]), pal(scenes[j])], calm ? null : pointer, tilt, hush); }
    for (let k = 0; k < N; k++) {
      const o = dots[k], a = A[k], b = B[k], u = ease(clamp(f * 1.6 - o.late * .6, 0, 1)), arc = Math.sin(u * Math.PI) * o.bend * H * .5, z = mix(a.z, b.z, u), part = (f > .55 ? b : a).k;
      let x = mix(a.x, b.x, u) + arc * .6 - tilt[0] * z * art.s * 4.5, y = mix(a.y, b.y, u) + arc - tilt[1] * z * art.s * 4.5;
      const on = rest && lit && part === lit, dim = rest && lit && !on ? told ? .5 : places[i][0].own ? .66 : .42 : 1; o.l += ((on ? 1 : 0) - o.l) * soft; o.d += (dim - o.d) * soft; if (Math.abs(dim - o.d) > .01) moving = true;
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
    g.globalAlpha = 1; if (moving) wake(); else if (world && !calm && !idle) idle = setTimeout(() => { idle = 0; wake(); }, 30); /* only the surroundings move: half the frames are enough */
  }
  function wake() { if (!raf && seen) raf = requestAnimationFrame(frame); }

  /* pointing lifts a part, a press scatters the dots, a tap on a part reads it */
  const spotAt = e => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.x, y: e.clientY - b.y }; };
  const partAt = p => { if (!rest || !spots[at]) return null; let near = (art.s * 5) ** 2, hit = 0; places[at].forEach(q => { if (!q.k || q.q) return; const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < near) { near = d; hit = q.k; } }); return hit && spotOf(hit, (p.x - art.x) / art.s); };
  stage.addEventListener('pointermove', e => { pointer = spotAt(e); if (e.pointerType === 'mouse' && e.target === canvas) { const b = partAt(pointer); canvas.style.cursor = b && opened ? 'pointer' : ''; if (b) show(b); else if (!tourOn()) later(); } wake(); }, { passive: true });
  canvas.addEventListener('click', e => {
    const p = spotAt(e), b = partAt(p); if (b && opened) { e.stopPropagation(); if (e.pointerType !== 'mouse') pointer = null; return press(b); } if (b && e.pointerType !== 'mouse' && lit !== b.p) { show(b); pointer = null; return; }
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
  return { measure, wake, keep, picked: k => picks[k] || 1, pick: (k, p) => { picks[k] = p; if (k === at && rest) show(spots[k].children[p - 1]); } };
}

/* ---------- home: the page is one story, moved by the scroll ---------- */
const story = document.querySelector('.story');
if (story) {
  const stage = story.querySelector('.stage'), steps = [...story.querySelectorAll('.say-step')], rail = [...story.querySelectorAll('.rail button')], links = [...document.querySelectorAll('.links a')], N = 900;
  const tall = matchMedia('(max-width:1100px) and (orientation:portrait)');
  const wave = { flat: true, place(art, pal, W, H) {
    const small = W < 760, x0 = small ? 0 : W * .382, w = W - x0, cols = N / 6, gap = w / cols, q = seeded(9), step = small ? 7 : 11, base = H - (small ? 12 : 26);
    return tidy(Array.from({ length: N }, (_, i) => { const c = i % cols, r = Math.floor(i / cols), k = q(); const x = x0 + (c + (r % 2 ? .75 : .25)) * gap; return { x: rtl ? W - x : x, y: base - r * step, r: small ? .95 : 2, c: pal[k > .93 ? RED : k > .86 ? AMBER : k > .5 ? SKY : DEEP], a: 1, k: 0, z: 0, q: [c / cols, r], base: base - r * step, up: small ? 6 : 15 }; }));
  }, move(p, t) { p.y = p.base - Math.max(0, Math.sin(p.q[0] * 9 - t * .0011)) ** 6 * p.up * (p.q[1] + 1) / 3; } };
  const around = {
    /* six trains of dots run around the seven hexagons, all the same way, and draw the big one */
    comb: { n: 220, c: SKY, k: 0, r: .4, move(p, t, art) { const u = p.i / 220 * 6, lead = 1 - (u - t * .00045) % 1, w = (lead + 1) % 1, e = Math.floor(u) % 6, v = u - Math.floor(u), a = e * Math.PI / 3 - Math.PI / 2, b = a + Math.PI / 3; put(art, p, 50 + mix(Math.cos(a), Math.cos(b), v) * 51, 50 + mix(Math.sin(a), Math.sin(b), v) * 51); p.a = .3 + .7 * w ** 3; } },
    /* rain that the umbrella stops */
    umbrella: { n: 110, c: SKY, k: 4, still: () => Array.from({ length: 33 }, (_, i) => [i % 6 * 9 + (i / 6 | 0) % 2 * 4.5, (i / 6 | 0) * 9 + i * 5 % 4 * 1.6, SKY]), move(p, t, art) { const x = -14 + p.q[0] * 128, roof = Math.abs(x - 50) < 43 ? 49 - Math.sqrt(43 * 43 - (x - 50) ** 2) - 2 : 100, y = -14 + (p.q[1] + t * .00022 * (.8 + p.q[2] * .5)) % 1 * 118; put(art, p, x, Math.min(y, roof)); p.a = y >= roof ? 0 : Math.min(1, (y + 14) / 14) * .8; } },
    /* the ground runs under the trolley */
    trolley: { n: 90, c: SKY, k: 0, move(p, t, art) { const u = 1 - (p.q[0] + t * .00016 * (1 + p.q[2])) % 1; put(art, p, -14 + u * 128, 92 + p.q[1] * 7); p.a = Math.min(1, u * 6, (1 - u) * 6) * .75; } },
    /* rings spread where the drop lands */
    drop: { n: 210, c: AMBER, k: 3, still: () => [8, 18, 28].flatMap(r => Array.from({ length: r * 2 }, (_, i) => [Math.cos(i / r * 3.1416) * r, Math.sin(i / r * 3.1416) * r * .4, AMBER])), move(p, t, art) { const u = (p.i % 3 / 3 + t * .00013) % 1, a = p.q[0] * 6.2832; put(art, p, 50 + Math.cos(a) * (8 + u * 48), 93 + Math.sin(a) * (1.2 + u * 6.5)); p.a = (1 - u) * .9; } }
  };
  const scenes = [wave, ...steps.map(s => journeys[s.dataset.art] ? journey(N, journeys[s.dataset.art]) : scene(N, s.dataset.art, { more: around[s.dataset.art], paper: 'paper' in s.dataset }))], LAST = scenes.length - 1, first = steps.map(s => s.dataset.part);
  let pos = 0, active = -1, H = 0; const seg = () => H * .82;
  let leap = null; /* a jump over several pictures: the dots go straight from this one to that one */
  const where = () => { if (leap) return [leap.from, leap.to, leap.f]; const i = Math.min(LAST, Math.floor(pos)); return i === LAST ? [LAST, LAST, 0] : [i, i + 1, clamp((pos - i - .4) / .52, 0, 1)]; };
  const f = field(stage, { N, scenes, where, first: scrollY < 200, world: surroundings(['', ...steps.map(s => s.dataset.art)]), moved: () => mark(), opened: (b, keys) => card.open(b, keys), lists: [null, ...steps.map(s => s.querySelector('.parts'))], box(W, h) {
    H = h; const small = W < 760, stacked = small || tall.matches, gut = Math.max(small ? 16 : 34, (W - 1180) / 2), full = W - gut * 2, wide = stacked ? full : full * .62, lab = small ? 0 : clamp(wide * .22, 118, 165);
    const s = Math.min(wide - lab * 2 - 16, small ? H * (H < 560 ? .29 : .37) : stacked ? H * .46 : H * .64) / 100;
    story.style.height = H + seg() * LAST + H * .3 + 'px'; pos = clamp((stage.offsetTop - H * .2) / seg(), 0, LAST);
    /* where the pictures of a journey stand: under the title, side by side, with room for the words below */
    const low = small && H < 560, top = Math.round(small ? low ? 24 : H * .055 : H * (stacked ? .13 : .065)), y = top + (small ? low ? 84 : 124 : stacked ? 110 : 97), left = small ? 12 : gut, strip = n => { const cell = (W - left * 2) / n, size = Math.round(Math.min(small ? cell - 14 : Math.min(250, cell * .78), H - y - (small ? low ? 300 : 336 : n > 3 ? W < 1180 ? n > 4 ? 412 : 396 : 376 : 360))); return { left, cell, y, size, line: y + size + (small ? 11 : 17), words: y + size + (small ? 20 : 30) }; };
    stage.style.setProperty('--journey', top + 'px');
    return { strip, s, lab, stacked, x: (stacked ? W / 2 : rtl ? gut + wide / 2 : W - gut - wide / 2) - 50 * s, y: small ? H * .045 : stacked ? H * .09 : (H - 76 - 100 * s) / 2 + 13 };
  } });
  /* the line at the foot: every picture and every step of a journey is a stop on it */
  let here = null;
  const mark = () => {
    let now = null; rail.forEach(b => { const k = +b.dataset.scene, n = +b.dataset.step, on = k === active && (!n || n === f.picked(k)); if (on) now = b; b.setAttribute('aria-current', on); b.style.setProperty('--done', n && k === active && n < f.picked(k) ? 1 : clamp((pos - k - .06) / .88, 0, 1)); });
    if (now && now !== here) { const line = now.parentNode; line.scrollTo({ left: now.offsetLeft - (line.clientWidth - now.offsetWidth) / 2, behavior: here && !still.matches ? 'smooth' : 'instant' }); } here = now;
  };
  const read = () => {
    if (!H) return; pos = clamp((stage.offsetTop - H * .2) / seg(), 0, LAST); if (leap) pos = leap.to; const [i, j, t] = where(), now = leap ? leap.to : t > .55 ? j : i;
    if (now !== active) { card.close(); active = now; steps.forEach(s => s.classList.toggle('on', +s.dataset.i === now)); const part = first[Math.max(0, now - 1)]; links.forEach(a => a.hash.slice(1) === (part === 'index' ? '' : part) || a.hash === '#' + part ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); document.querySelector('.links')?.dispatchEvent(new Event('pointerleave')); stage.classList.toggle('begun', now > 0); }
    mark();
    f.wake();
  };
  addEventListener('scroll', read, { passive: true }); new ResizeObserver(() => requestAnimationFrame(read)).observe(stage);
  /* one gesture, one scene: a wheel, a trackpad, a finger or a key moves exactly one picture on, however hard it was,
     and the next gesture counts once that picture stands. Where the stage is taller than the window the page scrolls freely. */
  const stop = k => k ? story.offsetTop - 65 + k * seg() + H * .27 : 0, near = () => Math.round(clamp((scrollY - story.offsetTop + 65 - H * .27) / seg(), 0, LAST));
  const held = () => H && story.offsetParent !== null && H <= innerHeight - 64 && (window.visualViewport?.scale ?? 1) < 1.02;
  let gliding = 0, goal = 0, arrived = 0, idle = 0, touching = false;
  const land = () => { gliding = 0; arrived = performance.now(); };
  const jump = k => {
    k = clamp(k, 0, LAST); const here = near(); goal = k; cancelAnimationFrame(gliding); gliding = 0; leap = null; card.close(); const from = scrollY, way = stop(k) - from, time = Math.min(2000, 900 + Math.abs(way) / seg() * 90); let t0 = 0;
    if (still.matches || Math.abs(way) < 2) { scrollTo({ top: stop(k), behavior: 'instant' }); return land(); }
    if (Math.abs(k - here) > 1) {
      /* the stage stays pinned while the page below it moves at once; only the opening is seen to leave or come back */
      leap = { from: here, to: k, f: 0 };
      const go = t => {
        t0 ||= t; const u = clamp((t - t0) / 950, 0, 1); leap.f = u; const top = here && k ? stop(k) : k ? mix(from, H, ease(u)) : mix(H, 0, ease(u));
        if (u < 1) { scrollTo({ top, behavior: 'instant' }); read(); gliding = requestAnimationFrame(go); return; }
        leap = null; scrollTo({ top: stop(k), behavior: 'instant' }); land(); read();
      };
      gliding = requestAnimationFrame(go); return;
    }
    const go = t => { t0 ||= t; const u = clamp((t - t0) / time, 0, 1); scrollTo({ top: from + way * ease(u), behavior: 'instant' }); if (u < 1) gliding = requestAnimationFrame(go); else land(); };
    gliding = requestAnimationFrame(go);
  };
  const forming = () => gliding || performance.now() < arrived + 450, step = d => forming() || jump(near() + d);
  const reading = e => { const c = e.target.closest?.('.detail'); return c && c.scrollHeight > c.clientHeight + 2; };
  let lastT = 0, lastD = 0, sum = 0;
  story.addEventListener('wheel', e => {
    if (!held() || reading(e) || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault();
    const t = performance.now(), d = e.deltaY * [1, 33, H][e.deltaMode], size = Math.abs(d), pause = e.timeStamp - lastT > 170, grew = size > lastD * 1.5 + 8; lastT = e.timeStamp; lastD = size;
    if (forming()) return;
    if (pause || grew) sum = 0; else if (!sum && !(t > arrived + 900 && size >= 60)) return; /* a trackpad runs on after the hand has left it */
    if (sum * d < 0) sum = 0; sum += d; if (Math.abs(sum) >= 10) { sum = 0; step(Math.sign(d)); }
  }, { passive: false });
  let finger = null;
  story.addEventListener('touchstart', e => { touching = true; finger = e.touches.length === 1 && held() && !reading(e) && !e.target.closest('.rail') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  story.addEventListener('touchmove', e => {
    if (!finger || e.touches.length > 1) return; if (e.cancelable) e.preventDefault(); const dx = e.touches[0].clientX - finger[0], dy = e.touches[0].clientY - finger[1];
    if (Math.abs(dy) > 22 && Math.abs(dy) > Math.abs(dx)) { finger = [0, NaN]; step(-Math.sign(dy)); }
  }, { passive: false });
  const lift = e => { if (!e.touches.length) { touching = false; finger = null; tidyUp(); } }; story.addEventListener('touchend', lift); story.addEventListener('touchcancel', lift);
  addEventListener('keydown', e => {
    if (!held() || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input,textarea,select') || e.key === ' ' && e.target.closest?.('button,a')) return;
    const by = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key], to = e.key === 'Home' ? 0 : e.key === 'End' ? LAST : by && (gliding ? goal : near()) + by;
    if (to === undefined) return; e.preventDefault(); if (!e.repeat || !forming()) jump(to);
  });
  /* dragging the scroll bar may stop between two scenes: go on to the nearest one */
  const tidyUp = () => { clearTimeout(idle); idle = setTimeout(() => { if (held() && !touching && !gliding && Math.abs(scrollY - stop(near())) > 3) jump(near()); }, 260); };
  addEventListener('scroll', tidyUp, { passive: true });
  new ResizeObserver(() => { story.classList.toggle('held', !!held()); card.close(); if (!gliding && active > 0) scrollTo({ top: stop(active), behavior: 'instant' }); }).observe(stage);

  /* the pop-up: a click on a part opens it, its button leads to the next part, and scrolling on closes it */
  const card = (() => {
    const el = stage.appendChild(document.createElement('div')), small = matchMedia('(max-width:760px),(max-width:1100px) and (orientation:portrait)'); let on = null, back = null;
    el.className = 'detail'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-labelledby', 'detail-name');
    el.innerHTML = `<button class="shut" type="button" aria-label="${say.close}"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m4 4 10 10M14 4 4 14"/></svg></button><canvas width="176" height="176" aria-hidden="true"></canvas><p class="of"></p><h3 id="detail-name" tabindex="-1"></h3><div class="body"></div><button class="on" type="button"></button>`;
    const [shut, pic, of, name, body, next] = el.children, g = pic.getContext('2d');
    /* the part itself, drawn again from its own dots */
    const draw = (art, part) => {
      const { pts, s } = journeys[art] ? (q => ({ s: q.s, pts: q.pts.map(p => [p[0], p[1], p[2], part]) }))(sample(minis[journeys[art][part - 1]], 620)) : made[art] ? made[art]() : sample(pictures[art], 620), own = pts.some(p => p[3] === part) ? pts.filter(p => p[3] === part) : around[art].still(), pal = isDark() ? onNavy : onPaper; g.clearRect(0, 0, 176, 176); if (!own.length) return pic.hidden = true; pic.hidden = false;
      const xs = own.map(p => p[0]), ys = own.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min(160 / (Math.max(x1 - x0, y1 - y0) + s), 5);
      for (const [x, y, c] of own) { g.fillStyle = `rgb(${pal[c]})`; g.beginPath(); g.arc(88 + (x - (x0 + x1) / 2) * k, 88 + (y - (y0 + y1) / 2) * k, s * k * .41, 0, 7); g.fill(); }
    };
    const close = refocus => { if (!on) return; on = null; el.classList.remove('show'); f.keep(null); if (refocus === true) back?.focus({ preventScroll: true }); };
    const open = (b, keys) => {
      if (on === b) return close(); if (!on) back = b; on = b; const scene = steps[active - 1], all = [...b.parentNode.children], n = all.indexOf(b), after = steps[active];
      of.textContent = `${scene.querySelector('h2').getAttribute('aria-label') || scene.querySelector('h2').textContent}${say.of(n + 1, all.length)}`; name.textContent = b.li.querySelector('b').textContent; body.replaceChildren(...b.li.querySelector('.more').cloneNode(true).childNodes);
      next.innerHTML = `<span></span>${scene.querySelector('.next svg')?.outerHTML || '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg>'}`;
      const title = after?.querySelector('h2'); next.hidden = n === all.length - 1 && !after; next.classList.toggle('along', n < all.length - 1); next.firstChild.textContent = n < all.length - 1 ? say.next + all[n + 1].li.querySelector('b').textContent : after ? say.on + (title.getAttribute('aria-label') || title.textContent) : '';
      next.onclick = e => { e.stopPropagation(); if (n < all.length - 1) open(all[n + 1], e.detail === 0); else jump(active + 1); };
      draw(scene.dataset.art, b.p); f.keep(b); el.classList.toggle('far', b.parentNode.matches('.journey') && n === 0); /* never over its own picture */
      const r = stage.getBoundingClientRect(), q = b.getBoundingClientRect(); el.style.transformOrigin = small.matches ? '50% 100%' : `${q.x + q.width / 2 - r.x - el.offsetLeft}px ${q.y + q.height / 2 - r.y - el.offsetTop}px`;
      el.classList.remove('turn'); if (el.classList.contains('show')) { void el.offsetWidth; el.classList.add('turn'); } el.classList.add('show'); el.scrollTop = 0; if (keys) name.focus({ preventScroll: true });
    };
    shut.onclick = e => { e.stopPropagation(); close(true); }; el.onclick = e => { if (!e.target.closest('a')) e.stopPropagation(); };
    document.addEventListener('click', () => close()); document.addEventListener('keydown', e => e.key === 'Escape' && close(true));
    return { open, close };
  })();
  const partOf = id => id === 'index' || id === '' ? 0 : /^s\d+$/.test(id) ? clamp(+id.slice(1), 0, LAST) : first.indexOf(id) + 1;
  /* the other language opens on the same picture */
  document.querySelector('.lang')?.addEventListener('click', e => { e.currentTarget.hash = active > 0 ? 's' + active : ''; });
  rail.forEach(b => b.onclick = () => { const k = +b.dataset.scene, n = +b.dataset.step; card.close(); if (n) f.pick(k, n); if (k !== near() || gliding) jump(k); });
  story.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); jump(+b.dataset.jump); }));
  /* links to a part of this page travel there, and an address that ends in a part opens on it */
  document.addEventListener('click', e => { const a = e.target.closest('a[href*="#"],.links a,.me'); if (!a || a.pathname !== location.pathname && !/(^|\/)index\.html$/.test(a.pathname) || a.host !== location.host) return; const id = a.hash.slice(1), k = partOf(id); if (k < 0 || k === 0 && id && id !== 'index') return; e.preventDefault(); try { history.replaceState(null, '', k ? '#' + id : location.pathname + location.search); } catch {} jump(k); });
  const open = () => {
    const id = location.hash.slice(1), k = partOf(id); if (k > 0) scrollTo({ top: stop(k), behavior: 'instant' });
    if (/^s\d+$/.test(id)) try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  };
  addEventListener('hashchange', open); f.measure(); story.classList.toggle('held', !!held()); open(); read();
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
