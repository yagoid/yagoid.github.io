/*
   ========================================================================
   PORTFOLIO — main.js
   v3.2026 · Brutalist-Mono
   PROTOTYPE B · BLUEPRINT — the grid and the hairlines draw themselves
   ========================================================================
*/

const BP = {
    motion: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    fine: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
};
const ROOT = document.documentElement;

document.addEventListener('DOMContentLoaded', () => {
    initBlueprint();          // prepares markup hooks before anything is shown
    initSplash();
    initLanguageSelector();
    initNavbar();
    initActiveNav();
    initTabs();
    initShotSwitch();
    initScrollProgress();
    initCopyEmail();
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

    // Blueprint: the splash "measures the sheet" (viewport size)
    if (BP.motion && splash) {
        countTo(splash.querySelector('.bp-splash-w'), window.innerWidth, 1150);
        countTo(splash.querySelector('.bp-splash-h'), window.innerHeight, 1150);
    }

    setTimeout(() => document.dispatchEvent(new Event('bp:intro')), BP.motion ? 1380 : 0);

    setTimeout(() => {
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
    setLanguage(saved, false);

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const current = localStorage.getItem('selectedLang') || 'es';
            setLanguage(current === 'es' ? 'en' : 'es', true);
        });
    }
}

function setLanguage(lang, animate) {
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

    document.dispatchEvent(new CustomEvent('bp:lang', { detail: { lang, animate: !!animate } }));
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
   TABS  (+ blueprint: elastic ink, cards re-build, timeline re-trace)
   ──────────────────────────────────────────────────────────── */
function initTabs() {
    const btns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('active')) return;
            btns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const panel = document.getElementById(btn.getAttribute('data-tab'));
            if (panel) panel.classList.add('active');

            if (BP.moveInk) BP.moveInk(btn, true);
            if (panel) {
                // Cards already drawn once get re-plotted; first-timers are left to the observer
                panel.querySelectorAll('.bp-build.bp-in').forEach((card, i) => build(card, 120 + i * 130));
                if (BP.retrace) BP.retrace(panel);
            }
        });
    });
}

/* ────────────────────────────────────────────────────────────
   PROJECT SCREENSHOT SWITCHER  (+ blueprint: plotter re-wipe)
   ──────────────────────────────────────────────────────────── */
function initShotSwitch() {
    document.querySelectorAll('[data-shots]').forEach(media => {
        const imgs = media.querySelectorAll('img[data-shot]');
        const btns = media.querySelectorAll('.shot-btn');

        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                const shot = btn.getAttribute('data-shot');
                let shown = null;
                imgs.forEach(img => {
                    img.hidden = img.getAttribute('data-shot') !== shot;
                    if (!img.hidden) shown = img;
                });
                btns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
                if (shown) plotImage(shown);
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
        const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
        bar.style.width = pct + '%';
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

        // Blueprint: the mail box frame flashes lime
        const box = btn.closest('.contact-mail');
        if (box && BP.motion) restartClass(box, 'bp-flash');

        setTimeout(() => {
            btn.textContent = labelDefault;
            btn.classList.remove('copied');
        }, 1800);
    });
}

/* ========================================================================
   BLUEPRINT LAYER
   One rAF ticker drives every scroll/pointer-linked effect; reveals are
   IntersectionObserver-driven; everything animates transform / opacity /
   clip-path. Hidden start states live behind html.bp-motion only.
   ======================================================================== */

const S = { sy: window.scrollY, vh: window.innerHeight, vw: window.innerWidth, mx: -9999, my: -9999, mouseIn: false, vel: 0 };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad = (n, l = 4) => String(Math.max(0, Math.round(n))).padStart(l, '0');
const easeOut = t => 1 - Math.pow(1 - t, 3);

const Ticker = (() => {
    const tasks = [];
    let raf = 0;
    let lastSy = window.scrollY;
    const frame = (t) => {
        raf = 0;
        const sy = window.scrollY;
        S.vel = S.vel * 0.72 + (sy - lastSy) * 0.28;
        if (Math.abs(S.vel) < 0.03) S.vel = 0;
        lastSy = sy;
        S.sy = sy;
        let again = S.vel !== 0;
        for (const fn of tasks) { if (fn(t)) again = true; }
        if (again) kick();
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    return { add(fn) { tasks.push(fn); kick(); }, kick };
})();

const Layout = { secs: [], heroH: 1, max: 1, subs: [] };

function measureLayout() {
    const sy = window.scrollY;
    S.vh = window.innerHeight;
    S.vw = window.innerWidth;
    Layout.max = Math.max(1, ROOT.scrollHeight - window.innerHeight);
    Layout.secs = [...document.querySelectorAll('main section[id]')].map(el => ({
        el, id: el.id, top: el.getBoundingClientRect().top + sy
    }));
    const hero = document.querySelector('.hero');
    Layout.heroH = hero ? Math.max(1, hero.offsetHeight) : 1;
    Layout.subs.forEach(fn => fn());
    Ticker.kick();
}

function countTo(el, target, dur, digits = 4) {
    if (!el) return;
    const t0 = performance.now();
    const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = pad(target * easeOut(k), digits);
        if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function scramble(el, final, dur = 520) {
    if (!el) return;
    if (!BP.motion) { el.textContent = final; return; }
    const t0 = performance.now();
    const glyphs = '0123456789';
    const step = (t) => {
        const k = (t - t0) / dur;
        if (k >= 1) { el.textContent = final; return; }
        el.textContent = final.split('').map((c, i) =>
            k > (i + 1) / (final.length + 1) || c === ' ' ? c : glyphs[(Math.random() * 10) | 0]
        ).join('');
        requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function restartClass(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}

function setChars(el, msPerChar) {
    const n = Math.max(1, el.textContent.trim().length);
    el.style.setProperty('--n', n);
    if (msPerChar) el.style.setProperty('--bp-tdur', Math.min(900, Math.max(240, n * msPerChar)) + 'ms');
}

/* "Plot" an element: frame strokes, then header, then content */
function build(el, delay = 0) {
    clearTimeout(el._bpT);
    el.style.setProperty('--bp-d', delay + 'ms');
    el.classList.remove('bp-in', 'bp-done');
    void el.offsetWidth;
    el.classList.add('bp-in');
    const dur = parseInt(el.dataset.bpDur, 10) || 1400;
    el._bpT = setTimeout(() => el.classList.add('bp-done'), delay + dur);
}

/* Plotter wipe for an image (used on screenshot switch) */
function plotImage(img) {
    if (!BP.motion || !img.animate) return;
    const ease = 'cubic-bezier(0.65, 0, 0.35, 1)';
    img.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 720, easing: ease });
    const scan = img.parentElement.querySelector('.bp-scanline');
    if (scan) scanOnce(scan, 720);
}

function scanOnce(scan, duration = 900) {
    if (!scan.animate) return;
    scan.animate([
        { transform: 'translate3d(0,0,0)', opacity: 1 },
        { transform: 'translate3d(0,92%,0)', opacity: 1, offset: 0.92 },
        { transform: 'translate3d(0,100%,0)', opacity: 0 }
    ], { duration, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
}

function onEnter(targets, cb, { threshold = 0.15, margin = '0px 0px -8% 0px' } = {}) {
    const els = [...targets];
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach((el, i) => cb(el, i)); return; }
    const io = new IntersectionObserver(entries => {
        let i = 0;
        entries.forEach(e => {
            const r = e.boundingClientRect;
            if (e.isIntersecting || (r.height > 0 && r.bottom < 0)) {
                io.unobserve(e.target);
                cb(e.target, i++);
            }
        });
    }, { threshold, rootMargin: margin });
    els.forEach(el => io.observe(el));
}

/* ── setup ─────────────────────────────────────────────────── */
function initBlueprint() {
    prepHero();
    prepSectionHeads();
    prepTypes();
    prepCards();
    prepMisc();

    initTimeline();
    initRuler();
    initTabInk();
    initScrollScene();

    if (BP.motion) {
        initGridCanvas();
        if (BP.fine) { initPointer(); initMeasure(); }
    }

    initReveals();
    document.addEventListener('bp:intro', startIntro, { once: true });
    document.addEventListener('bp:lang', onLangChange);

    window.addEventListener('scroll', Ticker.kick, { passive: true });
    let rq = 0;
    const queueMeasure = () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; measureLayout(); }); };
    window.addEventListener('resize', queueMeasure);
    window.addEventListener('load', queueMeasure);
    if ('ResizeObserver' in window) new ResizeObserver(queueMeasure).observe(document.body);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueMeasure);
    measureLayout();
}

function prepHero() {
    const eb = document.querySelector('.eyebrow');
    if (eb) {
        const s = document.createElement('span');
        s.textContent = eb.textContent;
        eb.textContent = '';
        eb.append(s);
        s.classList.add('bp-type');
        setChars(s, 30);
        s.style.setProperty('--bp-delay', '120ms');
    }
    const D = [240, 520, 860];
    const MS = [85, 62, 42];
    document.querySelectorAll('.hero-line').forEach((l, i) => {
        l.classList.add('bp-type');
        setChars(l, MS[i] || 50);
        l.style.setProperty('--bp-delay', (D[i] || 900) + 'ms');
    });
    document.querySelectorAll('.meta-block').forEach((b, i) => {
        b.style.setProperty('--i', i);
        const v = b.querySelector('.meta-val');
        if (v) {
            v.classList.add('bp-type');
            setChars(v, 22);
            v.style.setProperty('--bp-delay', (780 + i * 95) + 'ms');
        }
    });
    const rule = document.querySelector('.hero-rule');
    if (rule) {
        rule.classList.add('bp-type');
        rule.style.setProperty('--n', 52);
        rule.style.setProperty('--bp-tdur', '720ms');
        rule.style.setProperty('--bp-delay', '1150ms');
    }
    document.querySelectorAll('.social-rail li').forEach((li, i) => li.style.setProperty('--i', i));
}

function prepSectionHeads() {
    document.querySelectorAll('.section-head').forEach(head => {
        head.classList.add('bp-head');
        const rule = head.querySelector('.section-rule');
        if (rule) {
            [...rule.childNodes].forEach((n, i) => {
                if (n.nodeType !== 3) return;
                const s = document.createElement('span');
                s.className = i === 0 ? 'bp-corner' : 'bp-run bp-type';
                s.textContent = n.textContent;
                n.replaceWith(s);
            });
            const run = rule.querySelector('.bp-run');
            if (run) {
                run.style.setProperty('--n', 30);
                run.style.setProperty('--bp-delay', '240ms');
                run.style.setProperty('--bp-tdur', '900ms');
            }
        }
        const path = head.querySelector('.section-path');
        if (path) {
            const bar = path.firstChild;
            if (bar && bar.nodeType === 3) {
                const s = document.createElement('span');
                s.className = 'bp-bar';
                s.textContent = bar.textContent;
                bar.replaceWith(s);
            }
            const label = path.querySelector('[data-lang]');
            if (label) {
                label.classList.add('bp-type');
                setChars(label, 30);
                label.style.setProperty('--bp-delay', '560ms');
            }
        }
        // Giant outlined index behind the section
        const num = (head.querySelector('.section-num') || {}).textContent || '';
        const sec = head.closest('section');
        if (sec && num) {
            sec.insertAdjacentHTML('afterbegin',
                `<svg class="bp-ghost" viewBox="0 0 200 124" aria-hidden="true" focusable="false"><text x="198" y="112" text-anchor="end">${num.trim()}</text></svg>`);
        }
    });
}

function prepTypes() {
    const T = (sel, delay, msPer, n) => document.querySelectorAll(sel).forEach(el => {
        el.classList.add('bp-type');
        if (n) {
            el.style.setProperty('--n', n);
            el.style.setProperty('--bp-tdur', Math.round(n * msPer) + 'ms');
        } else {
            setChars(el, msPer);
        }
        el.style.setProperty('--bp-delay', delay + 'ms');
    });
    T('.stack-comment', 0, 40);
    T('.stack-line', 260, 30, 17);
    T('.term-divider', 420, 34, 13);
    T('.proj-line', 360, 22, 31);
    T('.contact-title', 260, 55);
    T('.footer-rule', 0, 9, 69);
}

const FRAME = '<span class="bp-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
const MARKS = '<span class="bp-marks" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';

function prepBuild(el, parts, opts = {}) {
    el.classList.add('bp-build');
    if (opts.accent) el.classList.add('bp-build--accent');
    parts.forEach((p, i) => {
        p.classList.add('bp-part');
        p.style.setProperty('--bp-i', i);
    });
    el.insertAdjacentHTML('beforeend', FRAME);
    if (opts.marks) el.insertAdjacentHTML('beforeend', MARKS);
    if (opts.dur) el.dataset.bpDur = opts.dur;
    if (opts.base) el.dataset.bpBase = opts.base;
}

function addScanline(host) {
    host.classList.add('bp-wipe');
    host.insertAdjacentHTML('beforeend', '<span class="bp-scanline" aria-hidden="true"></span>');
}

function prepCards() {
    document.querySelectorAll('.term-card').forEach(c => prepBuild(c, [...c.children], { marks: true, dur: 1400 }));
    document.querySelectorAll('.repo-card').forEach(c => prepBuild(c, [...c.children], { marks: true, dur: 1200 }));

    document.querySelectorAll('.proj-card').forEach(c => {
        const parts = [
            c.querySelector('.proj-header'),
            c.querySelector('.proj-image'),
            c.querySelector('.shot-switch'),
            ...c.querySelectorAll('.meta-row'),
            c.querySelector('.proj-desc'),
        ].filter(Boolean);
        prepBuild(c, parts, { dur: 1900 });
        const img = c.querySelector('.proj-image');
        if (img) {
            addScanline(img);
            img.style.setProperty('--bp-wd', 'calc(var(--bp-d, 0ms) + 380ms)');
            const scan = img.querySelector('.bp-scanline');
            img.addEventListener('mouseenter', () => {
                if (BP.motion && c.classList.contains('bp-done')) scanOnce(scan, 1000);
            });
        }
    });

    const mail = document.querySelector('.contact-mail');
    if (mail) prepBuild(mail, [...mail.children], { dur: 1300, base: 650 });
    const btn = document.querySelector('.contact-btn');
    if (btn) prepBuild(btn, [...btn.children], { accent: true, dur: 1300, base: 900 });
}

function prepMisc() {
    const photo = document.querySelector('.about-photo');
    if (photo) addScanline(photo);

    document.querySelectorAll('.about-bio, .contact-text').forEach(el => el.classList.add('bp-scan'));
    const ct = document.querySelector('.contact-text');
    if (ct) ct.style.setProperty('--bp-delay', '420ms');

    document.querySelectorAll('.stack-col').forEach((col, ci) => {
        col.style.setProperty('--ci', ci);
        col.querySelectorAll('li').forEach((li, j) => li.style.setProperty('--li', j));
    });
    document.querySelectorAll('.tab-btn').forEach((b, i) => b.style.setProperty('--i', i));
}

function initReveals() {
    const reveal = el => el.classList.add('bp-in');

    onEnter(document.querySelectorAll('.bp-head'), el => {
        el.classList.add('bp-in');
        const n = el.querySelector('.section-num');
        if (n) scramble(n, n.textContent.trim(), 560);
        const ghost = el.closest('section') && el.closest('section').querySelector('.bp-ghost');
        if (ghost) ghost.classList.add('bp-in');
    }, { threshold: 0.4 });

    onEnter(document.querySelectorAll('.about-photo, .stack-heading, .other-heading, .stack-grid, .tabs-nav, .contact-block, .footer'), reveal);

    // A fully clip-pathed element never "intersects", so scan blocks are
    // triggered through a proxy: their parent box.
    const scans = new Map();
    document.querySelectorAll('.bp-scan').forEach(el => scans.set(el.parentElement, el));
    onEnter(scans.keys(), parent => reveal(scans.get(parent)), { threshold: 0.05, margin: '0px 0px -12% 0px' });

    onEnter(document.querySelectorAll('.bp-build'), (el, i) => {
        const base = parseInt(el.dataset.bpBase, 10) || 0;
        build(el, base + i * 110);
        const pn = el.querySelector('.proj-num');
        if (pn) setTimeout(() => scramble(pn, pn.textContent.trim(), 620), base + i * 110 + 200);
    }, { threshold: 0.12 });
}

function startIntro() {
    const hero = document.querySelector('.hero');
    if (hero) {
        if (BP.motion) heroGuides(hero);
        hero.classList.add('bp-in');
    }
    const rail = document.querySelector('.social-rail');
    if (rail) rail.classList.add('bp-in');
    const ruler = document.querySelector('.bp-ruler');
    if (ruler) ruler.classList.add('is-on');
}

/* Construction lines that sweep across the hero, then dissolve */
function heroGuides(hero) {
    const hr = hero.getBoundingClientRect();
    const ys = new Set();
    hero.querySelectorAll('.hero-line').forEach(l => {
        const r = l.getBoundingClientRect();
        ys.add(Math.round(r.top - hr.top + 0.12 * r.height));     // cap line
        ys.add(Math.round(r.bottom - hr.top - 0.1 * r.height));   // baseline
    });
    const box = document.createElement('div');
    box.className = 'bp-guides';
    box.setAttribute('aria-hidden', 'true');
    [...ys].sort((a, b) => a - b).forEach((y, i) => {
        const g = document.createElement('span');
        g.className = 'bp-guide-h';
        g.style.top = y + 'px';
        g.style.setProperty('--i', i);
        g.dataset.y = 'y ' + pad(y);
        box.append(g);
    });
    const main = hero.querySelector('.hero-main');
    const meta = hero.querySelector('.hero-meta');
    [main, meta].forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const g = document.createElement('span');
        g.className = 'bp-guide-v';
        g.style.left = Math.round(r.left - hr.left) + 'px';
        g.style.setProperty('--i', i + 1);
        box.append(g);
    });
    const bg = hero.querySelector('.hero-bg');
    if (bg) bg.after(box); else hero.prepend(box);
    setTimeout(() => box.remove(), 4200);
}

/* ── language change: re-type what is on screen ─────────────── */
function onLangChange(e) {
    document.querySelectorAll('.bp-type[data-lang], [data-lang].bp-type, .bp-type [data-lang]').forEach(el => {
        const t = el.classList.contains('bp-type') ? el : el.closest('.bp-type');
        if (t) setChars(t, t.closest('.section-path') ? 30 : 55);
    });
    if (BP.rulerRefresh) BP.rulerRefresh();
    if (!e.detail.animate || !BP.motion) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        if (el.closest('.bp-build:not(.bp-in)') || el.closest('#splash')) return;
        const isType = el.classList.contains('bp-type');
        if (isType && !el.closest('.bp-in')) return;
        const r = el.getBoundingClientRect();
        if (!r.width || r.bottom < 0 || r.top > S.vh) return;
        const len = el.textContent.trim().length;
        const inline = getComputedStyle(el).display.startsWith('inline') || el.classList.contains('contact-title');
        const retype = isType || (len <= 48 && inline);
        if (retype) el.style.setProperty('--n', Math.max(1, len));
        el.classList.remove('bp-retype', 'bp-refresh');
        void el.offsetWidth;
        el.classList.add(retype ? 'bp-retype' : 'bp-refresh');
    });
}

/* ── parallax layers (hero, ghost numbers) ──────────────────── */
function initScrollScene() {
    if (!BP.motion) return;
    const lines = [...document.querySelectorAll('.hero-line')];
    const meta = document.querySelector('.hero-meta');
    const blob = document.querySelector('.hero-blob');
    const ghosts = [...document.querySelectorAll('.bp-ghost')].map(el => ({ el, sec: el.closest('section'), top: 0 }));
    const SHIFT = [-56, 38, -22];
    let last = null, prevHp = 0;

    Layout.subs.push(() => {
        ghosts.forEach(g => {
            const s = Layout.secs.find(x => x.el === g.sec);
            g.top = s ? s.top : 0;
        });
        last = null;
    });

    Ticker.add(() => {
        if (S.sy === last) return false;
        last = S.sy;
        const hp = clamp(S.sy / Layout.heroH);
        if (hp < 1 || prevHp < 1) {
            lines.forEach((l, i) => { l.style.transform = hp ? `translate3d(${(hp * SHIFT[i]).toFixed(2)}px,0,0)` : ''; });
            if (meta) meta.style.transform = hp ? `translate3d(0,${(hp * -44).toFixed(2)}px,0)` : '';
            if (blob) blob.style.transform = `translate3d(0,${(hp * 150).toFixed(1)}px,0) rotate(${(hp * 16).toFixed(2)}deg)`;
        }
        prevHp = hp;
        ghosts.forEach(g => {
            const rel = g.top - S.sy;
            if (rel > S.vh * 1.5 || rel < -S.vh * 3) return;
            g.el.style.transform = `translate3d(0,${((rel - S.vh * 0.5) * -0.14).toFixed(1)}px,0)`;
        });
        return false;
    });
}

/* ── canvas dot-grid: parallax, cursor lens, scroll streaks, click ripples ── */
function initGridCanvas() {
    const cvs = document.createElement('canvas');
    cvs.className = 'bp-grid';
    cvs.setAttribute('aria-hidden', 'true');
    document.body.prepend(cvs);
    const ctx = cvs.getContext('2d');
    if (!ctx) { cvs.remove(); return; }
    ROOT.classList.add('bp-canvas');

    const GAP = 32, R = 180, R2 = R * R;
    let w = 0, h = 0;
    let px = -9999, py = -9999, energy = 0, lastKey = '';
    const ripples = [];
    const near = [];

    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth; h = window.innerHeight;
        cvs.width = Math.round(w * dpr); cvs.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lastKey = '';
        Ticker.kick();
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', e => {
        ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() });
        if (ripples.length > 4) ripples.shift();
        Ticker.kick();
    }, { passive: true });

    Ticker.add((now) => {
        const tE = S.mouseIn ? 1 : 0;
        energy += (tE - energy) * 0.09;
        if (Math.abs(tE - energy) < 0.004) energy = tE;
        if (px < -9000 && S.mx > -9000) { px = S.mx; py = S.my; }
        px += (S.mx - px) * 0.2;
        py += (S.my - py) * 0.2;
        const moving = Math.abs(S.mx - px) > 0.3 || Math.abs(S.my - py) > 0.3;
        for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > 950) ripples.splice(i, 1);

        const offY = 16 - ((S.sy * 0.25) % GAP);
        const streak = Math.min(Math.abs(S.vel) * 0.16, 7);
        const key = `${offY.toFixed(2)}|${streak.toFixed(2)}|${px.toFixed(1)},${py.toFixed(1)}|${energy.toFixed(3)}`;
        if (key === lastKey && !ripples.length) return false;
        lastKey = key;

        ctx.clearRect(0, 0, w, h);
        near.length = 0;
        const dh = 2 + streak;
        const yo = S.vel < 0 ? -streak : 0;   // trail follows the motion
        ctx.fillStyle = 'rgba(141, 150, 160, 0.085)';
        for (let y = offY; y < h + GAP; y += GAP) {
            for (let x = 16; x < w + GAP; x += GAP) {
                let b = 0, dx = 0, dy = 0;
                if (energy > 0.01) {
                    const ddx = x - px, ddy = y - py, d2 = ddx * ddx + ddy * ddy;
                    if (d2 < R2) {
                        const d = Math.sqrt(d2) || 1;
                        let t = 1 - d / R;
                        t = t * t * (3 - 2 * t) * energy;
                        b = t; dx = ddx / d; dy = ddy / d;
                    }
                }
                for (let k = 0; k < ripples.length; k++) {
                    const rp = ripples[k], age = now - rp.t0;
                    const rad = age * 0.6, band = 30;
                    const ddx = x - rp.x, ddy = y - rp.y, d = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
                    const ring = 1 - Math.abs(d - rad) / band;
                    if (ring > 0) {
                        const rb = ring * (1 - age / 950) * 0.9;
                        if (rb > b) { b = rb; dx = ddx / d; dy = ddy / d; }
                    }
                }
                if (b > 0.03) { near.push(x, y, b, dx, dy); continue; }
                ctx.fillRect(x - 1, y - 1 + yo, 2, dh);
            }
        }
        for (let i = 0; i < near.length; i += 5) {
            const b = near[i + 2], s = 2 + b * 1.6;
            const x = near[i] + near[i + 3] * b * 8, y = near[i + 1] + near[i + 4] * b * 8;
            ctx.fillStyle = `rgba(125, 211, 252, ${(0.08 + b * 0.62).toFixed(3)})`;
            ctx.fillRect(x - s / 2, y - s / 2 + yo, s, s + streak);
        }
        // snapped grid node under the cursor
        if (energy > 0.05) {
            const nx = Math.round((px - 16) / GAP) * GAP + 16 + 0.5;
            const ny = Math.round((py - offY) / GAP) * GAP + offY + 0.5;
            ctx.strokeStyle = `rgba(241, 82, 63, ${(0.7 * energy).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nx - 6, ny); ctx.lineTo(nx + 6, ny);
            ctx.moveTo(nx, ny - 6); ctx.lineTo(nx, ny + 6);
            ctx.stroke();
        }
        return moving || energy !== tE || ripples.length > 0;
    });
}

/* ── pointer: cursor dot + drafting crosshair with coordinates ── */
function initPointer() {
    const dot = document.querySelector('.cursor-dot');
    const cross = document.createElement('div');
    cross.className = 'bp-cross';
    cross.setAttribute('aria-hidden', 'true');
    cross.innerHTML = '<span class="bp-cross-h"></span><span class="bp-cross-v"></span><span class="bp-cross-label"></span>';
    document.body.append(cross);
    const [ch, cv, lab] = cross.children;

    let dx = -100, dy = -100, cx = -100, cy = -100, idle = 0, lastLabel = '';
    const leave = () => { S.mouseIn = false; cross.classList.remove('is-on'); Ticker.kick(); };

    window.addEventListener('mousemove', e => {
        S.mx = e.clientX; S.my = e.clientY;
        if (!S.mouseIn) {
            S.mouseIn = true;
            if (dx < -50) { dx = cx = S.mx; dy = cy = S.my; }
        }
        cross.classList.add('is-on');
        clearTimeout(idle);
        idle = setTimeout(() => cross.classList.remove('is-on'), 2600);
        Ticker.kick();
    }, { passive: true });
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) leave(); });
    window.addEventListener('blur', leave);

    Ticker.add(() => {
        if (!S.mouseIn && dx < -50) return false;
        dx += (S.mx - dx) * 0.3; dy += (S.my - dy) * 0.3;
        cx += (S.mx - cx) * 0.16; cy += (S.my - cy) * 0.16;
        if (dot) dot.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        ch.style.transform = `translate3d(0, ${cy.toFixed(1)}px, 0)`;
        cv.style.transform = `translate3d(${cx.toFixed(1)}px, 0, 0)`;
        const txt = `x ${pad(S.mx)}  y ${pad(S.my + S.sy)}`;
        if (txt !== lastLabel) { lab.textContent = txt; lastLabel = txt; }
        const lx = cx + 150 > S.vw ? cx - 136 : cx + 14;
        const ly = cy + 34 > S.vh ? cy - 26 : cy + 14;
        lab.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
        return Math.abs(S.mx - cx) > 0.2 || Math.abs(S.my - cy) > 0.2;
    });

    const interactive = 'a, button, .tab-btn, .repo-card, .term-card, .proj-card, [data-tab]';
    document.body.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactive)) document.body.classList.add('cursor-active');
    });
    document.body.addEventListener('mouseout', (e) => {
        if (e.target.closest(interactive)) document.body.classList.remove('cursor-active');
    });
}

/* ── hover dimensions: technical "cotas" around measured elements ── */
function initMeasure() {
    const SEL = '.about-photo, .proj-image, .repo-card, .hero-name, .contact-mail, .stack-col';
    const box = document.createElement('div');
    box.className = 'bp-dim';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="bp-dim-w"><span class="bp-dim-n"></span></div><div class="bp-dim-h"><span class="bp-dim-n"></span></div><div class="bp-dim-xy"></div>';
    document.body.append(box);
    const [W, H, XY] = box.children;
    const wn = W.firstChild, hn = H.firstChild;
    let target = null, t0 = 0, lastKey = '';

    const setTarget = (t) => {
        if (t === target) return;
        target = t; t0 = performance.now(); lastKey = '';
        box.classList.remove('is-on');
        if (t) { void box.offsetWidth; box.classList.add('is-on'); }
        Ticker.kick();
    };
    document.addEventListener('mouseover', e => setTarget(e.target.closest(SEL)));
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) setTarget(null); });

    Ticker.add((now) => {
        if (!target) return false;
        const r = target.getBoundingClientRect();
        const k = Math.min(1, (now - t0) / 520), e = easeOut(k);
        const key = `${r.left.toFixed(1)}|${r.top.toFixed(1)}|${r.width.toFixed(1)}|${r.height.toFixed(1)}|${k}`;
        if (key === lastKey) return false;
        lastKey = key;
        W.style.transform = `translate3d(${r.left.toFixed(1)}px, ${(r.top - 21).toFixed(1)}px, 0)`;
        W.style.width = r.width.toFixed(1) + 'px';
        H.style.transform = `translate3d(${(r.left - 21).toFixed(1)}px, ${r.top.toFixed(1)}px, 0)`;
        H.style.height = r.height.toFixed(1) + 'px';
        wn.textContent = Math.round(r.width * e) + 'px';
        hn.textContent = Math.round(r.height * e) + 'px';
        XY.style.transform = `translate3d(${(r.right - 6).toFixed(1)}px, ${(r.bottom - 6).toFixed(1)}px, 0) translate(-100%, -100%)`;
        XY.textContent = `↳ x ${pad(r.left)} · y ${pad(r.top + S.sy)}`;
        return k < 1 || now - t0 < 800;   // keep following hover lifts
    });
}

/* ── career timeline: a traced bus connecting the cards, drawn by scroll ── */
function initTimeline() {
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (tag, cls) => { const n = document.createElementNS(NS, tag); if (cls) n.setAttribute('class', cls); return n; };

    const traces = [...document.querySelectorAll('#formacion .cards-grid')].map(grid => {
        grid.classList.add('bp-timeline');
        const svg = mk('svg', 'bp-trace');
        svg.setAttribute('aria-hidden', 'true');
        const ghost = mk('path', 'bp-trace-ghost');
        const ink = mk('path', 'bp-trace-ink');
        const nodes = mk('g', 'bp-trace-nodes');
        const head = mk('rect', 'bp-trace-head');
        head.setAttribute('x', -2.5); head.setAttribute('y', -2.5);
        head.setAttribute('width', 5); head.setAttribute('height', 5);
        svg.append(ghost, ink, nodes, head);
        grid.prepend(svg);
        return { grid, svg, ghost, ink, nodes, head, list: [], len: 1, shown: BP.motion ? 0 : 1, drawn: -1, ready: false };
    });
    if (!traces.length) return;

    function layout(tr) {
        const g = tr.grid;
        const cards = [...g.querySelectorAll('.term-card')];
        if (!cards.length) return;
        let gr = g.getBoundingClientRect();
        let rs = cards.map(c => c.getBoundingClientRect());
        const oneRow = rs.every(r => Math.abs(r.top - rs[0].top) < 2) && cards.length > 1;
        g.classList.toggle('is-row', oneRow);
        gr = g.getBoundingClientRect();
        rs = cards.map(c => { const r = c.getBoundingClientRect(); return { x: r.left - gr.left, y: r.top - gr.top, w: r.width, h: r.height }; });

        const segs = [];
        const list = [];
        let len = 0, cx = 0, cy = 0;
        const move = (x, y) => { segs.push(`M${x} ${y}`); cx = x; cy = y; };
        const to = (x, y) => { segs.push(`L${x} ${y}`); len += Math.abs(x - cx) + Math.abs(y - cy); cx = x; cy = y; };

        if (oneRow) {
            const by = -18;
            move(0, by);
            rs.forEach((r, i) => {
                const x = r.x + 26;
                to(x, by);
                list.push({ x, y: by, at: len, card: cards[i] });
                to(x, 0); to(x, by);
            });
            to(gr.width, by);
        } else {
            const bx = -11;
            move(bx, 0);
            rs.forEach((r, i) => {
                const y = r.y + 22;
                to(bx, y);
                list.push({ x: bx, y, at: len, card: cards[i] });
                to(0, y); to(bx, y);
            });
            to(bx, gr.height);
        }
        const d = segs.join(' ');
        tr.ghost.setAttribute('d', d);
        tr.ink.setAttribute('d', d);
        tr.svg.setAttribute('width', Math.max(1, gr.width));
        tr.svg.setAttribute('height', Math.max(1, gr.height));
        tr.len = Math.max(1, len);
        tr.ink.style.strokeDasharray = `${tr.len} ${tr.len}`;

        tr.nodes.textContent = '';
        tr.list = list.map(n => {
            const node = mk('g', 'bp-node');
            node.setAttribute('transform', `translate(${n.x} ${n.y})`);
            const r = mk('rect');
            r.setAttribute('x', -3.5); r.setAttribute('y', -3.5); r.setAttribute('width', 7); r.setAttribute('height', 7);
            node.append(r);
            if (oneRow) {
                const t = mk('text');
                t.setAttribute('y', -9);
                const date = n.card.querySelector('.term-date');
                t.textContent = date ? ((date.textContent.match(/\d{4}/) || [''])[0]) : '';
                node.append(t);
            }
            tr.nodes.append(node);
            return { el: node, at: n.at };
        });
        tr.ready = true;
        tr.drawn = -1;
    }

    function draw(tr) {
        const p = tr.shown, L = tr.len;
        tr.ink.style.strokeDashoffset = (L * (1 - p)).toFixed(2);
        tr.list.forEach(n => n.el.classList.toggle('is-lit', p * L >= n.at - 0.5));
        if (p > 0.002 && p < 0.998) {
            const pt = tr.ink.getPointAtLength(p * L);
            tr.head.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
            tr.head.style.opacity = '1';
        } else {
            tr.head.style.opacity = '0';
        }
    }

    Layout.subs.push(() => traces.forEach(t => { t.ready = false; }));

    BP.retrace = (panel) => {
        traces.forEach(t => {
            if (!panel.contains(t.grid)) return;
            t.ready = false;
            if (BP.motion) t.shown = 0;
        });
        Ticker.kick();
    };

    Ticker.add(() => {
        let again = false;
        traces.forEach(tr => {
            if (!tr.grid.offsetParent) return;          // panel hidden
            if (!tr.ready) layout(tr);
            if (!tr.ready) return;
            let target = 1;
            if (BP.motion) {
                const r = tr.grid.getBoundingClientRect();
                const span = Math.min(r.height, S.vh) * 0.55 + S.vh * 0.12;
                target = clamp((S.vh * 0.9 - r.top) / span);
            }
            const diff = target - tr.shown;
            if (Math.abs(diff) > 0.0015) { tr.shown += diff * 0.1; again = true; } else tr.shown = target;
            if (tr.shown !== tr.drawn) { draw(tr); tr.drawn = tr.shown; }
        });
        return again;
    });
}

/* ── right-hand ruler: sheet index odometer, section marks, needle ── */
function initRuler() {
    const ruler = document.createElement('div');
    ruler.className = 'bp-ruler';
    ruler.setAttribute('aria-hidden', 'true');
    const digits = [0, 1, 2, 3, 4].map(n => `<span>0${n}</span>`).join('');
    ruler.innerHTML =
        `<div class="bp-ruler-idx"><span class="bp-odo"><span class="bp-odo-col">${digits}</span></span><span class="bp-ruler-total">/04</span></div>` +
        `<div class="bp-ruler-track"><span class="bp-ruler-needle"></span></div>` +
        `<div class="bp-ruler-pct">000%</div>` +
        `<div class="bp-ruler-path"><span></span></div>`;
    document.body.append(ruler);
    const track = ruler.querySelector('.bp-ruler-track');
    const needle = ruler.querySelector('.bp-ruler-needle');
    const pct = ruler.querySelector('.bp-ruler-pct');
    const col = ruler.querySelector('.bp-odo-col');
    const pathEl = ruler.querySelector('.bp-ruler-path span');
    let marks = [], trackH = 0, cur = -1, lastSy = null, lastPct = '';

    const label = (i) => {
        if (i <= 0) return '~/index.html';
        const s = Layout.secs[i];
        const l = s && s.el.querySelector('.section-path [data-lang]');
        return l ? l.textContent.trim() : '~/';
    };

    Layout.subs.push(() => {
        marks.forEach(m => m.remove());
        marks = Layout.secs.map((s, i) => {
            const m = document.createElement('span');
            m.className = 'bp-ruler-mark';
            m.dataset.n = '0' + i;
            m.style.top = (clamp(s.top / Layout.max) * 100).toFixed(2) + '%';
            track.append(m);
            return m;
        });
        trackH = track.offsetHeight;
        lastSy = null;
        if (cur >= 0 && marks[cur]) marks[cur].classList.add('is-active');
    });

    BP.rulerRefresh = () => { if (cur >= 0) pathEl.textContent = label(cur); };

    Ticker.add(() => {
        if (S.sy === lastSy) return false;
        lastSy = S.sy;
        const p = clamp(S.sy / Layout.max);
        needle.style.transform = `translate3d(0, ${(p * trackH).toFixed(1)}px, 0)`;
        const t = pad(p * 100, 3) + '%';
        if (t !== lastPct) { pct.textContent = t; lastPct = t; }
        let idx = 0;
        Layout.secs.forEach((s, i) => { if (s.top <= S.sy + S.vh * 0.45) idx = i; });
        if (S.sy >= Layout.max - 2) idx = Layout.secs.length - 1;
        if (idx !== cur) {
            cur = idx;
            col.style.transform = `translate3d(0, ${-idx * 1.2}em, 0)`;
            marks.forEach((m, i) => m.classList.toggle('is-active', i === idx));
            pathEl.textContent = label(idx);
            if (BP.motion) restartClass(pathEl, 'is-swap');
            document.querySelectorAll('.bp-ghost').forEach(g => g.classList.toggle('is-current', g.closest('section') === (Layout.secs[idx] || {}).el));
        }
        return false;
    });
}

/* ── tabs: elastic ink that stretches between tabs ── */
function initTabInk() {
    const nav = document.querySelector('.tabs-nav');
    if (!nav) return;
    const ink = document.createElement('span');
    ink.className = 'bp-tab-ink';
    ink.setAttribute('aria-hidden', 'true');
    nav.append(ink);
    let curL = null, curW = 0, t = 0;
    const set = (l, w) => { ink.style.transform = `translate3d(${l}px,0,0) scaleX(${(w / 100).toFixed(4)})`; };

    BP.moveInk = (btn, animate) => {
        if (!btn) return;
        const l = btn.offsetLeft + 14, w = Math.max(8, btn.offsetWidth - 28);
        clearTimeout(t);
        if (!animate || !BP.motion || curL === null) {
            ink.style.transition = 'none';
            set(l, w);
            void ink.offsetWidth;
            ink.style.transition = '';
        } else {
            const L0 = Math.min(curL, l), R0 = Math.max(curL + curW, l + w);
            set(L0, R0 - L0);                       // stretch over both tabs…
            t = setTimeout(() => set(l, w), 190);  // …then let go of the old one
        }
        curL = l; curW = w;
    };
    Layout.subs.push(() => BP.moveInk(nav.querySelector('.tab-btn.active'), false));
}
