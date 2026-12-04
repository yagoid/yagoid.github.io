/*
   ========================================================================
   PORTFOLIO — main.js
   v3.2026 · Brutalist-Mono
   PROTOTYPE A — "Terminal vivo": the site behaves like a terminal that
   executes while you navigate. Vanilla JS, no libraries.
   ========================================================================
*/

const MOTION = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ANIM = MOTION && document.documentElement.classList.contains('anim');
const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const GLYPHS = '█▓▒░<>/\\|_-=+*#$%&@0123456789ABCDEFGHJKLMNPRSTUVWXYZ';
const LINE_H = 22;

/* Language changes bump the epoch: running typers/decrypters stop writing. */
const TW = { epoch: 0 };

let bootResolve;
const BOOT = new Promise(r => { bootResolve = r; });

const wait = ms => new Promise(r => setTimeout(r, ms));
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
const easeOut = t => 1 - Math.pow(1 - t, 3);
const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

document.addEventListener('DOMContentLoaded', () => {
    initStatusLine();
    initLanguageSelector();
    initSplash();
    initNavbar();
    initActiveNav();
    initTabs();
    initShotSwitch();
    initCopyEmail();
    initCustomCursor();
    initSelectionHover();
    initScrollFrame();

    if (ANIM) {
        initHero();
        initSectionHeads();
        initAbout();
        initTermCards();
        initProjects();
        initContact();
        initFooter();
        initNavJump();
        initHoverDecrypt();
    }

    window.__termReady = true;
});

/* ════════════════════════════════════════════════════════════════════
   PRIMITIVES
   ════════════════════════════════════════════════════════════════════ */
function textNodes(el, skip) {
    const out = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
        acceptNode: n => (skip && n.parentElement && n.parentElement.closest(skip))
            ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    while (walker.nextNode()) out.push(walker.currentNode);
    return out;
}

const langOwned = el => !!(el.closest('[data-lang]') || el.querySelector('[data-lang]'));

/* Typewriter that preserves nested markup (types across text nodes). */
function typeText(el, { speed = 20, caret = true, keepCaret = false, jitter = 0.6 } = {}) {
    return new Promise(resolve => {
        if (!el) return resolve();
        const epoch = TW.epoch;
        const nodes = textNodes(el);
        const full = nodes.map(n => n.nodeValue);
        const total = full.reduce((a, s) => a + s.length, 0);
        const owned = langOwned(el);

        nodes.forEach(n => { n.nodeValue = ''; });
        el.classList.remove('tw-wait', 'tw-caret');
        if (caret) el.classList.add('tw-typing');

        let shown = 0;
        let acc = 0;
        let last = performance.now();
        let next = speed;

        const finish = aborted => {
            el.classList.remove('tw-typing');
            if (aborted && !owned) nodes.forEach((n, i) => { n.nodeValue = full[i]; });
            if (keepCaret && !aborted) el.classList.add('tw-caret');
            resolve();
        };

        const render = () => {
            let left = shown;
            nodes.forEach((n, i) => {
                const take = Math.min(full[i].length, left);
                left -= take;
                const v = full[i].slice(0, take);
                if (n.nodeValue !== v) n.nodeValue = v;
            });
        };

        const step = now => {
            if (TW.epoch !== epoch) return finish(true);
            acc += now - last;
            last = now;
            while (acc >= next && shown < total) {
                acc -= next;
                shown++;
                next = speed * (1 - jitter / 2 + Math.random() * jitter);
            }
            render();
            if (shown >= total) return finish(false);
            requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}

/* Decrypt: characters resolve left→right out of random glyphs. */
function decrypt(el, { duration = 650, skip = null } = {}) {
    return new Promise(resolve => {
        if (!el || el._dc) return resolve();
        el._dc = true;
        const epoch = TW.epoch;
        const nodes = textNodes(el, skip);
        const full = nodes.map(n => n.nodeValue);
        const owned = langOwned(el);
        const plan = full.map(s => {
            const chars = Array.from(s);
            return chars.map((ch, i) => ({
                ch,
                at: (i / Math.max(1, chars.length)) * duration * 0.6 + Math.random() * duration * 0.4,
                g: glyph()
            }));
        });
        el.classList.remove('dc-wait');

        const t0 = performance.now();
        let lastSwap = 0;
        const done = aborted => {
            if (!aborted || !owned) nodes.forEach((n, i) => { n.nodeValue = full[i]; });
            el._dc = false;
            resolve();
        };
        const step = now => {
            if (TW.epoch !== epoch) return done(true);
            const t = now - t0;
            const swap = now - lastSwap > 55;
            if (swap) lastSwap = now;
            nodes.forEach((n, i) => {
                let s = '';
                plan[i].forEach(c => {
                    if (c.ch.trim() === '' || t >= c.at) s += c.ch;
                    else {
                        if (swap) c.g = glyph();
                        s += c.g;
                    }
                });
                n.nodeValue = s;
            });
            if (t >= duration) return done(false);
            requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}

/* Counter: every number in the element counts up (years roll from -26). */
function countUp(el, { duration = 800 } = {}) {
    return new Promise(resolve => {
        if (!el) return resolve();
        const epoch = TW.epoch;
        const nodes = textNodes(el).filter(n => /\d/.test(n.nodeValue));
        const full = nodes.map(n => n.nodeValue);
        const owned = langOwned(el);
        const t0 = performance.now();
        const step = now => {
            if (TW.epoch !== epoch) {
                if (!owned) nodes.forEach((n, i) => { n.nodeValue = full[i]; });
                return resolve();
            }
            const p = Math.min(1, (now - t0) / duration);
            const e = easeOut(p);
            nodes.forEach((n, i) => {
                n.nodeValue = full[i].replace(/\d+/g, m => {
                    const v = parseInt(m, 10);
                    const from = v >= 1900 ? v - 26 : 0;
                    return String(Math.round(from + (v - from) * e)).padStart(m.length, '0');
                });
            });
            if (p < 1) requestAnimationFrame(step);
            else resolve();
        };
        requestAnimationFrame(step);
    });
}

/* Printer: mark items so CSS prints them in sequence when container gets .is-printed */
function setupPrint(container, groups) {
    if (!container) return;
    container.setAttribute('data-print', '');
    groups.forEach(({ sel, cls = 'pl', stagger, d = 0, start = 0 }) => {
        $$(sel, container).forEach((el, i) => {
            el.classList.add(cls);
            el.style.setProperty('--i', start + i);
            if (stagger) el.style.setProperty('--stagger', stagger + 'ms');
            if (d) el.style.setProperty('--d', d + 'ms');
        });
    });
}

function restartPrint(container) {
    container.classList.remove('is-printed');
    void container.offsetWidth;
    container.classList.add('is-printed');
}

function draw(el, steps = 28, dur = 0.7) {
    if (!el) return;
    el.classList.add('draw');
    el.style.setProperty('--draw-steps', steps);
    el.style.setProperty('--draw-dur', dur + 's');
}

/* Fire once when the element scrolls into view (and only after the splash). */
function onEnter(el, cb, { threshold = 0.15, rootMargin = '0px 0px -8% 0px' } = {}) {
    if (!el) return;
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            io.disconnect();
            BOOT.then(() => cb(el));
        });
    }, { threshold, rootMargin });
    io.observe(el);
}

/* Content of a section waits (briefly) for its command line to finish. */
function afterHead(el) {
    const s = el.closest('section');
    if (!s || !s._head || !s._headStarted) return Promise.resolve();
    return Promise.race([s._head, wait(650)]);
}

/* ════════════════════════════════════════════════════════════════════
   SPLASH — boot log, then CRT power-off
   ════════════════════════════════════════════════════════════════════ */
function initSplash() {
    const splash = document.getElementById('splash');
    const logoPath = document.querySelector('.logo-path');

    if (!MOTION) {
        if (splash) splash.classList.add('hidden');
        bootResolve();
        return;
    }

    if (logoPath) {
        const len = logoPath.getTotalLength();
        logoPath.style.strokeDasharray = len;
        logoPath.style.strokeDashoffset = len;
        logoPath.getBoundingClientRect();
        logoPath.style.animation = 'drawLogo 1.6s cubic-bezier(0.65, 0, 0.35, 1) forwards';
    }

    if (ANIM && splash) {
        const typed = $('.splash-typed', splash);
        if (typed) {
            typed.classList.add('tw-wait');
            setTimeout(() => typeText(typed, { speed: 22, caret: false }), 120);
        }
        $$('.boot-line', splash).forEach((line, i) => {
            setTimeout(() => line.classList.add('on'), 820 + i * 190);
        });
    }

    setTimeout(() => {
        if (splash) splash.classList.add('hidden');
    }, ANIM ? 1650 : 1700);
    setTimeout(bootResolve, ANIM ? 1800 : 1700);
}

/* ════════════════════════════════════════════════════════════════════
   LANGUAGE
   ════════════════════════════════════════════════════════════════════ */
function initLanguageSelector() {
    const langBtn = document.getElementById('language-toggle');
    const saved = localStorage.getItem('selectedLang') || 'es';
    setLanguage(saved);

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const current = localStorage.getItem('selectedLang') || 'es';
            setLanguage(current === 'es' ? 'en' : 'es', { fx: true });
        });
    }
}

function setLanguage(lang, { fx = false } = {}) {
    if (typeof translations === 'undefined' || !translations[lang]) return;
    TW.epoch++;
    localStorage.setItem('selectedLang', lang);

    const langSpan = document.querySelector('.current-lang');
    if (langSpan) langSpan.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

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

    const bootLang = document.querySelector('.boot-lang');
    if (bootLang) bootLang.textContent = lang;
    SL.setLang(lang);
    SL.refreshFile();

    if (fx) {
        SL.flash('command', `:set lang=${lang}`, 1300);
        if (ANIM) decryptVisibleLang();
    }
}

/* After a language switch, short visible strings re-render through a decrypt. */
function decryptVisibleLang() {
    const vh = window.innerHeight;
    $$('[data-lang]').forEach(el => {
        if (el.children.length || el.classList.contains('tw-wait')) return;
        const txt = el.textContent.trim();
        if (!txt || txt.length > 70) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh || r.width === 0) return;
        decrypt(el, { duration: 420 });
    });
}

/* ════════════════════════════════════════════════════════════════════
   NAVBAR (scroll behavior + mobile toggle)
   ════════════════════════════════════════════════════════════════════ */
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

    if (toggle && links) {
        toggle.addEventListener('click', () => {
            const open = links.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open);
        });

        links.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                if (links.classList.contains('open')) {
                    links.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                }
            });
        });

        document.addEventListener('click', (e) => {
            if (!links.contains(e.target) && !toggle.contains(e.target) && links.classList.contains('open')) {
                links.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

/* ════════════════════════════════════════════════════════════════════
   ACTIVE NAV (IntersectionObserver) — also drives the status line file
   ════════════════════════════════════════════════════════════════════ */
function initActiveNav() {
    const sections = document.querySelectorAll('main section[id]');
    const links = document.querySelectorAll('.nav-link[data-section]');
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            links.forEach(l => {
                l.classList.toggle('is-active', l.getAttribute('data-section') === id);
            });
            SL.setSection(entry.target);
        });
    }, {
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(s => observer.observe(s));
}

/* ════════════════════════════════════════════════════════════════════
   TABS — each switch "runs" a command and re-prints the cards
   ════════════════════════════════════════════════════════════════════ */
const TAB_CMDS = {
    experience: 'cat ./work/*.json',
    education: 'cat ./education/*.json',
    others: 'cat ./other/*.log'
};

function initTabs() {
    const btns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');
    const cmd = document.querySelector('.tabs-cmd-text');

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('active')) return;
            btns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const id = btn.getAttribute('data-tab');
            const panel = document.getElementById(id);
            if (panel) panel.classList.add('active');

            if (cmd) {
                cmd.textContent = TAB_CMDS[id] || 'cat ./*';
                if (ANIM) typeText(cmd, { speed: 14 });
            }
            if (ANIM && panel) {
                $$('.term-card', panel).forEach((card, i) => {
                    setTimeout(() => runTermCard(card, true), i * 110);
                });
            }
        });
    });
}

/* ════════════════════════════════════════════════════════════════════
   PROJECT SCREENSHOT SWITCHER
   ════════════════════════════════════════════════════════════════════ */
function initShotSwitch() {
    document.querySelectorAll('[data-shots]').forEach(media => {
        const imgs = media.querySelectorAll('img[data-shot]');
        const btns = media.querySelectorAll('.shot-btn');
        const frame = media.querySelector('.proj-image');

        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                const shot = btn.getAttribute('data-shot');
                const changed = btn.getAttribute('aria-pressed') !== 'true';
                imgs.forEach(img => { img.hidden = img.getAttribute('data-shot') !== shot; });
                btns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
                if (ANIM && changed && frame) loadImage(frame, { dur: 560, steps: 8 });
            });
        });
    });
}

/* ════════════════════════════════════════════════════════════════════
   COPY EMAIL — vim "yank"
   ════════════════════════════════════════════════════════════════════ */
function initCopyEmail() {
    const btn = document.getElementById('mail-copy');
    if (!btn) return;
    const email = 'yago.igle@gmail.com';
    let timer;

    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(email);
        } catch {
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
        if (ANIM) typeText(btn, { speed: 18, caret: false });
        SL.flash('yank', T.yanked || '-- 1 line yanked --', 1800);

        clearTimeout(timer);
        timer = setTimeout(() => {
            btn.textContent = labelDefault;
            btn.classList.remove('copied');
        }, 1800);
    });
}

/* ════════════════════════════════════════════════════════════════════
   CUSTOM CURSOR — block caret; blinks when idle, I-beam over text
   ════════════════════════════════════════════════════════════════════ */
function initCustomCursor() {
    if (!MOTION || !FINE) return;

    const dot = document.querySelector('.cursor-dot');
    if (!dot) return;

    let x = 0, y = 0, tx = 0, ty = 0;
    let idleTimer;
    const body = document.body;

    document.addEventListener('mousemove', (e) => {
        tx = e.clientX;
        ty = e.clientY;
        body.classList.remove('cursor-idle');
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => body.classList.add('cursor-idle'), 1300);
    }, { passive: true });

    const tick = () => {
        x += (tx - x) * 0.3;
        y += (ty - y) * 0.3;
        dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    const interactive = 'a, button, .tab-btn, .repo-card, .term-card, .proj-card, [data-tab]';
    const textual = 'p, li, h1, h2, h3, .meta-val, .mv, .about-bio';
    body.addEventListener('mouseover', (e) => {
        const t = e.target;
        body.classList.toggle('cursor-active', !!t.closest(interactive));
        body.classList.toggle('cursor-text', !!t.closest(textual) && !t.closest('a, button'));
    });
    body.addEventListener('mouseout', (e) => {
        if (!e.relatedTarget) body.classList.remove('cursor-active', 'cursor-text');
    });
}

/* ════════════════════════════════════════════════════════════════════
   HOVER = VISUAL SELECTION (char-stepped highlight sweep)
   ════════════════════════════════════════════════════════════════════ */
function initSelectionHover() {
    const sel = '.nav-link, .mv-link, .mail-addr, .hero-cta-link, .archive-link, .tab-btn, .shot-btn, .lang-toggle, .mail-copy';
    $$(sel).forEach(el => {
        el.classList.add('sel');
        const n = Math.max(4, Math.min(26, el.textContent.trim().length));
        el.style.setProperty('--n', n);
    });
}

/* ════════════════════════════════════════════════════════════════════
   STATUS LINE (vim/tmux) — mode, file, ln, ASCII progress, clock
   ════════════════════════════════════════════════════════════════════ */
const SL = {
    el: null, mode: null, file: null, msg: null, bar: null, pct: null, pos: null, lang: null, clock: null,
    flags: { command: 0, yank: 0, visual: false, scroll: false },
    section: null,
    msgTimer: null,

    init() {
        this.el = document.getElementById('statusline');
        if (!this.el) return;
        ['mode', 'file', 'msg', 'bar', 'pct', 'pos', 'lang', 'clock'].forEach(k => {
            this[k] = this.el.querySelector('.sl-' + k);
        });
    },
    render() {
        if (!this.mode) return;
        const f = this.flags;
        const m = f.command ? 'command' : f.yank ? 'yank' : f.visual ? 'visual' : f.scroll ? 'scroll' : 'normal';
        if (this.mode.dataset.mode !== m) {
            this.mode.dataset.mode = m;
            this.mode.textContent = m.toUpperCase();
        }
    },
    set(flag, v) { this.flags[flag] = v; this.render(); },
    flash(flag, text, ms = 1400) {
        this.flags[flag] = (this.flags[flag] || 0) + 1;
        this.render();
        this.say(text, ms);
        setTimeout(() => { this.flags[flag] = Math.max(0, this.flags[flag] - 1); this.render(); }, ms);
    },
    say(text, ms = 1600) {
        if (!this.msg) return;
        this.msg.textContent = text;
        if (ANIM) typeText(this.msg, { speed: 10, caret: false });
        clearTimeout(this.msgTimer);
        this.msgTimer = setTimeout(() => { this.msg.textContent = ''; }, ms);
    },
    setLang(lang) {
        if (this.lang) this.lang.textContent = `utf-8 · ${lang}`;
    },
    fileFor(section) {
        if (!section) return '~/portfolio';
        const p = section.querySelector('.section-path [data-lang]');
        return p ? p.textContent.trim() : '~/portfolio';
    },
    setSection(section) {
        if (this.section === section) return;
        this.section = section;
        this.refreshFile(true);
    },
    refreshFile(fx = false) {
        if (!this.file) return;
        const txt = this.fileFor(this.section && this.section.id !== 'inicio' ? this.section : null);
        if (this.file.textContent === txt) return;
        this.file.textContent = txt;
        if (fx && ANIM) decrypt(this.file, { duration: 320 });
    },
    progress(pct, cur, total) {
        if (!this.bar) return;
        const cells = 10;
        const filled = Math.round(pct * cells);
        this.bar.innerHTML = '[' + '#'.repeat(filled) + '<span class="e">' + '-'.repeat(cells - filled) + '</span>]';
        this.pct.textContent = Math.round(pct * 100) + '%';
        if (this.pos) this.pos.textContent = `ln ${cur}/${total}`;
    }
};

function initStatusLine() {
    SL.init();
    if (!SL.el) return;

    const clock = () => {
        const d = new Date();
        SL.clock.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    };
    clock();
    setInterval(clock, 20000);

    let scrollTimer;
    window.addEventListener('scroll', () => {
        if (!SL.flags.scroll) SL.set('scroll', true);
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => SL.set('scroll', false), 420);
    }, { passive: true });

    if (FINE) {
        document.addEventListener('mouseover', e => {
            const on = !!e.target.closest('a, button');
            if (on !== SL.flags.visual) SL.set('visual', on);
        });
    }
}

/* ════════════════════════════════════════════════════════════════════
   SCROLL FRAME — line-number gutter + ASCII progress (one rAF per frame)
   ════════════════════════════════════════════════════════════════════ */
function initScrollFrame() {
    const gutter = $('.gutter');
    const inner = $('.gutter-inner');
    let spans = [];
    let lastBase = -1;
    let lastCur = -1;
    let gutterOn = false;
    let ticking = false;

    const build = () => {
        gutterOn = !!gutter && getComputedStyle(gutter).display !== 'none';
        if (!gutterOn) return;
        const n = Math.ceil(window.innerHeight / LINE_H) + 2;
        if (spans.length !== n) {
            inner.textContent = '';
            spans = [];
            for (let i = 0; i < n; i++) {
                const s = document.createElement('span');
                inner.appendChild(s);
                spans.push(s);
            }
        }
        lastBase = -1;
    };

    const update = () => {
        ticking = false;
        const h = document.documentElement;
        const y = Math.max(0, window.scrollY || h.scrollTop);
        const max = h.scrollHeight - h.clientHeight;
        const pct = max > 0 ? Math.min(1, y / max) : 0;
        const total = Math.ceil(h.scrollHeight / LINE_H);
        const cur = Math.min(total, Math.floor((y + window.innerHeight / 2) / LINE_H) + 1);
        SL.progress(pct, cur, total);

        if (!gutterOn) return;
        const base = Math.floor(y / LINE_H);
        const off = y - base * LINE_H;
        inner.style.transform = `translate3d(0, ${-off}px, 0)`;
        if (base !== lastBase) {
            lastBase = base;
            spans.forEach((s, i) => {
                const n = base + i + 1;
                const eof = n > total;
                s.textContent = eof ? '~' : n;
                s.classList.toggle('eof', eof);
            });
            lastCur = -1;
        }
        if (cur !== lastCur) {
            spans.forEach(s => s.classList.remove('cur'));
            const idx = cur - base - 1;
            if (spans[idx]) spans[idx].classList.add('cur');
            lastCur = cur;
        }
    };

    const request = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    };

    build();
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', () => { build(); request(); });
    window.addEventListener('load', request);
}

/* ════════════════════════════════════════════════════════════════════
   HERO — eyebrow types, name decrypts, arrow + rule print, meta prints
   ════════════════════════════════════════════════════════════════════ */
function initHero() {
    const hero = $('.hero');
    if (!hero) return;
    const eyebrow = $('.eyebrow', hero);
    const lines = $$('.hero-line', hero);
    const arrow = $('.hero-arrow', hero);
    const tag = $('.hero-tag', hero);
    const rule = $('.hero-rule', hero);
    const cta = $('.hero-cta-link [data-lang]', hero);
    const ctaCaret = $('.hero-cta-link .caret', hero);
    const meta = $('.hero-meta', hero);
    const dot = $('.meta-dot', hero);

    eyebrow.classList.add('tw-wait');
    lines.forEach(l => l.classList.add('dc-wait'));
    draw(arrow, 6, 0.45);
    tag.classList.add('pending');
    draw(rule, 52, 0.9);
    cta.classList.add('tw-wait');
    ctaCaret.classList.add('tw-wait');
    setupPrint(meta, [{ sel: '.meta-block', cls: 'pl', stagger: 110 }]);
    dot.classList.add('pending');

    BOOT.then(async () => {
        typeText(eyebrow, { speed: 24 });
        lines.forEach((l, i) => setTimeout(() => decrypt(l, { duration: 760, skip: '.hero-arrow, .hero-tag' }), 120 + i * 150));
        await wait(980);
        arrow.classList.add('in');
        await wait(420);
        tag.classList.remove('pending');
        tag.classList.add('pop');
        arrow.classList.add('pulse');
        rule.classList.add('in');
        meta.classList.add('is-printed');
        await wait(450);
        await typeText(cta, { speed: 30 });
        ctaCaret.classList.remove('tw-wait');
        dot.classList.remove('pending');
        startHeroGlitch(hero, lines);
    });
}

/* Idle glitch: now and then a single letter of the name flickers. */
function startHeroGlitch(hero, lines) {
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
    const nodes = lines.map(l => textNodes(l, '.hero-arrow, .hero-tag')[0]).filter(Boolean);

    setInterval(() => {
        if (!visible || document.hidden || Math.random() < 0.35) return;
        const node = nodes[(Math.random() * nodes.length) | 0];
        const orig = node.nodeValue;
        const chars = Array.from(orig);
        const idxs = chars.map((c, i) => c.trim() ? i : -1).filter(i => i >= 0);
        const i = idxs[(Math.random() * idxs.length) | 0];
        let n = 0;
        const flick = () => {
            if (n++ >= 3) { node.nodeValue = orig; return; }
            const c = chars.slice();
            c[i] = glyph();
            node.nodeValue = c.join('');
            setTimeout(() => { node.nodeValue = orig; setTimeout(flick, 60); }, 70);
        };
        flick();
    }, 2600);
}

/* ════════════════════════════════════════════════════════════════════
   SECTION HEADS — `$ command` typed, ┌── rule prints, path types
   ════════════════════════════════════════════════════════════════════ */
function initSectionHeads() {
    $$('.section-head').forEach(head => {
        const section = head.closest('section');
        const cmd = $('.cmd-text', head);
        const rule = $('.section-rule', head);
        const path = $('.section-path > span', head);
        const end = $('.section-rule-end', head);

        cmd.classList.add('tw-wait');
        path.classList.add('tw-wait');
        draw(rule, 44, 0.75);
        draw(end, 2, 0.15);

        let done;
        section._head = new Promise(r => { done = r; });
        section._headStarted = false;

        onEnter(head, async () => {
            section._headStarted = true;
            await typeText(cmd, { speed: 17 });
            await wait(80);
            rule.classList.add('in');
            countUp($('.section-num', rule), { duration: 520 });
            await wait(200);
            await typeText(path, { speed: 26 });
            end.classList.add('in');
            done();
        }, { threshold: 0.4 });
    });
}

/* Stack / other-projects headings: comment types + rule prints */
function initCommentHeading(h) {
    if (!h) return;
    const comment = $('.stack-comment', h);
    const line = $('.stack-line', h);
    comment.classList.add('tw-wait');
    draw(line, 17, 0.5);
    onEnter(h, async () => {
        await afterHead(h);
        await typeText(comment, { speed: 24 });
        line.classList.add('in');
    });
}

/* ════════════════════════════════════════════════════════════════════
   IMAGE LOADER — brackets snap to corners, image arrives in bands
   ════════════════════════════════════════════════════════════════════ */
function loadImage(frame, { dur = 1150, steps = 12 } = {}) {
    return new Promise(resolve => {
        if (!frame) return resolve();
        const img = $$('img', frame).find(i => !i.hidden);
        let box = $('.img-load', frame);
        if (!box) {
            box = document.createElement('span');
            box.className = 'img-load';
            box.setAttribute('aria-hidden', 'true');
            box.innerHTML = '<span class="il-name"></span><span class="il-bar"></span> <span class="il-pct"></span>';
            frame.appendChild(box);
        }
        const name = img ? decodeURIComponent(img.getAttribute('src').split('/').pop()) : '';
        $('.il-name', box).textContent = `GET /img/${name}`;
        const bar = $('.il-bar', box);
        const pct = $('.il-pct', box);

        frame.classList.add('br-in', 'is-loading');
        frame.classList.remove('is-loaded');
        frame.style.setProperty('--load', 0);

        const t0 = performance.now();
        const tick = now => {
            const p = Math.min(1, (now - t0) / dur);
            // network-ish curve: quick start, a stall, then the rest
            const e = p < 0.45 ? easeOut(p / 0.45) * 0.62 : p < 0.6 ? 0.62 + (p - 0.45) * 0.3 : 0.665 + easeOut((p - 0.6) / 0.4) * 0.335;
            const q = Math.floor(e * steps) / steps;
            frame.style.setProperty('--load', q);
            const f = Math.round(e * 10);
            bar.textContent = '[' + '#'.repeat(f) + '-'.repeat(10 - f) + ']';
            pct.textContent = Math.round(e * 100) + '%';
            if (p < 1) requestAnimationFrame(tick);
            else {
                frame.style.setProperty('--load', 1);
                frame.classList.remove('is-loading');
                frame.classList.add('is-loaded');
                resolve();
            }
        };
        requestAnimationFrame(tick);
    });
}

/* ════════════════════════════════════════════════════════════════════
   ABOUT
   ════════════════════════════════════════════════════════════════════ */
function initAbout() {
    const photo = $('.about-photo');
    if (photo) onEnter(photo, async () => { await afterHead(photo); loadImage(photo, { dur: 1300 }); });

    const content = $('.about-content');
    setupPrint(content, [{ sel: '.about-bio', cls: 'pw' }]);
    onEnter($('.about-bio'), async () => { await afterHead(content); content.classList.add('is-printed'); }, { threshold: 0.05 });

    initCommentHeading($('.stack-heading'));

    const grid = $('.stack-grid');
    if (grid) {
        $$('.stack-col', grid).forEach((col, c) => {
            $$('.stack-cat, li', col).forEach((el, i) => {
                el.classList.add('pl');
                el.style.setProperty('--i', i);
                el.style.setProperty('--d', (c * 140) + 'ms');
            });
        });
        grid.setAttribute('data-print', '');
        onEnter(grid, async () => { await afterHead(grid); grid.classList.add('is-printed'); });
    }
}

/* ════════════════════════════════════════════════════════════════════
   TERMINAL CARDS — each card "outputs" when it appears
   ════════════════════════════════════════════════════════════════════ */
function prepTermCard(card) {
    const dots = $('.term-dots', card);
    if (dots && !dots.querySelector('.td')) {
        dots.innerHTML = [0, 1, 2].map(k => `<span class="td" style="--k:${k}">●</span>`).join('&nbsp;');
    }
    card.classList.add('tc-wait');
    draw($('.term-divider', card), 13, 0.45);
    $('.term-path', card).classList.add('tw-wait');
    $('.term-title > span:last-child', card).classList.add('tw-wait');
    const desc = $$('.term-desc li', card);
    setupPrint(card, [
        { sel: '.term-desc li', cls: 'pl', stagger: 90 },
        { sel: '.term-tags li', cls: 'pl', stagger: 45, d: desc.length * 90 + 140 }
    ]);
}

async function runTermCard(card, fast = false) {
    if (card._running) return;
    card._running = true;
    const divider = $('.term-divider', card);
    const path = $('.term-path', card);
    const title = $('.term-title > span:last-child', card);

    card.classList.remove('is-printed', 'tc-run');
    divider.classList.remove('in');
    path.classList.add('tw-wait');
    title.classList.add('tw-wait');
    void card.offsetWidth;

    card.classList.remove('tc-wait');
    card.classList.add('tc-run');
    await wait(fast ? 60 : 140);
    divider.classList.add('in');
    countUp($('.term-date', card), { duration: fast ? 450 : 800 });
    await typeText(path, { speed: fast ? 8 : 15 });
    await typeText(title, { speed: fast ? 12 : 24 });
    card.classList.add('is-printed');
    card._running = false;
}

function initTermCards() {
    $$('.term-card').forEach(prepTermCard);
    const active = $('.tab-panel.active');
    if (active) {
        $$('.term-card', active).forEach((card, i) => {
            onEnter(card, async () => {
                await afterHead(card);
                await wait(i * 160);
                runTermCard(card);
            });
        });
    }
    const tabsCmd = $('.tabs-cmd-text');
    if (tabsCmd) {
        tabsCmd.classList.add('tw-wait');
        onEnter(tabsCmd, async () => { await afterHead(tabsCmd); typeText(tabsCmd, { speed: 18 }); });
    }
}

/* ════════════════════════════════════════════════════════════════════
   PROJECTS — card frame, counter, decrypt name, image fetch, meta prints
   ════════════════════════════════════════════════════════════════════ */
function initProjects() {
    $$('.proj-card').forEach(card => {
        const num = $('.proj-num', card);
        const line = $('.proj-line', card);
        const name = $('.proj-name', card);
        const frame = $('.proj-image', card);
        const rows = $$('.meta-row', card).length;

        card.classList.add('tc-wait');
        draw(line, 31, 0.6);
        name.classList.add('dc-wait');
        setupPrint(card, [
            { sel: '.meta-row', cls: 'pl', stagger: 80, d: 300 },
            { sel: '.proj-desc', cls: 'pw', d: 300 + rows * 80 + 120 },
            { sel: '.shot-btn', cls: 'pl', stagger: 90, d: 900 }
        ]);

        onEnter(card, async () => {
            await afterHead(card);
            card.classList.remove('tc-wait');
            card.classList.add('tc-run');
            countUp(num, { duration: 500 });
            line.classList.add('in');
            await wait(260);
            decrypt(name, { duration: 600 });
            loadImage(frame);
            card.classList.add('is-printed');
        }, { threshold: 0.12 });
    });

    initCommentHeading($('.other-heading'));

    const grid = $('.repo-grid');
    if (grid) {
        setupPrint(grid, [{ sel: '.repo-card', cls: 'pb', stagger: 75 }]);
        const names = $$('.repo-name', grid);
        names.forEach(n => n.classList.add('dc-wait'));
        onEnter(grid, async () => {
            await afterHead(grid);
            grid.classList.add('is-printed');
            names.forEach((n, i) => setTimeout(() => decrypt(n, { duration: 480 }), 160 + i * 75));
        }, { threshold: 0.08 });
    }
}

/* ════════════════════════════════════════════════════════════════════
   CONTACT — prompt types, title decrypts, `$ mail` line types
   ════════════════════════════════════════════════════════════════════ */
function initContact() {
    const block = $('.contact-block');
    if (!block) return;
    const pre = $('.contact-prompt [data-lang]', block);
    const title = $('.contact-title', block);
    const cmd = $('.mail-cmd', block);
    const addr = $('.mail-addr', block);
    const copy = $('.mail-copy', block);

    pre.classList.add('tw-wait');
    title.classList.add('dc-wait');
    [cmd, addr, copy].forEach(el => el.classList.add('tw-wait'));
    setupPrint(block, [
        { sel: '.contact-text', cls: 'pw', d: 500 },
        { sel: '.contact-btn', cls: 'pb', d: 1500 }
    ]);

    onEnter(block, async () => {
        await afterHead(block);
        await typeText(pre, { speed: 30 });
        decrypt(title, { duration: 800 });
        block.classList.add('is-printed');
        await wait(700);
        await typeText(cmd, { speed: 40 });
        await typeText(addr, { speed: 22 });
        await typeText(copy, { speed: 26 });
    }, { threshold: 0.25 });
}

/* ════════════════════════════════════════════════════════════════════
   FOOTER — rule prints, `$ ...` line types
   ════════════════════════════════════════════════════════════════════ */
function initFooter() {
    const footer = $('.footer');
    if (!footer) return;
    const rule = $('.footer-rule', footer);
    const text = $('.footer-text [data-lang]', footer);
    draw(rule, 69, 1);
    text.classList.add('tw-wait');
    onEnter(footer, async () => {
        rule.classList.add('in');
        await wait(300);
        typeText(text, { speed: 16, keepCaret: true });
    }, { threshold: 0.2, rootMargin: '0px' });
}

/* ════════════════════════════════════════════════════════════════════
   NAV JUMP — clicking a section link "runs" a cd before scrolling
   ════════════════════════════════════════════════════════════════════ */
let jumpToken = 0;

async function runPrompt(cmdText, outHtml, onExec, hold = 650) {
    const jump = document.getElementById('jump');
    if (!jump) { if (onExec) onExec(); return; }
    const cmd = $('.jump-cmd', jump);
    const out = $('.jump-out', jump);
    const tok = ++jumpToken;

    SL.set('command', 1);
    out.innerHTML = '';
    cmd.textContent = cmdText;
    jump.classList.add('on');
    await typeText(cmd, { speed: 13, jitter: 0.3 });
    if (tok !== jumpToken) return;
    out.innerHTML = outHtml;
    if (onExec) onExec();
    await wait(hold);
    if (tok !== jumpToken) return;
    jump.classList.remove('on');
    SL.set('command', 0);
}

function initNavJump() {
    $$('.nav-link[href^="#"], .hero-cta-link[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const id = link.getAttribute('href').slice(1);
            const target = document.getElementById(id);
            if (!target) return;
            e.preventDefault();
            const path = SL.fileFor(target);
            const num = ($('.section-num', target) || {}).textContent || '';
            runPrompt(
                `open ${path}`,
                `<span class="ok">✓</span> [${num}] ${path} <span class="cmd-sep">· scrolling…</span>`,
                () => {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    history.pushState(null, '', '#' + id);
                    const p = $('.section-path', target);
                    if (p) setTimeout(() => {
                        p.classList.remove('flash');
                        void p.offsetWidth;
                        p.classList.add('flash');
                    }, 650);
                }
            );
        });
    });
}

/* ════════════════════════════════════════════════════════════════════
   HOVER DECRYPT — project / repo names re-resolve on hover
   ════════════════════════════════════════════════════════════════════ */
function initHoverDecrypt() {
    if (!FINE) return;
    $$('.proj-card').forEach(card => {
        const name = $('.proj-name', card);
        card.addEventListener('mouseenter', () => { if (!name.classList.contains('dc-wait')) decrypt(name, { duration: 380 }); });
    });
    $$('.repo-card').forEach(card => {
        const name = $('.repo-name', card);
        card.addEventListener('mouseenter', () => { if (!name.classList.contains('dc-wait')) decrypt(name, { duration: 340 }); });
    });
}
