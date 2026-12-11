import { EXPERIENCES, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { initSharedChrome } from '../utils/sharedChrome';
import { getPlateSvgDataUri } from '../utils/visualPlates';

type ViewMode = 'grid' | 'editorial' | 'index';

let activeCategory = 'All';
let activeView: ViewMode = 'grid';

function renderGrid(items: ProjectItem[]): string {
  return `
    <div class="work-grid">
      ${items
        .map(
          (p) => `
          <article class="work-card">
            <a class="work-card-media" href="./case-study.html?project=${p.slug}">
              <img src="${getPlateSvgDataUri(p.plateId)}" alt="${p.name} showcase visual" loading="lazy" referrerpolicy="no-referrer" />
            </a>
            <div class="work-card-meta">
              <span class="mono-tag">${p.num} · ${p.category}</span>
              <span class="mono-tag">${p.year}</span>
            </div>
            <h2 class="work-card-title">
              <a href="./case-study.html?project=${p.slug}">${p.name}</a>
            </h2>
            <p class="work-card-summary">${p.summary}</p>
            <p class="work-card-stack">${p.stack.join(' · ')}</p>
            <div class="work-card-actions">
              <a class="btn-inline-primary" href="./case-study.html?project=${p.slug}">Read Case Study →</a>
              <a class="btn-inline-ghost" href="${p.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </article>
        `
        )
        .join('')}
    </div>
  `;
}

function renderEditorial(items: ProjectItem[]): string {
  return `
    <div class="work-editorial">
      ${items
        .map(
          (p) => `
          <article class="ed-row">
            <a class="ed-media" href="./case-study.html?project=${p.slug}">
              <img src="${getPlateSvgDataUri(p.plateId)}" alt="${p.name} showcase visual" loading="lazy" referrerpolicy="no-referrer" />
            </a>
            <div class="ed-copy">
              <div class="work-card-meta">
                <span class="mono-tag">${p.num} · ${p.typology}</span>
                <span class="mono-tag">${p.year}</span>
              </div>
              <h2 class="ed-title">
                <a href="./case-study.html?project=${p.slug}">${p.name}</a>
              </h2>
              <p class="ed-summary">${p.body2}</p>
              <ul class="ed-highlights">
                ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
              </ul>
              <p class="work-card-stack">${p.stack.join(' · ')}</p>
              <div class="work-card-actions">
                <a class="btn-inline-primary" href="./case-study.html?project=${p.slug}">Full Architecture Study →</a>
                <a class="btn-inline-ghost" href="${p.githubUrl}" target="_blank" rel="noopener noreferrer">${p.githubRepo} ↗</a>
              </div>
            </div>
          </article>
        `
        )
        .join('')}
    </div>
  `;
}

function renderIndex(items: ProjectItem[]): string {
  const first = items[0] || PROJECTS[0];
  return `
    <div class="work-index-layout">
      <div class="work-index-list">
        ${items
          .map(
            (p) => `
            <div class="idx-row" data-idx-slug="${p.slug}">
              <a class="idx-main" href="./case-study.html?project=${p.slug}">
                <span class="idx-num">${p.num}</span>
                <span class="idx-name">${p.name}</span>
                <span class="idx-cat">${p.category}</span>
                <span class="idx-stack">${p.stack.slice(0, 3).join(' · ')}</span>
              </a>
              <a class="idx-gh" href="${p.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          `
          )
          .join('')}
      </div>
      <aside class="work-index-preview">
        <img id="index-preview-img" src="${getPlateSvgDataUri(first.plateId)}" alt="${first.name}" referrerpolicy="no-referrer" />
        <div id="index-preview-cap" class="idx-preview-cap">${first.name} · ${first.githubRepo}</div>
      </aside>
    </div>
  `;
}

function renderStage(): void {
  const stage = document.getElementById('work-stage');
  const countEl = document.getElementById('work-count');
  if (!stage) return;

  const filtered = filterProjects(activeCategory, PROJECTS);
  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'Repository' : 'Repositories'} · ${activeCategory}`;
  }

  if (activeView === 'grid') {
    stage.innerHTML = renderGrid(filtered);
  } else if (activeView === 'editorial') {
    stage.innerHTML = renderEditorial(filtered);
  } else {
    stage.innerHTML = renderIndex(filtered);
    const previewImg = document.getElementById('index-preview-img') as HTMLImageElement | null;
    const previewCap = document.getElementById('index-preview-cap');
    stage.querySelectorAll<HTMLElement>('[data-idx-slug]').forEach((row) => {
      const slug = row.dataset.idxSlug;
      const match = filtered.find((p) => p.slug === slug);
      if (!match || !previewImg || !previewCap) return;
      const show = () => {
        previewImg.src = getPlateSvgDataUri(match.plateId);
        previewImg.alt = match.name;
        previewCap.textContent = `${match.name} · ${match.githubRepo}`;
      };
      row.addEventListener('mouseenter', show);
      row.addEventListener('focusin', show);
    });
  }
}

function renderExperienceLedger(): void {
  const ledger = document.getElementById('experience-ledger-list');
  if (!ledger) return;

  ledger.innerHTML = EXPERIENCES.map(
    (exp) => `
      <div class="ledger-row">
        <div class="ledger-period">${exp.period}</div>
        <div class="ledger-role">
          <strong>${exp.role}</strong>
          <span>${exp.company}</span>
        </div>
        <div class="ledger-focus">${exp.focus}</div>
        <div class="ledger-stack">${exp.stack.join(' · ')}</div>
      </div>
    `
  ).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();

  document.querySelectorAll<HTMLButtonElement>('#work-filters [data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'All';
      document.querySelectorAll('#work-filters [data-filter]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      renderStage();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('#work-views [data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeView = (btn.dataset.view as ViewMode) || 'grid';
      document.querySelectorAll('#work-views [data-view]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      renderStage();
    });
  });

  renderStage();
  renderExperienceLedger();
});
