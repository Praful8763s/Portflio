import { EDUCATION, EXPERIENCES, KEY_STRENGTHS, WORKFLOW_PHASES } from '../data/portfolioData';
import { initSharedChrome } from '../utils/sharedChrome';
import { getPlateSvgDataUri } from '../utils/visualPlates';

type PracticeMode = 'internships' | 'workflow';

let activeMode: PracticeMode = 'internships';

function renderStage(): void {
  const stage = document.getElementById('practice-stage');
  if (!stage) return;

  if (activeMode === 'internships') {
    stage.innerHTML = EXPERIENCES.map(
      (exp) => `
        <article class="exp-phase-row">
          <div class="exp-phase-num">${exp.num}</div>
          <div class="exp-phase-body">
            <div class="exp-meta-line">
              <span class="mono-tag">${exp.period}</span>
              <span class="mono-sep" aria-hidden="true">·</span>
              <span class="mono-tag">${exp.company}</span>
            </div>
            <h2 class="exp-phase-title">${exp.role}</h2>
            <p class="exp-phase-focus">${exp.focus}</p>
            <ul class="exp-bullets">
              ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
            <p class="exp-stack-line">${exp.stack.join(' · ')}</p>
          </div>
          <figure class="exp-phase-media">
            <img src="${getPlateSvgDataUri(exp.plateId)}" alt="${exp.role} at ${exp.company}" loading="lazy" />
          </figure>
        </article>
      `
    ).join('');
  } else {
    stage.innerHTML = WORKFLOW_PHASES.map(
      (ph) => `
        <article class="exp-phase-row">
          <div class="exp-phase-num">${ph.num}</div>
          <div class="exp-phase-body">
            <div class="exp-meta-line">
              <span class="mono-tag">${ph.fullStackTime}</span>
              <span class="mono-sep" aria-hidden="true">·</span>
              <span class="mono-tag">${ph.dataEngTime}</span>
            </div>
            <h2 class="exp-phase-title">${ph.title}</h2>
            <p class="exp-phase-focus">${ph.desc}</p>
            <ul class="exp-bullets">
              ${ph.deliv.map((d) => `<li>${d}</li>`).join('')}
            </ul>
          </div>
          <figure class="exp-phase-media">
            <img src="${getPlateSvgDataUri(ph.plateId)}" alt="${ph.title}" loading="lazy" />
          </figure>
        </article>
      `
    ).join('');
  }
}

function renderEducationAndStrengths(): void {
  const eduGrid = document.getElementById('education-grid');
  if (eduGrid) {
    eduGrid.innerHTML = EDUCATION.map(
      (ed) => `
        <article class="edu-card">
          <div class="edu-meta">${ed.graduation} · ${ed.score}</div>
          <h3>${ed.degree}</h3>
          <p class="edu-inst">${ed.institution}</p>
          <p class="edu-desc">${ed.details}</p>
        </article>
      `
    ).join('');
  }

  const strengthsGrid = document.getElementById('strengths-grid');
  if (strengthsGrid) {
    strengthsGrid.innerHTML = KEY_STRENGTHS.map(
      (s, i) => `
        <div class="strength-item">
          <span class="strength-num">0${i + 1}</span>
          <span>${s}</span>
        </div>
      `
    ).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();
  renderStage();
  renderEducationAndStrengths();

  document.querySelectorAll<HTMLButtonElement>('[data-practice-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMode = (btn.dataset.practiceMode as PracticeMode) || 'internships';
      document.querySelectorAll('[data-practice-mode]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      renderStage();
    });
  });
});
