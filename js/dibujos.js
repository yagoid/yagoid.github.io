/* Dibujos en matriz de puntos. Cada uno recibe (p, t, e) y llama a p(columna, fila, tamaño 0..1, acento 0/1).
   e = { on: 0..1 encendido, mx, my: ratón de -1 a 1, grande: se está viendo a pantalla completa } */
const mapaBits = (txt, espejo) => { const f = txt.trim().split('\n').map(l => l.trim()); return f.map(l => espejo ? l + [...l].reverse().join('') : l); };
const pon = (p, b, x, y, s = 1, ac = null) => b.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const c = l[i]; if (c === '.') continue; p(x + i, y + j, c === '+' ? s * .5 : s, ac ?? (c === 'a' ? 1 : 0)); } });
const linea = (p, x0, y0, x1, y1, s = 1, a = 0) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) p(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), s, a); };
const onda = (t, v = 1) => .5 + .5 * Math.sin(t * v);

const ICONOS = {
  easytable: mapaBits(`
    .....a.....
    ...aaaaa...
    ..aaaaaaa..
    ..aaaaaaa..
    ...........
    ###########
    ###########
    ..#.....#..
    ..#.....#..
    ..#.....#..
    .##.....##.`),
  meraki: mapaBits(`
    .#########.
    ##a##a##a##
    ##a##a##a##
    ##a##a##a##
    .#..#.#..#.
    .#.......#.
    .#.###.#.#.
    .#.#.#...#.
    .#.#.#...#.
    .#.#.#...#.
    ###########`),
  octans: mapaBits(`
    ...........
    ..#######..
    .#..#.#..#.
    #..#...#..#
    aaaaaaaaaaa
    .#..#.#..#.
    ..#.#.#.#..
    ...##.##...
    ....###....
    .....#.....
    ...........`),
  nutrilog: mapaBits(`
    ......aa...
    .....aa....
    ..##.a.##..
    .#########.
    ###########
    ##.########
    ##.########
    ###########
    .#########.
    .#########.
    ..###.###..`),
  ml: mapaBits(`
    ..##...##..
    .####.####.
    ###########
    ####a######
    ###a.a##a##
    aaa...aa.aa
    .####a####.
    ..#######..
    ...#####...
    ....###....
    .....#.....`),
  compilador: mapaBits(`
    ###########
    #a.a.a....#
    ###########
    #.........#
    #.#.......#
    #..#......#
    #...#.....#
    #..#......#
    #.#..aaaa.#
    #.........#
    ###########`),
  contratos: mapaBits(`
    .#######...
    .#.....##..
    .#.....###.
    .#.......#.
    .#.####..#.
    .#.......#.
    .#.#####.#.
    .#.......#.
    .#..a.a..#.
    .#.a.a.a.#.
    .#########.`),
  safejail: mapaBits(`
    ###########
    .#..#.#..#.
    .#..#.#..#.
    .#..aaa..#.
    .#..a.a..#.
    .#.aaaaa.#.
    .#.aa.aa.#.
    .#.aaaaa.#.
    .#..#.#..#.
    .#..#.#..#.
    ###########`),
};
const PERRO = mapaBits(`
  ...........#...#..........
  ...........##..##.........
  ...........########.......
  ..........##########......
  ..........#####a#####.....
  ..........##############..
  ..........#############+..
  ..........############....
  .........########.........
  .........aaaaaaaa.........
  .........aaaaaaaaa........
  .........###########......
  ........############......
  ........############......
  .......#############......
  .......############.......
  ......#############.......
  .....##############.......
  .....#########.####.......
  .....##########.###.......
  .....###########.##.......
  .....###########.##.......
  .....##########..##.......
  ....##############.###....
  ....###############.###...`);
/* tres posturas de la cola */
const COLAS = [[[3, 23], [2, 23], [1, 22], [1, 21], [0, 20], [0, 19], [3, 22], [2, 22], [2, 21], [1, 20]], [[3, 23], [2, 23], [1, 23], [0, 22], [-1, 22], [-2, 21], [3, 22], [2, 22], [1, 22], [0, 21]], [[3, 23], [2, 23], [1, 23], [0, 23], [-1, 23], [-2, 23], [3, 22], [2, 22], [1, 22], [0, 22]]];
const COCHES = [mapaBits(`
  .....#######......
  ....#...#...#.....
  ...#....#....##...
  .################.
  ##################
  ##.###########.###
  .#...#######...##.
  ..###.......###...`), mapaBits(`
  ##############.....
  ##############.###.
  ##############.#..#
  ##############.#..#
  ##############.####
  ###################
  ##.#########...#.##
  #...#######.###...#
  .###.........###...`), mapaBits(`
  ..###########...
  .#..#...#...#...
  .#..#...#...##..
  .##############.
  ################
  ##.#########.###
  #...#######...#.
  .###.......###..`)];
const FLOTA = [[0, 0, 0, 7.5], [1, 0, 46, 7.5], [2, 1, 20, -9.5], [0, 1, 72, -9.5]];
const BIRRETE = mapaBits(`
  ..........#..........
  .......#######.......
  ....#############....
  .###################.
  ....#############..#.
  .....+.#######.+...a.
  .....#+.......+#...a.
  .....###########...a.
  .......#######.....a.`);

/* El cerebro de NoteFlow: contorno y pliegues seguidos sobre el de la aplicación (coordenadas de su captura), pasados a la rejilla.
   Los pliegues van marcados, el resto es una nube tenue de nodos, y por los pliegues corren impulsos que encienden los nodos. */
const CEREBRO = (() => {
  const G = [68, 59], K = 9.2, KY = 11, X0 = 27, Y0 = 107;
  const contorno = [[37, 415], [46, 362], [78, 312], [108, 268], [150, 230], [205, 202], [265, 184], [330, 175], [400, 172], [462, 180], [520, 202], [568, 238], [604, 285], [626, 340], [630, 400], [627, 455], [606, 500], [596, 545], [560, 588], [505, 612], [450, 616], [440, 640], [446, 688], [404, 684], [388, 634], [345, 632], [305, 612], [276, 575], [244, 548], [195, 540], [140, 520], [90, 490], [52, 460]];
  const pliegues = [
    [[238, 540], [262, 505], [320, 478], [385, 455], [440, 420], [486, 372]],
    [[386, 176], [366, 225], [392, 275], [362, 325], [380, 375], [352, 425]],
    [[296, 184], [312, 235], [280, 285], [302, 335], [276, 385], [292, 430]],
    [[112, 275], [165, 300], [215, 278], [280, 285]],
    [[196, 208], [212, 240], [215, 278]],
    [[48, 370], [105, 352], [150, 378], [205, 352], [240, 385], [276, 385]],
    [[72, 455], [125, 435], [165, 458], [215, 440]],
    [[462, 184], [446, 235], [472, 285], [448, 330], [486, 372]],
    [[472, 285], [520, 268], [560, 292], [606, 292]],
    [[486, 372], [535, 350], [572, 375], [628, 368]],
    [[292, 565], [345, 530], [405, 518], [460, 485], [520, 462], [560, 425], [572, 375]],
    [[388, 592], [430, 560], [490, 548], [550, 520], [606, 500]],
  ];
  const curva = (P, cerrada) => { const o = [], n = P.length, q = k => cerrada ? P[(k + n) % n] : P[clamp(k, 0, n - 1)];
    for (let k = 0; k < (cerrada ? n : n - 1); k++) { const [a, b, c, d] = [q(k - 1), q(k), q(k + 1), q(k + 2)]; for (let u = 0; u < 1; u += .025) o.push([0, 1].map(e => .5 * (2 * b[e] + (c[e] - a[e]) * u + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * u * u + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * u * u * u))); }
    if (!cerrada) o.push(P[n - 1]); return o.map(([x, y]) => [(x - X0) / K, (y - Y0) / KY]); };
  const celdas = c => { let o = []; for (const [x, y] of c) { const a = Math.floor(x), b = Math.floor(y), u = o.at(-1); if (!u || u[0] !== a || u[1] !== b) o.push([a, b]); }
    for (let k = 1; k < o.length - 1;) { const [a, c] = [o[k - 1], o[k + 1]]; if (Math.abs(a[0] - c[0]) === 1 && Math.abs(a[1] - c[1]) === 1) o.splice(k, 1); else k++; } return o; };
  const borde = curva(contorno, true), dentro = (x, y) => { let r = false; for (let i = 0, j = borde.length - 1; i < borde.length; j = i++) { const [a, b] = borde[i], [c, d] = borde[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) r = !r; } return r; };
  const vias = pliegues.map(p => celdas(curva(p))), M = new Float32Array(G[0] * G[1]), pon1 = (l, s) => l.forEach(([i, j]) => { if (i >= 0 && j >= 0 && i < G[0] && j < G[1]) M[j * G[0] + i] = s; });
  for (let j = 0; j < G[1]; j++) for (let i = 0; i < G[0]; i++) if (dentro(i + .5, j + .5)) { const x = (i + .5) * K + X0, y = (j + .5) * KY + Y0, cer = y > 520 && x > 400 && y > 592 - (x - 388) * .42; M[j * G[0] + i] = cer ? (Math.floor(j + i * .3) % 3 ? .06 : .42) : (i + j) % 2 ? 0 : .13; }
  vias.forEach(v => pon1(v, .72)); pon1(celdas(borde), .8);
  const nodos = [[276, 385], [215, 278], [366, 225], [472, 285], [572, 375], [405, 518], [150, 378], [486, 372]].map(([x, y]) => [Math.floor((x - X0) / K), Math.floor((y - Y0) / KY)]);
  return { G, M, vias, nodos };
})();

const USOS = [['Python', 4], [tx('TS y JS', 'TS and JS'), 4], ['Java', 2], [tx('C y C++', 'C and C++'), 2], ['Solidity', 2], ['Swift', 1], ['Kotlin', 1], ['Rust', 1]];
let RETRATO = null;

const DIBUJOS = {
  sobre: { g: [48, 56], abajo: true, d(p, t, e) {
    if (!RETRATO) return; const { w, h, sombra, luz } = RETRATO, ola = (t * 9) % 90 - 14;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, a = sombra[k], b = luz[k], s = p.enc(i, j) ? b : a; if (s < .07) continue; p(i, j, s, p.enc(i, j) && Math.abs(i + j * .6 - ola) < 1.6 ? 1 : 0); }
  } },
  noteflow: { g: CEREBRO.G, d(p, t, e) {
    const { G: [w, h], M, vias, nodos } = CEREBRO, luz = new Map(), n = 4 + Math.round(e.on * 4);
    for (let q = 0; q < n; q++) { const v = Math.max(0, t) * (.42 + .05 * q) + q * 1.37, c = Math.floor(v), via = vias[(c * 5 + q * 7) % vias.length], cab = (v - c) * (via.length + 12), r = (c + q) % 2;
      for (let k = 0; k < via.length; k++) { const d = cab - k; if (d >= 0 && d < 10) { const [i, j] = via[r ? via.length - 1 - k : k]; luz.set(j * w + i, Math.max(luz.get(j * w + i) || 0, 1 - d / 13)); } } }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, m = M[k]; if (!m) continue; const l = luz.get(k); if (l) { p(i, j, l, 1); continue; } p(i, j, m > .3 ? m : m + .14 * onda(t * 1.1 + i * .27 - j * .21), 0); }
    nodos.forEach(([x, y], k) => { const v = onda(t * 1.5 + k * 1.9); for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (!a || !b) p(x + a, y + b, a || b ? .25 + .6 * v : 1, 1); });
  } },
  keychain: { g: [44, 28], d(p, t, e) {
    const cx = 21.5, sube = Math.round((1 - suave(.2, .8, e.on)) * 3);
    for (let i = 0; i < 44; i++) for (let j = 0; j < 12; j++) { const dx = i - cx, dy = Math.min(0, j + sube * 0 - 7 + 0), r = Math.hypot(dx, dy), ab = sube && dx > 0 && j > 8 - sube; if (Math.abs(r - 5.6) < .95 && !ab) p(i, j - sube + 1, 1, 0); }
    for (let i = 13; i <= 30; i++) for (let j = 11; j <= 21; j++) { if ((i === 13 || i === 30) && (j === 11 || j === 21)) continue; const ho = Math.hypot(i - cx, j - 15) < 1.9 || (Math.abs(i - cx) < 1 && j > 14 && j < 19); if (ho) { p(i, j, 1, 1); continue; } const bri = Math.abs(i + j - ((t * 14) % 90)) < 2; p(i, j, bri ? 1 : .74, 0); }
    const v = (t * 1.6) % 9; for (let k = -1; k < 6; k++) { const x = Math.round(k * 9 - v) + 3; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const X = x + i; if (X < 0 || X > 43) continue; const bor = i === 0 || i === 4 || j === 0 || j === 3, f = Math.min(1, X / 6, (43 - X) / 6); p(X, 24 + j, (bor ? .9 : .32) * f, 0); } for (let i = 5; i < 9; i++) { const X = x + i; if (X >= 0 && X < 44) p(X, 26, .45 * Math.min(1, X / 6, (43 - X) / 6), 0); } }
  } },
  watchdog: { g: [34, 29], d(p, t, e) {
    const ox = 4, pest = (t % 4.6) < .13;
    PERRO.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const c = l[i]; if (c === '.') continue; const ojo = j === 4 && c === 'a'; p(ox + i, j, c === '+' ? 1 : ojo ? (pest ? .2 : 1) : .88, c === 'a' ? 1 : 0); } });
    COLAS[[0, 1, 2, 1][Math.floor(t * (e.on > .5 ? 7 : 2)) % 4]].forEach(([i, j]) => p(ox + i, j, .88, 0));
    /* lo que olfatea: ondas que salen del hocico */
    for (let i = 26; i < 34; i++) for (let j = 0; j < 12; j++) { const r = Math.hypot(i - 24, j - 5.5), an = Math.abs(Math.atan2(j - 5.5, i - 24)); if (an > .62 || r < 3) continue; const f = ((r - t * 4) % 4 + 4) % 4; if (f < 1.1) p(i, j, clamp(1.1 - r / 12), 1); }
    const act = Math.floor(t * 3.2) % 26; for (let k = 0; k < 13; k++) p(4 + k * 2, 28, 1 - (k === act ? 0 : .35), k <= act && act < 13 ? 1 : 0);
  } },
  trabajo: { g: [86, 28], ancho: true, d(p, t, e) {
    for (let i = 0; i < 86; i++) { const f = Math.min(1, i / 9, (85 - i) / 9); p(i, 0, .5 * f, 0); p(i, 27, .5 * f, 0); if ((i + 100 - Math.floor(t * 3) % 8) % 8 < 4) p(i, 13, .5 * f, 0); }
    FLOTA.forEach(([m, carril, x0, v]) => {
      const b = COCHES[m], w = b[0].length, L = 92 + 24; let x = Math.round(((x0 + v * t) % L + L) % L) - 22, y = carril ? 26 - b.length : 12 - b.length; const f = c => clamp(Math.min((c + 1) / 9, (86 - c) / 9));
      b.forEach((l, j) => { for (let i = 0; i < w; i++) { const c = v < 0 ? l[w - 1 - i] : l[i]; if (c !== '.' && x + i >= 0 && x + i < 86) p(x + i, y + j, .92 * f(x + i), 0); } });
      const cx = x + w / 2, k = clamp(Math.min((cx - 16) / 5, (72 - cx) / 5)); if (k <= 0) return; const g = 1 + Math.round((1 - k) * 3), a = x - 1 - g, c = x + w + g, u = Math.max(1, y - 1), d = Math.min(26, y + b.length);
      for (let i = 0; i < 4; i++) for (const [X, Y] of [[a + i, u], [c - i, u], [a + i, d], [c - i, d]]) p(X, Y, k, 1); for (let i = 1; i < 3; i++) for (const [X, Y] of [[a, u + i], [c, u + i], [a, d - i], [c, d - i]]) p(X, Y, k, 1);
    });
  } },
  tecnologias: { g: [19, 32], izq: true, d(p, t, e) {
    USOS.forEach(([, n], f) => { for (let k = 0; k < 4; k++) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const on = k < n, ola = Math.abs(((t * 6) % 40) - f * 1.4 - k * 1.5) < 1; p(k * 5 + i, f * 4 + j, on ? (ola ? 1 : .86) : .2, on && k === n - 1 ? 1 : 0); } });
  } },
  estudios: { g: [58, 27], d(p, t, e) {
    const N = [[8, 21], [29, 21], [50, 21]], v = (t * 9) % 60; pon(p, BIRRETE, 19, Math.round(onda(t, 1.3)), .92);
    for (let i = 13; i <= 24; i++) p(i, 21, .8, 0); for (let i = 34; i <= 45; i += 1) p(i, 21, i % 2 ? .75 : .2, 0);
    N.forEach(([x, y], k) => { for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const r = Math.hypot(i, j); if (k < 2) { const tic = (j === i + 2 && i >= -2 && i <= -1) || (j === 1 - i && i >= 0 && i <= 2) || (j === i + 1 && i >= -2 && i <= -1) || (j === -i && i >= 0 && i <= 2); if (tic) p(x + i, y + j, 1, 1); else if (Math.abs(r - 4.6) < .5) p(x + i, y + j, .9, 0); } else if (Math.abs(r - 4.2) < .55) p(x + i, y + j, .9, 0); else if (r < 1 + 1.4 * onda(t, 2.4)) p(x + i, y + j, 1, 1); } });
  } },
  cv: { g: [19, 25], d(p, t, e) {
    linea(p, 0, 0, 13, 0); linea(p, 0, 0, 0, 24); linea(p, 0, 24, 18, 24); linea(p, 18, 5, 18, 24); linea(p, 13, 0, 18, 5); linea(p, 13, 0, 13, 5, .55); linea(p, 13, 5, 18, 5, .55);
    linea(p, 3, 4, 9, 4, .8); linea(p, 3, 7, 9, 7, .35); const y = 9 + Math.round(onda(t, 2.6) * 2);
    for (let j = 0; j < 7; j++) for (let i = 8; i <= 10; i++) p(i, y + j, 1, 1); for (let k = 0; k < 5; k++) for (let i = 9 - (4 - k); i <= 9 + (4 - k); i++) p(i, y + 6 + k, 1, 1); linea(p, 4, 22, 14, 22, .8);
  } },
  contacto: { g: [25, 18], d(p, t, e) {
    linea(p, 0, 3, 0, 17); linea(p, 24, 3, 24, 17); linea(p, 0, 17, 24, 17); linea(p, 0, 3, 24, 3); const k = suave(.25, .9, e.on), py = Math.round(mezcla(12, 5, k));
    linea(p, 1, 4, 12, py + 1); linea(p, 23, 4, 12, py + 1);
    if (k > .5) { for (let i = 7; i <= 17; i++) for (let j = 8; j <= 14; j++) { const a = Math.abs(i - 12), h = (Math.hypot(a - 2, j - 9.6) < 2.1 || (j > 9 && a + (j - 10) < 4.4)) && j >= 8; if (h) p(i, j, .9 + .1 * onda(t, 5), 1); } }
    else for (let i = 21; i <= 24; i++) for (let j = 0; j < 4; j++) if (!((i === 21 || i === 24) && (j === 0 || j === 3))) p(i, j, 1, 1);
  } },
  mas: { g: [128, 11], d(p, t, e) { MAS.forEach((m, k) => { const act = e.sel === m.id; pon(p, ICONOS[m.id], k * 16 + 2, act ? Math.round(-onda(t, 7)) : 0, act || !e.sel ? .92 : .5); }); } },
  mas2: { g: [64, 30], d(p, t, e) { MAS.forEach((m, k) => pon(p, ICONOS[m.id], (k % 4) * 16 + 2, Math.floor(k / 4) * 17, .92)); } },
};
MAS.forEach(m => DIBUJOS['mas/' + m.id] = { g: [15, 15], d(p, t) { pon(p, ICONOS[m.id], 2, 2 + (onda(t, 1.6) > .5 ? 0 : 0), .96); } });
PROYECTOS.forEach(m => DIBUJOS['proyectos/' + m.id] = DIBUJOS[m.id]);

/* Retrato: se separa la pared del fondo y se guardan dos versiones, sombra (papel claro) y luz (card encendido) */
function cargaRetrato(listo) {
  const im = new Image(); im.onload = () => {
    const [w, h] = DIBUJOS.sobre.g, q = 4, c = document.createElement('canvas'); c.width = w * q; c.height = h * q; const x = c.getContext('2d', { willReadFrequently: true });
    const sw = 470, sh = sw * h / w; x.drawImage(im, 292, 222, sw, sh, 0, 0, w * q, h * q); const d = x.getImageData(0, 0, w * q, h * q).data, W = w * q, H = h * q, fondo = new Uint8Array(W * H), cola = [];
    const pared = k => { const r = d[k * 4], g = d[k * 4 + 1], b = d[k * 4 + 2], l = (r * .3 + g * .59 + b * .11); return r - g < 41 && l > 118 && r - b > 12; };
    for (let i = 0; i < W; i++) cola.push(i); for (let j = 0; j < H * .7; j++) cola.push(j * W, j * W + W - 1);
    while (cola.length) { const k = cola.pop(); if (k < 0 || k >= W * H || fondo[k] || !pared(k)) continue; fondo[k] = 1; const i = k % W; if (i) cola.push(k - 1); if (i < W - 1) cola.push(k + 1); cola.push(k - W, k + W); }
    const L = new Float32Array(w * h), V = new Float32Array(w * h), sombra = new Float32Array(w * h), luz = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let l = 0, f = 0; for (let b = 0; b < q; b++) for (let a = 0; a < q; a++) { const k = (j * q + b) * W + i * q + a; f += fondo[k]; l += (d[k * 4] * .3 + d[k * 4 + 1] * .59 + d[k * 4 + 2] * .11) / 255; } l /= q * q; f = 1 - f / q / q; const k = j * w + i; L[k] = l; V[k] = f; }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, f = V[k]; if (f < .4) continue; let m = 0, n = 0; for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) { const X = i + a, Y = j + b; if (X < 0 || Y < 0 || X >= w || Y >= h || V[Y * w + X] < .4) continue; m += L[Y * w + X]; n++; } const l = L[k] + 1.5 * (L[k] - m / n); sombra[k] = Math.max(.14, clamp((.66 - l) / .5)) * f; luz[k] = (clamp((l - .1) / .62) ** 1.7 + .09) * f; }
    RETRATO = { w, h, sombra, luz }; listo();
  }; im.src = A + 'yago.webp';
}
