/**
 * Structured, factual portfolio content for Laxmikanta Singh (LAKSH).
 *
 * Truthfulness rules:
 * - CareerConnect details verified directly against public GitHub repository:
 *   https://github.com/laxmikantasingh104-ops/CareerConnect
 * - NearBite is publicly listed on GitHub;
 *   their statuses, technologies, and descriptions are framed honestly without
 *   claiming unverified deployments, live trading, or finished production scope.
 * - No fabricated experience, certifications, awards, metrics, or percentages.
 */

export const LEARNING_MILESTONE = {
  provider: 'CodeWithHarry',
  title: 'Sigma Web Development Series',
  status: 'Completed',
  summary:
    'A structured end-to-end web development series covering HTML, CSS, JavaScript, responsive layouts, backend fundamentals, and practical full-stack building workflows.',
  takeaways: [
    'Semantic markup and responsive layout engineering',
    'Core JavaScript fundamentals and asynchronous flows',
    'Connecting frontend interfaces with backend APIs and databases',
    'Learning steadily by building functional projects',
  ],
};

export const LEARNING_STATES = [
  { id: 'all', label: 'All Technologies' },
  { id: 'learned', label: 'Learned & Practiced' },
  { id: 'building', label: 'Currently Building With' },
  { id: 'exploring', label: 'Exploring / Next to Learn' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    items: [
      {
        name: 'JavaScript',
        state: 'building',
        note: 'Primary language across frontend and Node.js backend projects.',
      },
      {
        name: 'Java',
        state: 'learned',
        note: 'Practiced through core programming and object-oriented coursework.',
      },
      {
        name: 'C',
        state: 'learned',
        note: 'Foundations of memory, control flow, and structured programming.',
      },
      {
        name: 'C++',
        state: 'exploring',
        note: 'Deepening problem-solving fluency and algorithmic thinking.',
      },
    ],
  },
  {
  id: 'frontend',
  index: '02',
  title: 'Frontend Development',
  items: [
    {
      name: 'HTML5',
      state: 'learned',
      note: 'Semantic structure, forms, and accessible document hierarchy.',
    },
    {
      name: 'CSS3',
      state: 'learned',
      note: 'Responsive Grid, Flexbox, design tokens, and modern layout systems.',
    },
    {
      name: 'React.js',
      state: 'building',
      note: 'Reusable component architecture, routing, state, and UI workflows.',
    },
    {
      name: 'Next.js',
      state: 'learned',
      note: 'React framework used in NearBite-JS, working with file-based routing, layouts, and full-stack application development.',
    },
    {
      name: 'JavaScript (ES6+)',
      state: 'building',
      note: 'Modern modules, fetch workflows, DOM interaction, and clean logic.',
    },
  ],
},
  {
    id: 'backend',
    index: '03',
    title: 'Backend Development',
    items: [
      {
        name: 'Node.js',
        state: 'building',
        note: 'Server-side JavaScript runtime powering REST API projects.',
      },
      {
        name: 'Express.js',
        state: 'building',
        note: 'Routing, middleware pipelines, validation, and role-based endpoints.',
      },
    ],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    items: [
      {
        name: 'MongoDB',
        state: 'building',
        note: 'Document modeling and persistence with Mongoose in full-stack builds.',
      },
      {
        name: 'SQL',
        state: 'exploring',
        note: 'Strengthening relational schema design and structured query skills.',
      },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Development Tools',
    items: [
      {
        name: 'Git',
        state: 'learned',
        note: 'Version control workflow, branching, and structured commits.',
      },
      {
        name: 'GitHub',
        state: 'learned',
        note: 'Hosting public project repositories and technical documentation.',
      },
      {
        name: 'VS Code',
        state: 'learned',
        note: 'Primary editor for debugging, formatting, and daily development.',
      },
      {
        name: 'npm',
        state: 'learned',
        note: 'Package management, scripts, auditing, and build tooling.',
      },
    ],
  },
];

export const PROJECTS = [
  {
    slug: 'careerconnect',
    index: '01',
    name: 'CareerConnect',
    theme: 'career',
    category: 'Full-Stack Web Application · Job Portal',
    status: 'Functional Full-Stack Build',
    statusTone: 'forest',
    repoPublic: true,
    githubUrl: 'https://github.com/laxmikantasingh104-ops/CareerConnect',
    liveUrl: null,
    summary:
      'A full-stack job portal connecting job seekers and employers through dedicated workflows, JWT-based authentication, resume uploads, and application status tracking.',
    problem:
      'Job seekers need a clear, structured place to discover openings, submit applications, and track where each application stands. Employers need a straightforward workflow to publish listings, review applicant materials, and communicate status updates.',
    intendedUsers: [
      'Job seekers browsing openings, submitting cover letters and resumes, and tracking application progress.',
      'Employers creating job listings, managing active postings, reviewing applicants, and updating statuses.',
    ],
    solution:
      'Built a separated frontend and backend architecture combining React and Vite with a Node.js, Express.js, and MongoDB API. Protected endpoints enforce authentication and role-based access so candidates and employers each see only their authorized workflows.',
    features: [
      'Public job listings and individual job detail views',
      'Candidate and employer registration and login using JWT authentication',
      'Candidate application workflow with cover letter and resume upload (Multer)',
      'Candidate dashboard displaying submitted applications and status updates',
      'Employer dashboard for creating and deleting owned job listings',
      'Applicant review with cover letter inspection and resume download route',
      'Application status lifecycle: Pending, Shortlisted, and Rejected',
      'Baseline backend security middleware including Helmet, CORS, and express-rate-limit',
    ],
    verifiedEndpoints: [
      { method: 'GET', path: '/api/jobs', purpose: 'Retrieve public job listings' },
      { method: 'GET', path: '/api/jobs/:id', purpose: 'Retrieve a specific job listing' },
      { method: 'GET', path: '/api/jobs/my', purpose: 'Retrieve logged-in employer jobs' },
      { method: 'POST', path: '/api/jobs', purpose: 'Create a new job listing' },
      { method: 'DELETE', path: '/api/jobs/:id', purpose: 'Delete an employer-owned job' },
      { method: 'POST', path: '/api/applications/:jobId', purpose: 'Submit candidate application' },
      { method: 'GET', path: '/api/applications/my', purpose: 'Retrieve candidate applications' },
      { method: 'GET', path: '/api/applications/employer', purpose: 'View applicants for owned jobs' },
      { method: 'PATCH', path: '/api/applications/:id/status', purpose: 'Update application status' },
      { method: 'GET', path: '/api/applications/:id/resume', purpose: 'Download applicant resume' },
    ],
    technologies: [
      'React',
      'Vite',
      'React Router',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Helmet',
      'CORS',
      'express-rate-limit',
      'Multer',
      'Lucide React',
    ],
    contribution:
      'Designed and built the complete client-server structure as a student full-stack project: frontend pages and dashboards, REST API routes, MongoDB data models, authentication and role guards, file upload handling, and accompanying README and architecture documentation.',
    illustrationCaption:
      'Abstract workflow schematic depicting CareerConnect’s dual-role architecture (not a live application screenshot).',
    verificationNote:
      'Features, endpoints, and stack verified directly against the public GitHub repository README and structure. Not currently deployed to a public live URL.',
  },
  {
    slug: 'nearbite',
    index: '02',
    name: 'NearBite',
    theme: 'nearbite',
    category: 'Full-Stack Web Application · Local Food Discovery',
    status: 'Completed V1 · Deployment Pending',
    statusTone: 'forest',
    repoPublic: true,
    githubUrl: 'https://github.com/laxmikantasingh104-ops/NearBite-JS',
    liveUrl: null,
    summary:
       'A full-stack local food discovery platform helping users explore restaurants and food businesses through location-aware discovery, search, filtering, and dedicated business workflows.',
    problem:
      'Finding relevant nearby restaurants and smaller local food businesses can feel cluttered when users simply want a clean, fast way to search options and narrow choices by category.',
    intendedUsers: [
      'Local diners looking to discover nearby food spots and explore available options.',
      'Local food businesses aiming to be easier to browse inside a structured directory.',
    ],
    solution:
      'Structured around a discovery-first web interface backed by APIs and database storage to serve restaurant listings, keyword search, and category-based filtering.',
    features: [
      'Restaurant and local food business listing views',
      'Search functionality for locating relevant options',
      'Category filtering to narrow browsing results',
      'Backend API and database integration (under ongoing refinement)',
    ],
    technologies: [
      'Next.js 15',
      'React 19',
      'JavaScript',
      'Tailwind CSS 4',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
    ],
    contribution:
      'Designed and developed NearBite-JS across frontend and backend, implementing application workflows, API integration, database models, and security features.',
    illustrationCaption:
      'Abstract discovery layout diagram illustrating NearBite’s search and category flow (not a live application screenshot).',
   verificationNote:
       'Source code publicly available on GitHub. V1 development completed; production deployment pending.',
  },
];

export const SDLC_STEPS = [
  {
    number: '01',
    title: 'Understand the Problem',
    detail: 'Clarify who faces the problem, what friction exists, and what a useful outcome actually looks like before writing code.',
  },
  {
    number: '02',
    title: 'Research & Plan',
    detail: 'Break requirements into realistic modules, study unfamiliar technologies, and avoid unnecessary complexity.',
  },
  {
    number: '03',
    title: 'Design User Experience',
    detail: 'Sketch flows, information hierarchy, and responsive states so the interface feels calm, intuitive, and accessible.',
  },
  {
    number: '04',
    title: 'Build the Frontend',
    detail: 'Compose semantic HTML, reusable React components, and predictable styling backed by consistent design tokens.',
  },
  {
    number: '05',
    title: 'Develop Backend Logic',
    detail: 'Structure routes, controllers, middleware, and clear API contracts that separate responsibilities cleanly.',
  },
  {
    number: '06',
    title: 'Integrate Data & APIs',
    detail: 'Model schemas deliberately, handle loading and failure states gracefully, and validate data across boundaries.',
  },
  {
    number: '07',
    title: 'Test & Improve',
    detail: 'Verify edge cases, inspect console and layout issues across devices, and refine code based on what breaks.',
  },
  {
    number: '08',
    title: 'Consider Security',
    detail: 'Apply least-privilege checks, protect environment variables, validate inputs, configure headers, and audit packages.',
  },
  {
    number: '09',
    title: 'Deploy & Maintain',
    detail: 'Optimize production builds, document setup steps clearly, verify live behavior, and keep improving over time.',
  },
];

export const ENGINEERING_PILLARS = [
  {
    label: 'Maintainable Code',
    text: 'Readable naming, small focused modules, and consistent structure that future-me can actually understand.',
  },
  {
    label: 'Reusable Components',
    text: 'Composing interfaces from clean, single-purpose pieces instead of duplicating logic across views.',
  },
  {
    label: 'API Design',
    text: 'Predictable HTTP methods, meaningful status codes, and clear separation between client and server concerns.',
  },
  {
    label: 'Database Structure',
    text: 'Thinking through relationships, required fields, and query patterns before data grows messy.',
  },
  {
    label: 'Security Mindset',
    text: 'Treating authentication, input handling, CORS, headers, and secret hygiene as core requirements.',
  },
  {
    label: 'Performance & UX',
    text: 'Lightweight bundles, responsive layouts, accessible contrast, and smooth states on average mobile connections.',
  },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'Security by Design',
    summary:
      'Security is not a patch added right before launch. From environment hygiene and safe link handling to strict headers and least-privilege access, I aim to think defensively from the first file.',
  },
  {
    number: '02',
    title: 'User-Centred Development',
    summary:
      'Technology only succeeds when real people can navigate it effortlessly. Clear hierarchy, honest states, accessibility, and responsive ergonomics guide every layout decision.',
  },
  {
    number: '03',
    title: 'Clean & Maintainable Code',
    summary:
      'I prefer explicit, readable code over clever shortcuts. Modular components, sensible folder boundaries, and accurate documentation make software easier to debug and extend.',
  },
  {
    number: '04',
    title: 'Performance Optimization',
    summary:
      'Fast experiences respect users’ time and bandwidth. Avoiding unnecessary dependencies, optimizing assets, and verifying real production builds keep interfaces lean.',
  },
  {
    number: '05',
    title: 'Scalable Architecture',
    summary:
      'Even in student-scale projects, separating UI, business logic, configuration, and data access builds habits that translate naturally to larger engineering systems.',
  },
  {
    number: '06',
    title: 'Continuous Learning',
    summary:
      'Every project exposes gaps in my understanding — and that is the best part. Shipping, reading documentation, questioning assumptions, and iterating steadily drive long-term growth.',
  },
];

export const INTERESTS = [
  'Full-Stack Development',
  'Software Engineering',
  'Artificial Intelligence',
  'Workflow Automation',
  'Financial Technology',
  'Application Security',
  'Software Architecture',
  'Building Useful Digital Products',
];

export const FUTURE_GOALS = [
  'Become a professional software engineer with strong core fundamentals.',
  'Design and build scalable, maintainable, and security-conscious applications.',
  'Deepen hands-on expertise across modern full-stack engineering workflows.',
  'Explore practical AI-powered applications and intelligent automation tools.',
  'Earn opportunities to work with global technology companies and high-craft teams.',
  'Collaborate closely with experienced engineers, designers, and builders.',
  'Eventually build and ship independent software products that solve real problems.',
];
