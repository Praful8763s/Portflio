import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_FAMILIES,
  type ProjectItem,
  type SkillItem,
} from '../data/portfolioData';

export interface InquiryPayload {
  name: string;
  email: string;
  companyOrLocation: string;
  roleType: string;
  notes: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateInquiryForm(payload: InquiryPayload): ValidationResult {
  if (!payload.name.trim()) {
    return { valid: false, error: 'Please enter your name.' };
  }
  if (!validateEmail(payload.email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!payload.companyOrLocation.trim()) {
    return { valid: false, error: 'Please share your company or location.' };
  }
  if (payload.notes.trim().length < 8) {
    return {
      valid: false,
      error: 'Please include a short message about the role or project (at least 8 characters).',
    };
  }
  return { valid: true };
}

export function filterProjects(
  category: string,
  projects: ProjectItem[] = PROJECTS
): ProjectItem[] {
  if (!category || category === 'All') {
    return projects;
  }
  return projects.filter((p) => p.category === category);
}

export function resolveProjectBySlug(
  slug: string | null | undefined,
  projects: ProjectItem[] = PROJECTS
): ProjectItem {
  if (slug) {
    const match = projects.find((p) => p.slug === slug);
    if (match) return match;
  }
  return projects[0];
}

export function findSkillById(id: string): SkillItem {
  for (const family of SKILL_FAMILIES) {
    const found = family.items.find((item) => item.id === id);
    if (found) return found;
  }
  return SKILL_FAMILIES[0].items[0];
}

export function normalizeGitHubDisplay(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\.git$/, '');
}

export function getAllResumeLinks(): Array<{ label: string; href: string }> {
  return [
    { label: 'Resume PDF', href: PROFILE.resumePdfPath },
    { label: 'Email', href: PROFILE.emailHref },
    { label: 'Phone', href: PROFILE.phoneHref },
    { label: 'LinkedIn', href: PROFILE.linkedinUrl },
    { label: 'GitHub Profile', href: PROFILE.githubUrl },
    ...PROJECTS.map((p) => ({ label: p.name, href: p.githubUrl })),
  ];
}

export function getExperienceSummaryStats() {
  const totalSkills = SKILL_FAMILIES.reduce((acc, f) => acc + f.items.length, 0);
  return {
    internships: EXPERIENCES.length,
    projects: PROJECTS.length,
    skillGroups: SKILL_FAMILIES.length,
    skillSpecs: totalSkills,
    gpa: '8.07 / 10.0',
  };
}
