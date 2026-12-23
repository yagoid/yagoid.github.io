/* La portada es una pantalla clara de puntos. Al pasar el ratón, cada card se enciende desde el cursor con una trama
   de puntos que crece; al pulsar, la misma trama llena la página con el color de la sección. */
const COLOR = { sobre: ['#211B1C', '#FF7A4D'], noteflow: ['#1D1B2B', '#B6A8F7'], trabajo: ['#16222D', '#F5B14C'], cv: ['#2A1B14', '#FF9560'], keychain: ['#12251F', '#7AD3AC'], watchdog: ['#2A1718', '#FF6F5E'], tecnologias: ['#12262A', '#6CCAD6'], estudios: ['#1A2138', '#97B6FB'], contacto: ['#2A1724', '#FF93B4'], mas: ['#231D12', '#EFC261'] };
const TINTA = '#4A423F', LUZ = '#F5EFE8', color = k => COLOR[k] || COLOR[k.split('/')[1]] || COLOR[k.split('/')[0]];
const nivel = new Date().getFullYear() - 2018, casa = $('#casa'), raiz = document.documentElement;
const w = (id, ruta, n, cuerpo) => `<section class="c" id="${id}" data-id="${ruta}"><canvas aria-hidden="true"></canvas><h2><button>${n}</button></h2>${cuerpo}</section>`;
const [NF, KC, WD] = PROYECTOS, h = '<div class="h"></div>';
casa.innerHTML = `<header id="yo"><h1>Yago Iglesias Díaz</h1><p class="co">${tx('<span>40,4168° N</span><span>3,7038° O</span>', '<span>40.4168° N</span><span>3.7038° W</span>')}</p><p>${tx('Ingeniero de software', 'Software engineer')}</p><p>${tx('Madrid, abierto a colaborar', 'Madrid, open to collaborating')}</p>${IDIOMA}</header>` +
  w('noteflow', 'proyectos/noteflow', NF.n, `<p class="baja"><b class="gordo" data-descargas>${DESCARGAS}</b>${tx('descargas', 'downloads')}</p>${h}<p>${NF.f}</p>`) +
  w('trabajo', 'trabajo', tx('Trabajo', 'Work'), `${h}<div class="dos"><p><b>Indra</b>${tx('Visión artificial para vigilar carreteras', 'Computer vision to monitor roads')}<br><i>2025 – ${tx('hoy', 'now')}</i></p><p><b>i2A Proyectos</b>${tx('Aplicaciones para iOS y Android', 'Apps for iOS and Android')}<br><i>2023 – 2025</i></p></div>`) +
  w('cv', 'cv', tx('Currículum', 'Résumé'), `${h}<p>${CVS.map(c => `<a href="${c[0]}" download>${c[1]}, PDF</a>`).join('')}</p>`) +
  w('sobre', 'sobre', tx('Sobre mí', 'About me'), `${h}<div class="pie"><span class="gordo">${tx('Nivel', 'Level')} ${nivel}</span><p>${tx('Uno por cada año desde que empecé, en 2018', 'One for every year since I started, in 2018')}</p></div>`) +
  w('keychain', 'proyectos/keychain', KC.n, `${h}<p>${KC.f}</p>`) +
  w('watchdog', 'proyectos/watchdog', WD.n, `${h}<p>${WD.f}, ${tx('con 13 detectores', 'with 13 detectors')}</p>`) +
  w('tecnologias', 'tecnologias', tx('Tecnologías', 'Technologies'), `<div class="barras"><ul>${USOS.map(u => `<li>${u[0]}</li>`).join('')}</ul>${h}</div><p>${tx('En cuántos proyectos y trabajos las he usado', 'How many projects and jobs I have used them in')}</p>`) +
  w('estudios', 'estudios', tx('Estudios', 'Education'), `${h}<div class="dos"><p><b>${tx('Desarrollo de Aplicaciones', 'App Development')}</b><i>2018 – 2020</i></p><p><b>${tx('Ingeniería Informática', 'Computer Engineering')}</b><i>2020 – 2024</i></p></div><p style="margin-top:.4rem">${tx('Y más de 65 horas de cursos', 'Plus more than 65 hours of courses')}</p>`) +
  w('contacto', 'contacto', tx('Contacto', 'Contact'), `${h}<p>${tx('Escríbeme y te contesto', 'Write to me and I’ll reply')}<br><a href="mailto:${MAIL}">${MAIL}</a></p>`) +
  w('mas', 'mas', tx('Más proyectos', 'More projects'), `${h}<div class="ranuras">${MAS.map(m => `<button class="z" data-go="mas/${m.id}" data-sel="${m.id}">${CORTOS[m.id] || m.n}</button>`).join('')}</div>`);

let W, H, F, movil, dpr;
const CARD = $$('.c').map((el, i) => ({ el, id: el.id, cv: $('canvas', el), x: 0, R: 0, on: false, cx: 0, cy: 0, e: { on: 0, mx: 0, my: 0, sel: null }, col: COLOR[el.id], fase: i * 1.7, ult: -1, desf: i * 9 }));
const fondo = $('#puntos'), esc = $('#escena'), fx = fondo.getContext('2d'), ex = esc.getContext('2d');
const lienzo = (c, w, h) => { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); };
const raton = { x: -999, y: -999, sx: -999, sy: -999 };

function encaja(id, x, y, w, h) { const d = DIBUJOS[id], [a, b] = d.g, p = Math.min(w / a, h / b); return { p, x: d.izq ? x : x + (w - p * a) / 2, y: d.abajo ? y + h - p * b : y + (h - p * b) / 2 }; }
function medir() {
  W = innerWidth; H = innerHeight; movil = W <= 760; dpr = Math.min(devicePixelRatio || 1, 2); if (dpr < 1.5) dpr = 1.5; F = parseFloat(getComputedStyle(raiz).fontSize); lienzo(fondo, W, H); lienzo(esc, W, H);
  for (const c of CARD) {
    const o = c.el; c.w = o.offsetWidth; c.h = o.offsetHeight; lienzo(c.cv, c.w, c.h); c.x2 = c.cv.getContext('2d'); const q = $('.h', o); let x = 0, y = 0, n = q; while (n !== o) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    c.dib = c.id === 'mas' && movil ? 'mas2' : c.id; c.caja = encaja(c.dib, x, y, q.offsetWidth, q.offsetHeight); c.max = Math.hypot(c.w, c.h) + 90; c.ult = -1;
    c.txt = $$('h2,.gordo,p,li,.ranuras button', o).map(e => { let x = e.offsetWidth / 2, y = e.offsetHeight / 2, n = e; while (n && n !== o) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { e, x, y }; });
  }
  pintaFondo(); escena.sucia = true;
}
/* trama: círculo que crece con el borde hecho de puntos */
function trama(g, w, h, cx, cy, R, col, paso, banda) {
  g.fillStyle = col; if (R <= 0) return; if (R - banda > Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy))) { g.fillRect(0, 0, w, h); return; }
  g.beginPath(); if (R > banda) g.arc(cx, cy, R - banda + paso * .4, 0, 7); const r0 = Math.max(0, R - banda), a = Math.max(0, Math.floor((cx - R) / paso)), b = Math.min(w / paso, (cx + R) / paso), c = Math.max(0, Math.floor((cy - R) / paso)), d = Math.min(h / paso, (cy + R) / paso);
  for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const x = (i + .5) * paso, y = (j + .5) * paso, q = Math.hypot(x - cx, y - cy); if (q < r0 || q > R) continue; const r = paso * .78 * (1 - (q - r0) / banda); if (r > .3) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } }
  g.fill();
}
/* puntos: agrupa por color y brillo para pintar pocas veces */
function puntos(g, id, caja, t, e, zonas, apag) {
  const d = DIBUJOS[id], { p, x, y } = caja, cub = new Map();
  const enc = (i, j) => { const X = x + (i + .5) * p, Y = y + (j + .5) * p; return zonas(X, Y); };
  const pp = (i, j, s, a = 0) => { if (s <= .03 || i < 0 || j < -2 || i >= d.g[0] || j > d.g[1]) return; const X = x + (i + .5) * p, Y = y + (j + .5) * p, z = zonas(X, Y); if (!z) return; let r = p * .44 * (.45 + .55 * Math.min(1, s)); if (e.cerca) { const q = Math.hypot(X - raton.sx, Y - raton.sy); r *= 1 + .32 * Math.exp(-q * q / 9000); } const k = z.id * 100 + a * 10 + Math.round(clamp(.18 + s * .82) * 5); let b = cub.get(k); if (!b) cub.set(k, b = { c: a ? z.acento : z.punto, o: Math.round(clamp(.18 + s * .82) * 5) / 5 * (a ? 1 : z.op), l: [] }); b.l.push(X, Y, r); };
  pp.enc = (i, j) => { const z = enc(i, j); return !!z && z.id > 0; };
  d.d(pp, t, e); for (const b of cub.values()) { g.globalAlpha = b.o; g.fillStyle = b.c; g.beginPath(); for (let i = 0; i < b.l.length; i += 3) { g.moveTo(b.l[i] + b.l[i + 2], b.l[i + 1]); g.arc(b.l[i], b.l[i + 1], b.l[i + 2], 0, 7); } g.fill(); } g.globalAlpha = 1;
}
function pintaCard(c, t) {
  const g = c.x2, col = c.col; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, c.w, c.h); if (c.R > 0) trama(g, c.w, c.h, c.cx, c.cy, c.R, col[0], F * .62, 90);
  const z0 = { id: 0, punto: TINTA, acento: '#E0592F', op: .72 }, z1 = { id: 1, punto: LUZ, acento: col[1], op: 1 };
  puntos(g, c.dib, c.caja, t + c.fase, c.e, (x, y) => c.R > 0 && Math.hypot(x - c.cx, y - c.cy) < c.R - 48 ? z1 : z0);
}
/* fondo: una rejilla de puntos casi invisible que se hincha bajo el cursor */
function pintaFondo() {
  const g = fx, P = F * 1.05; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = TINTA; const n = [[], [], []];
  for (let y = P / 2; y < H; y += P) for (let x = P / 2; x < W; x += P) { const q = Math.exp(-((x - raton.sx) ** 2 + (y - raton.sy) ** 2) / (F * F * 90)); n[q > .55 ? 2 : q > .15 ? 1 : 0].push(x, y, F * (.055 + .085 * q)); }
  n.forEach((l, i) => { g.globalAlpha = [.2, .3, .42][i]; g.beginPath(); for (let k = 0; k < l.length; k += 3) { g.moveTo(l[k] + l[k + 2], l[k + 1]); g.arc(l[k], l[k + 1], l[k + 2], 0, 7); } g.fill(); }); g.globalAlpha = 1;
}

/* ---------- Escena a pantalla completa ---------- */
const escena = { capas: [], cierra: false, sucia: true };
const heroe = k => { const d = DIBUJOS[k]; if (movil) return encaja(k, W * .66, 9, W * .29, 48); return d.ancho ? encaja(k, W * .64, H * .16, W * .52, H * .72) : encaja(k, W * .655, H * .17, W * .295, H * .7); };
const claveDe = (id, sub) => id === 'proyectos' ? 'proyectos/' + (sub || 'noteflow') : id === 'mas' ? 'mas/' + (sub || 'easytable') : id;
function pintaEscena(t) {
  const g = ex; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); const C = escena.capas;
  C.forEach((c, i) => {
    trama(g, W, H, c.ox, c.oy, c.R, c.col[0], F * 1.35, F * 15); const sig = C[i + 1], z = { id: 1, punto: LUZ, acento: c.col[1], op: 1 }, dentro = (x, y) => Math.hypot(x - c.ox, y - c.oy) < c.R - F * 7 && !(sig && Math.hypot(x - sig.ox, y - sig.oy) < sig.R - F * 7) ? z : null;
    const k = c.k, f = heroe(c.clave), a = c.desde || f, caja = { p: mezcla(a.p, f.p, k), x: mezcla(a.x, f.x, k), y: mezcla(a.y, f.y, k) };
    if (k > .6 && !movil) { /* matriz apagada alrededor del dibujo */ const P = caja.p < F * .7 ? caja.p * 2 : caja.p, x0 = W * .61; g.fillStyle = LUZ; for (const cap of [0, 1, 2]) { g.globalAlpha = .05 * (cap + 1) / 3 * (k - .6) * 2.5; g.beginPath(); for (let x = caja.x + caja.p / 2 - Math.ceil((caja.x - x0) / P) * P; x < W + P; x += P) { const u = clamp((x - x0) / (W * .12)); if (Math.min(2, Math.floor(u * 3)) !== cap) continue; for (let y = caja.y + caja.p / 2 - Math.ceil(caja.y / P) * P; y < H + P; y += P) if (dentro(x, y)) { const r = P * .2; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } } g.fill(); } g.globalAlpha = 1; }
    puntos(g, c.clave, caja, t, c.e, dentro);
  });
}
function capa(clave, ox, oy, desde, ya) { const c = { clave, col: color(clave), ox, oy, R: 0, k: desde ? 0 : 1, desde, e: { on: 1, mx: 0, my: 0, cerca: RATON }, max: Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) + F * 16 }; if (ya || QUIETO) { c.R = c.max; c.k = 1; } escena.capas.push(c); escena.cierra = false; const p = nav.panel.style; p.setProperty('--fondo', c.col[0]); p.setProperty('--acento', c.col[1]); p.setProperty('--luz', LUZ); }

/* ---------- Encender y navegar ---------- */
const deRuta = (id, sub) => CARD.find(c => c.id === (id === 'proyectos' ? sub || 'noteflow' : id));
const lugar = c => { const r = c.el.getBoundingClientRect(); return { x: r.left, y: r.top }; };
function cajaEn(c, clave) { const r = lugar(c); if (clave.startsWith('mas/')) { const i = MAS.findIndex(m => 'mas/' + m.id === clave), n = c.dib === 'mas2'; return { p: c.caja.p, x: r.x + c.caja.x + (n ? i % 4 : i) * 16 * c.caja.p, y: r.y + c.caja.y - 2 * c.caja.p + (n ? Math.floor(i / 4) * 17 * c.caja.p : 0) }; } return { p: c.caja.p, x: r.x + c.caja.x, y: r.y + c.caja.y }; }
let clic = null; addEventListener('click', e => { clic = e.detail ? { x: e.clientX, y: e.clientY } : null; }, true);
const nav = Navegacion({
  volver: 'Yago Iglesias Díaz', ms: 620,
  abrir(id, sub, prev, ya) { paseo = null; const k = claveDe(id, sub), c = deRuta(id, sub), r = lugar(c); enciende(null); if (prev) capa(k, clic?.x ?? W * .8, clic?.y ?? H / 2); else capa(k, clic?.x ?? r.x + c.w / 2, clic?.y ?? r.y + c.h / 2, cajaEn(c, k), ya); },
  cerrar() { const u = escena.capas.at(-1); if (!u) return; const c = CARD.find(c => color(u.clave) === c.col) || CARD[0], r = lugar(c); escena.capas = [u]; u.ox = r.x + c.w / 2; u.oy = r.y + c.h / 2; u.R = Math.min(u.R, u.max = Math.hypot(Math.max(u.ox, W - u.ox), Math.max(u.oy, H - u.oy)) + F * 16); u.desde = cajaEn(c, u.clave); escena.cierra = true; },
  cambia(id, sub) { const k = claveDe(id, sub); if (escena.capas.at(-1)?.clave !== k) capa(k, W * .8, H * .52); },
  foco: id => $('h2 button', deRuta(id).el).focus({ preventScroll: true }),
});
function enciende(id, x, y) { CARD.forEach(c => { const v = c.id === id; if (v !== c.on) { if (x != null) { const r = lugar(c); c.cx = clamp(x - r.x, 0, c.w); c.cy = clamp(y - r.y, 0, c.h); } else if (v) { c.cx = c.w * .5; c.cy = c.h * .5; } c.max = Math.hypot(Math.max(c.cx, c.w - c.cx), Math.max(c.cy, c.h - c.cy)) + 95; if (v) c.R = Math.max(c.R, 30); } c.on = v; c.el.classList.toggle('luz', v); if (!v) { c.el.style.setProperty('--rx', 0); c.el.style.setProperty('--ry', 0); c.e.mx = c.e.my = 0; } }); }
if (RATON) {
  addEventListener('pointermove', e => {
    if (!W) return;
    raton.x = e.clientX; raton.y = e.clientY; paseo = null; if (E.id) return; const c = e.target.closest?.('.c'), k = c && CARD.find(q => q.el === c); enciende(k ? k.id : null, e.clientX, e.clientY);
    if (k) { const r = c.getBoundingClientRect(), u = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1), v = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1), f = 5 * Math.min(1, 330 / c.offsetWidth); c.style.setProperty('--rx', (-v * 7).toFixed(2)); c.style.setProperty('--ry', (u * f * 1.4).toFixed(2)); k.e.mx = u; k.e.my = v; k.e.sel = e.target.closest('[data-sel]')?.dataset.sel || null; }
    /* el perro sigue el cursor también desde otros cards */
    const d = CARD.find(q => q.id === 'watchdog'); if (k !== d) { const r = lugar(d); d.e.mx = clamp((e.clientX - r.x - d.w / 2) / 260, -1, 1); d.e.my = clamp((e.clientY - r.y - d.h / 2) / 260, -1, 1); }
  });
  raiz.addEventListener('pointerleave', () => { raton.x = -999; if (!E.id) enciende(null); });
}
casa.addEventListener('focusin', e => { const c = e.target.closest('.c'); if (c && e.target.matches(':focus-visible')) { paseo = null; enciende(c.id); CARD.find(q => q.el === c).e.sel = e.target.dataset.sel || null; } });
casa.addEventListener('focusout', () => { if (!E.id && !casa.querySelector('.c:hover')) enciende(null); });
/* Al llegar se encienden una vez, de uno en uno; en móvil se enciende el que está en el centro */
let paseo = null; const orden = ['trabajo', 'watchdog', 'sobre', 'keychain', 'noteflow', 'mas', 'tecnologias', 'estudios', 'contacto', 'cv'];
const pasea = () => { if (QUIETO || E.id) return; paseo = 0; const paso = () => { if (paseo == null || E.id) return; if (paseo >= orden.length) { enciende(null); paseo = null; return; } enciende(orden[paseo++]); setTimeout(paso, 1500); }; paso(); };
const centro = () => { if (E.id) return; let m = null, q = 1e9; CARD.forEach(c => { const r = c.el.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - H * .46) + r.left * .08; if (d < q) { q = d; m = c; } }); enciende(m.id); };

const entrada = Entrada(); cuentaDescargas();
let antes = performance.now(), T = 0;
function cuadro(n) {
  const dt = clamp((n - antes) / 1000, 0, .05); antes = n; if (!QUIETO) T += dt;
  const kr = 1 - Math.exp(-10 * dt); if (Math.abs(raton.x - raton.sx) + Math.abs(raton.y - raton.sy) > .5) { if (raton.sx < -900 || raton.x < -900) { raton.sx = raton.x; raton.sy = raton.y; } raton.sx += (raton.x - raton.sx) * kr; raton.sy += (raton.y - raton.sy) * kr; if (!E.id) pintaFondo(); }
  const tapado = escena.capas.length && escena.capas[0].R >= escena.capas[0].max && !escena.cierra;
  if (!tapado) for (const c of CARD) {
    const m = c.on ? c.max : 0, mov = c.R !== m; if (mov) { c.R = QUIETO ? m : m ? Math.min(m, c.R + (c.max * 2.1 + 60) * dt * (1.15 - .6 * c.R / c.max)) : Math.max(0, c.R - c.max * 2.6 * dt); c.txt.forEach(q => q.e.classList.toggle('l', c.R > 0 && Math.hypot(q.x - c.cx, q.y - c.cy) < c.R - 45)); }
    c.e.on += ((c.on ? 1 : 0) - c.e.on) * (QUIETO ? 1 : 1 - Math.exp(-7 * dt)); const fps = mov || c.on ? 0 : 80; if (c.ult < 0 || mov || (!QUIETO && n - c.ult > fps + (c.ult > 0 ? 0 : c.desf))) { pintaCard(c, T); c.ult = n; }
  }
  const C = escena.capas; if (C.length || escena.sucia) {
    const u = C.at(-1); if (escena.cierra && u) { const v = u.max * 1.75; u.R -= v * dt * (.35 + .75 * u.R / u.max) + 2; u.k = clamp(u.R / u.max * 1.5 - .3); if (u.R <= 0 || QUIETO) { C.length = 0; escena.cierra = false; } }
    else C.forEach((c, i) => { if (c.R < c.max) c.R = Math.min(c.max, c.R + c.max * dt * (.55 + 1.5 * c.R / c.max)); if (c.k < 1) c.k = Math.min(1, c.k + dt / 1.05); });
    if (u && u.R >= u.max && C.length > 1) C.splice(0, C.length - 1); C.forEach(c => { c.e.mx = raton.sx < 0 ? 0 : (raton.sx - W * .8) / W * 3; c.e.my = raton.sx < 0 ? 0 : (raton.sy - H / 2) / H * 2; });
    const q = C.map(c => c.k); C.forEach(c => c.k = c.k < 1 ? c.k * c.k * (3 - 2 * c.k) : 1); pintaEscena(T); C.forEach((c, i) => c.k = q[i]); escena.sucia = false;
  }
  requestAnimationFrame(cuadro);
}
let rs; const arranca = () => { medir(); cargaRetrato(() => CARD.forEach(c => c.ult = -1)); nav.inicia(); requestAnimationFrame(n => { cuadro(n); entrada.lista(); }); if (RATON) setTimeout(() => { if (raton.x < 0) pasea(); }, 1500); else { addEventListener('scroll', centro, { passive: true }); setTimeout(centro, 700); } const otra = () => { clearTimeout(rs); rs = setTimeout(() => { medir(); escena.capas.forEach(c => c.max = Math.hypot(W, H) + F * 16); }, 90); }; addEventListener('resize', otra); document.fonts.addEventListener('loadingdone', otra); };
Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 600))]).then(arranca);
