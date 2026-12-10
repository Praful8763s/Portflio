import { ENGINEERING_STUDIES, SKILL_FAMILIES } from '../data/portfolioData';
import { findSkillById } from '../utils/portfolioLogic';
import { initSharedChrome } from '../utils/sharedChrome';
import { getPlateSvgDataUri } from '../utils/visualPlates';

let selectedSkillId = SKILL_FAMILIES[0].items[0].id;
let activeStudyCategory = 'All';

function renderInspector(id: string): void {
  const skill = findSkillById(id);
  const swatch = document.getElementById('spec-swatch');
  const code = document.getElementById('spec-code');
  const name = document.getElementById('spec-name');
  const category = document.getElementById('spec-category');
  const prof = document.getElementById('spec-prof');
  const usage = document.getElementById('spec-usage');
  const tooling = document.getElementById('spec-tooling');
  const notes = document.getElementById('spec-notes');
  const projects = document.getElementById('spec-projects');

  if (swatch) swatch.style.background = skill.swatch;
  if (code) code.textContent = `${skill.code} · ${skill.category.toUpperCase()}`;
  if (name) name.textContent = skill.name;
  if (category) category.textContent = skill.category;
  if (prof) prof.textContent = skill.proficiency;
  if (usage) usage.textContent = skill.usageContext;
  if (tooling) tooling.textContent = skill.tooling;
  if (notes) notes.textContent = skill.notes;
  if (projects) {
    projects.innerHTML = skill.projects
      .map(
        (p) =>
          `<a class="spec-proj-link" href="./case-study.html?project=${p.slug}">${p.name} →</a>`
      )
      .join('');
  }
}

function renderShelves(): void {
  const container = document.getElementById('skill-shelves');
  if (!container) return;

  container.innerHTML = SKILL_FAMILIES.map(
    (family) => `
      <section class="shelf-group">
        <div class="shelf-head">
          <h2>${family.name}</h2>
          <span>${family.meta}</span>
        </div>
        <div class="swatch-grid">
          ${family.items
            .map(
              (item) => `
              <button
                type="button"
                class="swatch-card ${item.id === selectedSkillId ? 'is-active' : ''}"
                data-skill-id="${item.id}"
                aria-pressed="${item.id === selectedSkillId ? 'true' : 'false'}"
              >
                <span class="swatch-block" style="background:${item.swatch};">
                  <span class="swatch-code">${item.code}</span>
                </span>
                <span class="swatch-title">${item.name}</span>
                <span class="swatch-cat">${item.category}</span>
              </button>
            `
            )
            .join('')}
        </div>
      </section>
    `
  ).join('');

  container.querySelectorAll<HTMLButtonElement>('[data-skill-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSkillId = btn.dataset.skillId || selectedSkillId;
      renderShelves();
      renderInspector(selectedSkillId);
    });
  });
}

function renderStudies(): void {
  const grid = document.getElementById('studies-grid');
  if (!grid) return;

  const list =
    activeStudyCategory === 'All'
      ? ENGINEERING_STUDIES
      : ENGINEERING_STUDIES.filter((s) => s.cat === activeStudyCategory);

  grid.innerHTML = list
    .map(
      (study) => `
      <article class="study-card">
        <img src="${getPlateSvgDataUri(study.plateId)}" alt="${study.title}" loading="lazy" />
        <div class="study-body">
          <span class="mono-tag">${study.cat.toUpperCase()}</span>
          <h3>${study.title}</h3>
          <p>${study.desc}</p>
        </div>
      </article>
    `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();
  renderShelves();
  renderInspector(selectedSkillId);
  renderStudies();

  document.querySelectorAll<HTMLButtonElement>('#studies-filters [data-study-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStudyCategory = btn.dataset.studyCat || 'All';
      document.querySelectorAll('#studies-filters [data-study-cat]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      renderStudies();
    });
  });
});
