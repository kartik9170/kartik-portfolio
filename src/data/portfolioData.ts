export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  website: string;
  websiteLabel: string;
  position: string;
  duration?: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  url: string;
  displayUrl: string;
  category: string;
  image: string;
  imageAlt: string;
  description: string;
  detailedOverview: string;
  highlights: string[];
  stack: string[];
  note?: string;
  accentFrom: string;
  accentTo: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'layout' | 'server' | 'database' | 'code' | 'wrench';
  skills: {
    name: string;
    detail: string;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'layers'
    | 'globe'
    | 'briefcase'
    | 'layoutDashboard'
    | 'shieldCheck'
    | 'webhook'
    | 'database'
    | 'cloud'
    | 'puzzle'
    | 'sparkles';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'compass' | 'map' | 'code2' | 'rocket' | 'trendingUp';
}

export const PERSONAL = {
  name: 'Kartik Ghuge',
  firstName: 'Kartik',
  lastName: 'Ghuge',
  monogram: 'KG',
  location: 'Sambhajinagar, Maharashtra, India',
  phone: '+91-8975208988',
  phoneHref: 'tel:+918975208988',
  email: 'kartikghuge24@gmail.com',
  emailHref: 'mailto:kartikghuge24@gmail.com',
  github: 'https://github.com/kartik9170',
  githubLabel: 'github.com/kartik9170',
  whatsapp: 'https://wa.me/918975208988',
  resumePdf: '/Kartik_Ghuge_Resume.pdf',
  resumeHtml: '/Kartik_Ghuge_Resume.html',
  identity: 'Full-Stack Developer | Web Developer | Product Builder',
  availability: 'Available for Freelance Projects & Opportunities',
  heroHeading: 'Building Digital Products That Solve Real Business Problems.',
  heroSubheading:
    "I'm Kartik Ghuge, a Full-Stack Developer and Entrepreneur passionate about building scalable web applications, automation systems, and business-focused digital products.",
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_QUALITIES = [
  {
    title: 'Full-Stack Development',
    description: 'End-to-end engineering across responsive interfaces, APIs, and databases.',
  },
  {
    title: 'Business Understanding',
    description: 'Aligning every feature and technical decision with practical business goals.',
  },
  {
    title: 'Problem Solving',
    description: 'Breaking down real-world operational challenges into clean software workflows.',
  },
  {
    title: 'Client Communication',
    description: 'Clear discussions, active listening, and transparent expectations with stakeholders.',
  },
  {
    title: 'Project Management',
    description: 'Owning planning, execution, testing, deployment, and follow-through independently.',
  },
  {
    title: 'Product Development',
    description: 'Thinking beyond isolated screens to build cohesive, usable digital products.',
  },
  {
    title: 'Continuous Learning',
    description: 'Staying sharp with modern tooling, AI-assisted workflows, and architecture patterns.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'charter-fleet-marine',
    index: '01',
    company: 'Charter Fleet Marine',
    website: 'https://charterfleetmarine.com.au/',
    websiteLabel: 'charterfleetmarine.com.au',
    position: 'Full-Stack Web Developer / Developer',
    duration: '8 Months',
    summary:
      'Worked on real-world web development projects and contributed to building and maintaining business-focused digital solutions.',
    responsibilities: [
      'Developed and maintained web application features.',
      'Worked with modern frontend and backend technologies.',
      'Translated business requirements into technical solutions.',
      'Worked on application functionality and performance improvements.',
      'Managed development workflows and technical implementation.',
      'Collaborated on project requirements and delivery.',
      'Worked with deployment and application maintenance.',
    ],
    tags: ['Full-Stack Web Dev', 'Frontend & Backend', 'Deployment & Maintenance', 'International Client'],
  },
  {
    id: 'aidamsole',
    index: '02',
    company: 'Aidamsole',
    website: 'https://www.aidamsole.com/',
    websiteLabel: 'aidamsole.com',
    position: 'Client Handling & Technical Coordination',
    summary:
      'Worked directly with individual clients, understanding their requirements and helping translate their business needs into practical digital solutions.',
    responsibilities: [
      'Handled one-on-one client interactions.',
      'Understood client requirements and expectations.',
      'Communicated project ideas and technical solutions.',
      'Coordinated project discussions and requirements.',
      'Maintained professional client relationships.',
      'Helped clients understand technical possibilities and solutions.',
    ],
    tags: ['One-on-One Client Handling', 'Requirement Gathering', 'Technical Coordination', 'Business Communication'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dexcentral',
    index: '01',
    name: 'DexCentral',
    tagline: 'Authenticated Web Portal & Access Management Platform',
    url: 'https://dexcentral.net/login',
    displayUrl: 'dexcentral.net/login',
    category: 'Web Application',
    image: '/images/dexcentral.png',
    imageAlt: 'DexCentral web platform portal login screen preview',
    description:
      'A web-based platform featuring role-based portal authentication, user login workflows, backend integration, and database-driven application functionality.',
    detailedOverview:
      'DexCentral is a web-based operational platform centered on structured login and user access management. It provides dedicated portal entry points connecting users to authenticated application views backed by database-driven workflows.',
    highlights: [
      'Login and authentication functionality',
      'User access management across portal views',
      'Clean application interface',
      'Backend integration & API workflows',
      'Database-driven functionality',
    ],
    stack: ['React.js', 'Node.js', 'REST APIs', 'Authentication', 'Database Integration'],
    note: 'Built for multi-account portal access; no private credentials or confidential records are displayed.',
    accentFrom: '#3b82f6',
    accentTo: '#22d3ee',
  },
  {
    id: 'care-foundation-trust',
    index: '02',
    name: 'Care Foundation Trust',
    tagline: 'Non-Profit Organizational Website & Digital Presence',
    url: 'https://www.carefoundationtrust.org/',
    displayUrl: 'carefoundationtrust.org',
    category: 'Organization Website',
    image: '/images/carefoundationtrust.png',
    imageAlt: 'Care Foundation Trust website preview',
    description:
      'A professional website built for a registered non-profit organization, focusing on clearly presenting its services, information, and digital presence.',
    detailedOverview:
      'Designed to establish a trustworthy digital presence for Care Foundation Trust — making organizational information, healthcare and education initiatives, and community outreach easy for visitors and supporters to explore across devices.',
    highlights: [
      'Clear presentation of organizational services and mission',
      'Structured information architecture for visitors',
      'Responsive experience across desktop and mobile',
      'Accessible digital presence for outreach and support',
    ],
    stack: ['Web Development', 'Responsive Design', 'Frontend Architecture', 'Deployment'],
    accentFrom: '#10b981',
    accentTo: '#38bdf8',
  },
  {
    id: '247-cut-bend',
    index: '03',
    name: '247 Cut Bend',
    tagline: 'Industrial Metal Fabrication Business Website',
    url: 'https://247cutbend.in/',
    displayUrl: '247cutbend.in',
    category: 'Business Website',
    image: '/images/247cutbend.jpg',
    imageAlt: '247 Cut Bend representative preview visual',
    description:
      'A business website designed to establish a strong online presence for a laser cutting and CNC bending platform, giving visitors accessible business information.',
    detailedOverview:
      'Built to represent 247 Cut Bend online with a straightforward, business-ready interface so industrial visitors and prospective customers can quickly understand services and company details.',
    highlights: [
      'Strong online presence for industrial B2B audience',
      'Clear, accessible service and business information',
      'Mobile-friendly, responsive layout',
      'Production deployment and live availability',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'Deployment'],
    note: 'Representative visual preview; visit the live website link to view the deployed site.',
    accentFrom: '#f59e0b',
    accentTo: '#ef4444',
  },
  {
    id: 'kas-home-elevators',
    index: '04',
    name: 'KAS Home Elevators',
    tagline: 'Residential & Commercial Elevator Business Website',
    url: 'https://kashomeelevators.com/',
    displayUrl: 'kashomeelevators.com',
    category: 'Business Website',
    image: '/images/kashomeelevators.png',
    imageAlt: 'KAS Home Elevators website preview',
    description:
      'A business-focused website showcasing home elevator solutions, services, and company information with clean navigation across devices.',
    detailedOverview:
      'Showcases KAS Home Elevators’ residential and commercial vertical mobility solutions in a clear, modern presentation built to help prospective clients explore offerings and company details effortlessly.',
    highlights: [
      'Dedicated showcase for home elevator solutions',
      'Service and company information organized clearly',
      'Responsive business presentation across screens',
      'Deployed for real-world customer discovery',
    ],
    stack: ['Web Development', 'UI Implementation', 'Responsive Design', 'Hosting'],
    accentFrom: '#8b5cf6',
    accentTo: '#3b82f6',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces, responsiveness, and interaction quality',
    icon: 'layout',
    skills: [
      { name: 'HTML5', detail: 'Semantic, accessible markup' },
      { name: 'CSS3', detail: 'Modern layouts & responsive styling' },
      { name: 'JavaScript', detail: 'ES6+, async flows & DOM logic' },
      { name: 'React.js', detail: 'Component-driven web applications' },
      { name: 'Next.js', detail: 'Production React framework' },
      { name: 'Responsive Web Design', detail: 'Desktop, tablet & mobile precision' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, auth flows, and server-side integration',
    icon: 'server',
    skills: [
      { name: 'Node.js', detail: 'Scalable JavaScript runtime' },
      { name: 'Express.js', detail: 'Structured server & middleware' },
      { name: 'REST APIs', detail: 'Clean, maintainable endpoint design' },
      { name: 'Authentication', detail: 'Secure login & user access control' },
      { name: 'Backend Integration', detail: 'Connecting UIs, services & databases' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Data modeling, storage, and persistence',
    icon: 'database',
    skills: [
      { name: 'MongoDB', detail: 'Document schemas & flexible data models' },
      { name: 'MySQL', detail: 'Relational tables & SQL queries' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for web products and automation',
    icon: 'code',
    skills: [
      { name: 'JavaScript', detail: 'Full-stack product engineering' },
      { name: 'Python', detail: 'Scripting, backend & automation workflows' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Development',
    subtitle: 'Delivery workflows, hosting, and optimization',
    icon: 'wrench',
    skills: [
      { name: 'Git', detail: 'Version control & branching workflows' },
      { name: 'GitHub', detail: 'Repositories, collaboration & automation' },
      { name: 'VS Code', detail: 'Primary engineering environment' },
      { name: 'Cursor', detail: 'AI-assisted development workflow' },
      { name: 'VPS Deployment', detail: 'Server configuration & live hosting' },
      { name: 'CI/CD', detail: 'Streamlined build & release pipelines' },
      { name: 'Performance Optimization', detail: 'Fast loading & smooth UX' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack-apps',
    title: 'Full-Stack Web Applications',
    description: 'Complete frontend and backend applications engineered for real-world usage and reliability.',
    icon: 'layers',
  },
  {
    id: 'business-websites',
    title: 'Business Websites',
    description: 'Modern, responsive websites crafted to strengthen brand credibility and online presence.',
    icon: 'globe',
  },
  {
    id: 'crm-systems',
    title: 'CRM & Management Systems',
    description: 'Structured internal platforms that organize records, teams, workflows, and daily operations.',
    icon: 'briefcase',
  },
  {
    id: 'admin-dashboards',
    title: 'Admin Dashboards',
    description: 'Clear operational panels for tracking status, managing data, and overseeing activity.',
    icon: 'layoutDashboard',
  },
  {
    id: 'auth-systems',
    title: 'Authentication Systems',
    description: 'Protected login flows, session handling, and role-aware access control for web platforms.',
    icon: 'shieldCheck',
  },
  {
    id: 'rest-apis',
    title: 'REST API Development',
    description: 'Predictable, well-structured backend endpoints ready for web clients and integrations.',
    icon: 'webhook',
  },
  {
    id: 'database-design',
    title: 'Database Design & Integration',
    description: 'Clean MongoDB and MySQL schemas wired smoothly into your application logic.',
    icon: 'database',
  },
  {
    id: 'deployment',
    title: 'Website Deployment & Maintenance',
    description: 'Production VPS setup, hosting workflows, CI/CD pipelines, and ongoing upkeep.',
    icon: 'cloud',
  },
  {
    id: 'custom-solutions',
    title: 'Custom Business Solutions',
    description: 'Tailored digital tools shaped around how your business actually operates day to day.',
    icon: 'puzzle',
  },
  {
    id: 'automation-ai',
    title: 'Automation & AI-Driven Applications',
    description: 'Workflow automation and modern AI-assisted features that save time and manual effort.',
    icon: 'sparkles',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: "Understand the client's business, goals, and requirements.",
    icon: 'compass',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Define architecture, features, technology, and development strategy.',
    icon: 'map',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build responsive frontend interfaces and powerful backend systems.',
    icon: 'code2',
  },
  {
    number: '04',
    title: 'Deploy',
    description: 'Configure hosting, VPS, databases, and deployment workflows.',
    icon: 'rocket',
  },
  {
    number: '05',
    title: 'Improve',
    description: 'Maintain, optimize, and continuously improve the product.',
    icon: 'trendingUp',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Science (BCS)',
    institution: 'Mysore University',
    status: 'Second Year',
    type: 'Undergraduate Degree',
  },
  {
    degree: 'Higher Secondary Certificate (12th — HSC Board)',
    institution: 'Maharashtra State Board',
    status: 'Completed',
    type: 'Secondary Education',
  },
];

export const COMMUNICATION_PILLARS = [
  {
    title: 'English Communication',
    description: 'Clear written and spoken collaboration with local and international stakeholders.',
  },
  {
    title: 'One-on-One Client Handling',
    description: 'Comfortable leading direct discovery calls, updates, and feedback conversations.',
  },
  {
    title: 'Requirement Gathering',
    description: 'Asking the right questions early to turn broad ideas into actionable scope.',
  },
  {
    title: 'Business Communication',
    description: 'Discussing outcomes, priorities, and trade-offs without unnecessary jargon.',
  },
  {
    title: 'Problem Solving',
    description: 'Working through edge cases calmly and proposing practical next steps.',
  },
  {
    title: 'Technical Discussions',
    description: 'Explaining architecture, limitations, and technical options clearly.',
  },
  {
    title: 'Project Coordination',
    description: 'Keeping discussions, tasks, and delivery expectations aligned from start to launch.',
  },
];

