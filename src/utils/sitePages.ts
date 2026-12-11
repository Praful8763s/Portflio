export interface SitePageItem {
  num: string;
  file: string;
  href: string;
  title: string;
  shortTitle: string;
  summary: string;
}

export const SITE_PAGES: SitePageItem[] = [
  {
    num: '01',
    file: 'index.html',
    href: './index.html',
    title: 'Home & 3D Full Stack Showcase',
    shortTitle: 'Home',
    summary: 'Overview, interactive 3D code-to-website model, career timeline, and featured case studies.',
  },
  {
    num: '02',
    file: 'work.html',
    href: './work.html',
    title: 'Projects & Code Archive',
    shortTitle: 'Projects & Code',
    summary: 'Filterable full-stack applications in Django, React.js, MySQL, and MongoDB with GitHub links.',
  },
  {
    num: '03',
    file: 'materials.html',
    href: './materials.html',
    title: 'Technical Skills & Stack',
    shortTitle: 'Technical Skills',
    summary: 'Interactive inspector across 8 skill categories—Python, React, REST APIs, ML/AI, SQL & NoSQL.',
  },
  {
    num: '04',
    file: 'practice.html',
    href: './practice.html',
    title: 'Experience & Workflow',
    shortTitle: 'Experience',
    summary: 'Four engineering internships (2023–2026), six-phase delivery process, education, and strengths.',
  },
  {
    num: '05',
    file: 'about.html',
    href: './about.html',
    title: 'About & Education',
    shortTitle: 'About & Education',
    summary: 'Developer bio, B.Tech CS record (GPA 8.07/10.0), languages, and synced visual archive.',
  },
  {
    num: '06',
    file: 'inquiries.html',
    href: './inquiries.html',
    title: 'Contact & Resume Hub',
    shortTitle: 'Contact',
    summary: 'Direct email, phone, LinkedIn, GitHub, verified 2-page Resume PDF, and hiring inquiry form.',
  },
];

export function resolveCurrentPageIndex(pathname: string): number {
  const clean = pathname.split('/').pop()?.split('?')[0]?.split('#')[0] || '';
  if (!clean || clean === 'index.html') return 0;
  const idx = SITE_PAGES.findIndex((p) => p.file === clean);
  return idx >= 0 ? idx : -1;
}

export function getAdjacentPages(currentIndex: number): {
  prev: SitePageItem | null;
  next: SitePageItem | null;
} {
  if (currentIndex < 0 || currentIndex >= SITE_PAGES.length) {
    return { prev: SITE_PAGES[1], next: SITE_PAGES[0] };
  }
  const prev = currentIndex > 0 ? SITE_PAGES[currentIndex - 1] : SITE_PAGES[SITE_PAGES.length - 1];
  const next = currentIndex < SITE_PAGES.length - 1 ? SITE_PAGES[currentIndex + 1] : SITE_PAGES[0];
  return { prev, next };
}
