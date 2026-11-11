// All client-side behaviour for the portfolio — ~3 KB of vanilla JS, no framework.
// Every feature degrades gracefully: the page is fully readable without any of this.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- toast ---------- */
function toast(message, type = 'ok') {
  const host = $('#toasts');
  if (!host) return;
  const el = document.createElement('div');
  el.className = `toast ${type === 'error' ? 'error' : ''}`;
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

/* ---------- boot screen ---------- */
function initBoot() {
  const boot = $('#boot');
  if (!boot || document.documentElement.classList.contains('booted')) return;
  const lines = $$('[data-boot-lines] > div', boot);
  const timers = [];
  let finished = false;

  const done = () => {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    try {
      sessionStorage.setItem('booted', '1');
    } catch (e) {}
    boot.classList.add('is-leaving');
    setTimeout(() => document.documentElement.classList.add('booted'), 480);
    window.removeEventListener('keydown', done);
  };

  lines.forEach((l, i) => timers.push(setTimeout(() => l.classList.remove('hidden'), 350 * (i + 1))));
  timers.push(setTimeout(done, 350 * lines.length + 900));
  boot.addEventListener('click', done);
  window.addEventListener('keydown', done);
}

/* ---------- header: sticky bg, scroll XP bar, mobile menu ---------- */
function initHeader() {
  const header = $('#site-header');
  const bar = $('#xp-scroll');
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('bg-background/85', y > 30);
    header.classList.toggle('backdrop-blur-md', y > 30);
    header.classList.toggle('border-b-2', y > 30);
    header.classList.toggle('border-border', y > 30);
    header.classList.toggle('bg-transparent', y <= 30);
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    ticking = false;
  };
  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  const btn = $('#menu-btn');
  const menu = $('#mobile-menu');
  const setOpen = (open) => {
    menu.classList.toggle('hidden', !open);
    btn.setAttribute('aria-expanded', String(open));
    $('[data-icon="open"]', btn).classList.toggle('hidden', open);
    $('[data-icon="close"]', btn).classList.toggle('hidden', !open);
  };
  btn.addEventListener('click', () => setOpen(menu.classList.contains('hidden')));
  $$('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

/* ---------- scroll reveal ---------- */
function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    els.forEach((e) => e.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  els.forEach((e) => io.observe(e));
}

/* ---------- count-up stats ---------- */
function initCounters() {
  const els = $$('[data-count]');
  if (!('IntersectionObserver' in window) || reduceMotion) return;
  const run = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        run(en.target);
        io.unobserve(en.target);
      }
    });
  });
  els.forEach((e) => io.observe(e));
}

/* ---------- hero class rotator ---------- */
function initRotator() {
  const wrap = $('[data-rotator]');
  if (!wrap || reduceMotion) return;
  const roles = $$('.role', wrap);
  if (roles.length < 2) return;
  let i = 0;
  setInterval(() => {
    const prev = roles[i];
    i = (i + 1) % roles.length;
    prev.classList.remove('is-active');
    prev.classList.add('is-leaving');
    setTimeout(() => prev.classList.remove('is-leaving'), 400);
    roles[i].classList.add('is-active');
  }, 2600);
}

/* ---------- contact form ---------- */
function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;
  const submit = $('#contact-submit');
  const label = $('[data-label]', submit);

  const setError = (name, msg) => {
    const out = $(`[data-error-for="${name}"]`, form);
    const input = form.elements[name];
    if (out) out.textContent = msg;
    input.classList.toggle('!border-destructive', Boolean(msg));
  };

  form.addEventListener('input', (e) => e.target.name && setError(e.target.name, ''));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const errs = {};
    if (!data.name?.trim()) errs.name = 'Name is required';
    if (!data.email?.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(data.email)) errs.email = 'Email is invalid';
    if (!data.subject?.trim()) errs.subject = 'Subject is required';
    if (!data.message?.trim()) errs.message = 'Message is required';
    ['name', 'email', 'subject', 'message'].forEach((k) => setError(k, errs[k] || ''));
    if (Object.keys(errs).length) return;

    submit.disabled = true;
    label.textContent = 'Sending...';
    try {
      const res = await fetch(form.dataset.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          _subject: `New Contact: ${data.subject}`,
          _replyto: data.email,
          _template: 'table',
        }),
      });
      if (res.ok) {
        toast('Message sent — player two joined the party!');
        form.reset();
      } else {
        toast('Failed to send message. Please try again.', 'error');
      }
    } catch {
      toast('Something went wrong. Please try again later.', 'error');
    } finally {
      submit.disabled = false;
      label.textContent = 'Press Start — Send';
    }
  });
}

/* ---------- Konami code easter egg ---------- */
function initKonami() {
  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let buf = [];
  window.addEventListener('keydown', (e) => {
    buf = [...buf, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-code.length);
    if (buf.join('|') === code.join('|')) {
      const on = document.body.classList.toggle('cheat-mode');
      toast(on ? '🎮 CHEAT CODE ACTIVATED — +30 lives' : 'Cheat mode OFF');
      buf = [];
    }
  });
}

initBoot();
initHeader();
initReveal();
initCounters();
initRotator();
initContactForm();
initKonami();
