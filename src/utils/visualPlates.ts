export interface PlateSpec {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  bg: string;
  panel: string;
  stroke: string;
  accent: string;
  ink: string;
  muted: string;
  layout: 'dashboard' | 'pipeline' | 'schema' | 'commerce' | 'classroom' | 'salon' | 'analytics' | 'dossier';
  chips: string[];
  rows: Array<{ left: string; mid: string; right: string }>;
}

const PLATES: Record<string, PlateSpec> = {
  'proj-hrms-hero': {
    id: 'proj-hrms-hero',
    eyebrow: 'REACT.JS · DJANGO · MONGODB',
    title: 'Leave Management HRMS',
    subtitle: 'Role-Based Approval Queue & Balance Ledger',
    bg: '#0E1115',
    panel: '#161B22',
    stroke: '#2A3340',
    accent: '#C8DE5B',
    ink: '#F5F5F3',
    muted: '#9AA5B1',
    layout: 'dashboard',
    chips: ['JWT Auth', 'RBAC', 'REST APIs'],
    rows: [
      { left: 'Annual Leave', mid: 'Manager Queue', right: 'Approved' },
      { left: 'Sick Leave', mid: 'HR Review', right: 'Verified' },
      { left: 'Casual Leave', mid: 'Team Lead', right: 'Pending' },
    ],
  },
  'proj-hrms-api': {
    id: 'proj-hrms-api',
    eyebrow: 'DJANGO REST FRAMEWORK · JWT',
    title: 'Authenticated API Layer',
    subtitle: 'Token Verification, RBAC Guards & Serializers',
    bg: '#101214',
    panel: '#191D21',
    stroke: '#2F353B',
    accent: '#A6BBEC',
    ink: '#F5F5F3',
    muted: '#9CA3AF',
    layout: 'pipeline',
    chips: ['POST /auth/token', 'GET /leaves', 'PATCH /approve'],
    rows: [
      { left: '01 Client', mid: 'Bearer JWT Header', right: 'React Context' },
      { left: '02 Guard', mid: 'RBAC Role Policy', right: 'Django DRF' },
      { left: '03 Store', mid: 'Leave Collection', right: 'MongoDB' },
    ],
  },
  'proj-hrms-arch': {
    id: 'proj-hrms-arch',
    eyebrow: 'MONGODB DOCUMENT SCHEMA',
    title: 'HRMS Collection Model',
    subtitle: 'Users, Roles, Leave Requests & Audit Logs',
    bg: '#141512',
    panel: '#1D1F1A',
    stroke: '#35382F',
    accent: '#D8C9AC',
    ink: '#F5F5F3',
    muted: '#A3A39A',
    layout: 'schema',
    chips: ['users', 'leave_requests', 'role_policies'],
    rows: [
      { left: 'users', mid: '_id, role, dept', right: 'Indexed' },
      { left: 'leave_requests', mid: 'dates, status, reviewer', right: 'CRUD' },
      { left: 'audit_trail', mid: 'actor_id, timestamp', right: 'Immutable' },
    ],
  },
  'proj-hrms-security': {
    id: 'proj-hrms-security',
    eyebrow: 'SECURITY & ROLE BOUNDARIES',
    title: 'RBAC Permission Matrix',
    subtitle: 'Scoped Views for Employee, Manager & HR Admin',
    bg: '#0D1014',
    panel: '#171C24',
    stroke: '#2D3748',
    accent: '#C8DE5B',
    ink: '#F5F5F3',
    muted: '#9CA8B8',
    layout: 'dashboard',
    chips: ['Employee', 'Manager', 'HR Admin'],
    rows: [
      { left: 'Submit Leave', mid: 'Self Scope', right: 'Allowed' },
      { left: 'Approve Queue', mid: 'Team Scope', right: 'Manager+' },
      { left: 'Audit Export', mid: 'Org Scope', right: 'HR Admin' },
    ],
  },
  'proj-cake-hero': {
    id: 'proj-cake-hero',
    eyebrow: 'DJANGO · MYSQL · JAVASCRIPT',
    title: 'Cake E-Commerce Store',
    subtitle: 'Product Catalog, Live Cart & Payment Checkout',
    bg: '#171311',
    panel: '#231D1A',
    stroke: '#3D322C',
    accent: '#E2B484',
    ink: '#F7F4EF',
    muted: '#B8ACA3',
    layout: 'commerce',
    chips: ['Catalog', 'Shopping Cart', 'Payment Gateway'],
    rows: [
      { left: 'Belgian Truffle', mid: '1 kg · In Stock', right: 'Cart +1' },
      { left: 'Red Velvet Tier', mid: '2 kg · Custom', right: 'Checkout' },
      { left: 'Berry Chiffon', mid: '0.5 kg · Fresh', right: 'Confirmed' },
    ],
  },
  'proj-cake-checkout': {
    id: 'proj-cake-checkout',
    eyebrow: 'CHECKOUT & PAYMENT GATEWAY',
    title: 'Order Transaction Flow',
    subtitle: 'Cart Lock, Gateway Verification & Order Commit',
    bg: '#121210',
    panel: '#1B1B18',
    stroke: '#35342E',
    accent: '#C8DE5B',
    ink: '#F5F5F3',
    muted: '#A3A299',
    layout: 'pipeline',
    chips: ['Cart Validation', 'Payment Callback', 'Order Record'],
    rows: [
      { left: '01 Cart', mid: 'Server Price Check', right: 'Django View' },
      { left: '02 Pay', mid: 'Gateway Handoff', right: 'Verified' },
      { left: '03 Order', mid: 'MySQL Commit', right: 'Dashboard' },
    ],
  },
  'proj-cake-schema': {
    id: 'proj-cake-schema',
    eyebrow: 'MYSQL · DJANGO ORM',
    title: 'Relational Commerce ERD',
    subtitle: 'Normalized Tables for Products, Carts & Orders',
    bg: '#101417',
    panel: '#181F24',
    stroke: '#2C3942',
    accent: '#A6BBEC',
    ink: '#F5F5F3',
    muted: '#99A8B5',
    layout: 'schema',
    chips: ['products', 'cart_items', 'orders'],
    rows: [
      { left: 'products', mid: 'id, title, price, sku', right: 'PK' },
      { left: 'orders', mid: 'user_id, total, paid', right: 'FK' },
      { left: 'order_items', mid: 'order_id, qty, subtotal', right: '1:N' },
    ],
  },
  'proj-cake-ops': {
    id: 'proj-cake-ops',
    eyebrow: 'FULFILLMENT DASHBOARD',
    title: 'Order Management Ops',
    subtitle: 'Real-Time Bakery Queue & Payment Reconciliation',
    bg: '#151412',
    panel: '#201E1B',
    stroke: '#3A3630',
    accent: '#E2B484',
    ink: '#F5F5F3',
    muted: '#B0A99F',
    layout: 'dashboard',
    chips: ['Pending', 'Baking', 'Dispatched'],
    rows: [
      { left: 'Order #1042', mid: 'Paid · Gateway OK', right: 'Baking' },
      { left: 'Order #1043', mid: 'Paid · Custom Note', right: 'Queued' },
      { left: 'Order #1044', mid: 'Paid · Express', right: 'Dispatched' },
    ],
  },
  'proj-class-hero': {
    id: 'proj-class-hero',
    eyebrow: 'DJANGO · MONGODB · TAILWIND CSS',
    title: 'Virtual Classroom App',
    subtitle: 'Live Sessions, Comment Threads & Enrolled RBAC',
    bg: '#0E1414',
    panel: '#162020',
    stroke: '#2A3C3C',
    accent: '#7BD4C2',
    ink: '#F5F5F3',
    muted: '#9AB3B1',
    layout: 'classroom',
    chips: ['Live Sessions', 'Commenting', 'Enrolled RBAC'],
    rows: [
      { left: 'Session Room', mid: 'Python REST Lab', right: 'Live' },
      { left: 'Discussion', mid: '18 Student Replies', right: 'Synced' },
      { left: 'Roster Guard', mid: 'Enrolled Only', right: 'RBAC' },
    ],
  },
  'proj-class-arch': {
    id: 'proj-class-arch',
    eyebrow: 'ENROLLMENT & RBAC ARCHITECTURE',
    title: 'Classroom Access Graph',
    subtitle: 'Instructor Hosting & Scoped Learner Permissions',
    bg: '#101317',
    panel: '#181D24',
    stroke: '#2D3745',
    accent: '#A6BBEC',
    ink: '#F5F5F3',
    muted: '#9AA8BA',
    layout: 'schema',
    chips: ['courses', 'live_sessions', 'comments'],
    rows: [
      { left: 'courses', mid: 'instructor_id, roster[]', right: 'MongoDB' },
      { left: 'sessions', mid: 'room_url, schedule', right: 'Scoped' },
      { left: 'comments', mid: 'author_id, thread_id', right: 'REST' },
    ],
  },
  'proj-class-ui': {
    id: 'proj-class-ui',
    eyebrow: 'TAILWIND CSS LEARNING UI',
    title: 'Responsive Study Space',
    subtitle: 'Uncluttered Live Video Lobby & Q&A Stream',
    bg: '#131618',
    panel: '#1C2024',
    stroke: '#323940',
    accent: '#7BD4C2',
    ink: '#F5F5F3',
    muted: '#A0AAB2',
    layout: 'classroom',
    chips: ['Tailwind Grid', 'Mobile Ready', 'REST Feed'],
    rows: [
      { left: 'Lecture Pane', mid: '16:9 Stage + Notes', right: 'Active' },
      { left: 'Comment Rail', mid: 'Timestamped Q&A', right: 'Open' },
      { left: 'Course List', mid: 'Enrolled Modules', right: '4 Active' },
    ],
  },
  'proj-class-api': {
    id: 'proj-class-api',
    eyebrow: 'DJANGO REST · MONGODB',
    title: 'Classroom API Pipeline',
    subtitle: 'Session Scheduling & Comment Persistence',
    bg: '#111214',
    panel: '#1A1C20',
    stroke: '#30343B',
    accent: '#C8DE5B',
    ink: '#F5F5F3',
    muted: '#9CA3AF',
    layout: 'pipeline',
    chips: ['GET /rooms', 'POST /comments', 'RBAC Guard'],
    rows: [
      { left: '01 Auth', mid: 'Verify Enrollment', right: 'Guard' },
      { left: '02 Room', mid: 'Fetch Live Session', right: 'REST' },
      { left: '03 Thread', mid: 'Append Comment', right: 'MongoDB' },
    ],
  },
  'proj-beauty-hero': {
    id: 'proj-beauty-hero',
    eyebrow: 'DJANGO · MYSQL · HTML5/CSS3',
    title: 'Beauty Parlour Platform',
    subtitle: 'Retail Product Catalog & Salon Service Booking',
    bg: '#171416',
    panel: '#231E22',
    stroke: '#3D343B',
    accent: '#DFB6B2',
    ink: '#F7F4F6',
    muted: '#B8ABB5',
    layout: 'salon',
    chips: ['Product Catalog', 'Service Booking', 'Responsive'],
    rows: [
      { left: 'Skincare Kit', mid: 'Retail Catalog', right: 'In Stock' },
      { left: 'Bridal Styling', mid: 'Salon Service', right: 'Book Slot' },
      { left: 'Hair Spa', mid: '60 Min Session', right: 'Confirmed' },
    ],
  },
  'proj-beauty-booking': {
    id: 'proj-beauty-booking',
    eyebrow: 'APPOINTMENT SCHEDULING FLOW',
    title: 'Service Booking Engine',
    subtitle: 'Treatment Selection, Time Slots & MySQL Records',
    bg: '#131214',
    panel: '#1D1B1F',
    stroke: '#36323B',
    accent: '#DFB6B2',
    ink: '#F5F5F3',
    muted: '#AEA6B5',
    layout: 'pipeline',
    chips: ['Select Service', 'Pick Date/Slot', 'MySQL Save'],
    rows: [
      { left: '01 Menu', mid: 'Choose Treatment', right: 'JS UI' },
      { left: '02 Form', mid: 'Validate Details', right: 'Django' },
      { left: '03 Record', mid: 'Store Booking', right: 'MySQL' },
    ],
  },
  'proj-beauty-schema': {
    id: 'proj-beauty-schema',
    eyebrow: 'MYSQL · DJANGO BACKEND',
    title: 'Catalog & Booking Tables',
    subtitle: 'Unified Inventory & Salon Appointment Schema',
    bg: '#121417',
    panel: '#1A1E24',
    stroke: '#2F3742',
    accent: '#D8C9AC',
    ink: '#F5F5F3',
    muted: '#9FA9B5',
    layout: 'schema',
    chips: ['products', 'services', 'appointments'],
    rows: [
      { left: 'products', mid: 'sku, category, price', right: 'Catalog' },
      { left: 'services', mid: 'name, duration, rate', right: 'Menu' },
      { left: 'appointments', mid: 'client, slot, status', right: 'Booked' },
    ],
  },
  'proj-beauty-ops': {
    id: 'proj-beauty-ops',
    eyebrow: 'RESPONSIVE WEB ARCHITECTURE',
    title: 'Cross-Device Salon UX',
    subtitle: 'Desktop Storefront & Mobile Appointment Flow',
    bg: '#151314',
    panel: '#201D1F',
    stroke: '#3A3438',
    accent: '#C8DE5B',
    ink: '#F5F5F3',
    muted: '#B0A7AD',
    layout: 'commerce',
    chips: ['HTML5', 'CSS3 Grid', 'JavaScript'],
    rows: [
      { left: 'Desktop', mid: 'Editorial Catalog Grid', right: '1440px' },
      { left: 'Tablet', mid: '2-Column Service Cards', right: '768px' },
      { left: 'Mobile', mid: 'Tap-Ready Booking Form', right: '390px' },
    ],
  },
  'exp-evostra': {
    id: 'exp-evostra',
    eyebrow: 'EVOSTRA VENTURE · FEB – MAR 2026',
    title: 'Data Scientist Intern',
    subtitle: 'Data-Driven Software & SAP ABAP for HANA',
    bg: '#0E1216',
    panel: '#161C22',
    stroke: '#2B3642',
    accent: '#A6BBEC',
    ink: '#F5F5F3',
    muted: '#99A7B5',
    layout: 'analytics',
    chips: ['Python EDA', 'SAP ABAP / HANA', 'Agile'],
    rows: [
      { left: 'Solutions', mid: 'Custom Data Software', right: 'Delivered' },
      { left: 'Enterprise', mid: 'SAP ABAP for HANA', right: 'Specs' },
      { left: 'Quality', mid: 'Debugging & Reviews', right: 'Agile' },
    ],
  },
  'exp-young-decade': {
    id: 'exp-young-decade',
    eyebrow: 'YOUNG DECADE IT · MAR – OCT 2025',
    title: 'ReactJS Developer Intern',
    subtitle: 'Modular UI, React Hooks, Context API & Git',
    bg: '#101417',
    panel: '#181F24',
    stroke: '#2E3B45',
    accent: '#7BD4C2',
    ink: '#F5F5F3',
    muted: '#99ABB5',
    layout: 'dashboard',
    chips: ['React.js', 'Hooks & Context', 'REST APIs'],
    rows: [
      { left: 'Components', mid: 'Reusable Responsive UI', right: 'React.js' },
      { left: 'State', mid: 'Hooks & Context API', right: 'Optimized' },
      { left: 'Workflow', mid: 'Agile Sprints & Git PRs', right: 'Reviewed' },
    ],
  },
  'exp-signimus': {
    id: 'exp-signimus',
    eyebrow: 'SIGNIMUS TECH · JAN – JUN 2025',
    title: 'Python Django Intern',
    subtitle: 'DRF REST APIs, JWT Auth, RBAC & Unit Tests',
    bg: '#0F1512',
    panel: '#17211C',
    stroke: '#2B3E34',
    accent: '#C8DE5B',
    ink: '#F5F5F3',
    muted: '#9DB0A5',
    layout: 'pipeline',
    chips: ['Django DRF', 'JWT & RBAC', 'Unit Tests'],
    rows: [
      { left: '01 APIs', mid: 'Django REST Endpoints', right: 'DRF' },
      { left: '02 Auth', mid: 'JWT + RBAC + Validation', right: 'Secured' },
      { left: '03 Logs', mid: 'Bottleneck Analysis', right: 'Tested' },
    ],
  },
  'exp-codealpha': {
    id: 'exp-codealpha',
    eyebrow: 'CODEALPHA · APR – MAY 2023',
    title: 'Web Developer Intern',
    subtitle: 'Cross-Browser UIs, QA Testing & CI/CD Flows',
    bg: '#141311',
    panel: '#1F1D1A',
    stroke: '#38342E',
    accent: '#D8C9AC',
    ink: '#F5F5F3',
    muted: '#ADA79E',
    layout: 'commerce',
    chips: ['HTML5/CSS3', 'JavaScript', 'QA & CI/CD'],
    rows: [
      { left: 'Frontend', mid: 'Cross-Browser Layouts', right: 'JS/CSS3' },
      { left: 'QA Suite', mid: 'Defect Documentation', right: 'Verified' },
      { left: 'Release', mid: 'CI/CD Deployment Ops', right: 'Aligned' },
    ],
  },
  'about-resume': {
    id: 'about-resume',
    eyebrow: 'VERIFIED PDF RESUME · 2 PAGES',
    title: 'Praful Sonwane',
    subtitle: 'Full Stack Developer · Pithampur, M.P., India',
    bg: '#111622',
    panel: '#192133',
    stroke: '#2F3D5C',
    accent: '#C8DE5B',
    ink: '#F5F5F3',
    muted: '#9EAAC0',
    layout: 'dossier',
    chips: ['4 Internships', '4 GitHub Projects', 'B.Tech CS'],
    rows: [
      { left: 'Email', mid: 'prafulsonwane13@gmail.com', right: 'Direct' },
      { left: 'Phone', mid: '+91 93024 33799', right: 'India' },
      { left: 'Profiles', mid: 'LinkedIn & GitHub', right: 'Linked' },
    ],
  },
  'about-edu': {
    id: 'about-edu',
    eyebrow: 'EDUCATION & CREDENTIALS',
    title: 'B.Tech Computer Science',
    subtitle: 'SKITM Indore · Jun 2024 · GPA 8.07 / 10.0',
    bg: '#131312',
    panel: '#1D1D1B',
    stroke: '#363632',
    accent: '#D8C9AC',
    ink: '#F5F5F3',
    muted: '#A6A69E',
    layout: 'dossier',
    chips: ['GPA 8.07 / 10.0', 'PCM 67.8%', 'Hindi · English'],
    rows: [
      { left: '2024', mid: 'B.Tech CS · SKITM Indore', right: '8.07 GPA' },
      { left: '2020', mid: 'Higher Secondary (PCM)', right: '67.8%' },
      { left: 'Languages', mid: 'Hindi (Native) · English', right: 'Fluent' },
    ],
  },
};

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderLayoutGraphic(spec: PlateSpec): string {
  const { panel, stroke, accent, ink, muted, rows, chips } = spec;

  const chipMarkup = chips
    .slice(0, 3)
    .map((chip, i) => {
      const x = 44 + i * 196;
      return `
        <rect x="${x}" y="196" width="182" height="30" rx="4" fill="${panel}" stroke="${stroke}" stroke-width="1"/>
        <text x="${x + 14}" y="216" fill="${ink}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12.5" letter-spacing="0.4">${escapeXml(chip)}</text>
      `;
    })
    .join('');

  if (spec.layout === 'pipeline') {
    const nodes = rows
      .map((row, idx) => {
        const x = 44 + idx * 246;
        const arrow =
          idx < rows.length - 1
            ? `<line x1="${x + 220}" y1="312" x2="${x + 244}" y2="312" stroke="${accent}" stroke-width="2"/><polygon points="${x + 244},312 ${x + 236},307 ${x + 236},317" fill="${accent}"/>`
            : '';
        return `
          <rect x="${x}" y="254" width="220" height="118" rx="6" fill="${panel}" stroke="${stroke}" stroke-width="1.2"/>
          <line x1="${x}" y1="286" x2="${x + 220}" y2="286" stroke="${stroke}" stroke-width="1"/>
          <text x="${x + 16}" y="275" fill="${accent}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" font-weight="600">${escapeXml(row.left)}</text>
          <text x="${x + 16}" y="318" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="15.5" font-weight="500">${escapeXml(row.mid)}</text>
          <text x="${x + 16}" y="346" fill="${muted}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12">${escapeXml(row.right)}</text>
          ${arrow}
        `;
      })
      .join('');
    return chipMarkup + nodes;
  }

  if (spec.layout === 'analytics') {
    const bars = [68, 92, 54, 118, 102, 134, 88, 124];
    const barSvg = bars
      .map((h, i) => {
        const bx = 480 + i * 32;
        const by = 386 - h;
        return `<rect x="${bx}" y="${by}" width="20" height="${h}" rx="2" fill="${i === 5 ? accent : stroke}"/>`;
      })
      .join('');
    const listSvg = rows
      .map((row, i) => {
        const y = 260 + i * 44;
        return `
          <rect x="44" y="${y}" width="398" height="36" rx="4" fill="${panel}" stroke="${stroke}" stroke-width="1"/>
          <text x="60" y="${y + 22}" fill="${accent}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5">${escapeXml(row.left)}</text>
          <text x="164" y="${y + 22}" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="13.5">${escapeXml(row.mid)}</text>
          <text x="426" y="${y + 22}" text-anchor="end" fill="${muted}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5">${escapeXml(row.right)}</text>
        `;
      })
      .join('');
    return `
      ${chipMarkup}
      ${listSvg}
      <rect x="462" y="254" width="294" height="148" rx="6" fill="${panel}" stroke="${stroke}" stroke-width="1.2"/>
      <line x1="476" y1="386" x2="740" y2="386" stroke="${stroke}" stroke-width="1"/>
      ${barSvg}
    `;
  }

  const rowBlocks = rows
    .map((row, idx) => {
      const y = 256 + idx * 48;
      return `
        <rect x="44" y="${y}" width="712" height="38" rx="4" fill="${panel}" stroke="${stroke}" stroke-width="1"/>
        <text x="62" y="${y + 24}" fill="${ink}" font-family="system-ui, -apple-system, sans-serif" font-size="14.5" font-weight="500">${escapeXml(row.left)}</text>
        <text x="330" y="${y + 24}" fill="${muted}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13">${escapeXml(row.mid)}</text>
        <text x="738" y="${y + 24}" text-anchor="end" fill="${accent}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12.5" font-weight="600">${escapeXml(row.right)}</text>
      `;
    })
    .join('');

  return chipMarkup + rowBlocks;
}

export const AI_PROJECT_IMAGES: Record<string, string> = {
  'proj-hrms-hero': './src/assets/images/hrms_leave_dashboard_1796958732308.jpg',
  'proj-cake-hero': './src/assets/images/cake_ecommerce_store_1796958731825.jpg',
  'proj-class-hero': './src/assets/images/virtual_classroom_platform_1796958733298.jpg',
  'proj-beauty-hero': './src/assets/images/beauty_parlour_ecommerce_1796958733334.jpg',
};

export function getPlateSvgDataUri(plateId: string): string {
  if (AI_PROJECT_IMAGES[plateId]) {
    return AI_PROJECT_IMAGES[plateId];
  }
  const spec = PLATES[plateId] || PLATES['proj-hrms-hero'];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${spec.stroke}" stroke-opacity="0.32" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="800" height="500" fill="${spec.bg}"/>
    <rect width="800" height="500" fill="url(#grid)"/>
    <rect x="20" y="20" width="760" height="460" rx="8" fill="none" stroke="${spec.stroke}" stroke-width="1.2"/>
    <line x1="20" y1="68" x2="780" y2="68" stroke="${spec.stroke}" stroke-width="1"/>
    <circle cx="44" cy="44" r="5" fill="${spec.accent}"/>
    <circle cx="62" cy="44" r="5" fill="${spec.stroke}"/>
    <circle cx="80" cy="44" r="5" fill="${spec.stroke}"/>
    <text x="104" y="49" fill="${spec.muted}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" letter-spacing="1.4">${escapeXml(spec.eyebrow)}</text>
    <text x="756" y="49" text-anchor="end" fill="${spec.muted}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5">PRAFUL SONWANE</text>
    <text x="44" y="132" fill="${spec.ink}" font-family="Georgia, 'Times New Roman', serif" font-size="44" letter-spacing="-0.8">${escapeXml(spec.title)}</text>
    <text x="44" y="166" fill="${spec.muted}" font-family="system-ui, -apple-system, sans-serif" font-size="17">${escapeXml(spec.subtitle)}</text>
    ${renderLayoutGraphic(spec)}
    <line x1="44" y1="434" x2="756" y2="434" stroke="${spec.stroke}" stroke-width="1"/>
    <text x="44" y="460" fill="${spec.muted}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5">GITHUB.COM/PRAFUL8763S</text>
    <text x="756" y="460" text-anchor="end" fill="${spec.accent}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5">ARCHITECTURE BLUEPRINT</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
