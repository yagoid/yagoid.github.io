/* Navegación entre la portada y las secciones, por el hash de la dirección. main.js pinta y se engancha a los avisos de abrir, cerrar y cambiar. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const RATON = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mezcla = (a, b, k) => a + (b - a) * k;
const suave = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const E = { id: null, sub: null };

/* avisos: abrir(id, sub, anterior), cerrar(id), sub(id, sub) */
function Navegacion({ volver, abrir, cerrar, cambia, ms = 700, foco }) {
  const p = document.createElement('main'); p.id = 'abierta'; p.setAttribute('aria-live', 'polite');
  p.innerHTML = `<div class="barra"><button class="volver" data-go="">${volver}</button><nav aria-label="${tx('Secciones', 'Sections')}">${SECCIONES.map(s => `<button data-go="${s.id}">${s.n}</button>`).join('')}${IDIOMA}</nav></div>` +
    SECCIONES.map(s => `<section class="hoja" data-hoja="${s.id}" aria-label="${s.n}"><h2 tabindex="-1">${s.n}</h2><div class="f">${s.todo}</div></section>`).join('');
  document.body.append(p);
  /* diagramas ampliados */
  const lupa = document.createElement('dialog'); lupa.id = 'lupa'; lupa.setAttribute('aria-label', tx('Diagrama ampliado', 'Enlarged diagram')); lupa.innerHTML = `<button class="cierra">${tx('Cerrar', 'Close')}</button><div></div>`; document.body.append(lupa);
  lupa.addEventListener('click', e => { if (e.target.closest('.cierra') || !e.target.closest('img')) lupa.close(); });
  const amplia = im => { const c = im.cloneNode(), s = $('div', lupa); c.removeAttribute('loading'); s.replaceChildren(c); lupa.style.setProperty('--fondo', p.style.getPropertyValue('--fondo')); lupa.showModal(); s.scrollLeft = 0; };
  /* los vídeos solo se cargan y corren en la ficha abierta; un clic los para o los sigue */
  const videos = () => $$('video', p).forEach(v => { const s = E.id && v.closest('.hoja.on') && v.closest('.ficha.on'); if (!s) v.pause(); else if (!QUIETO && !v.dataset.parado) v.play().catch(e => { if (e.name === 'NotAllowedError') v.controls = true; }); });
  $$('video', p).forEach(v => { if (!QUIETO) v.addEventListener('click', () => { if (v.controls) return; if (v.paused) { delete v.dataset.parado; v.play(); } else { v.dataset.parado = 1; v.pause(); } }); });
  let reloj;
  const pintaSub = () => { marcaSub(); videos(); };
  const marcaSub = () => { const h = $('.hoja.on', p), fs = h ? $$('.ficha', h) : []; if (!fs.length) { E.sub = null; return; } if (!fs.some(f => f.dataset.sub === E.sub)) E.sub = fs[0].dataset.sub; fs.forEach(f => f.classList.toggle('on', f.dataset.sub === E.sub)); $$('[data-pick]', h).forEach(b => b.setAttribute('aria-current', b.dataset.pick === E.sub)); };
  const muestra = () => {
    $$('.hoja', p).forEach(h => h.classList.toggle('on', h.dataset.hoja === E.id)); $$('.barra nav button', p).forEach(b => { const yo = b.dataset.go === E.id; b.setAttribute('aria-current', yo); if (yo && innerWidth <= 760) b.parentNode.scrollLeft = b.offsetLeft - 60; });
    pintaSub(); const f = $('.hoja.on .f', p); if (f) f.scrollTop = 0;
  };
  const ruta = primera => {
    const [a, b] = location.hash.slice(1).split('/'), antes = E.id, sAntes = E.sub, id = SECCIONES.some(s => s.id === a) ? a : null;
    E.id = id; E.sub = b || null; clearTimeout(reloj); document.body.dataset.abierta = id || '';
    const casa = $('#casa'); casa.inert = !!id;
    if (id === antes) { if (id) { pintaSub(); if (E.sub !== sAntes) { $('.hoja.on .f', p).scrollTop = 0; cambia?.(id, E.sub); } } return; }
    p.classList.remove('lista');
    if (!id) { videos(); p.classList.remove('on'); cerrar(antes); foco?.(antes); return; }
    const t = primera === true || QUIETO ? 0 : ms;
    p.classList.add('on');
    if (antes) { reloj = setTimeout(() => { muestra(); requestAnimationFrame(() => p.classList.add('lista')); }, t * .55); }
    else { muestra(); reloj = setTimeout(() => { p.classList.add('lista'); if (primera !== true) $('.hoja.on h2', p).focus({ preventScroll: true }); }, t); }
    if (!E.sub) { const f = $(`[data-hoja="${id}"] .ficha`, p); if (f) E.sub = f.dataset.sub; }
    abrir(id, E.sub, antes, primera === true);
  };
  const ir = a => { const h = a ? '#' + a : ''; if (location.hash === h) return; history.pushState(null, '', h || location.pathname + location.search); ruta(); };
  addEventListener('popstate', ruta); 
  document.addEventListener('click', ev => {
    const am = ev.target.closest('[data-amplia]'); if (am) return amplia($('img', am));
    if (ev.target.closest('[data-baja]')) return $('.hoja.on .ficha.on .dentro', p).scrollIntoView({ behavior: QUIETO ? 'auto' : 'smooth' });
    const g = ev.target.closest('[data-go]'); if (g) return ir(g.dataset.go);
    const c = ev.target.closest('[data-copia]'); if (c) { navigator.clipboard?.writeText(c.dataset.copia).then(() => { c.textContent = tx('Copiado', 'Copied'); setTimeout(() => c.textContent = tx('Copiar el correo', 'Copy the email'), 1800); }); return; }
    /* cambio de idioma: se recuerda y se mantiene la sección abierta */
    const i = ev.target.closest('.idioma'); if (i) { try { localStorage.setItem('selectedLang', i.lang); sessionStorage.setItem('sinEntrada', 1); } catch { } i.href = i.pathname + location.hash; return; }
    if (ev.target.closest('a')) return;
    const t = ev.target.closest('#casa [data-id]'); if (t) ir(t.dataset.id);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && E.id && !lupa.open) ir(''); });
  return { ir, inicia: () => ruta(true), panel: p };
}
