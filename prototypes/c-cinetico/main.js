/*
   ========================================================================
   PORTFOLIO — main.js
   v3.2026 · Brutalist-Mono
   PROTOTYPE C — «Cinético»: kinetic layer at the bottom of this file
   ========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    initSplash();
    initLanguageSelector();
    initNavbar();
    initActiveNav();
    initTabs();
    initShotSwitch();
    initScrollProgress();
    initCopyEmail();
    initCustomCursor();
    initKinetic();
});

/* ────────────────────────────────────────────────────────────
   SPLASH
   ──────────────────────────────────────────────────────────── */
function initSplash() {
    const splash = document.getElementById('splash');
    const logoPath = document.querySelector('.logo-path');

    if (logoPath) {
        const len = logoPath.getTotalLength();
        logoPath.style.strokeDasharray = len;
        logoPath.style.strokeDashoffset = len;
        // Force reflow before animating
        logoPath.getBoundingClientRect();
        logoPath.style.animation = 'drawLogo 1.6s cubic-bezier(0.65, 0, 0.35, 1) forwards';
    }

    setTimeout(() => {
        document.body.classList.add('hero-go');
        document.dispatchEvent(new CustomEvent('splash:done'));
        if (!splash) return;
        splash.classList.add('hidden');
    }, 1700);
}

/* ────────────────────────────────────────────────────────────
   LANGUAGE
   ──────────────────────────────────────────────────────────── */
function initLanguageSelector() {
    const langBtn = document.getElementById('language-toggle');
    const saved = localStorage.getItem('selectedLang') || 'es';
    setLanguage(saved);

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const current = localStorage.getItem('selectedLang') || 'es';
            setLanguage(current === 'es' ? 'en' : 'es');
        });
    }
}

function setLanguage(lang) {
    if (typeof translations === 'undefined' || !translations[lang]) return;
    localStorage.setItem('selectedLang', lang);

    const langSpan = document.querySelector('.current-lang');
    if (langSpan) langSpan.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Translated attributes (aria-label / alt)
    [['data-lang-aria', 'aria-label'], ['data-lang-alt', 'alt']].forEach(([src, attr]) => {
        document.querySelectorAll(`[${src}]`).forEach(el => {
            const value = translations[lang][el.getAttribute(src)];
            if (value) el.setAttribute(attr, value);
        });
    });

    document.documentElement.lang = lang;

    const resumeBtn = document.querySelector('.nav-resume');
    if (resumeBtn) {
        const file = lang === 'en' ? 'CV_Yago_Iglesias_Diaz_en.pdf' : 'CV_Yago_Iglesias_Diaz.pdf';
        resumeBtn.setAttribute('href', `../../documentos/${file}`);
    }

    if (typeof window.kineticOnLang === 'function') window.kineticOnLang(lang);
}

/* ────────────────────────────────────────────────────────────
   NAVBAR (scroll behavior + mobile toggle)
   ──────────────────────────────────────────────────────────── */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');

    let lastScroll = 0;
    const sensitivity = 6;

    window.addEventListener('scroll', () => {
        const y = Math.max(0, window.pageYOffset || document.documentElement.scrollTop);

        if (y > 4) navbar.classList.add('nav-scrolled');
        else navbar.classList.remove('nav-scrolled');

        if (Math.abs(lastScroll - y) <= sensitivity) return;

        if (y > lastScroll && y > navbar.offsetHeight) {
            navbar.classList.add('nav-up');
        } else {
            navbar.classList.remove('nav-up');
        }
        lastScroll = y;
    }, { passive: true });

    // Mobile toggle
    if (toggle && links) {
        toggle.addEventListener('click', () => {
            const open = links.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open);
        });

        // Close on link click
        links.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                if (links.classList.contains('open')) {
                    links.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                }
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!links.contains(e.target) && !toggle.contains(e.target) && links.classList.contains('open')) {
                links.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

/* ────────────────────────────────────────────────────────────
   ACTIVE NAV (IntersectionObserver)
   ──────────────────────────────────────────────────────────── */
function initActiveNav() {
    const sections = document.querySelectorAll('main section[id]');
    const links = document.querySelectorAll('.nav-link[data-section]');
    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                links.forEach(l => {
                    l.classList.toggle('is-active', l.getAttribute('data-section') === id);
                });
            }
        });
    }, {
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(s => observer.observe(s));
}

/* ────────────────────────────────────────────────────────────
   TABS
   ──────────────────────────────────────────────────────────── */
function initTabs() {
    const btns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const panel = document.getElementById(btn.getAttribute('data-tab'));
            if (panel) panel.classList.add('active');
        });
    });
}

/* ────────────────────────────────────────────────────────────
   PROJECT SCREENSHOT SWITCHER
   ──────────────────────────────────────────────────────────── */
function initShotSwitch() {
    document.querySelectorAll('[data-shots]').forEach(media => {
        const imgs = media.querySelectorAll('img[data-shot]');
        const btns = media.querySelectorAll('.shot-btn');

        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                const shot = btn.getAttribute('data-shot');
                imgs.forEach(img => { img.hidden = img.getAttribute('data-shot') !== shot; });
                btns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
                if (typeof window.kineticOnShot === 'function') window.kineticOnShot(media);
            });
        });
    });
}

/* ────────────────────────────────────────────────────────────
   SCROLL PROGRESS BAR
   ──────────────────────────────────────────────────────────── */
function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;

    let ticking = false;
    const update = () => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const pct = max > 0 ? h.scrollTop / max : 0;
        bar.style.transform = `scaleX(${pct})`;
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });
}

/* ────────────────────────────────────────────────────────────
   COPY EMAIL
   ──────────────────────────────────────────────────────────── */
function initCopyEmail() {
    const btn = document.getElementById('mail-copy');
    if (!btn) return;
    const email = 'yago.igle@gmail.com';

    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(email);
        } catch {
            // Fallback: invisible textarea
            const ta = document.createElement('textarea');
            ta.value = email;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }

        const lang = localStorage.getItem('selectedLang') || 'es';
        const T = (typeof translations !== 'undefined' && translations[lang]) || {};
        const labelOk = T.copied || '[ copied ✓ ]';
        const labelDefault = T.copy_email || '[ copy ]';

        btn.textContent = labelOk;
        btn.classList.add('copied');

        setTimeout(() => {
            btn.textContent = labelDefault;
            btn.classList.remove('copied');
        }, 1800);
    });
}

/* ────────────────────────────────────────────────────────────
   CUSTOM CURSOR
   ──────────────────────────────────────────────────────────── */
function initCustomCursor() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const dot = document.querySelector('.cursor-dot');
    if (!dot) return;

    let x = 0, y = 0, tx = 0, ty = 0;

    document.addEventListener('mousemove', (e) => {
        tx = e.clientX;
        ty = e.clientY;
    });

    const tick = () => {
        x += (tx - x) * 0.3;
        y += (ty - y) * 0.3;
        dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    const interactive = 'a, button, .tab-btn, .repo-card, .term-card, .proj-card, [data-tab]';
    document.body.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactive)) document.body.classList.add('cursor-active');
    });
    document.body.addEventListener('mouseout', (e) => {
        if (e.target.closest(interactive)) document.body.classList.remove('cursor-active');
    });
}


/* ════════════════════════════════════════════════════════════
   KINETIC LAYER — prototype C «Cinético»
   One rAF loop reads scroll velocity + cursor and drives:
   hero line drift/skew, blob follow + deform, section skew,
   giant numbers, marquee speed, magnets, HUD. Reveals use a
   single IntersectionObserver; everything animates transform /
   opacity / clip-path only. Disabled entirely on reduced motion.
   ════════════════════════════════════════════════════════════ */
const KIN = {
    on: false,
    fine: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    state: null,
    io: null,
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function initKinetic() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !document.documentElement.classList.contains('kinetic')) return;
    KIN.on = true;

    kSplitHero();
    kSplitChars(document.querySelector('.contact-title'));
    kInitReveals();
    kInitImages();
    kInitTabInk();
    kInitAnchorWipe();
    kInitCursorLabel();

    const marquee = kInitMarquee();
    const magnets = KIN.fine ? kInitMagnets() : null;
    if (KIN.fine) kInitTrail();

    kStartLoop({ marquee, magnets });

    window.kineticOnLang = kOnLang;
    window.kineticOnShot = kOnShot;
}

/* ── Character splitting ─────────────────────────────────── */
function kSplitChars(el, start = 0) {
    if (!el) return start;
    let i = start;
    [...el.childNodes].forEach(node => {
        if (node.nodeType !== Node.TEXT_NODE) return;
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(part));
                return;
            }
            const w = document.createElement('span');
            w.className = 'w';
            w.setAttribute('aria-hidden', 'true');
            for (const c of part) {
                const s = document.createElement('span');
                s.className = 'ch';
                s.style.setProperty('--i', i++);
                s.textContent = c;
                w.appendChild(s);
            }
            frag.appendChild(w);
        });
        node.replaceWith(frag);
    });
    if (el.classList.contains('contact-title')) {
        el.setAttribute('aria-label', el.textContent.trim());
    }
    return i;
}

function kSplitHero() {
    let n = 0;
    document.querySelectorAll('.hero-line').forEach(line => { n = kSplitChars(line, n); });
    document.querySelectorAll('.hero .meta-block').forEach((b, i) => b.style.setProperty('--i', i));
}

/* ── Reveals ─────────────────────────────────────────────── */
function kInitReveals() {
    const mark = (sel, kind, stagger = 0, mod = 0) => {
        document.querySelectorAll(sel).forEach((el, i) => {
            if (kind) el.dataset.k = kind;
            if (stagger) el.style.setProperty('--d', (mod ? i % mod : i) * stagger);
            el.classList.add('k-io');
        });
    };
    const addClass = (sel, cls) => document.querySelectorAll(sel).forEach(el => el.classList.add(cls, 'k-io'));

    addClass('.section-rule, .section-rule-end, .proj-line, .stack-line, .footer-rule', 'k-draw');
    addClass('.section-path > span, .stack-comment, .proj-name, .contact-prompt', 'k-wipe');
    mark('.about-bio', 'rise');
    mark('.stack-grid', 'list');
    document.querySelectorAll('.stack-grid').forEach(g => {
        g.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--d', i * 45));
    });
    mark('.tabs-nav', 'rise');
    mark('.proj-card', 'rise');
    document.querySelectorAll('.proj-card').forEach(card => {
        card.querySelectorAll('.meta-row').forEach((r, i) => {
            r.dataset.k = 'tick';
            r.style.setProperty('--d', 250 + i * 70);
            r.classList.add('k-io');
        });
    });
    mark('.proj-desc', 'rise');
    mark('.repo-card', 'rise', 90, 3);
    mark('.contact-text, .contact-mail, .contact-btn', 'rise', 110);
    addClass('.contact-title, .tabs-content', 'k-io');

    document.querySelectorAll('.tab-panel').forEach(p => {
        p.querySelectorAll('.term-card').forEach((c, i) => c.style.setProperty('--i', i));
    });

    KIN.io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add('in');
            KIN.io.unobserve(e.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    // Start observing once the splash shutter opens, so nothing plays behind it
    const start = () => document.querySelectorAll('.k-io').forEach(el => KIN.io.observe(el));
    if (document.body.classList.contains('hero-go')) start();
    else document.addEventListener('splash:done', start, { once: true });
}

function kReplay(el) {
    el.classList.remove('in');
    void el.offsetWidth; // restart CSS animations
    el.classList.add('in');
}

/* ── Images: stripe reveal + glitch ghosts ───────────────── */
function kInitImages() {
    document.querySelectorAll('.proj-image, .about-photo').forEach(box => {
        const stripes = document.createElement('span');
        stripes.className = 'k-stripes';
        stripes.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 8; i++) {
            const b = document.createElement('i');
            b.style.setProperty('--i', i);
            stripes.appendChild(b);
        }
        box.appendChild(stripes);
        box.dataset.k = 'stripes';
        box.classList.add('k-io');

        if (box.classList.contains('proj-image')) {
            ['a', 'b'].forEach(k => {
                const g = document.createElement('span');
                g.className = `k-ghost k-ghost-${k}`;
                g.setAttribute('aria-hidden', 'true');
                box.appendChild(g);
            });
            kSyncShot(box);
        }
    });
}

function kSyncShot(box) {
    const img = [...box.querySelectorAll('img')].find(i => !i.hidden);
    if (img) box.style.setProperty('--shot', `url("${img.getAttribute('src')}")`);
}

function kOnShot(media) {
    const box = media.querySelector('.proj-image');
    if (!box) return;
    kSyncShot(box);
    kReplay(box); // stripes sweep again over the new screenshot
}

function kInitCursorLabel() {
    const dot = document.querySelector('.cursor-dot');
    if (!dot || !KIN.fine) return;
    document.body.addEventListener('mouseover', e => {
        if (e.target.closest('.proj-image')) document.body.classList.add('cursor-view');
    });
    document.body.addEventListener('mouseout', e => {
        if (e.target.closest('.proj-image') && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.proj-image'))) {
            document.body.classList.remove('cursor-view');
        }
    });
    kSetCursorLabel(localStorage.getItem('selectedLang') || 'es');
}

function kSetCursorLabel(lang) {
    const dot = document.querySelector('.cursor-dot');
    if (dot) dot.setAttribute('data-label', lang === 'en' ? 'open ↗' : 'abrir ↗');
}

/* ── Tabs: stepped ink indicator ─────────────────────────── */
function kInitTabInk() {
    const nav = document.querySelector('.tabs-nav');
    if (!nav) return;
    const ink = document.createElement('span');
    ink.className = 'tab-ink no-anim';
    ink.setAttribute('aria-hidden', 'true');
    nav.appendChild(ink);
    nav.classList.add('has-ink');

    const place = () => {
        const btn = nav.querySelector('.tab-btn.active');
        if (!btn) return;
        ink.style.width = Math.max(0, btn.offsetWidth - 28) + 'px';
        ink.style.transform = `translateX(${btn.offsetLeft + 14}px)`;
    };
    KIN.placeInk = place;
    place();
    requestAnimationFrame(() => requestAnimationFrame(() => ink.classList.remove('no-anim')));

    nav.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', place));
    window.addEventListener('resize', place);
    if (document.fonts) document.fonts.ready.then(place);
}

/* ── Anchor navigation: stepped coral wipe + instant jump ── */
function kInitAnchorWipe() {
    const wipe = document.querySelector('.k-navwipe');
    if (!wipe || !wipe.animate) return;
    const pathEl = wipe.querySelector('.k-navwipe-path');
    let busy = false;

    document.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]');
        if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const id = a.getAttribute('href').slice(1);
        const target = id && document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        if (busy) return;
        busy = true;

        const label = target.querySelector('.section-path [data-lang]');
        pathEl.textContent = label ? label.textContent.trim() : '~/';
        wipe.classList.add('on');

        const opts = { duration: 300, easing: 'steps(8, end)', fill: 'forwards' };
        const enter = wipe.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], opts);
        enter.onfinish = () => {
            const html = document.documentElement;
            html.style.scrollBehavior = 'auto';
            window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY);
            html.style.scrollBehavior = '';
            history.replaceState(null, '', '#' + id);
            if (KIN.state) { KIN.state.ly = window.scrollY; KIN.state.v = 0; }

            setTimeout(() => {
                const leave = wipe.animate([{ clipPath: 'inset(0 0 0 0%)' }, { clipPath: 'inset(0 0 0 100%)' }], { ...opts, duration: 340 });
                leave.onfinish = () => {
                    wipe.classList.remove('on');
                    enter.cancel();
                    leave.cancel();
                    busy = false;
                };
            }, 200);
        };
    });
}

/* ── Marquee ─────────────────────────────────────────────── */
function kInitMarquee() {
    const box = document.querySelector('.k-marquee');
    if (!box) return null;
    const rows = [...box.querySelectorAll('.k-row')].map(row => ({
        row,
        src: row.querySelector('.k-track'),
        speed: parseFloat(row.dataset.speed) || 1,
        big: row.classList.contains('k-row-big'),
        w: 0,
        x: 0,
    }));

    const measure = () => {
        rows.forEach(r => {
            r.row.querySelectorAll('.k-track.k-clone').forEach(c => c.remove());
            r.w = r.src.getBoundingClientRect().width;
            if (!r.w) return;
            const copies = Math.ceil(box.clientWidth / r.w) + 1;
            for (let i = 0; i < copies; i++) {
                const c = r.src.cloneNode(true);
                c.classList.add('k-clone');
                r.row.appendChild(c);
            }
            r.x = r.speed < 0 ? -r.w / 2 : 0;
        });
    };
    measure();
    if (document.fonts) document.fonts.ready.then(measure);
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(measure, 150); });
    return { box, rows };
}

/* ── Magnetic elements ───────────────────────────────────── */
function kInitMagnets() {
    const mags = [...document.querySelectorAll('[data-magnet]')].map(el => ({
        el, x: 0, y: 0, tx: 0, ty: 0, live: false,
        k: el.matches('.contact-btn') ? 0.38 : el.closest('.social-rail, .footer-social') ? 0.45 : 0.3,
    }));
    mags.forEach(m => {
        m.el.addEventListener('pointermove', e => {
            const r = m.el.getBoundingClientRect();
            const cx = r.left - m.x + r.width / 2;
            const cy = r.top - m.y + r.height / 2;
            m.tx = (e.clientX - cx) * m.k;
            m.ty = (e.clientY - cy) * m.k;
            m.live = true;
        });
        m.el.addEventListener('pointerleave', () => { m.tx = 0; m.ty = 0; });
    });
    return mags;
}

/* ── Mono cursor trail (types a line of code as you move) ── */
function kInitTrail() {
    const box = document.querySelector('.k-trail');
    if (!box || !box.animate) return;
    const N = 28;
    const pool = Array.from({ length: N }, () => box.appendChild(document.createElement('span')));
    const code = 'yago.build();─►ship();{}<>/*01*/';
    let idx = 0, p = 0, lx = -999, ly = -999;

    document.addEventListener('mousemove', e => {
        const dx = e.clientX - lx, dy = e.clientY - ly;
        if (dx * dx + dy * dy < 24 * 24) return;
        lx = e.clientX; ly = e.clientY;
        const ch = code[idx++ % code.length];
        const s = pool[p++ % N];
        s.textContent = ch;
        s.classList.toggle('hot', /[(){}<>─►;*/]/.test(ch));
        const x = e.clientX + 12, y = e.clientY + 10;
        s.animate([
            { transform: `translate(${x}px, ${y}px)`, opacity: 0.95 },
            { transform: `translate(${x}px, ${y + 30}px)`, opacity: 0 },
        ], { duration: 760, easing: 'steps(6, end)', fill: 'forwards' });
    }, { passive: true });
}

/* ── Language change: replay the kinetic bits ────────────── */
function kOnLang(lang) {
    if (!KIN.on) return;
    const title = document.querySelector('.contact-title');
    if (title && !title.querySelector('.ch')) {
        kSplitChars(title);
        if (title.classList.contains('in')) kReplay(title);
    }
    document.querySelectorAll('.k-wipe.in').forEach(kReplay);
    kSetCursorLabel(lang);
    if (KIN.placeInk) KIN.placeInk();
}

/* ── The loop ────────────────────────────────────────────── */
function kStartLoop({ marquee, magnets }) {
    const st = {
        y: window.scrollY, ly: window.scrollY, v: 0, dir: 1,
        mx: window.innerWidth / 2, my: window.innerHeight / 2,
        sx: window.innerWidth / 2, sy: window.innerHeight / 2,
        moved: false, t: performance.now(),
    };
    KIN.state = st;

    window.addEventListener('mousemove', e => { st.mx = e.clientX; st.my = e.clientY; st.moved = true; }, { passive: true });

    const hero = document.querySelector('.hero');
    const heroLines = [...document.querySelectorAll('.hero-line')];
    const heroMeta = document.querySelector('.hero-meta');
    const heroArrow = document.querySelector('.hero-arrow');
    const heroChars = [...document.querySelectorAll('.hero-name .ch')];
    const blob = document.querySelector('.hero-blob');
    const sections = [...document.querySelectorAll('main .section')].map(el => ({
        el, giant: el.querySelector('.k-giant'), skewed: false,
    }));
    const hud = document.querySelector('.k-hud');
    const hudCells = document.querySelector('.k-hud-cells');
    const hudPct = document.querySelector('.k-hud-pct');
    const hudDir = document.querySelector('.k-hud-dir');

    // Visibility gates (cheap: only work on what's on screen)
    const visible = new Set();
    const vio = new IntersectionObserver(entries => {
        entries.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
    });
    [hero, marquee && marquee.box, ...sections.map(s => s.el)].filter(Boolean).forEach(el => vio.observe(el));

    const lineSpeed = [-0.32, 0.22, -0.12];
    const weights = new Map();
    let first = true, hudY = -1, lastArrow = 0, lastPct = -1, lastDir = '', marqueeSkew = 0;

    const frame = now => {
        const dt = clamp((now - st.t) / 16.667, 0.25, 4);
        st.t = now;

        /* READ */
        const y = window.scrollY;
        const dy = y - st.ly;
        st.ly = y;
        if (dy) st.dir = dy > 0 ? 1 : -1;
        st.v += (clamp(dy / dt, -90, 90) - st.v) * 0.2;
        if (Math.abs(st.v) < 0.02) st.v = 0;
        st.sx += (st.mx - st.sx) * Math.min(1, 0.07 * dt);
        st.sy += (st.my - st.sy) * Math.min(1, 0.07 * dt);
        const vw = window.innerWidth, vh = window.innerHeight;

        const heroOn = visible.has(hero);
        let charRects = null;
        if (heroOn && KIN.fine && (st.moved || dy) && document.body.classList.contains('hero-go')) {
            charRects = heroChars.map(c => c.getBoundingClientRect());
        }
        const secRects = sections.map(s => (visible.has(s.el) ? s.el.getBoundingClientRect() : null));
        let maxScroll = 0;
        if (y !== hudY) { maxScroll = document.documentElement.scrollHeight - vh; hudY = y; }

        // Idle guard: nothing scrolled, no velocity left, cursor-follow settled
        const busy = dy !== 0 || st.v !== 0 || st.moved || first ||
            Math.abs(st.mx - st.sx) > 0.5 || Math.abs(st.my - st.sy) > 0.5;
        first = false;

        /* WRITE */
        // Hero — lines drift at different speeds + lean with velocity
        if (heroOn && busy) {
            const skx = clamp(-st.v * 0.35, -9, 9);
            heroLines.forEach((l, i) => {
                l.style.transform = `translate3d(${(y * lineSpeed[i]).toFixed(1)}px,0,0) skewX(${skx.toFixed(2)}deg)`;
            });
            if (heroMeta) {
                heroMeta.style.transform = `translate3d(0,${(y * 0.18).toFixed(1)}px,0)`;
                heroMeta.style.opacity = clamp(1 - y / (vh * 0.85), 0, 1).toFixed(3);
            }
            // Arrow fires forward in hard 24px steps as you scroll
            if (heroArrow) {
                const n = Math.floor(y / 30);
                if (n !== lastArrow) { heroArrow.style.transform = `translate3d(${n * 24}px,0,0)`; lastArrow = n; }
            }
            // Blob — follows cursor a little, stretches with scroll speed
            if (blob) {
                const fx = ((st.sx / vw) - 0.5) * 90;
                const fy = ((st.sy / vh) - 0.5) * 70 + y * 0.3;
                const s = Math.min(Math.abs(st.v) * 0.012, 0.45);
                blob.style.transform =
                    `translate3d(${fx.toFixed(1)}px,${fy.toFixed(1)}px,0) rotate(${clamp(st.v * 0.4, -25, 25).toFixed(2)}deg) scale(${(1 - s * 0.45).toFixed(3)},${(1 + s).toFixed(3)})`;
            }
            // Letters near the cursor lose weight (quantised in steps of 100)
            if (charRects) {
                charRects.forEach((r, i) => {
                    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
                    const d = Math.hypot(st.mx - cx, st.my - cy);
                    const t = clamp(1 - d / 220, 0, 1);
                    const w = Math.round((700 - t * 500) / 100) * 100;
                    if (weights.get(i) !== w) { heroChars[i].style.fontWeight = w; weights.set(i, w); }
                });
            }
        }

        // Sections — skew with velocity, giant numbers slide across
        const skew = clamp(-st.v * 0.05, -1.4, 1.4);
        if (busy) sections.forEach((s, i) => {
            const r = secRects[i];
            if (!r) {
                if (s.skewed) { s.el.style.transform = ''; s.skewed = false; }
                return;
            }
            if (Math.abs(skew) > 0.01) {
                s.el.style.transform = `skewY(${skew.toFixed(3)}deg)`;
                s.skewed = true;
            } else if (s.skewed) {
                s.el.style.transform = '';
                s.skewed = false;
            }
            if (s.giant) {
                const p = (r.top + Math.min(r.height, vh) / 2 - vh / 2) / vh;
                s.giant.style.transform = `translate3d(${(p * vw * 0.24).toFixed(1)}px,${(p * 60).toFixed(1)}px,0)`;
                s.giant.classList.toggle('hot', Math.abs(p) < 0.3);
            }
        });

        // Marquee — base drift + scroll velocity, direction follows scroll
        if (marquee && visible.has(marquee.box)) {
            const boost = 0.6 + Math.abs(st.v) * 0.45;
            marqueeSkew += (clamp(-st.v * 0.25, -12, 12) - marqueeSkew) * 0.2;
            marquee.rows.forEach(r => {
                if (!r.w) return;
                r.x -= boost * r.speed * st.dir * dt;
                if (r.x <= -r.w) r.x += r.w;
                if (r.x > 0) r.x -= r.w;
                r.row.style.transform = r.big
                    ? `translate3d(${r.x.toFixed(1)}px,0,0) skewX(${marqueeSkew.toFixed(2)}deg)`
                    : `translate3d(${r.x.toFixed(1)}px,0,0)`;
            });
        }

        // Magnets — spring toward pointer offset
        if (magnets) {
            magnets.forEach(m => {
                if (!m.live) return;
                m.x += (m.tx - m.x) * Math.min(1, 0.2 * dt);
                m.y += (m.ty - m.y) * Math.min(1, 0.2 * dt);
                if (m.tx === 0 && m.ty === 0 && Math.abs(m.x) < 0.1 && Math.abs(m.y) < 0.1) {
                    m.x = m.y = 0; m.live = false;
                    m.el.style.translate = '';
                    return;
                }
                m.el.style.translate = `${m.x.toFixed(2)}px ${m.y.toFixed(2)}px`;
            });
        }

        // HUD
        if (hudPct && maxScroll > 0) {
            const pct = Math.round(clamp(y / maxScroll, 0, 1) * 100);
            if (pct !== lastPct) {
                lastPct = pct;
                const cells = Math.round(pct / 10);
                hudCells.textContent = '█'.repeat(cells) + '·'.repeat(10 - cells);
                hudPct.textContent = String(pct).padStart(3, '0') + '%';
                hud.classList.toggle('is-done', pct >= 97); // get out of the footer's way
            }
        }
        const dirChar = Math.abs(st.v) < 0.3 ? '·' : st.v > 0 ? '↓' : '↑';
        if (hudDir && dirChar !== lastDir) { hudDir.textContent = dirChar; lastDir = dirChar; }

        st.moved = false;
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
}
