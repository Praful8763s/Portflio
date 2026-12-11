import {
  computeParallaxOffset,
  computeScrollProgress,
  computeSectionScrollRatio,
  computeStaggerDelayMs,
} from './scrollMotionMath';

export interface ScrollMotionOptions {
  onThreeSectionRatio?: (ratio: number) => void;
}

const REVEAL_SELECTORS = [
  '.section-heading-row',
  '.value-item',
  '.page-dir-card',
  '.strip-card',
  '.cell-row',
  '.bento-card',
  '.selected-row',
  '.work-card',
  '.ed-row',
  '.exp-phase-row',
  '.swatch-card',
  '.edu-card',
  '.strength-card',
  '.artifact-card',
  '.cs-plate-card',
  '.metric-card',
  '.cs-quote-box',
  '.gallery-headline-wrap',
];

function ensureProgressBar(): HTMLDivElement | null {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!header) return null;
  let bar = document.getElementById('scroll-progress-bar') as HTMLDivElement | null;
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'scroll-progress-bar';
    bar.className = 'scroll-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    header.appendChild(bar);
  }
  return bar;
}

export function initScrollMotion(options: ScrollMotionOptions = {}): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector<HTMLElement>('.site-header');
  const progressBar = ensureProgressBar();

  // Tag target elements for compositor-only scroll reveals
  const revealNodes = Array.from(
    document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS.join(','))
  );

  // Group siblings by parent so stagger delays feel natural per section
  const parentCounts = new Map<Element, number>();
  revealNodes.forEach((el) => {
    if (el.dataset.revealReady === '1') return;
    el.dataset.revealReady = '1';
    const parent = el.parentElement || document.body;
    const idx = parentCounts.get(parent) ?? 0;
    parentCounts.set(parent, idx + 1);

    const rect = el.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight * 0.94;

    if (reducedMotion || alreadyInView) {
      el.classList.add('is-revealed');
      return;
    }

    el.classList.add('motion-reveal');
    el.style.setProperty('--reveal-delay', `${computeStaggerDelayMs(idx)}ms`);
  });

  let observer: IntersectionObserver | null = null;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer?.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.04,
      }
    );

    revealNodes.forEach((el) => {
      if (el.classList.contains('motion-reveal') && !el.classList.contains('is-revealed')) {
        observer?.observe(el);
      }
    });
  } else {
    revealNodes.forEach((el) => el.classList.add('is-revealed'));
  }

  // Scroll-linked progress bar, header state, gallery parallax, and 3D stage coupling
  const scatterPlates = Array.from(document.querySelectorAll<HTMLElement>('.float-photo'));
  const footerWordmark = document.querySelector<HTMLElement>('.footer-wordmark');
  const threeSection = document.getElementById('three-architecture');

  let rafId = 0;

  const updateScrollEffects = () => {
    rafId = 0;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || 900;
    const docHeight = document.documentElement.scrollHeight;

    if (progressBar) {
      const progress = computeScrollProgress(scrollY, docHeight, vh);
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }

    // Failsafe reveal for any element scrolled past (e.g. instant anchor jumps)
    revealNodes.forEach((el) => {
      if (el.classList.contains('motion-reveal') && !el.classList.contains('is-revealed')) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add('is-revealed');
          observer?.unobserve(el);
        }
      }
    });

    if (reducedMotion) return;

    // Subtle compositor-only parallax on desktop scatter gallery plates
    if (scatterPlates.length > 0 && window.innerWidth > 760) {
      const gallery = document.querySelector<HTMLElement>('.sec-gallery');
      if (gallery) {
        const gRect = gallery.getBoundingClientRect();
        if (gRect.bottom > -120 && gRect.top < vh + 120) {
          const ratio = computeSectionScrollRatio(gRect.top, gRect.height, vh);
          scatterPlates.forEach((plate, idx) => {
            const speed = idx % 2 === 0 ? 22 : -18;
            const dy = computeParallaxOffset(ratio, speed);
            plate.style.setProperty('--parallax-y', `${dy}px`);
          });
        }
      }
    }

    // Subtle depth slide on monumental footer wordmark
    if (footerWordmark) {
      const fRect = footerWordmark.getBoundingClientRect();
      if (fRect.top < vh + 120 && fRect.bottom > -120) {
        const ratio = computeSectionScrollRatio(fRect.top, fRect.height, vh);
        const dy = computeParallaxOffset(ratio, -14);
        footerWordmark.style.transform = `translate3d(0, ${dy}px, 0)`;
      }
    }

    // Couple 3D Full Stack Development model gently to scroll progress
    if (threeSection && options.onThreeSectionRatio) {
      const tRect = threeSection.getBoundingClientRect();
      if (tRect.bottom > -200 && tRect.top < vh + 200) {
        const ratio = computeSectionScrollRatio(tRect.top, tRect.height, vh);
        options.onThreeSectionRatio(ratio);
      }
    }
  };

  const onScrollOrResize = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateScrollEffects);
    }
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  updateScrollEffects();

  return () => {
    window.removeEventListener('scroll', onScrollOrResize);
    window.removeEventListener('resize', onScrollOrResize);
    if (rafId) window.cancelAnimationFrame(rafId);
    observer?.disconnect();
  };
}
