import { PROFILE } from '../data/portfolioData';
import { validateEmail } from './portfolioLogic';
import { initScrollMotion } from './scrollMotion';
import { SITE_PAGES, getAdjacentPages, resolveCurrentPageIndex } from './sitePages';

export interface SharedChromeOptions {
  autoMotion?: boolean;
}

function mountSixPagePager(): void {
  const mainEl = document.querySelector('main');
  if (!mainEl || document.getElementById('site-six-page-pager')) return;

  const currentIdx = resolveCurrentPageIndex(window.location.pathname);
  const { prev, next } = getAdjacentPages(currentIdx);

  const nav = document.createElement('nav');
  nav.id = 'site-six-page-pager';
  nav.className = 'site-pager-band';
  nav.setAttribute('aria-label', 'Six-page website navigation');
  nav.innerHTML = `
    <div class="wrap site-pager-inner">
      <a class="pager-edge-link" href="${prev?.href || './index.html'}">
        <span class="pager-edge-kicker">← Page ${prev?.num || '06'}</span>
        <span class="pager-edge-title">${prev?.shortTitle || 'Contact'}</span>
      </a>
      <div class="pager-steps" role="list" aria-label="All 6 pages">
        ${SITE_PAGES.map(
          (page, idx) => `
            <a
              class="pager-step-link ${idx === currentIdx ? 'is-current' : ''}"
              href="${page.href}"
              ${idx === currentIdx ? 'aria-current="page"' : ''}
              title="${page.num} · ${page.title}"
            >
              <span class="pager-step-num">${page.num}</span>
              <span class="pager-step-name">${page.shortTitle}</span>
            </a>
          `
        ).join('')}
      </div>
      <a class="pager-edge-link pager-edge-next" href="${next?.href || './work.html'}">
        <span class="pager-edge-kicker">Page ${next?.num || '02'} →</span>
        <span class="pager-edge-title">${next?.shortTitle || 'Projects & Code'}</span>
      </a>
    </div>
  `;
  mainEl.appendChild(nav);
}

export function initSharedChrome(options: SharedChromeOptions = {}): void {
  mountSixPagePager();
  if (options.autoMotion !== false) {
    requestAnimationFrame(() => {
      initScrollMotion();
    });
  }
  const menuBtn = document.getElementById('nav-menu-btn');
  const backdrop = document.getElementById('nav-dialog-backdrop');
  const closeBtn = document.getElementById('nav-dialog-close');
  let closeTimer: number | null = null;

  function openMenu() {
    if (!backdrop || !menuBtn) return;
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    backdrop.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close navigation menu');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      closeBtn?.focus();
    });
  }

  function closeMenu(restoreFocus = true) {
    if (!backdrop || !menuBtn || backdrop.hidden) return;
    backdrop.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
    closeTimer = window.setTimeout(() => {
      backdrop.hidden = true;
      closeTimer = null;
      if (restoreFocus) menuBtn.focus();
    }, 190);
  }

  if (menuBtn && backdrop) {
    menuBtn.addEventListener('click', () => {
      if (backdrop.hidden) openMenu();
      else closeMenu(true);
    });
    closeBtn?.addEventListener('click', () => closeMenu(true));
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeMenu(true);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !backdrop.hidden) closeMenu(true);
    });
  }

  const footerForm = document.getElementById('footer-form') as HTMLFormElement | null;
  const footerEmail = document.getElementById('footer-email') as HTMLInputElement | null;
  const footerSubmit = document.getElementById('footer-submit') as HTMLButtonElement | null;
  const footerStatus = document.getElementById('footer-status');

  if (footerForm && footerEmail && footerStatus) {
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = footerEmail.value.trim();
      if (!validateEmail(val)) {
        footerStatus.textContent = 'Please enter a valid email address to connect.';
        footerEmail.focus();
        return;
      }
      if (footerSubmit) footerSubmit.innerHTML = '<span aria-hidden="true">✓</span>';
      footerStatus.textContent = `Thanks — noted ${val}. You can also email ${PROFILE.email} directly or download the resume PDF.`;
      footerForm.reset();
      if (footerSubmit) {
        window.setTimeout(() => {
          footerSubmit.innerHTML = '<span aria-hidden="true">→</span>';
        }, 3200);
      }
    });
  }

  document.querySelectorAll<HTMLElement>('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-copy-email') || PROFILE.email;
      navigator.clipboard?.writeText(email).catch(() => {});
      if (footerStatus) {
        footerStatus.textContent = `Copied ${email} to clipboard.`;
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-copy-phone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const phone = btn.getAttribute('data-copy-phone') || PROFILE.phone;
      navigator.clipboard?.writeText(phone).catch(() => {});
      if (footerStatus) {
        footerStatus.textContent = `Copied ${phone} to clipboard.`;
      }
    });
  });
}
