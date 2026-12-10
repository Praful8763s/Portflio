export interface ProfileInfo {
  fullName: string;
  firstName: string;
  lastName: string;
  role: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUrl: string;
  githubHandle: string;
  resumePdfPath: string;
  resumeFileName: string;
  objective: string;
  languages: Array<{ name: string; proficiency: string }>;
}

export interface ExperienceItem {
  id: string;
  num: string;
  role: string;
  company: string;
  period: string;
  shortPeriod: string;
  focus: string;
  bullets: string[];
  stack: string[];
  plateId: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  graduation: string;
  score: string;
  details: string;
}

export interface ProjectItem {
  num: string;
  slug: string;
  titleLine1: string;
  titleLine2: string;
  name: string;
  shortName: string;
  category: 'Full-Stack & HRMS' | 'E-Commerce' | 'EdTech';
  typology: string;
  year: string;
  githubUrl: string;
  githubRepo: string;
  stack: string[];
  summary: string;
  leadHtml: string;
  body1: string;
  body2: string;
  highlights: string[];
  disciplines: string[];
  engagement: string[];
  thesisHtml: string;
  beforeHeading: string;
  beforeCopy: string;
  afterHeading: string;
  afterCopy: string;
  metrics: Array<[string, string]>;
  phases: Array<{
    label: string;
    duration: string;
    heading: string;
    summary: string;
    specs: Array<[string, string]>;
    plateId: string;
    caption: string;
  }>;
  artifacts: Array<{
    category: 'frontend' | 'backend' | 'data';
    title: string;
    note: string;
    plateId: string;
  }>;
  specs: Array<[string, string]>;
  quote: string;
  quoteAttr: string;
  plateId: string;
  galleryPlates: Array<{
    plateId: string;
    title: string;
    sub: string;
    alt: string;
  }>;
  featuredNote?: string;
  isDefault?: boolean;
  nextSlug: string;
  nextLabel: string;
}

export interface SkillItem {
  id: string;
  name: string;
  code: string;
  swatch: string;
  category: string;
  proficiency: string;
  usageContext: string;
  tooling: string;
  notes: string;
  projects: Array<{ name: string; slug: string }>;
}

export interface SkillFamily {
  name: string;
  meta: string;
  items: SkillItem[];
}

export interface WorkflowPhase {
  num: string;
  title: string;
  fullStackTime: string;
  dataEngTime: string;
  desc: string;
  deliv: string[];
  plateId: string;
}

export const PROFILE: ProfileInfo = {
  fullName: 'Praful Sonwane',
  firstName: 'Praful',
  lastName: 'Sonwane',
  role: 'Full Stack Developer',
  location: 'Pithampur, M.P., India',
  phone: '+91 93024 33799',
  phoneHref: 'tel:+919302433799',
  email: 'prafulsonwane13@gmail.com',
  emailHref: 'mailto:prafulsonwane13@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/praful-sonwane-2a1a2a222',
  linkedinHandle: 'linkedin.com/in/praful-sonwane-2a1a2a222',
  githubUrl: 'https://github.com/Praful8763s',
  githubHandle: 'github.com/Praful8763s',
  resumePdfPath: './assets/aistudio/full_stack_developer_resume_praful_76a6b1e1.pdf',
  resumeFileName: 'Praful_Sonwane_Full_Stack_Developer_Resume.pdf',
  objective:
    'Passionate and detail-oriented Full Stack Developer seeking a challenging role to leverage hands-on expertise in building scalable, production-grade web applications using Python (Django, Flask, FastAPI) and React.js. Committed to writing clean, maintainable code and delivering high-performing solutions through RESTful API development, JWT authentication, and CI/CD best practices. Eager to contribute to dynamic engineering teams and grow as a developer in an Agile environment.',
  languages: [
    { name: 'Hindi', proficiency: 'Native' },
    { name: 'English', proficiency: 'Professional' },
  ],
};

export const CORE_VALUES = [
  {
    lead: 'Scalable Full-Stack Architecture.',
    body: 'Combining modular React.js interfaces with Django, Flask, and FastAPI services backed by relational and NoSQL data stores.',
  },
  {
    lead: 'RESTful API Design & Security.',
    body: 'Building structured Django REST Framework endpoints secured with JWT authentication, role-based access control, and strict input validation.',
  },
  {
    lead: 'Clean Code & TDD Discipline.',
    body: 'Writing maintainable code backed by unit tests, integration suites, API log profiling, and Git/GitHub code review workflows.',
  },
  {
    lead: 'Data-Driven & Agile Delivery.',
    body: 'Translating stakeholder requirements into technical specifications across Agile/Scrum sprints, CI/CD pipelines, and analytics workflows.',
  },
];

export const KEY_STRENGTHS: string[] = [
  'Strong problem-solving & engineering mindset',
  'Clean code & test-driven development',
  'Cross-functional team collaboration',
  'RESTful API design & security',
  'Scalable full-stack architecture',
  'Quick learner in fast-paced environments',
  'Agile/Scrum & CI/CD practices',
  'Machine learning & data analysis',
  'Attention to detail & code quality',
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech – Computer Science',
    institution: 'Shivajirao Kadam Institute of Technology & Management, Indore',
    graduation: 'Jun 2024',
    score: 'GPA: 8.07 / 10.0',
    details: 'Core focus in software engineering, database management systems, web technologies, and data structures.',
  },
  {
    degree: 'Higher Secondary (PCM)',
    institution: 'Pithampur Public H.S School',
    graduation: 'Jun 2020',
    score: 'Score: 67.8%',
    details: 'Physics, Chemistry, and Mathematics track building analytical and quantitative foundations.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'evostra-venture',
    num: '01',
    role: 'Data Scientist Intern',
    company: 'Evostra Venture',
    period: 'Feb 2026 – Mar 2026',
    shortPeriod: 'Feb – Mar 2026',
    focus: 'Data-Driven Software & SAP ABAP for HANA',
    bullets: [
      'Developed custom data-driven software solutions using modern frameworks and agile methodologies tailored to specific business needs.',
      'Applied SAP ABAP development concepts for HANA environments; collaborated with cross-functional teams to translate requirements into technical specifications.',
      'Contributed to continuous process improvement through problem-solving discussions, debugging, and team knowledge-sharing.',
    ],
    stack: ['Python', 'Data Science', 'SAP ABAP for HANA', 'Agile'],
    plateId: 'exp-evostra',
  },
  {
    id: 'young-decade',
    num: '02',
    role: 'ReactJS Developer Intern',
    company: 'Young Decade IT Solutions',
    period: 'Mar 2025 – Oct 2025',
    shortPeriod: 'Mar – Oct 2025',
    focus: 'Modular React UI & REST Integration',
    bullets: [
      'Built modular, responsive UI components using React.js, HTML5 & CSS3 following reusable component architecture.',
      'Integrated RESTful APIs and optimized rendering using React Hooks and Context API.',
      'Gathered technical requirements from stakeholders; analyzed user feedback to improve application usability.',
      'Participated in Agile/Scrum sprints and managed source code via Git/GitHub with branching strategies and code reviews.',
    ],
    stack: ['React.js', 'React Hooks', 'Context API', 'REST APIs', 'Git/GitHub'],
    plateId: 'exp-young-decade',
  },
  {
    id: 'signimus-tech',
    num: '03',
    role: 'Python Django Developer Intern',
    company: 'Signimus Tech',
    period: 'Jan 2025 – Jun 2025',
    shortPeriod: 'Jan – Jun 2025',
    focus: 'Django REST APIs, JWT Auth & RBAC',
    bullets: [
      'Designed and built backend RESTful APIs using Django and Django REST Framework (DRF).',
      'Implemented JWT authentication, RBAC, and input validation; wrote unit & integration tests to improve system stability.',
      'Analyzed API performance data and system logs to identify bottlenecks; documented business logic and workflows for stakeholders.',
    ],
    stack: ['Python', 'Django', 'DRF', 'JWT Auth', 'RBAC', 'TDD'],
    plateId: 'exp-signimus',
  },
  {
    id: 'codealpha',
    num: '04',
    role: 'Web Developer Intern',
    company: 'CodeAlpha',
    period: 'Apr 2023 – May 2023',
    shortPeriod: 'Apr – May 2023',
    focus: 'Cross-Browser UI, QA Testing & CI/CD',
    bullets: [
      'Built cross-browser compatible UIs using HTML5, CSS3, and JavaScript.',
      'Conducted QA testing, documented defects, and supported CI/CD deployment workflows.',
      'Gathered requirements from stakeholders and collaborated across teams to ensure alignment with deliverables.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'QA Testing', 'CI/CD'],
    plateId: 'exp-codealpha',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    slug: 'employee-leave-management',
    titleLine1: 'EMPLOYEE LEAVE',
    titleLine2: 'MANAGEMENT',
    name: 'Employee Leave Management System',
    shortName: 'Leave HRMS',
    category: 'Full-Stack & HRMS',
    typology: 'Full-Stack HRMS · React & Django',
    year: '2025',
    githubUrl: 'https://github.com/Praful8763s/Employee_Leave_Management_System',
    githubRepo: 'Praful8763s/Employee_Leave_Management_System',
    stack: ['React.js', 'Django', 'MongoDB', 'REST APIs', 'JWT'],
    summary:
      'Full-stack HRMS with leave workflows, manager dashboards, CRUD operations, RBAC, and JWT-authenticated REST APIs.',
    leadHtml:
      'A full-stack Human Resource Management System built with <span class="italic-accent">React.js, Django, and MongoDB</span>—streamlining employee leave applications, manager approval queues, and secure role-based dashboards.',
    body1:
      'Organizations relying on spreadsheets and email threads for leave tracking suffer from approval bottlenecks, conflicting team schedules, and zero audit visibility across departments.',
    body2:
      'This application decouples a responsive React.js client from JWT-authenticated Django REST APIs backed by MongoDB, enforcing strict Role-Based Access Control (RBAC) between employees, managers, and HR administrators while exposing real-time CRUD leave state transitions.',
    highlights: [
      '<strong>Full-Stack HRMS</strong> with React.js + Django REST APIs',
      'JWT authentication & strict Role-Based Access Control',
      'Manager approval queues & employee leave balance tracking',
      'MongoDB document persistence for flexible leave schemas',
    ],
    disciplines: [
      'React.js Component Architecture',
      'Django REST APIs & JWT Security',
      'MongoDB Schema & RBAC Workflows',
    ],
    engagement: ['Full-Stack Web Application', 'Author: Praful Sonwane'],
    thesisHtml:
      'By unifying <span class="italic-span">JWT token security, granular RBAC permissions, and clean React state flows</span>, HR teams gain instant visibility over leave requests without manual reconciliation.',
    beforeHeading: 'Fragmented Email Requests & Unclear Leave Balances',
    beforeCopy:
      'Manual leave requests across chat and email created overlapping absences, delayed manager sign-offs, and inconsistent records between HR and team leads.',
    afterHeading: 'Centralized RBAC Workflows & Authenticated APIs',
    afterCopy:
      'Every request moves through validated REST endpoints with role checks, surfacing pending approvals on manager dashboards and updating employee balances immediately.',
    metrics: [
      ['JWT', 'Stateless token authentication protecting every API route'],
      ['RBAC', 'Scoped views for employees, team managers, and HR admins'],
      ['CRUD', 'Complete lifecycle for leave creation, edits, approvals & history'],
      ['REST', 'Decoupled Django API contract powering modular React views'],
    ],
    phases: [
      {
        label: 'Schema & RBAC',
        duration: 'Architecture',
        heading: 'Designing Role Boundaries & MongoDB Collections',
        summary:
          'Modeled user roles, leave categories, approval states, and audit timestamps in MongoDB so employee and manager queries stay fast and unambiguous.',
        specs: [
          ['Database', 'MongoDB collections for users, leave requests & balances'],
          ['Access Model', 'Role-Based Access Control separating employee & manager actions'],
          ['Output', 'API contract & role permission matrix'],
        ],
        plateId: 'proj-hrms-arch',
        caption: 'Entity relationships and RBAC permission boundaries across employee and manager roles.',
      },
      {
        label: 'Django & JWT',
        duration: 'Backend API',
        heading: 'Building JWT-Authenticated REST Endpoints',
        summary:
          'Implemented Django REST endpoints with serializer validation, JWT token issuance/verification, and structured HTTP error payloads for every leave action.',
        specs: [
          ['Auth Flow', 'JWT access & refresh middleware protecting private routes'],
          ['Validation', 'Server-side date overlap checks and balance enforcement'],
          ['Testing', 'Postman collections and endpoint integration checks'],
        ],
        plateId: 'proj-hrms-api',
        caption: 'RESTful endpoint lifecycle with JWT guard and serializer validation.',
      },
      {
        label: 'React Dashboards',
        duration: 'Frontend UI',
        heading: 'Modular Manager & Employee Interfaces',
        summary:
          'Built reusable React.js views using Hooks and Context API for submitting leave requests, reviewing pending approvals, and filtering historical records.',
        specs: [
          ['State Layer', 'React Hooks & Context API for session and workflow state'],
          ['Components', 'Leave request form, approval queue table & status summary'],
          ['Responsiveness', 'Adaptive layout tested across desktop and mobile screens'],
        ],
        plateId: 'proj-hrms-hero',
        caption: 'Manager dashboard and employee leave submission interface blueprint.',
      },
      {
        label: 'QA & GitHub',
        duration: 'Verification',
        heading: 'End-to-End Flow Verification & Source Packaging',
        summary:
          'Verified full login, request submission, approval/rejection updates, and unauthorized route protection before publishing the repository on GitHub.',
        specs: [
          ['Repository', 'github.com/Praful8763s/Employee_Leave_Management_System'],
          ['Verification', 'Cross-role QA testing across employee and manager sessions'],
          ['Documentation', 'Setup notes and clear project structure for contributors'],
        ],
        plateId: 'proj-hrms-security',
        caption: 'Authentication guard, audit log flow, and repository release verification.',
      },
    ],
    artifacts: [
      {
        category: 'frontend',
        title: 'Manager Approval Dashboard',
        note: 'Consolidated pending leave queue with one-click approve/reject controls and immediate state sync.',
        plateId: 'proj-hrms-hero',
      },
      {
        category: 'backend',
        title: 'JWT Authentication & RBAC Middleware',
        note: 'Token-verified Django endpoints ensuring employees only access their own records while managers review team requests.',
        plateId: 'proj-hrms-api',
      },
      {
        category: 'data',
        title: 'MongoDB Leave Workflow Schema',
        note: 'Document model capturing leave type, date spans, approval status, reviewer metadata, and timestamps.',
        plateId: 'proj-hrms-arch',
      },
    ],
    specs: [
      ['Frontend', 'React.js, React Hooks, Context API, Responsive CSS'],
      ['Backend', 'Python, Django, REST APIs'],
      ['Database', 'MongoDB'],
      ['Security', 'JWT Authentication & Role-Based Access Control (RBAC)'],
      ['Source Code', 'github.com/Praful8763s/Employee_Leave_Management_System'],
    ],
    quote:
      '“Clean separation between React UI components, JWT-secured Django REST endpoints, and RBAC rules makes employee leave management predictable and easy to extend.”',
    quoteAttr: '— Praful Sonwane, Full Stack Developer',
    plateId: 'proj-hrms-hero',
    galleryPlates: [
      {
        plateId: 'proj-hrms-hero',
        title: 'HRMS Manager Dashboard',
        sub: 'React.js Approval Queue & Leave Balance Overview',
        alt: 'Employee Leave Management System dashboard blueprint showing approval queue and leave workflows',
      },
      {
        plateId: 'proj-hrms-api',
        title: 'JWT & RBAC API Layer',
        sub: 'Django REST Endpoints & Token Verification',
        alt: 'Django REST API architecture with JWT authentication and RBAC guards',
      },
      {
        plateId: 'proj-hrms-arch',
        title: 'MongoDB Data Model',
        sub: 'Flexible Leave Workflow & Audit Collections',
        alt: 'MongoDB document schema blueprint for employee leave workflows',
      },
      {
        plateId: 'proj-hrms-security',
        title: 'Role Permission Matrix',
        sub: 'Employee vs Manager Access Boundaries',
        alt: 'Role-based access control matrix diagram for HRMS users',
      },
    ],
    featuredNote: 'Featured Full-Stack<br>HRMS · React & Django',
    isDefault: true,
    nextSlug: 'cake-ecommerce',
    nextLabel: 'Cake E-Commerce Platform — Django & MySQL →',
  },
  {
    num: '02',
    slug: 'cake-ecommerce',
    titleLine1: 'CAKE',
    titleLine2: 'E-COMMERCE',
    name: 'Cake E-Commerce Platform',
    shortName: 'Cake Commerce',
    category: 'E-Commerce',
    typology: 'Full-Stack Storefront · Django & MySQL',
    year: '2025',
    githubUrl: 'https://github.com/Praful8763s/Cake_WebSite-',
    githubRepo: 'Praful8763s/Cake_WebSite-',
    stack: ['Django', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
    summary:
      'Full-stack e-commerce app with product catalog, cart, checkout, payment gateway, and order management dashboard.',
    leadHtml:
      'A complete bakery commerce storefront engineered with <span class="italic-accent">Django, MySQL, and JavaScript</span>—connecting browseable cake catalogs with cart persistence, payment gateway checkout, and an order management dashboard.',
    body1:
      'Local specialty bakeries often take custom cake orders over manual phone calls, losing track of flavor variants, delivery slots, and payment confirmations during peak holiday demand.',
    body2:
      'Built on Django MVT architecture and relational MySQL tables, the platform organizes product listings, dynamic cart updates, structured checkout with payment gateway integration, and an operational dashboard for tracking orders end-to-end.',
    highlights: [
      '<strong>Full-Stack E-Commerce</strong> built with Django & MySQL',
      'Interactive product catalog, shopping cart & checkout pipeline',
      'Integrated payment gateway & transaction state handling',
      'Dedicated order management dashboard for bakery fulfillment',
    ],
    disciplines: [
      'Django MVT & ORM Modeling',
      'MySQL Relational Catalog & Orders',
      'JavaScript Cart & Checkout Flow',
    ],
    engagement: ['Full-Stack Commerce Platform', 'Author: Praful Sonwane'],
    thesisHtml:
      'By modeling <span class="italic-span">catalog inventory, cart items, payments, and fulfillment states in MySQL</span>, every customer checkout stays consistent from storefront click to kitchen delivery.',
    beforeHeading: 'Manual Order Tracking & Missed Payment Confirmations',
    beforeCopy:
      'Unstructured bakery inquiries made it difficult to track item quantities, pricing totals, and confirmed payment status across simultaneous orders.',
    afterHeading: 'Relational Checkout & Order Fulfillment Dashboard',
    afterCopy:
      'Customers browse curated cakes, adjust cart quantities smoothly, complete payment gateway checkout, and automatically populate the admin fulfillment queue.',
    metrics: [
      ['MySQL', 'Normalized relational tables for products, carts, and orders'],
      ['MVT', 'Clean Django Model-View-Template separation and ORM queries'],
      ['Cart', 'Dynamic JavaScript quantity and subtotal synchronization'],
      ['Admin', 'Centralized order management dashboard for status tracking'],
    ],
    phases: [
      {
        label: 'Catalog Schema',
        duration: 'MySQL Design',
        heading: 'Relational Modeling for Products, Carts & Orders',
        summary:
          'Structured MySQL tables via Django ORM linking cake products, categories, user carts, line items, and payment-verified orders.',
        specs: [
          ['Database', 'MySQL with foreign-key integrity via Django ORM'],
          ['Entities', 'Products, CartItems, Orders, Payments & Customers'],
          ['Output', 'Normalized schema & admin registration'],
        ],
        plateId: 'proj-cake-schema',
        caption: 'Relational MySQL schema connecting catalog products, cart rows, and checkout orders.',
      },
      {
        label: 'Storefront UI',
        duration: 'Frontend',
        heading: 'Responsive Catalog & Interactive Shopping Cart',
        summary:
          'Crafted clean HTML5/CSS3 templates enhanced with vanilla JavaScript for responsive product browsing, cart item updates, and instant total calculations.',
        specs: [
          ['Markup', 'Semantic HTML5/CSS3 responsive product cards'],
          ['Interactivity', 'JavaScript cart controls and form validation'],
          ['UX Focus', 'Clear pricing breakdown before payment handoff'],
        ],
        plateId: 'proj-cake-hero',
        caption: 'Bakery catalog storefront and live cart drawer blueprint.',
      },
      {
        label: 'Checkout & Pay',
        duration: 'Transactions',
        heading: 'Checkout Pipeline & Payment Gateway Integration',
        summary:
          'Connected checkout forms with payment gateway verification and server-side order confirmation so inventory and order statuses stay accurate.',
        specs: [
          ['Checkout', 'Validated delivery details and order summary lock'],
          ['Payment', 'Payment gateway workflow and confirmation callbacks'],
          ['Integrity', 'Server-side price verification before order creation'],
        ],
        plateId: 'proj-cake-checkout',
        caption: 'End-to-end cart to payment gateway and order creation flow.',
      },
      {
        label: 'Order Ops',
        duration: 'Dashboard',
        heading: 'Order Management Dashboard & Fulfillment States',
        summary:
          'Delivered a management view enabling staff to monitor incoming orders, verify payment completion, and update fulfillment milestones.',
        specs: [
          ['Repository', 'github.com/Praful8763s/Cake_WebSite-'],
          ['Operations', 'Order queue filtering and status progression'],
          ['Reliability', 'Tested across catalog, cart, checkout, and admin flows'],
        ],
        plateId: 'proj-cake-ops',
        caption: 'Order management dashboard for tracking bakery fulfillment.',
      },
    ],
    artifacts: [
      {
        category: 'frontend',
        title: 'Product Catalog & Cart Experience',
        note: 'Responsive storefront grid with dynamic cart updates and clear pricing summaries.',
        plateId: 'proj-cake-hero',
      },
      {
        category: 'backend',
        title: 'Checkout & Payment Gateway Flow',
        note: 'Django views validating shipping inputs, executing payment handoff, and recording confirmed orders.',
        plateId: 'proj-cake-checkout',
      },
      {
        category: 'data',
        title: 'MySQL Order & Catalog Schema',
        note: 'Relational Django ORM structure ensuring referential integrity across items and customer orders.',
        plateId: 'proj-cake-schema',
      },
    ],
    specs: [
      ['Frontend', 'HTML5, CSS3, JavaScript (ES6+)'],
      ['Backend', 'Python, Django, Django ORM'],
      ['Database', 'MySQL'],
      ['Key Features', 'Catalog, Cart, Checkout, Payment Gateway, Order Dashboard'],
      ['Source Code', 'github.com/Praful8763s/Cake_WebSite-'],
    ],
    quote:
      '“Reliable e-commerce starts with a clean relational schema—when products, carts, and payment states are modeled cleanly in MySQL, checkout feels effortless.”',
    quoteAttr: '— Praful Sonwane, Full Stack Developer',
    plateId: 'proj-cake-hero',
    galleryPlates: [
      {
        plateId: 'proj-cake-hero',
        title: 'Storefront & Product Catalog',
        sub: 'Responsive Bakery Grid & Cart Controls',
        alt: 'Cake E-Commerce Platform storefront and product catalog blueprint',
      },
      {
        plateId: 'proj-cake-checkout',
        title: 'Checkout & Payment Gateway',
        sub: 'Validated Order Flow & Confirmation',
        alt: 'Checkout pipeline and payment gateway verification diagram',
      },
      {
        plateId: 'proj-cake-schema',
        title: 'MySQL Relational Model',
        sub: 'Django ORM Tables for Catalog & Orders',
        alt: 'MySQL database schema for products, carts, and orders',
      },
      {
        plateId: 'proj-cake-ops',
        title: 'Order Management Dashboard',
        sub: 'Fulfillment Queue & Status Updates',
        alt: 'Order management dashboard wireframe for bakery staff',
      },
    ],
    nextSlug: 'virtual-classroom',
    nextLabel: 'Virtual Classroom Application — Django & MongoDB →',
  },
  {
    num: '03',
    slug: 'virtual-classroom',
    titleLine1: 'VIRTUAL',
    titleLine2: 'CLASSROOM',
    name: 'Virtual Classroom Application',
    shortName: 'Virtual Classroom',
    category: 'EdTech',
    typology: 'Online Learning Platform · Django & MongoDB',
    year: '2025',
    githubUrl: 'https://github.com/Praful8763s/Virtual_classroom_app',
    githubRepo: 'Praful8763s/Virtual_classroom_app',
    stack: ['Django', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    summary:
      'Online learning platform with live sessions, commenting system, and RBAC for enrolled users.',
    leadHtml:
      'An interactive online learning environment built with <span class="italic-accent">Django, MongoDB, and Tailwind CSS</span>—supporting live classroom sessions, threaded discussion comments, and role-based enrollment access.',
    body1:
      'Remote learning workflows often split video sessions, course discussions, and student roster permissions across disconnected tools, making classroom participation cumbersome.',
    body2:
      'This platform consolidates live session scheduling, an interactive commenting system for Q&A, and RBAC-protected course spaces powered by Django REST APIs and MongoDB, styled with utility-first Tailwind CSS for distraction-free study.',
    highlights: [
      '<strong>Online Learning Platform</strong> with live sessions & discussions',
      'Threaded commenting system for instructor-student interaction',
      'Role-Based Access Control (RBAC) for instructors & enrolled learners',
      'Django REST APIs paired with MongoDB and Tailwind CSS UI',
    ],
    disciplines: [
      'Django REST APIs & Classroom RBAC',
      'MongoDB Discussion & Session Persistence',
      'Tailwind CSS Responsive Learning UI',
    ],
    engagement: ['EdTech Web Platform', 'Author: Praful Sonwane'],
    thesisHtml:
      'Effective virtual classrooms keep <span class="italic-span">live sessions, enrolled roster access, and student discussion threads</span> unified in one focused interface.',
    beforeHeading: 'Disconnected Links & Unmoderated Course Channels',
    beforeCopy:
      'Sharing session links separately from course notes and student Q&A led to unauthorized access and fragmented classroom conversations.',
    afterHeading: 'Enrolled RBAC Rooms & Integrated Discussion Threads',
    afterCopy:
      'Only authenticated, enrolled users enter course sessions, where live room links and MongoDB-backed comment threads stay organized side-by-side.',
    metrics: [
      ['Live', 'Dedicated classroom session rooms for scheduled teaching'],
      ['RBAC', 'Instructor and enrolled-student permission enforcement'],
      ['NoSQL', 'MongoDB collections tailored for nested comments & sessions'],
      ['UI', 'Tailwind CSS layout designed for clarity across devices'],
    ],
    phases: [
      {
        label: 'Access & Rooms',
        duration: 'Architecture',
        heading: 'Classroom Enrollment & RBAC Permission Architecture',
        summary:
          'Defined instructor and student roles so course management, live session hosting, and enrolled content access stay cleanly isolated.',
        specs: [
          ['Roles', 'Instructor vs Enrolled Student access boundaries'],
          ['Storage', 'MongoDB documents for courses, sessions & threads'],
          ['API Style', 'RESTful endpoints returning structured classroom state'],
        ],
        plateId: 'proj-class-arch',
        caption: 'Enrollment access control and live session room architecture.',
      },
      {
        label: 'Live & Threads',
        duration: 'Core Features',
        heading: 'Live Sessions & Interactive Commenting System',
        summary:
          'Implemented session room workflows alongside a responsive commenting system enabling learners to ask questions and collaborate in context.',
        specs: [
          ['Sessions', 'Live session lobby and course material links'],
          ['Comments', 'REST-backed commenting feed linked to active lessons'],
          ['Moderation', 'Instructor controls for session updates and posts'],
        ],
        plateId: 'proj-class-hero',
        caption: 'Virtual Classroom live session interface with discussion comments.',
      },
      {
        label: 'Tailwind UI',
        duration: 'Interface',
        heading: 'Clean, Responsive Tailwind CSS Study Interface',
        summary:
          'Designed an uncluttered classroom layout using Tailwind CSS so students can follow live sessions and participate in discussions on laptop or mobile.',
        specs: [
          ['Styling', 'Tailwind CSS responsive grid and typographic hierarchy'],
          ['Usability', 'Clear navigation between enrolled courses and live rooms'],
          ['Accessibility', 'High-contrast controls and keyboard-friendly forms'],
        ],
        plateId: 'proj-class-ui',
        caption: 'Tailwind CSS course dashboard and responsive comment drawer.',
      },
      {
        label: 'Release',
        duration: 'GitHub',
        heading: 'API Verification & Repository Publishing',
        summary:
          'Verified RBAC boundaries across enrolled and unenrolled accounts and published the full source codebase to GitHub.',
        specs: [
          ['Repository', 'github.com/Praful8763s/Virtual_classroom_app'],
          ['Testing', 'Endpoint validation for enrollment guards and comments'],
          ['Stack', 'Django, MongoDB, Tailwind CSS, REST APIs'],
        ],
        plateId: 'proj-class-api',
        caption: 'REST API verification and RBAC route enforcement diagram.',
      },
    ],
    artifacts: [
      {
        category: 'frontend',
        title: 'Live Classroom & Comment Stream UI',
        note: 'Tailwind CSS study interface pairing live session details with threaded Q&A discussions.',
        plateId: 'proj-class-hero',
      },
      {
        category: 'backend',
        title: 'Enrolled-User RBAC API Guards',
        note: 'Django REST endpoints ensuring only enrolled learners and instructors access classroom rooms.',
        plateId: 'proj-class-api',
      },
      {
        category: 'data',
        title: 'MongoDB Session & Comment Model',
        note: 'Flexible document storage supporting course rosters, live sessions, and comment threads.',
        plateId: 'proj-class-arch',
      },
    ],
    specs: [
      ['Frontend', 'Tailwind CSS, Responsive Templates'],
      ['Backend', 'Python, Django, REST APIs'],
      ['Database', 'MongoDB'],
      ['Key Features', 'Live Sessions, Commenting System, Enrolled-User RBAC'],
      ['Source Code', 'github.com/Praful8763s/Virtual_classroom_app'],
    ],
    quote:
      '“Pairing Django REST APIs with MongoDB and Tailwind CSS allowed the classroom to handle live sessions and nested student discussions cleanly.”',
    quoteAttr: '— Praful Sonwane, Full Stack Developer',
    plateId: 'proj-class-hero',
    galleryPlates: [
      {
        plateId: 'proj-class-hero',
        title: 'Live Classroom Workspace',
        sub: 'Session Controls & Student Discussion Stream',
        alt: 'Virtual Classroom live session interface and commenting system blueprint',
      },
      {
        plateId: 'proj-class-arch',
        title: 'Enrolled-User RBAC Model',
        sub: 'Instructor & Student Permission Flow',
        alt: 'RBAC enrollment architecture diagram for virtual classroom',
      },
      {
        plateId: 'proj-class-ui',
        title: 'Tailwind CSS Course Layout',
        sub: 'Responsive Study Dashboard',
        alt: 'Responsive Tailwind CSS virtual classroom layout wireframe',
      },
      {
        plateId: 'proj-class-api',
        title: 'REST API & MongoDB Layer',
        sub: 'Session & Comment Endpoints',
        alt: 'REST API pipeline connecting Django and MongoDB for comments',
      },
    ],
    nextSlug: 'beauty-parlour-ecommerce',
    nextLabel: 'Beauty Parlour E-Commerce Site — Django & MySQL →',
  },
  {
    num: '04',
    slug: 'beauty-parlour-ecommerce',
    titleLine1: 'BEAUTY PARLOUR',
    titleLine2: 'E-COMMERCE',
    name: 'Beauty Parlour E-Commerce Site',
    shortName: 'Beauty Parlour',
    category: 'E-Commerce',
    typology: 'Salon Commerce & Booking · Django & MySQL',
    year: '2024',
    githubUrl: 'https://github.com/Praful8763s/Beauty-Palor-Sites',
    githubRepo: 'Praful8763s/Beauty-Palor-Sites',
    stack: ['Django', 'HTML5/CSS3', 'JavaScript', 'MySQL'],
    summary:
      'Full-stack e-commerce platform for a beauty parlour with product catalog, service booking, and responsive design.',
    leadHtml:
      'A unified salon storefront and appointment platform built with <span class="italic-accent">Django, MySQL, and responsive HTML5/CSS3</span>—blending retail beauty product shopping with seamless parlor service booking.',
    body1:
      'Beauty parlours typically maintain separate channels for retail skincare products and in-salon appointment scheduling, creating friction for returning clients.',
    body2:
      'This full-stack Django and MySQL web application brings both journeys together: a responsive product catalog with interactive JavaScript browsing alongside structured service booking forms backed by relational database records.',
    highlights: [
      '<strong>Dual Commerce & Booking</strong> platform for beauty salon clients',
      'Curated product catalog & interactive service appointment scheduling',
      'Django backend with MySQL persistence for products & bookings',
      'Mobile-first responsive design built with HTML5, CSS3 & JavaScript',
    ],
    disciplines: [
      'Django Backend & MySQL Persistence',
      'Service Booking & Product Catalog Flows',
      'Responsive HTML5/CSS3 & JavaScript UI',
    ],
    engagement: ['Full-Stack Salon Platform', 'Author: Praful Sonwane'],
    thesisHtml:
      'Combining <span class="italic-span">beauty retail discovery and salon service booking</span> under one responsive Django & MySQL architecture simplifies both customer care and daily scheduling.',
    beforeHeading: 'Separate Booking Registers & Static Service Flyers',
    beforeCopy:
      'Customers could not easily compare salon treatments, reserve appointment slots online, and browse retail beauty products in a single visit.',
    afterHeading: 'Integrated Salon Catalog & Online Service Booking',
    afterCopy:
      'A responsive storefront organizes beauty products and bookable services side-by-side, storing confirmed appointments and orders cleanly in MySQL.',
    metrics: [
      ['2-in-1', 'Unified beauty product catalog and salon service booking'],
      ['MySQL', 'Structured tables for inventory, treatments & appointments'],
      ['Django', 'Server-rendered views, form validation & admin management'],
      ['Mobile', 'Responsive CSS3 layout optimized for on-the-go bookings'],
    ],
    phases: [
      {
        label: 'Catalog & Services',
        duration: 'Data Model',
        heading: 'Modeling Retail Products & Bookable Salon Services',
        summary:
          'Created Django models backed by MySQL to represent beauty products, treatment categories, pricing, and client appointment slots.',
        specs: [
          ['Database', 'MySQL tables for products, services & bookings'],
          ['ORM Layer', 'Django models with clean admin curation'],
          ['Validation', 'Input checks on booking dates, contact info & services'],
        ],
        plateId: 'proj-beauty-schema',
        caption: 'MySQL schema supporting both retail catalog items and appointment bookings.',
      },
      {
        label: 'Responsive UI',
        duration: 'Frontend',
        heading: 'Mobile-Friendly Storefront & Service Menu',
        summary:
          'Built responsive HTML5/CSS3 layouts with JavaScript enhancements for filtering beauty products and exploring treatment menus across screen sizes.',
        specs: [
          ['Design', 'Clean editorial catalog and treatment cards'],
          ['Interactivity', 'JavaScript interactive controls and form feedback'],
          ['Compatibility', 'Cross-browser tested HTML5/CSS3 layouts'],
        ],
        plateId: 'proj-beauty-hero',
        caption: 'Beauty Parlour catalog and responsive storefront layout.',
      },
      {
        label: 'Booking Flow',
        duration: 'Workflow',
        heading: 'End-to-End Service Booking & Confirmation',
        summary:
          'Engineered Django views to handle appointment submissions, store booking records in MySQL, and display clear booking summaries to clients.',
        specs: [
          ['Booking Form', 'Service selection, date/time preferences & client details'],
          ['Persistence', 'Immediate MySQL insertion via Django ORM'],
          ['Management', 'Salon staff overview of scheduled appointments'],
        ],
        plateId: 'proj-beauty-booking',
        caption: 'Client service booking flow and salon confirmation panel.',
      },
      {
        label: 'QA & GitHub',
        duration: 'Delivery',
        heading: 'Responsive QA & Open-Source Repository',
        summary:
          'Conducted cross-device testing across desktop and mobile viewports and published the full project codebase on GitHub.',
        specs: [
          ['Repository', 'github.com/Praful8763s/Beauty-Palor-Sites'],
          ['Testing', 'Catalog browsing, booking submission & responsive checks'],
          ['Stack', 'Django, HTML5/CSS3, JavaScript, MySQL'],
        ],
        plateId: 'proj-beauty-ops',
        caption: 'Cross-device responsive verification and MySQL admin overview.',
      },
    ],
    artifacts: [
      {
        category: 'frontend',
        title: 'Responsive Salon Storefront & Service Menu',
        note: 'HTML5/CSS3 and JavaScript interface crafted for effortless browsing on mobile and desktop.',
        plateId: 'proj-beauty-hero',
      },
      {
        category: 'backend',
        title: 'Django Booking & Catalog Views',
        note: 'Server-side validation and routing managing product listings and client service appointments.',
        plateId: 'proj-beauty-booking',
      },
      {
        category: 'data',
        title: 'MySQL Products & Appointments Schema',
        note: 'Relational storage keeping salon inventory and scheduled bookings organized.',
        plateId: 'proj-beauty-schema',
      },
    ],
    specs: [
      ['Frontend', 'HTML5, CSS3, JavaScript (ES6+), Responsive Design'],
      ['Backend', 'Python, Django'],
      ['Database', 'MySQL'],
      ['Key Features', 'Product Catalog, Service Booking, Responsive Design'],
      ['Source Code', 'github.com/Praful8763s/Beauty-Palor-Sites'],
    ],
    quote:
      '“Bringing product commerce and appointment booking into one responsive Django experience removes friction for both salon clients and staff.”',
    quoteAttr: '— Praful Sonwane, Full Stack Developer',
    plateId: 'proj-beauty-hero',
    galleryPlates: [
      {
        plateId: 'proj-beauty-hero',
        title: 'Beauty Catalog & Storefront',
        sub: 'Responsive Product Discovery & Styling',
        alt: 'Beauty Parlour E-Commerce Site storefront blueprint',
      },
      {
        plateId: 'proj-beauty-booking',
        title: 'Salon Service Booking Flow',
        sub: 'Appointment Scheduling & Confirmation',
        alt: 'Salon service booking workflow interface',
      },
      {
        plateId: 'proj-beauty-schema',
        title: 'MySQL Data Architecture',
        sub: 'Products, Treatments & Client Bookings',
        alt: 'MySQL schema diagram for beauty parlour e-commerce',
      },
      {
        plateId: 'proj-beauty-ops',
        title: 'Responsive Cross-Device QA',
        sub: 'Desktop & Mobile Salon Experience',
        alt: 'Cross-device responsive layout blueprint for salon platform',
      },
    ],
    nextSlug: 'employee-leave-management',
    nextLabel: 'Employee Leave Management System — React & Django →',
  },
];

export const SKILL_FAMILIES: SkillFamily[] = [
  {
    name: 'Languages & Core Web',
    meta: '6 technologies · Production & analytical fluency',
    items: [
      {
        id: 'lang-python',
        name: 'Python',
        code: 'LG-01',
        swatch: 'linear-gradient(150deg, #243B55, #141E30)',
        category: 'Languages',
        proficiency: 'Primary Backend & Data Language',
        usageContext: 'Django, Flask, FastAPI, DRF, Data Science & ML',
        tooling: 'Pytest, Virtualenv, Jupyter, VS Code',
        notes: 'Core language across backend REST APIs, database ORM modeling, automation, and machine learning / EDA pipelines.',
        projects: [
          { name: 'Employee Leave Management System', slug: 'employee-leave-management' },
          { name: 'Cake E-Commerce Platform', slug: 'cake-ecommerce' },
          { name: 'Virtual Classroom Application', slug: 'virtual-classroom' },
        ],
      },
      {
        id: 'lang-js',
        name: 'JavaScript (ES6+)',
        code: 'LG-02',
        swatch: 'linear-gradient(150deg, #D4B84A, #9D8328)',
        category: 'Languages',
        proficiency: 'Interactive Frontend & React Ecosystem',
        usageContext: 'React.js SPAs, Async API consumption, DOM interactivity',
        tooling: 'ES6 Modules, Fetch/Axios, Chrome DevTools',
        notes: 'Used to craft modular React interfaces, dynamic shopping carts, client-side validation, and clean asynchronous API integrations.',
        projects: [
          { name: 'Employee Leave Management System', slug: 'employee-leave-management' },
          { name: 'Cake E-Commerce Platform', slug: 'cake-ecommerce' },
          { name: 'Beauty Parlour E-Commerce Site', slug: 'beauty-parlour-ecommerce' },
        ],
      },
      {
        id: 'lang-html-css',
        name: 'HTML5 & CSS3',
        code: 'LG-03',
        swatch: 'linear-gradient(150deg, #C76D4B, #8E442A)',
        category: 'Languages',
        proficiency: 'Semantic Markup & Responsive Layout',
        usageContext: 'Cross-browser UIs, accessibility, CSS Grid & Flexbox',
        tooling: 'Tailwind CSS, Semantic HTML5, Responsive Media Queries',
        notes: 'Foundation for accessible, cross-browser compatible interfaces engineered across internships at Young Decade IT Solutions and CodeAlpha.',
        projects: [
          { name: 'Cake E-Commerce Platform', slug: 'cake-ecommerce' },
          { name: 'Beauty Parlour E-Commerce Site', slug: 'beauty-parlour-ecommerce' },
        ],
      },
      {
        id: 'lang-sql-r',
        name: 'SQL & R',
        code: 'LG-04',
        swatch: 'linear-gradient(150deg, #4B6A7E, #283C4A)',
        category: 'Languages',
        proficiency: 'Relational Querying & Statistical Computing',
        usageContext: 'Schema design, query optimization, EDA & analytics',
        tooling: 'MySQL, PostgreSQL, R Studio, Power BI',
        notes: 'Structured querying for relational commerce/HRMS backends paired with R for statistical exploration and data-driven engineering.',
        projects: [
          { name: 'Cake E-Commerce Platform', slug: 'cake-ecommerce' },
          { name: 'Beauty Parlour E-Commerce Site', slug: 'beauty-parlour-ecommerce' },
        ],
      },
    ],
  },
  {
    name: 'Frontend Architecture',
    meta: '5 capabilities · Modular component systems',
    items: [
      {
        id: 'fe-react',
        name: 'React.js',
        code: 'FE-01',
        swatch: 'linear-gradient(150deg, #2D5A7B, #173347)',
        category: 'Frontend',
        proficiency: 'Reusable Component Architecture',
        usageContext: 'Young Decade IT Solutions Internship & HRMS UI',
        tooling: 'React Hooks, Context API, REST integration',
        notes: 'Architected reusable, modular React components connected to authenticated REST APIs with optimized rendering performance.',
        projects: [{ name: 'Employee Leave Management System', slug: 'employee-leave-management' }],
      },
      {
        id: 'fe-hooks',
        name: 'Hooks & Context API',
        code: 'FE-02',
        swatch: 'linear-gradient(150deg, #3D4F63, #1F2B38)',
        category: 'Frontend',
        proficiency: 'State & Render Optimization',
        usageContext: 'Auth session state, data fetching & shared UI context',
        tooling: 'useState, useEffect, useContext, custom hooks',
        notes: 'Applied React Hooks and Context API to eliminate prop drilling, manage JWT auth sessions, and minimize unnecessary re-renders.',
        projects: [{ name: 'Employee Leave Management System', slug: 'employee-leave-management' }],
      },
      {
        id: 'fe-tailwind',
        name: 'Tailwind CSS',
        code: 'FE-03',
        swatch: 'linear-gradient(150deg, #2F7A78, #194A48)',
        category: 'Frontend',
        proficiency: 'Utility-First Design Systems',
        usageContext: 'Virtual Classroom Application & rapid responsive UI',
        tooling: 'Responsive breakpoints, clean layout composition',
        notes: 'Rapidly builds cohesive, distraction-free responsive layouts with consistent spacing scales and high contrast.',
        projects: [{ name: 'Virtual Classroom Application', slug: 'virtual-classroom' }],
      },
      {
        id: 'fe-responsive',
        name: 'Responsive Design',
        code: 'FE-04',
        swatch: 'linear-gradient(150deg, #5A5C56, #323430)',
        category: 'Frontend',
        proficiency: 'Cross-Browser & Mobile-First QA',
        usageContext: 'Desktop, tablet & mobile web applications',
        tooling: 'Flexbox, CSS Grid, Browser QA testing',
        notes: 'Ensures consistent typography, touch targets, and layout integrity across desktop and mobile browsers.',
        projects: [
          { name: 'Beauty Parlour E-Commerce Site', slug: 'beauty-parlour-ecommerce' },
          { name: 'Virtual Classroom Application', slug: 'virtual-classroom' },
        ],
      },
    ],
  },
  {
    name: 'Backend & API Engineering',
    meta: '5 frameworks & standards · Secure Python services',
    items: [
      {
        id: 'be-django',
        name: 'Django & DRF',
        code: 'BE-01',
        swatch: 'linear-gradient(150deg, #224A38, #10291E)',
        category: 'Backend',
        proficiency: 'Production Web & REST Framework',
        usageContext: 'Signimus Tech Internship & all 4 core projects',
        tooling: 'Django REST Framework, Serializers, Django ORM',
        notes: 'Designed and shipped scalable Django MVT applications and DRF RESTful APIs with serializer validation and clean business logic.',
        projects: [
          { name: 'Employee Leave Management System', slug: 'employee-leave-management' },
          { name: 'Cake E-Commerce Platform', slug: 'cake-ecommerce' },
          { name: 'Virtual Classroom Application', slug: 'virtual-classroom' },
          { name: 'Beauty Parlour E-Commerce Site', slug: 'beauty-parlour-ecommerce' },
        ],
      },
      {
        id: 'be-fastapi-flask',
        name: 'FastAPI & Flask',
        code: 'BE-02',
        swatch: 'linear-gradient(150deg, #1F6F63, #114039)',
        category: 'Backend',
        proficiency: 'Lightweight & High-Throughput Services',
        usageContext: 'Microservices, ML model APIs & rapid Python backends',
        tooling: 'Pydantic, OpenAPI/Swagger, Async endpoints',
        notes: 'Hands-on capability across Python web frameworks for building fast, typed API endpoints and data-driven microservices.',
        projects: [{ name: 'Employee Leave Management System', slug: 'employee-leave-management' }],
      },
      {
        id: 'be-rest-jwt',
        name: 'REST APIs & JWT Auth',
        code: 'BE-03',
        swatch: 'linear-gradient(150deg, #4A3B5C, #271E33)',
        category: 'Backend',
        proficiency: 'Stateless Security & RBAC',
        usageContext: 'Token auth, role permissions & API bottleneck profiling',
        tooling: 'JWT, RBAC, Postman, API log analysis',
        notes: 'Implemented JWT authentication, role-based access control, input validation, and performance profiling during Signimus Tech internship.',
        projects: [
          { name: 'Employee Leave Management System', slug: 'employee-leave-management' },
          { name: 'Virtual Classroom Application', slug: 'virtual-classroom' },
        ],
      },
      {
        id: 'be-testing',
        name: 'TDD, CI/CD & SAP HANA',
        code: 'BE-04',
        swatch: 'linear-gradient(150deg, #6B5B45, #3F3426)',
        category: 'Concepts',
        proficiency: 'Quality & Enterprise Engineering',
        usageContext: 'Unit/integration tests, CI/CD & SAP ABAP for HANA',
        tooling: 'Agile/Scrum, GitHub workflows, SAP ABAP concepts',
        notes: 'Combines unit & integration testing, CI/CD deployment support, Agile sprints, and SAP ABAP concepts for HANA environments.',
        projects: [{ name: 'Employee Leave Management System', slug: 'employee-leave-management' }],
      },
    ],
  },
  {
    name: 'Databases, Data Science & Tools',
    meta: 'Relational/NoSQL stores, ML/AI & DevOps tooling',
    items: [
      {
        id: 'db-sql-nosql',
        name: 'MySQL, Postgres & MongoDB',
        code: 'DB-01',
        swatch: 'linear-gradient(150deg, #2D4D4A, #162B29)',
        category: 'Databases',
        proficiency: 'Relational & Document Persistence',
        usageContext: 'Django ORM, MySQL commerce, MongoDB HRMS & EdTech',
        tooling: 'MySQL, MongoDB, PostgreSQL, Django ORM',
        notes: 'Selects relational schemas (MySQL/PostgreSQL) for transactional commerce and document stores (MongoDB) for flexible workflows.',
        projects: [
          { name: 'Employee Leave Management System', slug: 'employee-leave-management' },
          { name: 'Cake E-Commerce Platform', slug: 'cake-ecommerce' },
          { name: 'Virtual Classroom Application', slug: 'virtual-classroom' },
          { name: 'Beauty Parlour E-Commerce Site', slug: 'beauty-parlour-ecommerce' },
        ],
      },
      {
        id: 'ds-stack',
        name: 'Pandas, NumPy & EDA',
        code: 'DS-01',
        swatch: 'linear-gradient(150deg, #544675, #2E2447)',
        category: 'Data Science',
        proficiency: 'Data Analysis & Visualization',
        usageContext: 'Evostra Venture Data Science & analytical reporting',
        tooling: 'Pandas, NumPy, Matplotlib, Seaborn, Jupyter, Power BI',
        notes: 'Builds exploratory data analysis notebooks, statistical visualizations, and executive dashboards in Jupyter, Power BI, and Excel (Pivot, VLOOKUP).',
        projects: [{ name: 'Virtual Classroom Application', slug: 'virtual-classroom' }],
      },
      {
        id: 'ml-ai',
        name: 'Scikit-learn & NLP',
        code: 'ML-01',
        swatch: 'linear-gradient(150deg, #7A4A43, #472823)',
        category: 'ML / AI',
        proficiency: 'Supervised, Unsupervised & NLP',
        usageContext: 'Regression, Classification, Clustering, NLTK & spaCy',
        tooling: 'Scikit-learn, NLTK, spaCy, Python ML pipelines',
        notes: 'Applies regression, classification, clustering, and natural language processing (NLTK, spaCy) to extract actionable insights.',
        projects: [{ name: 'Virtual Classroom Application', slug: 'virtual-classroom' }],
      },
      {
        id: 'tools-devops',
        name: 'Git, Docker & Postman',
        code: 'TL-01',
        swatch: 'linear-gradient(150deg, #3D4147, #1E2024)',
        category: 'Tools',
        proficiency: 'Modern Developer Workflow',
        usageContext: 'Branching strategies, API testing & containerized delivery',
        tooling: 'Git, GitHub, Docker, Postman, VS Code, Power BI, Excel',
        notes: 'Daily workflow anchored by Git/GitHub branching and code reviews, Docker packaging, Postman API testing, and VS Code.',
        projects: [
          { name: 'Employee Leave Management System', slug: 'employee-leave-management' },
          { name: 'Cake E-Commerce Platform', slug: 'cake-ecommerce' },
        ],
      },
    ],
  },
];

export const ENGINEERING_STUDIES = [
  {
    cat: 'Backend',
    title: 'JWT Auth & RBAC APIs',
    plateId: 'proj-hrms-api',
    desc: 'Stateless Django REST Framework endpoints enforcing strict role boundaries, input validation, and log profiling.',
  },
  {
    cat: 'Frontend',
    title: 'Modular React.js & Hooks',
    plateId: 'exp-young-decade',
    desc: 'Reusable UI component architecture powered by React Hooks and Context API for clean rendering performance.',
  },
  {
    cat: 'Database',
    title: 'MySQL & MongoDB Schemas',
    plateId: 'proj-cake-schema',
    desc: 'Choosing relational Django ORM models for commerce transactions and MongoDB collections for HRMS & classroom feeds.',
  },
  {
    cat: 'Data & ML',
    title: 'EDA, Scikit-learn & NLP',
    plateId: 'exp-evostra',
    desc: 'Data-driven software solutions combining Pandas, NumPy, Scikit-learn, NLTK/spaCy, Power BI, and SAP ABAP for HANA.',
  },
  {
    cat: 'Backend',
    title: 'Payment & Order Pipelines',
    plateId: 'proj-cake-checkout',
    desc: 'End-to-end cart, checkout, payment gateway handoff, and fulfillment dashboard workflows built in Django.',
  },
  {
    cat: 'Frontend',
    title: 'Tailwind & Responsive UI',
    plateId: 'proj-class-ui',
    desc: 'Cross-browser HTML5, CSS3, and Tailwind layouts verified across desktop and mobile viewports.',
  },
  {
    cat: 'Database',
    title: 'Live Classroom Persistence',
    plateId: 'proj-class-arch',
    desc: 'NoSQL collections backing live learning rooms, nested student comments, and enrolled-user access guards.',
  },
  {
    cat: 'Data & ML',
    title: 'QA, TDD & CI/CD Delivery',
    plateId: 'exp-codealpha',
    desc: 'Unit & integration test suites, defect documentation, Git branching strategies, Docker, and CI/CD deployment.',
  },
];

export const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    num: '01',
    title: 'Requirements & Technical Specs',
    fullStackTime: 'Sprint Discovery',
    dataEngTime: 'Problem Framing',
    desc: 'Collaborating with stakeholders to translate business workflows, user personas, and edge cases into clear technical specifications.',
    deliv: ['Functional scope & user role matrix', 'API endpoint contract & payload specs', 'Agile/Scrum sprint backlog'],
    plateId: 'exp-evostra',
  },
  {
    num: '02',
    title: 'Data Modeling & Persistence',
    fullStackTime: 'Schema Layer',
    dataEngTime: 'EDA & Pipelines',
    desc: 'Designing normalized MySQL/PostgreSQL schemas via Django ORM or flexible MongoDB document collections tailored to query patterns.',
    deliv: ['Relational ERD or MongoDB collection design', 'Indexing & query performance checks', 'Data cleaning & exploratory notebooks'],
    plateId: 'proj-cake-schema',
  },
  {
    num: '03',
    title: 'REST APIs, JWT & RBAC Security',
    fullStackTime: 'Backend Core',
    dataEngTime: 'Service Layer',
    desc: 'Engineering clean Python backends in Django/DRF, Flask, or FastAPI with JWT authentication, role-based access control, and strict validation.',
    deliv: ['Authenticated RESTful endpoints', 'RBAC permission middleware & serializers', 'Postman test collections & API docs'],
    plateId: 'proj-hrms-api',
  },
  {
    num: '04',
    title: 'Modular React & Responsive UI',
    fullStackTime: 'Frontend Build',
    dataEngTime: 'Dashboards',
    desc: 'Building reusable React.js components with Hooks, Context API, Tailwind CSS, and semantic HTML5/CSS3 for smooth cross-browser usability.',
    deliv: ['Reusable component library & state context', 'REST API integration & loading/error states', 'Responsive desktop & mobile layouts'],
    plateId: 'exp-young-decade',
  },
  {
    num: '05',
    title: 'Unit Tests, QA & Log Profiling',
    fullStackTime: 'Quality Gate',
    dataEngTime: 'Model Validation',
    desc: 'Writing unit and integration tests, running cross-browser QA, and inspecting API logs to resolve performance bottlenecks before release.',
    deliv: ['Unit & integration test coverage', 'API latency & system log audits', 'Documented defect resolution'],
    plateId: 'exp-signimus',
  },
  {
    num: '06',
    title: 'Git Reviews, Docker & CI/CD',
    fullStackTime: 'Deployment',
    dataEngTime: 'Production Ops',
    desc: 'Managing source control with disciplined Git/GitHub branching, peer code reviews, Docker packaging, and automated CI/CD deployment.',
    deliv: ['Clean GitHub PR history & documentation', 'Containerized runtime with Docker', 'CI/CD deployment pipeline support'],
    plateId: 'exp-codealpha',
  },
];

export const RESUME_HIGHLIGHTS_STRIP = [
  {
    plateId: 'exp-young-decade',
    title: 'ReactJS & Django Full-Stack Delivery: Modular UIs Backed by JWT-Secured REST APIs',
    alt: 'ReactJS and Django REST architecture diagram',
    href: './practice.html',
  },
  {
    plateId: 'proj-hrms-api',
    title: 'API Security & Stability: DRF Endpoints, RBAC Enforcement, Unit Tests & Log Profiling',
    alt: 'Django REST Framework JWT and RBAC security diagram',
    href: './case-study.html?project=employee-leave-management',
  },
  {
    plateId: 'exp-evostra',
    title: 'Data Science & Enterprise Systems: Python ML/EDA, Power BI & SAP ABAP for HANA',
    alt: 'Data science analytics and SAP HANA software engineering blueprint',
    href: './materials.html',
  },
];

export const ABOUT_ARCHIVE_ITEMS = [
  {
    index: 0,
    short: '1. Resume PDF Dossier',
    caption: 'Praful Sonwane — Full Stack Developer Resume PDF (Python, Django, React.js, Data Science)',
    plateId: 'about-resume',
    alt: 'Editorial summary blueprint of Praful Sonwane resume PDF',
  },
  {
    index: 1,
    short: '2. Evostra Venture (2026)',
    caption: 'Data Scientist Intern at Evostra Venture — data-driven software solutions & SAP ABAP for HANA',
    plateId: 'exp-evostra',
    alt: 'Data science and SAP ABAP for HANA engineering plate',
  },
  {
    index: 2,
    short: '3. Young Decade IT (2025)',
    caption: 'ReactJS Developer Intern at Young Decade IT Solutions — modular React UI, Hooks & Context API',
    plateId: 'exp-young-decade',
    alt: 'ReactJS component architecture and REST integration blueprint',
  },
  {
    index: 3,
    short: '4. Signimus Tech (2025)',
    caption: 'Python Django Developer Intern at Signimus Tech — DRF REST APIs, JWT auth, RBAC & testing',
    plateId: 'exp-signimus',
    alt: 'Python Django REST API and JWT security engineering plate',
  },
  {
    index: 4,
    short: '5. Employee Leave HRMS',
    caption: 'Employee Leave Management System — React.js, Django, MongoDB, REST APIs & JWT',
    plateId: 'proj-hrms-hero',
    alt: 'Employee Leave Management System dashboard diagram',
  },
  {
    index: 5,
    short: '6. Cake E-Commerce',
    caption: 'Cake E-Commerce Platform — Django, MySQL, JavaScript, Payment Gateway & Order Dashboard',
    plateId: 'proj-cake-hero',
    alt: 'Cake E-Commerce platform storefront and checkout blueprint',
  },
  {
    index: 6,
    short: '7. Virtual Classroom',
    caption: 'Virtual Classroom Application — Django, MongoDB, Tailwind CSS, live sessions & RBAC',
    plateId: 'proj-class-hero',
    alt: 'Virtual Classroom live sessions and commenting diagram',
  },
  {
    index: 7,
    short: '8. Beauty Parlour Site',
    caption: 'Beauty Parlour E-Commerce Site — Django, MySQL, product catalog & service booking',
    plateId: 'proj-beauty-hero',
    alt: 'Beauty Parlour e-commerce and booking system wireframe',
  },
  {
    index: 8,
    short: '9. B.Tech CS · SKITM Indore',
    caption: 'B.Tech in Computer Science (Jun 2024, GPA 8.07 / 10.0) — SKITM Indore & CodeAlpha Internship',
    plateId: 'about-edu',
    alt: 'Academic credential plate for B.Tech Computer Science GPA 8.07',
  },
];
