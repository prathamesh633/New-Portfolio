// Client-side behaviour. Everything here is progressive enhancement: the page
// works without it, and motion is skipped when the visitor prefers less motion.
import Lenis from 'lenis';
// motion/mini is the 2.5 kB Web Animations build of Motion's animate().
import { inView, stagger } from 'motion';
import { animate } from 'motion/mini';

const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function initTheme() {
  document.querySelector('.theme-btn')?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage blocked: the choice lasts for this page view only.
    }
  });
}

function initMobileNav() {
  const button = document.querySelector<HTMLButtonElement>('.menu-btn');
  const nav = document.getElementById('mobile-nav');
  if (!button || !nav) return;

  const setOpen = (open: boolean) => {
    nav.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => setOpen(nav.hidden !== false));
  nav.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !nav.hidden) {
      setOpen(false);
      button.focus();
    }
  });
}

// Marks the nav link of the section currently in view.
function initScrollSpy() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav-list a')];
  const sections = links
    .map((link) => (link.pathname === location.pathname ? document.getElementById(link.hash.slice(1)) : null))
    .filter((section): section is HTMLElement => section !== null);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of links) {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((section) => observer.observe(section));
}

// Smooth scrolling, including same-page anchor links.
function initSmoothScroll() {
  const lenis = new Lenis({ anchors: { offset: -80 } });
  const frame = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

// Staggered fade-up as groups of [data-reveal] elements enter the viewport.
function initReveal() {
  inView(
    '[data-reveal]',
    (element) => {
      element.classList.add('is-revealed');
      const siblings = element.parentElement?.querySelectorAll(':scope > [data-reveal]') ?? [];
      const index = Math.max(0, [...siblings].indexOf(element));
      animate(
        element,
        { opacity: [0, 1], transform: ['translateY(16px)', 'translateY(0)'] },
        { duration: 0.6, delay: Math.min(index, 6) * 0.06, ease: [0.2, 0.7, 0.2, 1] },
      );
    },
    { margin: '0px 0px -8% 0px' },
  );
}

// Numbers in the stats strip count up once when they come into view.
function initCountUp() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => {
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix ?? '';
    inView(element, () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1200, 1);
        const eased = 1 - (1 - progress) ** 3;
        element.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  });
}

// Category filter for the project grid, with a short fade between states.
function initFilters() {
  document.querySelectorAll<HTMLElement>('[data-filter-for]').forEach((group) => {
    const grid = document.getElementById(group.dataset.filterFor ?? '');
    const status = document.querySelector('[data-grid-status]');
    if (!grid) return;
    const cards = [...grid.querySelectorAll<HTMLElement>('[data-categories]')];
    const buttons = [...group.querySelectorAll<HTMLButtonElement>('[data-filter]')];

    group.addEventListener('click', async (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>('[data-filter]');
      if (!button || button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));

      const filter = button.dataset.filter ?? 'all';
      const matches = (card: HTMLElement) => filter === 'all' || card.dataset.categories?.split('|').includes(filter);
      const visible = cards.filter((card) => !card.hidden);

      if (!reduceMotion && visible.length) {
        await animate(visible, { opacity: 0, transform: 'scale(0.98)' }, { duration: 0.15 }).finished;
      }
      cards.forEach((card) => {
        card.hidden = !matches(card);
      });
      const shown = cards.filter((card) => !card.hidden);
      if (status) status.textContent = `${shown.length} project${shown.length === 1 ? '' : 's'}`;
      if (!reduceMotion) {
        animate(shown, { opacity: [0, 1], transform: ['scale(0.98)', 'scale(1)'] }, { duration: 0.3, delay: stagger(0.04) });
      }
    });
  });
}

// Hovering or focusing a diagram node highlights its edges and legend entry, and vice versa.
function initDiagrams() {
  document.querySelectorAll('.diagram').forEach((diagram) => {
    const parts = [...diagram.querySelectorAll<HTMLElement | SVGElement>('[data-ref]')];
    const highlight = (ref: string | null) => {
      for (const part of parts) {
        const refs = (part.dataset.ref ?? '').split(' ');
        part.classList.toggle('is-active', ref !== null && refs.includes(ref));
      }
    };
    for (const part of parts) {
      if (part.matches('.dg-edge')) continue;
      const ref = part.dataset.ref ?? null;
      part.addEventListener('pointerenter', () => highlight(ref));
      part.addEventListener('pointerleave', () => highlight(null));
      part.addEventListener('focus', () => highlight(ref));
      part.addEventListener('blur', () => highlight(null));
    }
  });
}

function initCopy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    const status = button.closest('.contact-row')?.querySelector('.copy-status');
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? '');
        if (status) status.textContent = 'copied';
      } catch {
        if (status) status.textContent = 'copy failed, select the address instead';
      }
      setTimeout(() => {
        if (status) status.textContent = '';
      }, 2500);
    });
  });
}

initTheme();
initMobileNav();
initScrollSpy();
initDiagrams();
initCopy();
initFilters();
if (!reduceMotion) {
  initSmoothScroll();
  initReveal();
  initCountUp();
}
