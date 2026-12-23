/* Entrada: la Y del logo se forma con puntos, de abajo arriba, y se abre como una trama hacia la portada.
   Dura menos de un segundo y no bloquea los clics. No sale con movimiento reducido ni al llegar directamente a una sección o cambiar de idioma. */
const LOGO_Y = 'M975 2306 c-107 -46 -124 -183 -34 -260 l41 -35 -4 -330 c-3 -320 -2 -331 17 -350 11 -11 97 -64 190 -119 94 -55 169 -104 168 -108 -1 -5 -118 -222 -260 -481 l-257 -473 -59 0 c-32 0 -57 4 -55 9 2 5 64 122 138 260 100 185 140 251 153 251 54 0 117 67 117 125 0 40 -32 90 -69 110 -104 53 -219 -59 -168 -163 13 -26 6 -41 -145 -322 -87 -162 -158 -304 -158 -317 0 -41 31 -51 170 -52 l129 -2 24 38 c13 21 252 457 531 969 l508 930 43 12 c116 31 151 181 60 261 -141 124 -349 -66 -229 -209 14 -17 24 -36 21 -44 -8 -21 -428 -790 -437 -799 -4 -4 -81 36 -171 90 l-164 98 1 38 c0 20 1 161 2 312 2 234 4 275 17 275 26 0 84 61 96 100 38 127 -94 239 -216 186z m103 -102 c31 -22 26 -63 -10 -84 -25 -13 -31 -13 -55 0 -37 21 -42 62 -11 84 12 9 29 16 38 16 9 0 26 -7 38 -16z m910 -20 c31 -21 26 -63 -9 -83 -58 -32 -121 45 -67 83 12 9 29 16 38 16 9 0 26 -7 38 -16z m-960 -1387 c4 -20 -25 -34 -40 -19 -15 15 -1 44 19 40 10 -2 19 -11 21 -21z';
const TIEMPO = { forma: 340, pausa: 110, abre: 400 };
function Entrada() {
  let sin = false; try { sin = sessionStorage.getItem('sinEntrada'); sessionStorage.removeItem('sinEntrada'); } catch { }
  const cv = document.querySelector('#entrada'); if (QUIETO || sin || location.hash.length > 1) { cv.remove(); return { lista() { } }; }
  const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2), f = parseFloat(getComputedStyle(document.documentElement).fontSize), g = cv.getContext('2d'); cv.width = w * d; cv.height = h * d;
  /* el logo, muestreado a una rejilla de n columnas */
  const n = 32, m = 49, q = 6, c = document.createElement('canvas'); c.width = n * q; c.height = m * q; const x = c.getContext('2d', { willReadFrequently: true }), e = q / 48;
  x.setTransform(e, 0, 0, -e, -554 * e, 2364 * e); x.fill(new Path2D(LOGO_Y)); const px = x.getImageData(0, 0, n * q, m * q).data, P = Math.min(f * .56, w * .74 / n), ox = w / 2 - n * P / 2, oy = h / 2 - m * P / 2, L = [];
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { let s = 0; for (let b = 0; b < q; b++) for (let a = 0; a < q; a++) s += px[((j * q + b) * n * q + i * q + a) * 4 + 3]; s /= 255 * q * q; if (s > .3) L.push([ox + (i + .5) * P, oy + (j + .5) * P, Math.min(1, .35 + s * .75), (1 - j / m) * .74 + ((i * 7 + j * 13) % 5) * .02]); }
  const papel = () => { g.setTransform(d, 0, 0, d, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#ECE8E5'; g.fillRect(0, 0, w, h);
    for (const [X, Y, a, b, col] of [[w, h, w * .7, h * .8, '222,223,228'], [0, 0, w * .6, h * .7, '247,227,211']]) { g.save(); g.translate(X, Y); g.scale(a, b); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, `rgb(${col})`); r.addColorStop(1, `rgba(${col},0)`); g.fillStyle = r; g.fillRect(-X / a, -Y / b, w / a, h / b); g.restore(); } };
  const pinta = (l, col) => { g.fillStyle = col; g.beginPath(); for (const [X, Y, r] of l) { g.moveTo(X + r, Y); g.arc(X, Y, r, 0, 7); } g.fill(); };
  let t = 0, antes = 0, lista = false, sale = -1; const max = Math.hypot(w, h) / 2 + f * 12;
  const paso = ahora => {
    /* cada fotograma cuenta como mucho 34 ms: si la página está cargando, la animación espera en vez de saltar */
    t += antes ? clamp(ahora - antes, 0, 34) : 0; antes = ahora; const k = t / TIEMPO.forma, tinta = [], brasa = [];
    if (sale < 0 && lista && t > TIEMPO.forma + TIEMPO.pausa) sale = t; const u = sale < 0 ? 0 : (t - sale) / TIEMPO.abre; if (u >= 1) { cv.remove(); return; }
    papel(); for (const [X, Y, s, r] of L) { const v = clamp((k - r) / .22); if (!v) continue; (v < 1 ? brasa : tinta).push([X, Y, P * .46 * s * (v < 1 ? v * 1.25 : 1)]); }
    pinta(tinta, '#37312F'); pinta(brasa, '#E0592F');
    if (u > 0) { g.globalCompositeOperation = 'destination-out'; trama(g, w, h, w / 2, h / 2, max * u * (.35 + .65 * u), '#000', f * .9, f * 9); }
    requestAnimationFrame(paso);
  };
  /* seguro: pase lo que pase, a los 2,5 s la portada queda libre */
  papel(); requestAnimationFrame(paso); setTimeout(() => cv.remove(), 2500); return { lista() { lista = true; } };
}
