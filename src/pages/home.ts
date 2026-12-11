import {
  CORE_VALUES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESUME_HIGHLIGHTS_STRIP,
} from '../data/portfolioData';
import { initSharedChrome } from '../utils/sharedChrome';
import { initScrollMotion } from '../utils/scrollMotion';
import { SITE_PAGES } from '../utils/sitePages';
import { mountThreeHeroScene, type ThreeHeroController } from '../utils/threeHeroScene';
import type { ThreeViewMode } from '../utils/threeSceneMath';
import { getPlateSvgDataUri } from '../utils/visualPlates';

interface TimelineEntry {
  num: string;
  label: string;
  period: string;
  org: string;
  title: string;
  summary: string;
  bullets: string[];
  stack: string[];
  plateId: string;
  href: string;
  ctaLabel: string;
}

const TIMELINE_ENTRIES: TimelineEntry[] = [
  ...EXPERIENCES.map((exp) => ({
    num: exp.num,
    label: `${exp.role} · ${exp.company}`,
    period: exp.period,
    org: exp.company,
    title: exp.role,
    summary: exp.focus,
    bullets: exp.bullets,
    stack: exp.stack,
    plateId: exp.plateId,
    href: './practice.html',
    ctaLabel: 'View Full Experience →',
  })),
  {
    num: '05',
    label: 'B.Tech Computer Science · SKITM Indore',
    period: `${EDUCATION[0].graduation} · ${EDUCATION[0].score}`,
    org: EDUCATION[0].institution,
    title: EDUCATION[0].degree,
    summary: 'Computer Science Foundations & Higher Secondary (PCM)',
    bullets: [
      `${EDUCATION[0].degree} — ${EDUCATION[0].institution} (${EDUCATION[0].graduation}, ${EDUCATION[0].score}).`,
      `${EDUCATION[1].degree} — ${EDUCATION[1].institution} (${EDUCATION[1].graduation}, ${EDUCATION[1].score}).`,
      `Languages: ${PROFILE.languages.map((l) => `${l.name} (${l.proficiency})`).join(' · ')}.`,
    ],
    stack: ['Computer Science', 'GPA 8.07 / 10.0', 'PCM 67.8%'],
    plateId: 'about-edu',
    href: './about.html',
    ctaLabel: 'Education & Bio →',
  },
  {
    num: '06',
    label: '4 Full-Stack Projects · GitHub Open Source',
    period: '2024 – 2026',
    org: PROFILE.githubHandle,
    title: 'Production-Style Repositories',
    summary: 'HRMS, E-Commerce, Virtual Classroom & Salon Booking',
    bullets: [
      'Employee Leave Management System (React.js, Django, MongoDB, REST APIs, JWT).',
      'Cake E-Commerce Platform & Beauty Parlour E-Commerce Site (Django, MySQL, JavaScript, HTML5/CSS3).',
      'Virtual Classroom Application (Django, MongoDB, Tailwind CSS, REST APIs, RBAC).',
    ],
    stack: ['React.js', 'Django', 'MongoDB', 'MySQL', 'Tailwind CSS'],
    plateId: 'proj-hrms-hero',
    href: './work.html',
    ctaLabel: 'Explore All Projects →',
  },
];

const SCATTER_PLATES = [
  {
    plateId: 'proj-hrms-hero',
    alt: 'Employee Leave Management System blueprint',
    href: './case-study.html?project=employee-leave-management',
    x: '5.5%',
    y: '6.5%',
    w: '286px',
    rot: '-2.2deg',
  },
  {
    plateId: 'exp-young-decade',
    alt: 'ReactJS Developer Intern architecture at Young Decade IT Solutions',
    href: './practice.html',
    x: '68.5%',
    y: '5.5%',
    w: '296px',
    rot: '1.8deg',
  },
  {
    plateId: 'proj-cake-hero',
    alt: 'Cake E-Commerce Platform Django and MySQL blueprint',
    href: './case-study.html?project=cake-ecommerce',
    x: '2.2%',
    y: '53.0%',
    w: '302px',
    rot: '1.6deg',
  },
  {
    plateId: 'proj-class-hero',
    alt: 'Virtual Classroom Application live session diagram',
    href: './case-study.html?project=virtual-classroom',
    x: '71.2%',
    y: '50.5%',
    w: '294px',
    rot: '-1.9deg',
  },
  {
    plateId: 'exp-signimus',
    alt: 'Python Django Developer Intern JWT and RBAC architecture',
    href: './practice.html',
    x: '35.5%',
    y: '72.0%',
    w: '278px',
    rot: '0.9deg',
  },
  {
    plateId: 'proj-beauty-hero',
    alt: 'Beauty Parlour E-Commerce Site catalog and booking blueprint',
    href: './case-study.html?project=beauty-parlour-ecommerce',
    x: '38.0%',
    y: '3.0%',
    w: '264px',
    rot: '-1.2deg',
  },
];

function hydrateHeroStamp(): void {
  const stampImg = document.getElementById('hero-stamp-img') as HTMLImageElement | null;
  if (stampImg) {
    stampImg.src = getPlateSvgDataUri('about-resume');
    stampImg.alt = 'Praful Sonwane Full Stack Developer Resume Dossier';
  }
}

function hydrateValues(): void {
  const grid = document.getElementById('values-grid');
  if (!grid) return;
  grid.innerHTML = CORE_VALUES.map(
    (v) => `
      <div class="value-item">
        <strong class="value-lead">${v.lead}</strong>
        <span>${v.body}</span>
      </div>
    `
  ).join('');
}

function hydrateScatterGallery(): void {
  const container = document.getElementById('gallery-masonry-mobile');
  if (!container) return;
  container.innerHTML = SCATTER_PLATES.map(
    (item) => `
      <a class="float-photo" href="${item.href}" style="--x:${item.x};--y:${item.y};--w:${item.w};--rot:${item.rot};">
        <img src="${getPlateSvgDataUri(item.plateId)}" alt="${item.alt}" loading="lazy" referrerpolicy="no-referrer" />
      </a>
    `
  ).join('');
}

function hydrateHighlightsStrip(): void {
  const strip = document.getElementById('strip-grid');
  if (!strip) return;
  strip.innerHTML = RESUME_HIGHLIGHTS_STRIP.map(
    (card) => `
      <a class="strip-card" href="${card.href}">
        <div class="strip-card-media">
          <img src="${getPlateSvgDataUri(card.plateId)}" alt="${card.alt}" loading="lazy" referrerpolicy="no-referrer" />
        </div>
        <h3 class="strip-card-title">${card.title}</h3>
      </a>
    `
  ).join('');
}

function hydrateTimeline(): void {
  const listEl = document.getElementById('cells-list');
  const visualEl = document.getElementById('cells-visual');
  if (!listEl || !visualEl) return;

  let activeIdx = 0;

  function renderDetail(idx: number) {
    const entry = TIMELINE_ENTRIES[idx];
    if (!entry || !visualEl) return;
    visualEl.innerHTML = `
      <div class="cells-detail-card">
        <div class="cells-detail-media">
          <img src="${getPlateSvgDataUri(entry.plateId)}" alt="${entry.title} — ${entry.org}" referrerpolicy="no-referrer" />
        </div>
        <div class="cells-detail-meta">
          <span class="mono-label">${entry.period}</span>
          <span class="mono-sep" aria-hidden="true">·</span>
          <span class="mono-label">${entry.org}</span>
        </div>
        <h3 class="cells-detail-title">${entry.title}</h3>
        <p class="cells-detail-focus">${entry.summary}</p>
        <ul class="cells-detail-bullets">
          ${entry.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
        <div class="cells-detail-footer">
          <span class="cells-stack-line">${entry.stack.join(' · ')}</span>
          <a class="cells-detail-link" href="${entry.href}">${entry.ctaLabel}</a>
        </div>
      </div>
    `;
  }

  function renderList() {
    if (!listEl) return;
    listEl.innerHTML = TIMELINE_ENTRIES.map(
      (entry, idx) => `
        <button
          type="button"
          class="cell-row ${idx === activeIdx ? 'is-active' : ''}"
          data-timeline-idx="${idx}"
          aria-pressed="${idx === activeIdx ? 'true' : 'false'}"
        >
          <span class="cell-num">${entry.num}</span>
          <span class="cell-title-wrap">
            <span class="cell-title">${entry.label}</span>
            <span class="cell-sub">${entry.period}</span>
          </span>
          <span class="cell-arrow" aria-hidden="true">→</span>
        </button>
      `
    ).join('');

    listEl.querySelectorAll<HTMLButtonElement>('[data-timeline-idx]').forEach((btn) => {
      const idx = Number(btn.dataset.timelineIdx || '0');
      btn.addEventListener('click', () => {
        activeIdx = idx;
        renderList();
        renderDetail(idx);
      });
    });
  }

  renderList();
  renderDetail(activeIdx);
}

function hydrateBentoProjects(): void {
  const grid = document.getElementById('bento-grid');
  if (!grid) return;

  grid.innerHTML = PROJECTS.map(
    (project) => `
      <article class="bento-card" data-tilt-card>
        <a class="bento-media" href="./case-study.html?project=${project.slug}">
          <img src="${getPlateSvgDataUri(project.plateId)}" alt="${project.name} showcase visual" loading="lazy" referrerpolicy="no-referrer" />
        </a>
        <div class="bento-body">
          <div class="bento-meta-row">
            <span class="bento-eyebrow">${project.num} · ${project.typology}</span>
            <span class="bento-year">${project.year}</span>
          </div>
          <h3 class="bento-title">
            <a href="./case-study.html?project=${project.slug}">${project.name}</a>
          </h3>
          <p class="bento-desc">${project.summary}</p>
          <p class="bento-stack">${project.stack.join(' · ')}</p>
          <div class="bento-actions">
            <a class="bento-link-primary" href="./case-study.html?project=${project.slug}">Case Study →</a>
            <a class="bento-link-secondary" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>
          </div>
        </div>
      </article>
    `
  ).join('');

  // Subtle 3D perspective tilt on fine-pointer hover
  if (window.matchMedia('(pointer: fine)').matches) {
    grid.querySelectorAll<HTMLElement>('[data-tilt-card]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1100px) rotateX(${(-ny * 4.5).toFixed(2)}deg) rotateY(${(nx * 5.2).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
}

function hydrateMarquee(): void {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  const items = [
    { plateId: 'proj-hrms-hero', label: 'Employee Leave HRMS · React + Django + JWT' },
    { plateId: 'proj-cake-hero', label: 'Cake E-Commerce · Django + MySQL + Checkout' },
    { plateId: 'proj-class-hero', label: 'Virtual Classroom · Django + MongoDB + Tailwind' },
    { plateId: 'proj-beauty-hero', label: 'Beauty Parlour Site · Django + MySQL + Booking' },
    { plateId: 'exp-evostra', label: 'Evostra Venture · Data Scientist Intern (2026)' },
    { plateId: 'exp-young-decade', label: 'Young Decade IT · ReactJS Intern (2025)' },
    { plateId: 'exp-signimus', label: 'Signimus Tech · Python Django Intern (2025)' },
  ];

  const renderSet = () =>
    items
      .map(
        (item) => `
          <figure class="marquee-item">
            <img src="${getPlateSvgDataUri(item.plateId)}" alt="${item.label}" loading="lazy" referrerpolicy="no-referrer" />
            <figcaption>${item.label}</figcaption>
          </figure>
        `
      )
      .join('');

  track.innerHTML = renderSet() + renderSet();
}

function hydrateSelectedDirectory(): void {
  const list = document.getElementById('selected-list');
  const previewFrame = document.getElementById('selected-preview-frame');
  const previewImg = document.getElementById('selected-preview-img') as HTMLImageElement | null;
  const previewCap = document.getElementById('selected-preview-cap');
  if (!list) return;

  const rows = [
    ...PROJECTS.map((p) => ({
      num: p.num,
      title: p.name,
      meta: `${p.stack.slice(0, 3).join(' · ')}`,
      href: `./case-study.html?project=${p.slug}`,
      external: false,
      githubUrl: p.githubUrl,
      plateId: p.plateId,
      caption: `${p.name} — ${p.githubRepo}`,
    })),
    {
      num: '05',
      title: 'Internship Experience & Workflow',
      meta: 'Evostra Venture · Young Decade · Signimus · CodeAlpha',
      href: './practice.html',
      external: false,
      githubUrl: '',
      plateId: 'exp-evostra',
      caption: '4 Technical Internships (2023–2026)',
    },
    {
      num: '06',
      title: 'Full Stack Developer Resume (PDF)',
      meta: '2-Page Verified PDF · Direct Download & View',
      href: PROFILE.resumePdfPath,
      external: true,
      githubUrl: '',
      plateId: 'about-resume',
      caption: 'Praful Sonwane — Full Stack Developer Resume PDF',
    },
  ];

  list.innerHTML = rows
    .map(
      (row, idx) => `
        <div class="selected-row" data-selected-idx="${idx}">
          <a
            class="selected-row-main"
            href="${row.href}"
            ${row.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
          >
            <span class="selected-num">${row.num}</span>
            <span class="selected-name">${row.title}</span>
            <span class="selected-meta">${row.meta}</span>
            <span class="selected-go" aria-hidden="true">${row.external ? '↗' : '→'}</span>
          </a>
          ${
            row.githubUrl
              ? `<a class="selected-gh-link" href="${row.githubUrl}" target="_blank" rel="noopener noreferrer" aria-label="Open ${row.title} on GitHub">GitHub ↗</a>`
              : ''
          }
        </div>
      `
    )
    .join('');

  if (previewFrame && previewImg && previewCap) {
    previewImg.referrerPolicy = 'no-referrer';
    const setPreview = (idx: number) => {
      const r = rows[idx];
      if (!r) return;
      previewImg.src = getPlateSvgDataUri(r.plateId);
      previewImg.alt = r.caption;
      previewCap.textContent = r.caption;
    };

    setPreview(0);

    list.querySelectorAll<HTMLElement>('[data-selected-idx]').forEach((el) => {
      const idx = Number(el.dataset.selectedIdx || '0');
      el.addEventListener('mouseenter', () => {
        setPreview(idx);
        previewFrame.classList.add('is-visible');
      });
      el.addEventListener('focusin', () => {
        setPreview(idx);
        previewFrame.classList.add('is-visible');
      });
    });

    list.addEventListener('mouseleave', () => {
      previewFrame.classList.remove('is-visible');
    });
  }
}

function initThreeStage(): ThreeHeroController | null {
  const stageEl = document.getElementById('three-hero-stage');
  if (!stageEl) return null;

  const captionEl = document.getElementById('three-stage-caption');
  const controller = mountThreeHeroScene(stageEl, (caption) => {
    if (captionEl) captionEl.textContent = caption;
  });

  const modeBtns = document.querySelectorAll<HTMLButtonElement>('[data-three-mode]');
  const syncModeButtons = (activeMode: ThreeViewMode) => {
    modeBtns.forEach((b) => {
      const active = b.dataset.threeMode === activeMode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = (btn.dataset.threeMode as ThreeViewMode) || 'studio';
      controller.setMode(mode);
      syncModeButtons(mode);
    });
  });

  const pauseBtn = document.getElementById('three-pause-btn') as HTMLButtonElement | null;
  pauseBtn?.addEventListener('click', () => {
    const isPaused = controller.togglePause();
    pauseBtn.textContent = isPaused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
    pauseBtn.classList.toggle('is-active', isPaused);
  });

  document.getElementById('three-reset-btn')?.addEventListener('click', () => {
    controller.resetCamera();
    syncModeButtons('studio');
  });

  const dockWrap = document.getElementById('three-dock-wrap');
  const dockToggle = document.getElementById('three-dock-toggle');
  const toggleDock = () => {
    if (!dockWrap || !dockToggle) return;
    const collapsed = dockWrap.classList.toggle('is-collapsed');
    dockToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    dockToggle.textContent = collapsed ? '▴ Show Controls' : '▾ Hide Controls';
  };
  dockToggle?.addEventListener('click', toggleDock);

  window.addEventListener('keydown', (e) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'h' || e.key === 'H') {
      toggleDock();
    }
  });

  window.addEventListener('pagehide', () => {
    controller.dispose();
  });

  return controller;
}

function hydrateSixPageDirectory(): void {
  const grid = document.getElementById('six-page-directory');
  if (!grid) return;
  grid.innerHTML = SITE_PAGES.map(
    (page, idx) => `
      <a class="page-dir-card ${idx === 0 ? 'is-current-page' : ''}" href="${page.href}">
        <div class="page-dir-top">
          <span class="page-dir-num">Page ${page.num}</span>
          <span class="page-dir-arrow" aria-hidden="true">${idx === 0 ? 'Current' : 'Open →'}</span>
        </div>
        <h3 class="page-dir-title">${page.shortTitle}</h3>
        <p class="page-dir-desc">${page.summary}</p>
      </a>
    `
  ).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome({ autoMotion: false });
  hydrateHeroStamp();
  hydrateValues();
  const threeController = initThreeStage();
  hydrateSixPageDirectory();
  hydrateScatterGallery();
  hydrateHighlightsStrip();
  hydrateTimeline();
  hydrateBentoProjects();
  hydrateMarquee();
  hydrateSelectedDirectory();

  const cleanupMotion = initScrollMotion({
    onThreeSectionRatio: (ratio) => threeController?.setScrollRatio(ratio),
  });
  window.addEventListener('pagehide', cleanupMotion);
});
