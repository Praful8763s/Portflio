import {
  ABOUT_ARCHIVE_ITEMS,
  EDUCATION,
  EXPERIENCES,
  KEY_STRENGTHS,
  PROFILE,
} from '../data/portfolioData';
import { initSharedChrome } from '../utils/sharedChrome';
import { getPlateSvgDataUri } from '../utils/visualPlates';

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();

  const objEl = document.getElementById('about-objective');
  if (objEl) objEl.textContent = PROFILE.objective;

  const eduEl = document.getElementById('about-education-list');
  if (eduEl) {
    eduEl.innerHTML = EDUCATION.map(
      (ed) => `
        <div class="about-row">
          <div class="about-row-top">
            <strong>${ed.degree}</strong>
            <span>${ed.graduation} · ${ed.score}</span>
          </div>
          <div class="about-row-sub">${ed.institution}</div>
          <p class="about-row-desc">${ed.details}</p>
        </div>
      `
    ).join('');
  }

  const expEl = document.getElementById('about-experience-summary');
  if (expEl) {
    expEl.innerHTML = EXPERIENCES.map(
      (exp, idx) => `
        <div class="about-row" data-archive-ref="${idx + 1}">
          <div class="about-row-top">
            <strong>${exp.role} — ${exp.company}</strong>
            <span>${exp.period}</span>
          </div>
          <p class="about-row-desc">${exp.bullets[0]}</p>
        </div>
      `
    ).join('');
  }

  const strengthsEl = document.getElementById('about-strengths-list');
  if (strengthsEl) {
    strengthsEl.innerHTML = KEY_STRENGTHS.map((s) => `<li>${s}</li>`).join('');
  }

  const langsEl = document.getElementById('about-languages-list');
  if (langsEl) {
    langsEl.innerHTML = PROFILE.languages
      .map((l) => `<span><strong>${l.name}</strong> (${l.proficiency})</span>`)
      .join('<span aria-hidden="true"> · </span>');
  }

  const grid = document.getElementById('archive-grid');
  const lightbox = document.getElementById('about-lightbox');
  const lbImg = document.getElementById('about-lb-img') as HTMLImageElement | null;
  const lbCap = document.getElementById('about-lb-cap');
  let activeLbIdx = 0;

  if (lbImg && ABOUT_ARCHIVE_ITEMS[0]) {
    lbImg.referrerPolicy = 'no-referrer';
    lbImg.src = getPlateSvgDataUri(ABOUT_ARCHIVE_ITEMS[0].plateId);
    lbImg.alt = ABOUT_ARCHIVE_ITEMS[0].alt;
  }

  function openLightbox(idx: number) {
    if (!lightbox || !lbImg || !lbCap) return;
    activeLbIdx = (idx + ABOUT_ARCHIVE_ITEMS.length) % ABOUT_ARCHIVE_ITEMS.length;
    const item = ABOUT_ARCHIVE_ITEMS[activeLbIdx];
    lbImg.src = getPlateSvgDataUri(item.plateId);
    lbImg.alt = item.alt;
    lbCap.textContent = item.caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  if (grid) {
    grid.innerHTML = ABOUT_ARCHIVE_ITEMS.map(
      (item) => `
        <button
          type="button"
          class="archive-tile"
          data-tile-idx="${item.index}"
          aria-label="Inspect ${item.short}"
        >
          <img src="${getPlateSvgDataUri(item.plateId)}" alt="${item.alt}" loading="lazy" referrerpolicy="no-referrer" />
          <span class="archive-tile-label">${item.short}</span>
        </button>
      `
    ).join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-tile-idx]').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(Number(btn.dataset.tileIdx || '0')));
    });
  }

  document.querySelectorAll<HTMLElement>('[data-archive-ref]').forEach((el) => {
    const refIdx = el.getAttribute('data-archive-ref');
    const highlight = (on: boolean) => {
      const tile = document.querySelector<HTMLElement>(`[data-tile-idx="${refIdx}"]`);
      tile?.classList.toggle('is-highlighted', on);
    };
    el.addEventListener('mouseenter', () => highlight(true));
    el.addEventListener('mouseleave', () => highlight(false));
  });

  document.getElementById('about-lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('about-lb-prev')?.addEventListener('click', () => openLightbox(activeLbIdx - 1));
  document.getElementById('about-lb-next')?.addEventListener('click', () => openLightbox(activeLbIdx + 1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeLbIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(activeLbIdx + 1);
  });
});
