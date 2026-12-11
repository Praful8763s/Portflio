import { PROFILE, type ProjectItem } from '../data/portfolioData';
import { resolveProjectBySlug } from '../utils/portfolioLogic';
import { initSharedChrome } from '../utils/sharedChrome';
import { getPlateSvgDataUri } from '../utils/visualPlates';

function hydrateCaseStudy(project: ProjectItem): void {
  document.title = `${project.name} — Praful Sonwane Case Study`;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', `${project.name}: ${project.summary}`);
  }

  const setText = (id: string, value: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  const setHtml = (id: string, value: string) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = value;
  };

  setText('cs-kicker', `${project.num} · ${project.typology} · ${project.year}`);
  setText('cs-title-1', project.titleLine1);
  setText('cs-title-2', project.titleLine2);
  setHtml('cs-lead', project.leadHtml);
  setText('cs-body-1', project.body1);
  setText('cs-body-2', project.body2);
  setHtml('cs-thesis', project.thesisHtml);
  setText('cs-before-h', project.beforeHeading);
  setText('cs-before-p', project.beforeCopy);
  setText('cs-after-h', project.afterHeading);
  setText('cs-after-p', project.afterCopy);
  setText('cs-quote', project.quote);
  setText('cs-quote-attr', project.quoteAttr);

  const ghBtn = document.getElementById('cs-github-btn') as HTMLAnchorElement | null;
  if (ghBtn) {
    ghBtn.href = project.githubUrl;
    ghBtn.textContent = `View Source on GitHub (${project.githubRepo}) ↗`;
  }

  const resumeBtn = document.getElementById('cs-resume-btn') as HTMLAnchorElement | null;
  if (resumeBtn) {
    resumeBtn.href = PROFILE.resumePdfPath;
  }

  const highlights = document.getElementById('cs-highlights');
  if (highlights) {
    highlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');
  }

  const disciplines = document.getElementById('cs-disciplines');
  if (disciplines) {
    disciplines.innerHTML = project.disciplines.map((d) => `<li>${d}</li>`).join('');
  }

  const engagement = document.getElementById('cs-engagement');
  if (engagement) {
    const repoShort = project.githubRepo.replace(/^Praful8763s\//, '');
    engagement.innerHTML = [
      ...project.engagement,
      `<a class="rail-link" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" style="overflow-wrap:anywhere;">GitHub: ${repoShort}&nbsp;↗</a>`,
    ]
      .map((item) => `<li>${item}</li>`)
      .join('');
  }

  const metrics = document.getElementById('cs-metrics');
  if (metrics) {
    metrics.innerHTML = project.metrics
      .map(
        ([k, desc]) => `
        <div class="metric-card">
          <div class="metric-val">${k}</div>
          <div class="metric-desc">${desc}</div>
        </div>
      `
      )
      .join('');
  }

  // Gallery + Lightbox
  const gallery = document.getElementById('cs-gallery-grid');
  const lightbox = document.getElementById('cs-lightbox');
  const lbImg = document.getElementById('lb-img') as HTMLImageElement | null;
  const lbCaption = document.getElementById('lb-caption');
  let lbIndex = 0;

  if (lbImg && project.galleryPlates[0]) {
    lbImg.referrerPolicy = 'no-referrer';
    lbImg.src = getPlateSvgDataUri(project.galleryPlates[0].plateId);
    lbImg.alt = project.galleryPlates[0].alt;
  }

  function openLightbox(idx: number) {
    if (!lightbox || !lbImg || !lbCaption) return;
    lbIndex = (idx + project.galleryPlates.length) % project.galleryPlates.length;
    const item = project.galleryPlates[lbIndex];
    lbImg.src = getPlateSvgDataUri(item.plateId);
    lbImg.alt = item.alt;
    lbCaption.textContent = `${item.title} — ${item.sub}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  if (gallery) {
    gallery.innerHTML = project.galleryPlates
      .map(
        (plate, idx) => `
        <figure class="cs-plate-card">
          <button type="button" class="cs-plate-btn" data-plate-idx="${idx}" aria-label="Expand ${plate.title}">
            <img src="${getPlateSvgDataUri(plate.plateId)}" alt="${plate.alt}" loading="lazy" referrerpolicy="no-referrer" />
          </button>
          <figcaption class="cs-plate-cap">
            <strong>${plate.title}</strong>
            <span>${plate.sub}</span>
          </figcaption>
        </figure>
      `
      )
      .join('');

    gallery.querySelectorAll<HTMLButtonElement>('[data-plate-idx]').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(Number(btn.dataset.plateIdx || '0')));
    });
  }

  document.getElementById('lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lb-prev')?.addEventListener('click', () => openLightbox(lbIndex - 1));
  document.getElementById('lb-next')?.addEventListener('click', () => openLightbox(lbIndex + 1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
  });

  // 4-phase engineering breakdown tabs
  const tabsEl = document.getElementById('cs-phase-tabs');
  const panelEl = document.getElementById('cs-phase-panel');
  let activePhase = 0;

  function renderPhase(idx: number) {
    const phase = project.phases[idx];
    if (!phase || !panelEl) return;
    panelEl.innerHTML = `
      <div class="phase-content-grid">
        <div class="phase-copy">
          <span class="mono-tag">PHASE 0${idx + 1} · ${phase.duration}</span>
          <h3 class="phase-heading">${phase.heading}</h3>
          <p class="phase-summary">${phase.summary}</p>
          <dl class="phase-specs">
            ${phase.specs
              .map(
                ([k, v]) => `
                <div class="phase-spec-row">
                  <dt>${k}</dt>
                  <dd>${v}</dd>
                </div>
              `
              )
              .join('')}
          </dl>
        </div>
        <figure class="phase-media">
          <img src="${getPlateSvgDataUri(phase.plateId)}" alt="${phase.heading}" referrerpolicy="no-referrer" />
          <figcaption>${phase.caption}</figcaption>
        </figure>
      </div>
    `;
  }

  function renderTabs() {
    if (!tabsEl) return;
    tabsEl.innerHTML = project.phases
      .map(
        (ph, idx) => `
        <button
          type="button"
          class="phase-tab ${idx === activePhase ? 'is-active' : ''}"
          data-phase-idx="${idx}"
          aria-pressed="${idx === activePhase ? 'true' : 'false'}"
        >
          <span>0${idx + 1}</span> ${ph.label}
        </button>
      `
      )
      .join('');

    tabsEl.querySelectorAll<HTMLButtonElement>('[data-phase-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePhase = Number(btn.dataset.phaseIdx || '0');
        renderTabs();
        renderPhase(activePhase);
      });
    });
  }

  renderTabs();
  renderPhase(activePhase);

  // Filterable technical artifacts
  const artifactsGrid = document.getElementById('cs-artifacts-grid');
  let activeArtifactCat = 'all';

  function renderArtifacts() {
    if (!artifactsGrid) return;
    const list =
      activeArtifactCat === 'all'
        ? project.artifacts
        : project.artifacts.filter((a) => a.category === activeArtifactCat);
    artifactsGrid.innerHTML = list
      .map(
        (a) => `
        <article class="artifact-card">
          <img src="${getPlateSvgDataUri(a.plateId)}" alt="${a.title}" loading="lazy" referrerpolicy="no-referrer" />
          <div class="artifact-body">
            <span class="mono-tag">${a.category.toUpperCase()}</span>
            <h3>${a.title}</h3>
            <p>${a.note}</p>
          </div>
        </article>
      `
      )
      .join('');
  }

  document.querySelectorAll<HTMLButtonElement>('#cs-artifact-filters [data-artifact-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeArtifactCat = btn.dataset.artifactCat || 'all';
      document.querySelectorAll('#cs-artifact-filters [data-artifact-cat]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      renderArtifacts();
    });
  });

  renderArtifacts();

  // Specs table
  const specsEl = document.getElementById('cs-specs-table');
  if (specsEl) {
    specsEl.innerHTML = project.specs
      .map(([k, v]) => {
        const valMarkup =
          k === 'Source Code'
            ? `<a class="spec-repo-link" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">${v} ↗</a>`
            : v;
        return `
          <div class="spec-row">
            <dt>${k}</dt>
            <dd>${valMarkup}</dd>
          </div>
        `;
      })
      .join('');
  }

  // Next project
  const nextLink = document.getElementById('cs-next-link') as HTMLAnchorElement | null;
  if (nextLink) {
    nextLink.href = `./case-study.html?project=${project.nextSlug}`;
    nextLink.textContent = project.nextLabel;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();
  const params = new URLSearchParams(window.location.search);
  const project = resolveProjectBySlug(params.get('project'));
  hydrateCaseStudy(project);
});
