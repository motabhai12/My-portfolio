export type ProjectCategory = 'ALL' | 'AI & SAAS' | 'E-COMMERCE' | 'BRAND & AGENCY' | 'PORTALS & APPS';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  year: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  accent: string;
  textColor: string;
  badgeText: string;
  featured?: boolean;
  mockupTag: string;
  stats: string;
}

export const PROFILE = {
  name: 'Anand Singh',
  handle: 'Inscrutable21',
  role: 'Full-Stack Developer & Digital Marketer',
  tagline: "I don't do boring. I build fast, bold, interactive web magic that ships.",
  email: 'anandsingh212004@gmail.com',
  githubUrl: 'https://github.com/Inscrutable21',
  personalInstagramUrl: 'https://www.instagram.com/anan.d.jpeg/',
  instagramUrl: 'https://www.instagram.com/liverofresh.gkp/',
  oldPortfolioUrl: 'https://my-portfolio-ten-lyart-52.vercel.app',
  publicRepos: '53+',
  liveSites: '20+',
  location: 'India · Remote Worldwide',
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'vyaparpe',
    title: 'VyaparPe',
    subtitle: 'AI E-Commerce & 10-Min Quick Commerce',
    description:
      'A bold quick-commerce & AI-powered retail storefront showcase designed for hyper-local 10-minute delivery, smart discovery, and frictionless checkout.',
    category: 'AI & SAAS',
    year: '2026',
    tech: ['HTML/CSS', 'JavaScript', 'AI Retail UX', 'Vercel'],
    liveUrl: 'https://vypaar-eight.vercel.app',
    githubUrl: 'https://github.com/Inscrutable21/VypaarPE_Portfolio',
    accent: '#e4572c',
    textColor: '#faf4df',
    badgeText: 'FLAGSHIP',
    featured: true,
    mockupTag: 'QUICK COMMERCE · AI',
    stats: '10-min delivery UX',
  },
  {
    id: 'bluepeak',
    title: 'BluePeakAI',
    subtitle: 'AI Automation, Chatbots & Growth Platform',
    description:
      'Modern web platform for an AI growth company building business websites, AI automation workflows, WhatsApp systems, chatbots, and social media journeys.',
    category: 'AI & SAAS',
    year: '2026',
    tech: ['Next.js / React', 'AI Automation', 'Chatbots', 'Vercel'],
    liveUrl: 'https://blueepeak.vercel.app/',
    githubUrl: 'https://github.com/Inscrutable21',
    accent: '#b3f426',
    textColor: '#03200c',
    badgeText: 'AI & GROWTH',
    featured: true,
    mockupTag: 'IDEAS THAT AUTOMATE',
    stats: 'AI & WhatsApp Systems',
  },
  {
    id: 'mudita-hr',
    title: 'Mudita HR Solutions',
    subtitle: 'Recruitment, Placement & HR Consulting',
    description:
      'Complete corporate consulting platform specializing in Recruitment, Placement, Training, Induction, and HR Services across Mumbai and Chhattisgarh.',
    category: 'BRAND & AGENCY',
    year: '2026',
    tech: ['React / JS', 'Responsive UI', 'HR Workflows', 'Vercel'],
    liveUrl: 'https://mudita-one.vercel.app/',
    githubUrl: 'https://github.com/Inscrutable21/mudita-hr-',
    accent: '#ff324d',
    textColor: '#faf4df',
    badgeText: 'CLIENT LIVE',
    featured: true,
    mockupTag: 'EST. 2018 · HR SERVICES',
    stats: 'Recruitment & Training',
  },
  {
    id: 'sunwaves',
    title: 'Sunwaves Pharma',
    subtitle: 'Corporate Brand & Product Platform',
    description:
      'Production pharmaceutical brand website featuring clean product architecture, mobile-first performance, and a trustworthy modern visual identity.',
    category: 'BRAND & AGENCY',
    year: '2026',
    tech: ['Modern CSS', 'Responsive UI', 'Production Domain', 'SEO'],
    liveUrl: 'https://www.sunwavespharma.com/',
    githubUrl: 'https://github.com/Inscrutable21/sunwaves',
    accent: '#204c39',
    textColor: '#faf4df',
    badgeText: 'LIVE CLIENT',
    featured: true,
    mockupTag: 'CUSTOM DOMAIN',
    stats: 'sunwavespharma.com',
  },
  {
    id: 'sarkari-hith',
    title: 'SarkariHith',
    subtitle: 'Government Jobs & Notifications Portal',
    description:
      'Fast, structured portal for discovering government job notifications, admit cards, and exam results with clean filtering and instant navigation.',
    category: 'PORTALS & APPS',
    year: '2026',
    tech: ['JavaScript', 'Data Feeds', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://sarkari-result-wheat.vercel.app',
    githubUrl: 'https://github.com/Inscrutable21/Sarkari_Result',
    accent: '#fbda26',
    textColor: '#03200c',
    badgeText: 'PORTAL',
    featured: true,
    mockupTag: 'JOBS & UPDATES',
    stats: 'SarkariHith Portal',
  },
  {
    id: 'liverofresh-social',
    title: 'Livero Fresh',
    subtitle: 'Social Media Marketing & Brand Growth',
    description:
      'Hands-on social media marketing, content strategy, reels, and audience growth for @liverofresh.gkp — turning local brand presence into daily engagement.',
    category: 'BRAND & AGENCY',
    year: '2026',
    tech: ['Instagram Growth', 'Content Strategy', 'Reels & Ads', 'Branding'],
    liveUrl: 'https://www.instagram.com/liverofresh.gkp/',
    githubUrl: 'https://github.com/Inscrutable21/Livero_fresh',
    accent: '#fbda26',
    textColor: '#03200c',
    badgeText: 'MARKETING',
    featured: true,
    mockupTag: '@LIVEROFRESH.GKP',
    stats: 'Social Media Growth',
  },
  {
    id: 'agencypro',
    title: 'AgencyPro',
    subtitle: 'Digital Marketing & Web Design Agency',
    description:
      'TypeScript-powered agency site combining sharp conversion sections, service showcases, and polished component architecture.',
    category: 'BRAND & AGENCY',
    year: '2025',
    tech: ['TypeScript', 'React/Next', 'Tailwind', 'Vercel'],
    liveUrl: 'https://marketing-agency-eta.vercel.app',
    githubUrl: 'https://github.com/Inscrutable21/marketing-agency',
    accent: '#03200c',
    textColor: '#faf4df',
    badgeText: 'TYPESCRIPT',
    featured: true,
    mockupTag: 'GROWTH AGENCY',
    stats: 'Type-safe UI',
  },
  {
    id: 'ecomm',
    title: 'My E-Commerce',
    subtitle: 'Modern Shopping & Storefront UX',
    description:
      'Full-featured shopping experience with snappy product grids, interactive cart flows, and clean checkout-ready layout.',
    category: 'E-COMMERCE',
    year: '2025',
    tech: ['JavaScript', 'Cart State', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://ecomm-two-kappa.vercel.app',
    githubUrl: 'https://github.com/Inscrutable21/Ecomm',
    accent: '#482825',
    textColor: '#faf4df',
    badgeText: 'STORE',
    mockupTag: 'SHOP EXPERIENCE',
    stats: 'Smooth checkout UX',
  },
  {
    id: 'adbhut-construction',
    title: 'Adbhut Construction',
    subtitle: 'Architecture & Contracting Showcase',
    description:
      'Strong, editorial corporate showcase for construction and engineering services with bold visual hierarchy and instant contact CTAs.',
    category: 'BRAND & AGENCY',
    year: '2026',
    tech: ['HTML5', 'CSS3', 'Responsive', 'Vercel'],
    liveUrl: 'https://construction-site-two-omega.vercel.app',
    githubUrl: 'https://github.com/Inscrutable21/construction-site',
    accent: '#1cb262',
    textColor: '#03200c',
    badgeText: 'CLIENT WORK',
    mockupTag: 'ARCHITECTURE',
    stats: 'Live Showcase',
  },
  {
    id: 'anime-book',
    title: 'Anime-Book',
    subtitle: 'Anime Discovery & Interactive Catalog',
    description:
      'TypeScript web app for browsing, searching, and exploring anime series with snappy visual cards and modern dark-friendly UI.',
    category: 'PORTALS & APPS',
    year: '2024',
    tech: ['TypeScript', 'API Integration', 'Vercel'],
    liveUrl: 'https://anime-series.vercel.app/',
    githubUrl: 'https://github.com/Inscrutable21/Anime',
    accent: '#e4572c',
    textColor: '#faf4df',
    badgeText: 'APP',
    mockupTag: 'MEDIA CATALOG',
    stats: 'Interactive browse',
  },
];

export const MORE_REPOS = [
  {
    name: 'vyaparpe (Backend)',
    lang: 'Java',
    desc: 'Core Java backend architecture powering quick-commerce workflows.',
    url: 'https://github.com/Inscrutable21/vyaparpe',
    live: '',
  },
  {
    name: 'Custom HTTP Protocol',
    lang: 'Java',
    desc: 'Low-level HTTP protocol implementation built from scratch in Java.',
    url: 'https://github.com/Inscrutable21/Custom_http_protocol',
    live: '',
  },
  {
    name: 'Job Portal API',
    lang: 'Java',
    desc: 'Backend service for job postings, candidate tracking, and matching.',
    url: 'https://github.com/Inscrutable21/job-portal',
    live: '',
  },
  {
    name: 'Mudita HR Solution',
    lang: 'Java / JS',
    desc: 'End-to-end HR operations platform with frontend & backend services.',
    url: 'https://github.com/Inscrutable21/mudita_hr_solution',
    live: '',
  },
  {
    name: 'Livero Fresh',
    lang: 'Dart / Flutter',
    desc: 'Mobile app codebase for fresh commerce delivery experiences.',
    url: 'https://github.com/Inscrutable21/Livero_fresh',
    live: '',
  },
  {
    name: 'Tax Invoice Generator',
    lang: 'HTML / JS',
    desc: 'Clean GST/tax invoice utility built for TheNutriDry.',
    url: 'https://github.com/Inscrutable21/invoice',
    live: 'https://invoice-xi-plum.vercel.app',
  },
  {
    name: 'Email Sender',
    lang: 'TypeScript',
    desc: 'Automated email dispatch tool deployed cleanly on Vercel.',
    url: 'https://github.com/Inscrutable21/email-sender',
    live: 'https://email-sender-eight-khaki.vercel.app',
  },
  {
    name: 'News Pulse',
    lang: 'JavaScript',
    desc: 'Live news aggregation interface with crisp editorial layout.',
    url: 'https://github.com/Inscrutable21/News',
    live: 'https://news-roan-psi.vercel.app',
  },
];

export interface ServiceItem {
  num: string;
  title: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  stickerKey: 'laptop' | 'browser' | 'peace' | 'mascot';
  accent: string;
}

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'FULL-STACK WEB APPS',
    timeline: 'Delivery 2–4 weeks',
    summary:
      'From database architecture to blazing-fast frontends, I engineer scalable apps with Java, Node.js, React, Next.js, and TypeScript.',
    deliverables: ['REST APIs & backend logic', 'Modern React / Next.js UI', 'Auth & state architecture', 'Cloud & Vercel deployment'],
    stickerKey: 'laptop',
    accent: '#e4572c',
  },
  {
    num: '02',
    title: 'AI & SAAS PRODUCTS',
    timeline: 'Delivery 2–3 weeks',
    summary:
      'Smart, practical AI tools — website generators, automated workflows, analytics dashboards, and quick-commerce platforms built to ship.',
    deliverables: ['AI prompt/agent pipelines', 'Interactive dashboards', 'Data & analytics views', 'Rapid MVP iteration'],
    stickerKey: 'browser',
    accent: '#b3f426',
  },
  {
    num: '03',
    title: 'BRAND & CREATIVE SITES',
    timeline: 'Delivery 1–2 weeks',
    summary:
      'Bold marketing sites, startup showcases, and e-commerce storefronts that refuse to look like every generic template on the internet.',
    deliverables: ['Editorial art direction', 'Responsive mobile-first UX', 'SEO & fast Core Web Vitals', 'Conversion-focused layouts'],
    stickerKey: 'peace',
    accent: '#fbda26',
  },
  {
    num: '04',
    title: 'SOCIAL MEDIA MARKETING',
    timeline: 'Ongoing Growth',
    summary:
      'Strategic Instagram content, reels, brand storytelling, and performance campaigns — actively growing brands like @liverofresh.gkp alongside high-converting web experiences.',
    deliverables: ['Instagram & Reels strategy', 'Brand positioning & hooks', 'Campaigns & ad creatives', 'Motion & UI engineering'],
    stickerKey: 'mascot',
    accent: '#ff324d',
  },
];

export const FAQS = [
  {
    q: 'What technologies do you build with?',
    a: 'My everyday stack spans TypeScript, JavaScript, React, Next.js, Tailwind CSS, GSAP, Lenis, HTML/CSS on the frontend, plus Java, Node.js, Dart/Flutter, REST APIs, and custom HTTP/networking tools on the backend. I ship most web products directly to Vercel.',
  },
  {
    q: 'Are all the featured projects really live?',
    a: 'Yes! Every single card in the Featured Projects section links directly to a verified live Vercel or custom-domain deployment alongside its public GitHub repository under github.com/Inscrutable21.',
  },
  {
    q: 'What kind of work are you open to?',
    a: 'I’m open to freelance web design & full-stack builds, creative landing pages with custom animations, AI/SaaS MVPs, and software engineering roles where product quality and craft matter.',
  },
  {
    q: 'How fast can you ship a project?',
    a: 'Focused marketing sites and interactive portfolios usually ship in 1–2 weeks. Full-stack web apps, portals, and AI tools typically take 2–4 weeks depending on scope and integrations.',
  },
  {
    q: 'Why does this site have so much motion?',
    a: 'Because memorable software feels tactile! Smooth Lenis inertia, purposeful GSAP reveals, and playful micro-interactions guide attention and turn a static resume into an experience people actually enjoy scrolling.',
  },
  {
    q: 'How can I reach out or collaborate?',
    a: 'Check out my repositories on GitHub (Inscrutable21), explore my live deployments right from the cards above, or click “Let’s Talk” in the footer to open a quick project inquiry email.',
  },
];

export const SKILL_TICKER = [
  'TYPESCRIPT',
  'REACT & NEXT.JS',
  'SOCIAL MEDIA MARKETING',
  'GSAP MOTION',
  'LENIS SCROLL',
  'JAVA BACKEND',
  'AI / SAAS TOOLS',
  'INSTAGRAM GROWTH',
  'TAILWIND CSS',
  'E-COMMERCE',
  'VERCEL DEPLOY',
  'DART / FLUTTER',
];

export interface ReelItem {
  id: string;
  title: string;
  tag: string;
  /** Paste an Instagram Reel URL (e.g. https://www.instagram.com/reel/SHORTCODE/) or MP4 path */
  reelUrl: string;
  videoSrc?: string;
}

export const LIVERO_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    title: 'Livero Fresh · Reel 01',
    tag: 'REEL #1',
    reelUrl: 'https://www.instagram.com/p/DhDu-uGTd9t/',
    videoSrc: '/reels/reel-1.mp4',
  },
  {
    id: 'reel-2',
    title: 'Livero Fresh · Reel 02',
    tag: 'REEL #2',
    reelUrl: 'https://www.instagram.com/p/DhDInMrTY8e/',
    videoSrc: '/reels/reel-2.mp4',
  },
  {
    id: 'reel-3',
    title: 'Livero Fresh · Reel 03',
    tag: 'REEL #3',
    reelUrl: 'https://www.instagram.com/p/DezskVDThBP/',
    videoSrc: '/reels/reel-3.mp4',
  },
];
