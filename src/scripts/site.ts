/**
 * BROWSER: the site's behaviour (menus, sliders, tabs, FAQ, counters, forms).
 *
 * With the client router (Base.astro) a click swaps the page in without a reload, so everything
 * is set up again on every `astro:page-load`, and torn down on `astro:before-swap`: every
 * listener gets the page's AbortSignal, every observer is disconnected. Nothing piles up.
 *
 * A static site cannot receive form posts: the contact and newsletter forms open the visitor's
 * email app with the message filled in, addressed to `data-email` (CONTACT.email in site.ts).
 */

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

let teardown: (() => void) | null = null;

function setup(): () => void {
  const controller = new AbortController();
  const signal = controller.signal;
  const observers: IntersectionObserver[] = [];
  const timers: ReturnType<typeof setTimeout>[] = [];
  const on = <K extends keyof HTMLElementEventMap>(
    target: EventTarget,
    type: K | string,
    fn: (e: any) => void,
    opts: AddEventListenerOptions = {}
  ) => target.addEventListener(type, fn, {...opts, signal});
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;

  /* ---------- navbar: solid background after scrolling ---------- */
  const navbar = $('#navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 40);
    on(window, 'scroll', onScroll, {passive: true});
    onScroll();
  }

  /* ---------- in-page links glide to their section ---------- */
  on(document, 'click', (e: MouseEvent) => {
    const a = (e.target as Element).closest?.('a[href^="#"]');
    const href = a?.getAttribute('href');
    if (!a || !href || href.length < 2) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block: 'start'});
    history.replaceState(history.state, '', href);
  });

  /* ---------- navbar dropdowns ---------- */
  const dds = $$('[data-dd]');
  const closeAll = (except?: HTMLElement) =>
    dds.forEach(dd => {
      if (dd === except) return;
      dd.classList.remove('is-open');
      $('.nav-dd-toggle', dd)?.setAttribute('aria-expanded', 'false');
    });
  dds.forEach(dd => {
    const toggle = $('.nav-dd-toggle', dd)!;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const open = () => {
      clearTimeout(timer);
      closeAll(dd);
      dd.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
      timer = setTimeout(() => {
        dd.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }, 180);
      timers.push(timer);
    };
    on(toggle, 'click', () => {
      if (dd.classList.contains('is-open')) {
        dd.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      } else open();
    });
    if (canHover) {
      on(dd, 'mouseenter', open);
      on(dd, 'mouseleave', close);
    }
    $$('a', dd).forEach(a => on(a, 'click', () => closeAll()));
  });

  /* ---------- mobile menu ---------- */
  const menuBtn = $('.navbar-menu-button');
  const panel = $('#mobile-panel');
  const setMobile = (open: boolean) => {
    if (!navbar || !menuBtn || !panel) return;
    navbar.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.hidden = !open;
  };
  if (menuBtn && panel) {
    on(menuBtn, 'click', () => setMobile(panel.hidden));
    $$('a', panel).forEach(a => on(a, 'click', () => setMobile(false)));
    on(window, 'resize', () => {
      if (window.innerWidth > 991) setMobile(false);
    });
  }
  on(document, 'keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeAll();
      setMobile(false);
    }
  });
  on(document, 'click', (e: MouseEvent) => {
    if (!(e.target as Element).closest?.('[data-dd]')) closeAll();
  });

  /* ---------- sliders ---------- */
  $$('[data-slider]').forEach(slider => {
    const mask = $('.slider-mask', slider);
    if (!mask) return;
    const slides = $$(':scope > .slider-slide', mask);
    const arrows = $(':scope > .slider-arrows', slider);
    const prev = $('[data-prev]', slider);
    const next = $('[data-next]', slider);
    let index = 0;
    const isActive = () => !!arrows && getComputedStyle(arrows).display !== 'none';
    const step = () => {
      const s = slides[0];
      return s.getBoundingClientRect().width + parseFloat(getComputedStyle(s).marginRight || '0');
    };
    const render = () => {
      const x = isActive() ? -index * step() : 0;
      slides.forEach(s => (s.style.transform = x ? `translateX(${x}px)` : ''));
      slides.forEach((s, i) => s.setAttribute('aria-hidden', isActive() && Math.abs(i - index) > 1 ? 'true' : 'false'));
    };
    const go = (d: number) => {
      index = (index + d + slides.length) % slides.length;
      render();
    };
    if (prev) on(prev, 'click', () => go(-1));
    if (next) on(next, 'click', () => go(1));
    let sx: number | null = null;
    on(mask, 'pointerdown', (e: PointerEvent) => (sx = e.clientX), {passive: true});
    on(mask, 'pointerup', (e: PointerEvent) => {
      if (sx == null || !isActive()) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      sx = null;
    });
    on(window, 'resize', () => {
      if (!isActive()) index = 0;
      render();
    });
    render();
  });

  /* ---------- about cards: picture follows the hovered card ---------- */
  const aboutCards = $$('[data-about-card]');
  aboutCards.forEach(card => {
    const show = () => aboutCards.forEach(c => $('.about-card-media', c)?.classList.toggle('is-visible', c === card));
    on(card, 'mouseenter', show);
    on(card, 'focusin', show);
  });

  /* ---------- numbers count up while un-blurring ---------- */
  if (!reduceMotion && window.innerWidth >= 768 && 'IntersectionObserver' in window) {
    $$('[data-count]').forEach(el => {
      const raw = (el.textContent ?? '').trim();
      const m = raw.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
      if (!m) return;
      const end = parseFloat(m[2].replace(/,/g, ''));
      const dec = (m[2].split('.')[1] || '').length;
      const delay = parseFloat(el.dataset.countDelay ?? '') || 0;
      el.classList.add('is-counting');
      el.textContent = m[1] + (0).toFixed(dec) + m[3];
      const io = new IntersectionObserver(
        entries => {
          if (!entries[0].isIntersecting) return;
          io.disconnect();
          timers.push(
            setTimeout(() => {
              el.classList.remove('is-counting');
              const t0 = performance.now();
              const tick = (t: number) => {
                const p = Math.min(1, (t - t0) / 1800);
                el.textContent = m[1] + (end * (1 - Math.pow(1 - p, 2))).toFixed(dec) + m[3];
                if (p < 1 && !signal.aborted) requestAnimationFrame(tick);
                else el.textContent = raw;
              };
              requestAnimationFrame(tick);
            }, delay * 1000)
          );
        },
        {rootMargin: '0px 0px -8% 0px'}
      );
      io.observe(el);
      observers.push(io);
    });
  }

  /* ---------- services: tab follows the card in view ---------- */
  const tabs = $$('[data-service-tab]');
  const cards = $$('[data-service-card]');
  const setTab = (i: number) => tabs.forEach((t, k) => t.classList.toggle('is-active', k === i));
  if (cards.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries =>
        entries.forEach(en => {
          if (en.isIntersecting) setTab(Number((en.target as HTMLElement).dataset.serviceCard));
        }),
      {rootMargin: '-45% 0px -45% 0px'}
    );
    cards.forEach(c => io.observe(c));
    observers.push(io);
  }
  tabs.forEach((t, i) =>
    on(t, 'click', (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setTab(i);
      cards[i]?.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block: 'center'});
    })
  );

  /* ---------- tabs (featured service, pricing) ---------- */
  $$('[data-tabs]').forEach(group => {
    const btns = $$('[data-tab]', group);
    const panes = $$('[data-pane]', group);
    btns.forEach(b =>
      on(b, 'click', () => {
        btns.forEach(x => {
          x.classList.toggle('is-open', x === b);
          x.setAttribute('aria-selected', String(x === b));
        });
        panes.forEach(p => p.classList.toggle('is-active', p.dataset.pane === b.dataset.tab));
      })
    );
  });

  /* ---------- why cards: one opens at a time ---------- */
  const whyCards = $$('[data-why-card]');
  const openWhy = (card: HTMLElement) => whyCards.forEach(c => c.classList.toggle('is-open', c === card));
  whyCards.forEach(card => {
    on(card, 'click', () => openWhy(card));
    on(card, 'keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openWhy(card);
      }
    });
    if (canHover) on(card, 'mouseenter', () => openWhy(card));
  });

  /* ---------- FAQ accordion ---------- */
  const faqs = $$('[data-faq]');
  faqs.forEach(item => {
    const q = $('.faq-question', item);
    if (!q) return;
    on(q, 'click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqs.forEach(f => {
        f.classList.remove('is-open');
        $('.faq-question', f)?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- film: play / pause the moving picture ---------- */
  $$('[data-video-box]').forEach(box => {
    const btn = $('.value-play', box);
    on(box, 'click', () => {
      const playing = box.classList.toggle('is-playing');
      btn?.setAttribute('aria-pressed', String(playing));
      btn?.setAttribute('aria-label', playing ? 'Pause film' : 'Play film');
    });
  });

  /* ---------- newsletter: opens an email asking to subscribe ---------- */
  $$<HTMLFormElement>('[data-newsletter]').forEach(form => {
    on(form, 'submit', (e: SubmitEvent) => {
      e.preventDefault();
      const input = $<HTMLInputElement>('input[type=email]', form)!;
      const ok = emailOk(input.value);
      form.classList.toggle('is-done', ok);
      form.classList.toggle('is-failed', !ok);
      if (!ok) return;
      const subject = 'Please add me to the Re-THInK notes';
      const body = `Please add ${input.value.trim()} to the Re-THInK newsletter.`;
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      input.value = '';
    });
  });

  /* ---------- contact form: check, then open an email with the message ---------- */
  $$<HTMLFormElement>('[data-contact-form]').forEach(form => {
    const card = form.parentElement!;
    const success = $('.contact-form-success', card)!;
    const error = $('.contact-form-error', form)!;

    // Arriving from "Get Started" or a service page pre-selects what was chosen.
    const params = new URLSearchParams(window.location.search);
    (
      [
        ['plan', '#cf-plan'],
        ['service', '#cf-service'],
      ] as const
    ).forEach(([key, sel]) => {
      const value = params.get(key);
      const select = $<HTMLSelectElement>(sel, form);
      if (value && select && $(`option[value="${CSS.escape(value)}"]`, select)) select.value = value;
    });

    const fields = $$('.contact-form-field', form);
    const check = (field: HTMLElement) => {
      const input = $<HTMLInputElement>('.contact-form-input', field);
      if (!input || !input.required) return true;
      const ok = input.type === 'email' ? emailOk(input.value) : input.value.trim().length > 1;
      field.classList.toggle('is-invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    fields.forEach(field => {
      const input = $('.contact-form-input', field);
      if (input) on(input, 'input', () => field.classList.contains('is-invalid') && check(field));
    });

    on(form, 'submit', (e: SubmitEvent) => {
      e.preventDefault();
      const results = fields.map(check);
      const firstBad = fields[results.indexOf(false)];
      if (firstBad) {
        error.hidden = false;
        $('.contact-form-input', firstBad)?.focus();
        return;
      }
      error.hidden = true;
      const data = new FormData(form);
      const text = (name: string) => {
        const el = form.elements.namedItem(name);
        if (el instanceof HTMLSelectElement) return el.value ? el.selectedOptions[0].text : '';
        return String(data.get(name) ?? '').trim();
      };
      const lines = [
        text('message'),
        '',
        `Name: ${text('name')}`,
        `Email: ${text('email')}`,
        text('organisation') && `Organisation: ${text('organisation')}`,
        text('type') && `I am a: ${text('type')}`,
        text('service') && `Interested in: ${text('service')}`,
        text('plan') && `Plan: ${text('plan')}`,
        data.get('newsletter') ? 'Please send me the Re-THInK notes.' : '',
      ].filter((line, i) => i < 2 || line);
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(form.dataset.subject ?? '')}&body=${encodeURIComponent(lines.join('\n'))}`;
      form.hidden = true;
      success.hidden = false;
      success.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block: 'center'});
    });

    const again = $('.contact-form-again', card);
    if (again)
      on(again, 'click', () => {
        success.hidden = true;
        form.hidden = false;
        $('input', form)?.focus();
      });
  });

  /* ---------- mark the menu entry for the page being viewed ---------- */
  const here = window.location.pathname.replace(/index\.html$/, '');
  $$('.nav-dd-link, .mobile-item, .navbar-link, .footer-link').forEach(a => {
    const url = new URL(a.getAttribute('href') ?? '', window.location.href);
    a.classList.toggle('is-current', !url.hash && url.pathname.replace(/index\.html$/, '') === here);
  });

  return () => {
    controller.abort();
    observers.forEach(o => o.disconnect());
    timers.forEach(clearTimeout);
  };
}

document.addEventListener('astro:page-load', () => {
  teardown?.();
  teardown = setup();
});
document.addEventListener('astro:before-swap', () => {
  teardown?.();
  teardown = null;
});
