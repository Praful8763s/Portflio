import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  EDUCATION,
  EXPERIENCES,
  KEY_STRENGTHS,
  PROFILE,
  PROJECTS,
  SKILL_FAMILIES,
} from '../data/portfolioData';
import {
  filterProjects,
  findSkillById,
  getAllResumeLinks,
  getExperienceSummaryStats,
  normalizeGitHubDisplay,
  resolveProjectBySlug,
  validateEmail,
  validateInquiryForm,
} from './portfolioLogic';

test('resume PDF asset exists in public directory and profile links match PDF annotations', () => {
  const pdfDiskPath = resolve(
    process.cwd(),
    'public/assets/aistudio/full_stack_developer_resume_praful_76a6b1e1.pdf'
  );
  assert.equal(existsSync(pdfDiskPath), true);
  assert.equal(PROFILE.fullName, 'Praful Sonwane');
  assert.equal(PROFILE.email, 'prafulsonwane13@gmail.com');
  assert.equal(PROFILE.phone, '+91 93024 33799');
  assert.equal(PROFILE.linkedinUrl, 'https://linkedin.com/in/praful-sonwane-2a1a2a222');
  assert.equal(PROFILE.githubUrl, 'https://github.com/Praful8763s');
  assert.equal(
    PROFILE.resumePdfPath,
    './assets/aistudio/full_stack_developer_resume_praful_76a6b1e1.pdf'
  );
});

test('all 4 resume projects contain exact GitHub repository URLs', () => {
  assert.equal(PROJECTS.length, 4);
  const urls = PROJECTS.map((p) => p.githubUrl);
  assert.deepEqual(urls, [
    'https://github.com/Praful8763s/Employee_Leave_Management_System',
    'https://github.com/Praful8763s/Cake_WebSite-',
    'https://github.com/Praful8763s/Virtual_classroom_app',
    'https://github.com/Praful8763s/Beauty-Palor-Sites',
  ]);
  assert.equal(getAllResumeLinks().length, 9);
});

test('all 4 internships, 2 education records, and 9 strengths from resume are present', () => {
  assert.equal(EXPERIENCES.length, 4);
  assert.deepEqual(
    EXPERIENCES.map((e) => e.company),
    ['Evostra Venture', 'Young Decade IT Solutions', 'Signimus Tech', 'CodeAlpha']
  );
  assert.equal(EDUCATION.length, 2);
  assert.equal(EDUCATION[0].score, 'GPA: 8.07 / 10.0');
  assert.equal(EDUCATION[1].score, 'Score: 67.8%');
  assert.equal(KEY_STRENGTHS.length, 9);
  assert.equal(SKILL_FAMILIES.length, 4);
});

test('filterProjects filters accurately by category and handles All', () => {
  assert.equal(filterProjects('All').length, 4);
  assert.equal(filterProjects('E-Commerce').length, 2);
  assert.equal(filterProjects('Full-Stack & HRMS').length, 1);
  assert.equal(filterProjects('EdTech').length, 1);
  assert.equal(filterProjects('Nonexistent').length, 0);
});

test('resolveProjectBySlug resolves known slugs and safely falls back to first project', () => {
  const cake = resolveProjectBySlug('cake-ecommerce');
  assert.equal(cake.name, 'Cake E-Commerce Platform');
  const fallback = resolveProjectBySlug('unknown-slug');
  assert.equal(fallback.slug, 'employee-leave-management');
  const emptyFallback = resolveProjectBySlug(null);
  assert.equal(emptyFallback.slug, 'employee-leave-management');
});

test('findSkillById returns matching skill or first fallback skill', () => {
  const django = findSkillById('be-django');
  assert.equal(django.name, 'Django & DRF');
  const fallback = findSkillById('does-not-exist');
  assert.equal(fallback.id, 'lang-python');
});

test('validateEmail and validateInquiryForm enforce strict validation without silent fallbacks', () => {
  assert.equal(validateEmail('prafulsonwane13@gmail.com'), true);
  assert.equal(validateEmail('not-an-email'), false);
  assert.equal(validateEmail(''), false);

  assert.equal(
    validateInquiryForm({
      name: '',
      email: 'test@company.com',
      companyOrLocation: 'Indore',
      roleType: 'Full-Time Role',
      notes: 'Interested in hiring for Full Stack Developer role.',
    }).valid,
    false
  );

  assert.equal(
    validateInquiryForm({
      name: 'Riya Sharma',
      email: 'invalid-email',
      companyOrLocation: 'Bengaluru',
      roleType: 'Full-Time Role',
      notes: 'Interested in hiring for Full Stack Developer role.',
    }).valid,
    false
  );

  assert.equal(
    validateInquiryForm({
      name: 'Riya Sharma',
      email: 'riya@techcorp.in',
      companyOrLocation: 'Bengaluru, India',
      roleType: 'Full-Time Role',
      notes: 'We would love to schedule a technical interview for a Full Stack Python/React role.',
    }).valid,
    true
  );
});

test('normalizeGitHubDisplay and summary stats produce clean values', () => {
  assert.equal(
    normalizeGitHubDisplay('https://github.com/Praful8763s/Cake_WebSite-.git'),
    'github.com/Praful8763s/Cake_WebSite-'
  );
  const stats = getExperienceSummaryStats();
  assert.equal(stats.internships, 4);
  assert.equal(stats.projects, 4);
  assert.equal(stats.gpa, '8.07 / 10.0');
});
