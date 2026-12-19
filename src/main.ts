import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  PROFILE,
  FEATURED_PROJECTS,
  MORE_REPOS,
  SERVICES,
  FAQS,
  SKILL_TICKER,
  LIVERO_REELS,
  type ProjectCategory,
} from './data/projects';

import stickerLaptop from './assets/sticker-laptop.jpg';
import stickerMascot from './assets/sticker-mascot.jpg';
import stickerPeace from './assets/sticker-peace.jpg';
import stickerBrowser from './assets/sticker-browser.jpg';

gsap.registerPlugin(ScrollTrigger);

const STICKERS = {
  laptop: stickerLaptop,
  mascot: stickerMascot,
  peace: stickerPeace,
  browser: stickerBrowser,
};

const CATEGORIES: ProjectCategory[] = [
  'ALL',
  'AI & SAAS',
  'E-COMMERCE',
  'BRAND & AGENCY',
  'PORTALS & APPS',
];

const STACK_FOLDERS = [
  {
    tab: 'Frontend & Motion',
    name: 'UI, MOTION & WEB CRAFT',
    billing: '20+ Live Sites',
    metric: 'REACT / TS',
    unit: 'Next.js · GSAP · Lenis',
    desc: 'I design and engineer responsive, high-craft interfaces with smooth scroll physics, micro-interactions, and clean component systems.',
    included: ['React, Next.js & TypeScript', 'GSAP ScrollTrigger & Lenis', 'Tailwind & modern CSS', 'SEO & Core Web Vitals'],
    tabIcon: '',
  },
  {
    tab: 'Full-Stack & Java',
    name: 'BACKEND & SYSTEMS',
    billing: '53+ GitHub Repos',
    metric: 'JAVA / NODE',
    unit: 'APIs · UK Client Backend',
    desc: 'Software Engineer at Synexera Pvt Ltd — contributed to the Synexera website and handled backend architecture & APIs for a UK-based client.',
    included: ['Synexera Pvt Ltd · SE', 'UK-client backend delivery', 'Java & Node.js APIs', 'Clean, scalable code'],
    tabIcon: '',
  },
  {
    tab: 'AI, Growth & Social',
    name: 'AI, SAAS & MARKETING',
    billing: 'Open to Work',
    metric: 'AI + GROWTH',
    unit: 'Web Apps · Social Media',
    desc: 'From AI automation platforms to hands-on Instagram marketing (@liverofresh.gkp), I combine product engineering with audience growth.',
    included: ['AI & workflow UIs', 'Social media marketing', 'Instagram brand growth', 'Fast Vercel deployments'],
    tabIcon: '⚡',
  },
];

const app = document.querySelector<HTMLDivElement>('#app')!;

const galleryCardsHtml = [...FEATURED_PROJECTS.slice(0, 6), ...FEATURED_PROJECTS.slice(0, 6)]
  .map(
    (p) => `
      <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="gallery-card" data-cursor="OPEN LIVE ↗" style="background:${p.accent}; color:${p.textColor};">
        <div class="gallery-card-top">
          <span class="gallery-pill">${p.badgeText}</span>
          <span style="font-size:18px;font-weight:900;">↗</span>
        </div>
        <div>
          <div class="gallery-title">${p.title}</div>
          <div class="gallery-sub">${p.subtitle}</div>
        </div>
      </a>
    `,
  )
  .join('');

const tickerHtml = [...SKILL_TICKER, ...SKILL_TICKER]
  .map(
    (item) => `
      <span class="skill-ticker-item">
        <span>${item}</span>
        <span class="skill-star">✦</span>
      </span>
    `,
  )
  .join('');

const projectsHtml = FEATURED_PROJECTS.map(
  (p) => `
    <article class="project-card" data-category="${p.category}">
      <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-visual" data-cursor="VIEW LIVE ↗" style="background:${p.accent}; color:${p.textColor};">
        <div class="project-visual-pattern"></div>
        <div class="project-browser-bar">
          <div class="browser-dots"><span></span><span></span><span></span></div>
          <span class="project-badge">${p.badgeText}</span>
        </div>
        <div class="project-visual-center">
          <div class="project-mockup-tag">${p.mockupTag}</div>
          <div class="project-visual-title">${p.title}</div>
        </div>
        <div class="project-visual-foot">
          <span>${p.stats}</span>
          <span>LIVE ON VERCEL ↗</span>
        </div>
      </a>
      <div class="project-body">
        <div class="project-title-row">
          <h3 class="project-title">${p.title}</h3>
          <span class="project-year">${p.year}</span>
        </div>
        <div class="project-subtitle">${p.subtitle}</div>
        <p class="project-desc">${p.description}</p>
        <div class="project-tech">
          ${p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-actions">
          <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link-live" data-magnetic>
            Live Demo ↗
          </a>
          <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-code">
            GitHub Source
          </a>
        </div>
      </div>
    </article>
  `,
).join('');

const archiveHtml = MORE_REPOS.map(
  (r) => `
    <div class="archive-card" data-cursor="EXPLORE">
      <div class="archive-card-head">
        <span class="archive-lang">${r.lang}</span>
        <span style="font-weight:900;">↗</span>
      </div>
      <div class="archive-name">${r.name}</div>
      <p class="archive-desc">${r.desc}</p>
      <div class="archive-links">
        <a href="${r.url}" target="_blank" rel="noopener noreferrer">Repo</a>
        ${r.live ? `<a href="${r.live}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : ''}
      </div>
    </div>
  `,
).join('');

function toInstagramEmbedUrl(url: string): string {
  const clean = url.trim().split('?')[0].replace(/\/+$/, '');
  const match = clean.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed/` : '';
}

const reelsHtml = LIVERO_REELS.map((r) => {
  const embedUrl = r.reelUrl ? toInstagramEmbedUrl(r.reelUrl) : '';
  const mediaHtml = r.videoSrc
    ? `
      <video src="${r.videoSrc}" autoplay muted loop playsinline preload="metadata" data-reel-video></video>
      <button type="button" class="reel-sound-btn" data-reel-sound aria-label="Toggle sound">🔇 Sound</button>
    `
    : embedUrl
      ? `<iframe src="${embedUrl}" allowtransparency="true" allowfullscreen loading="lazy" title="${r.title}"></iframe>`
      : `
        <a href="${PROFILE.instagramUrl}" target="_blank" rel="noopener noreferrer" class="reel-placeholder" data-cursor="OPEN REELS ↗">
          <div class="reel-play-badge">▶</div>
          <div style="font-family:var(--font-heading);font-size:28px;font-weight:900;text-transform:uppercase;line-height:0.95;">${r.title}</div>
          <p style="font-size:14px;opacity:0.86;max-width:220px;">Watch on @liverofresh.gkp or paste this reel URL in projects.ts to play inline.</p>
        </a>
      `;

  return `
    <article class="reel-card">
      <div class="reel-frame stripes-dark">
        ${mediaHtml}
      </div>
      <div class="reel-meta">
        <h3 class="reel-title">${r.title}</h3>
        <span class="reel-tag">${r.tag}</span>
      </div>
    </article>
  `;
}).join('');

const servicesHtml = SERVICES.map(
  (s, i) => `
    <div class="service-row ${i === 0 ? 'is-open' : ''}" data-service-row>
      <button class="service-trigger" type="button" aria-expanded="${i === 0 ? 'true' : 'false'}">
        <span class="service-num">+ ${s.num}</span>
        <span class="service-title">${s.title}</span>
        <span class="service-time">${s.timeline}</span>
        <span class="service-plus" aria-hidden="true">+</span>
      </button>
      <div class="service-panel" style="${i === 0 ? 'max-height: 460px;' : ''}">
        <div class="service-panel-inner">
          <div class="service-sticker-box" style="border-color:${s.accent === '#b3f426' ? '#03200c' : s.accent};">
            <img src="${STICKERS[s.stickerKey]}" alt="${s.title} illustration" />
          </div>
          <p class="service-summary">${s.summary}</p>
          <ul class="service-deliverables">
            ${s.deliverables.map((d) => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `,
).join('');

const pricingHtml = STACK_FOLDERS.map(
  (t, i) => `
    <article class="folder-card ${i === 2 ? 'stripes-light' : 'stripes-dark'}">
      <div class="folder-tab ${i === 2 ? 'stripes-light' : 'stripes-dark'}">
        ${t.tabIcon ? `<span>${t.tabIcon}</span>` : ''}
        <span>${t.tab}</span>
      </div>

      <div class="folder-top-row">
        <h3 class="folder-name">${t.name}</h3>
        <span class="folder-billing">${t.billing}</span>
      </div>

      <div class="folder-body-grid">
        <div>
          <div class="folder-price-label">Core Stack</div>
          <div class="folder-price">${t.metric}<span>${t.unit}</span></div>
        </div>
        <div>
          <p class="folder-desc">${t.desc}</p>
        </div>
      </div>

      <div class="folder-bottom-row">
        <div>
          <div class="folder-included-title">What I bring:</div>
          <ul class="folder-included-list">
            ${t.included.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div class="folder-cta-align">
          <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="zuppo-split-btn ${i === 2 ? 'is-dark' : ''}" data-magnetic>
            <span class="zuppo-split-btn-label">View Repos</span>
            <span class="zuppo-split-btn-arrow">→|</span>
          </a>
        </div>
      </div>
    </article>
  `,
).join('');

const faqsHtml = FAQS.map(
  (f, i) => `
    <div class="faq-item ${i === 0 ? 'is-open' : ''}" data-faq-item>
      <button class="faq-trigger" type="button" aria-expanded="${i === 0 ? 'true' : 'false'}">
        <span>${f.q}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-panel" style="${i === 0 ? 'max-height: 260px;' : ''}">
        <p class="faq-answer">${f.a}</p>
      </div>
    </div>
  `,
).join('');

app.innerHTML = `
  <!-- Scroll Progress Bar -->
  <div class="scroll-progress" id="scrollProgress"></div>

  <!-- Custom Cursor -->
  <div class="custom-cursor" id="cursor">
    <span class="custom-cursor-text" id="cursorText"></span>
  </div>

  <!-- Zuppo Preloader -->
  <div class="loader" id="loader" data-loader="wrapper">
    <div class="loader-logo" id="loaderLogo" data-loader="logo">
      ANAND<span class="loader-oval"><span class="loader-oval-inner"></span></span>
    </div>
    <div class="loader-bottom">
      <div class="loader-counter" id="loaderCounter" data-loader="counter">0%</div>
      <div class="loader-tagline">Hold that pop!</div>
    </div>
  </div>

  <!-- Zuppo-Exact Top Navbar -->
  <header class="navbar" id="navbar">
    <div class="container navbar-inner">
      <div class="nav-left">
        <button class="nav-dots-btn" id="menuBtn" type="button" aria-label="Toggle Menu" aria-expanded="false" data-magnetic>
          <span></span><span></span><span></span><span></span>
        </button>
        <span class="nav-divider"></span>
        <nav class="nav-links" aria-label="Quick Links">
          <a href="#top" class="is-active">Home</a>
          <a href="#projects">Projects</a>
          <a href="#services">Skills</a>
          <a href="#stack">Stack</a>
        </nav>
      </div>

      <a href="#top" class="nav-brand" data-magnetic>
        ANAND<span class="nav-brand-oval"></span>
      </a>

      <div class="nav-right">
        <button type="button" class="zuppo-split-btn nav-cta-btn" data-open-talk data-magnetic>
          <span class="zuppo-split-btn-label">Let's Talk</span>
          <span class="zuppo-split-btn-arrow">→|</span>
        </button>
      </div>
    </div>
  </header>

  <!-- Full-Screen Animated Menu Overlay -->
  <nav class="menu-overlay" id="menuOverlay" aria-label="Primary Navigation">
    <div class="menu-links">
      <a href="#top" class="menu-link"><span class="menu-link-num">01</span>HOME</a>
      <a href="#experience" class="menu-link"><span class="menu-link-num">02</span>EXPERIENCE</a>
      <a href="#projects" class="menu-link"><span class="menu-link-num">03</span>PROJECTS</a>
      <a href="#services" class="menu-link"><span class="menu-link-num">04</span>WHAT I DO</a>
      <a href="#stack" class="menu-link"><span class="menu-link-num">05</span>TECH STACK</a>
      <a href="#contact" class="menu-link"><span class="menu-link-num">06</span>LET'S TALK</a>
    </div>
    <div class="menu-footer">
      <div>
        <div style="font-weight:800;font-size:18px;">${PROFILE.name}</div>
        <div style="color:var(--cream-lite);font-size:14px;">${PROFILE.role} · @${PROFILE.handle}</div>
      </div>
      <div class="menu-socials">
        <a href="mailto:${PROFILE.email}" class="menu-pill">EMAIL ↗</a>
        <a href="${PROFILE.personalInstagramUrl}" target="_blank" rel="noopener noreferrer" class="menu-pill">INSTAGRAM (@anan.d.jpeg) ↗</a>
        <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="menu-pill">GITHUB ↗</a>
      </div>
    </div>
  </nav>

  <main id="top">
    <!-- ===================================================
         ZUPPO-EXACT PINNED SCROLL-DRIVEN HERO + RISING MONSTER
         (Matches all 5 sequential scroll frames!)
         =================================================== -->
    <div class="hero-scroll-track" id="heroScrollTrack">
      <section class="zuppo-hero stripes-dark">
        <div class="hero-inner">
          <div class="hero-eyebrow" data-hero-fade>
            <span>(#1)</span> Full-Stack Developer &amp; Social Media Marketer
          </div>

          <div class="hero-headline-stage">
            <!-- Floating Orange Cursor Tag (Left) -->
            <a href="#projects" class="hero-tag hero-tag-left" data-hero-fade>
              <span class="hero-tag-pill">Full-Stack Dev</span>
              <svg class="hero-cursor-arrow" viewBox="0 0 24 24" fill="none">
                <path d="M4 3L20 10.5L12.5 13L9.5 20.5L4 3Z" fill="#e4572c" stroke="#03200c" stroke-width="1.5" stroke-linejoin="round"/>
              </svg>
            </a>

            <!-- Floating Yellow Cursor Tag (Right) -->
            <a href="#reels" class="hero-tag hero-tag-right" data-hero-fade>
              <svg class="hero-cursor-arrow" viewBox="0 0 24 24" fill="none">
                <path d="M20 3L4 10.5L11.5 13L14.5 20.5L20 3Z" fill="#fbda26" stroke="#03200c" stroke-width="1.5" stroke-linejoin="round"/>
              </svg>
              <span class="hero-tag-pill">Social &amp; AI</span>
            </a>

            <h1 class="hero-h1">
              <span class="hero-line-mask"><span data-hero-line>GOOD CODE</span></span>
              <span class="hero-line-mask"><span data-hero-line>THAT MAKES</span></span>
              <span class="hero-line-mask"><span data-hero-line>PEOPLE LOOK</span></span>
              <span class="hero-line-mask"><span data-hero-line>TWICE</span></span>
            </h1>
          </div>
        </div>

        <!-- Bottom-left tagline (Frame 1) -->
        <p class="hero-side-copy" data-hero-fade>
          I don’t do boring — I build fast, interactive web products that people remember.
        </p>

        <!-- Bottom-center Lime Meet the Developer Card (Frame 1) -->
        <a href="#projects" class="hero-dev-card" data-hero-fade>
          <div class="hero-dev-meta">
            <small>Personal Portfolio</small>
            <strong>${PROFILE.name}</strong>
          </div>
          <div class="hero-dev-avatar">AS</div>
        </a>

        <!-- Bottom-right lounging mascot sticker (Frame 1) -->
        <button type="button" class="hero-corner-sticker" id="heroCornerSticker" data-hero-fade aria-label="Tap mascot">
          <span class="sticker-bubble" id="stickerBubble">Scroll down ↓</span>
          <img src="${STICKERS.mascot}" alt="Playful lounging mascot sticker" />
        </button>

        <!-- RISING CREAM MONSTER (Starts hidden below, rises on scroll over headline!) -->
        <div class="monster-riser" id="monsterRiser">
          <div class="monster-dome-shell stripes-light">
            <span class="monster-tuft tuft-l1"></span>
            <span class="monster-tuft tuft-l2"></span>
            <span class="monster-tuft tuft-r1"></span>
            <span class="monster-tuft tuft-r2"></span>

            <div class="monster-eyes">
              <div class="hero-eye" data-eye>
                <span class="hero-pupil" data-pupil></span>
              </div>
              <div class="hero-eye" data-eye>
                <span class="hero-pupil" data-pupil></span>
              </div>
            </div>
            <div class="hero-mouth"></div>

            <!-- WHO I AM word-by-word scroll reveal inside the monster belly (Frames 4 & 5!) -->
            <div class="who-reveal-block">
              <div class="who-eyebrow">About Me</div>
              <p class="who-reveal-text" id="whoRevealText">
                I’M ANAND SINGH — A FULL-STACK DEVELOPER &amp; SOCIAL MEDIA MARKETER TURNING IDEAS INTO FAST WEB APPS, AI TOOLS, AND BRANDS THAT STAND OUT ONLINE.
              </p>
              <div class="who-actions">
                <a href="#projects" class="btn btn-primary" data-magnetic>Explore Projects ↓</a>
                <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" data-magnetic>GitHub (${PROFILE.publicRepos}) ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Compact Stats Strip bridging Hero into Cream Sections -->
    <div class="hero-stats-strip">
      <div class="container hero-stats-grid">
        <div class="hero-stats-items">
          <div class="hero-stat-inline"><strong>${PROFILE.publicRepos}</strong><span>GitHub Repos</span></div>
          <div class="hero-stat-inline"><strong>${PROFILE.liveSites}</strong><span>Live Vercel Sites</span></div>
          <div class="hero-stat-inline"><strong>100%</strong><span>Custom Motion</span></div>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="#projects" class="btn btn-primary" data-magnetic>Explore Work ↓</a>
          <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" data-magnetic>GitHub ↗</a>
        </div>
      </div>
    </div>

    <!-- Who Am I & Marquee Gallery -->
    <section class="marquee-section" id="about">
      <div class="container">
        <div class="marquee-header" data-reveal>
          <div>
            <span class="eyebrow" style="margin-bottom:14px;">WHO AM I</span>
            <h2 class="marquee-heading">
              Shipping <span class="serif-accent">bold</span> web products ready to make some noise.
            </h2>
          </div>
          <p style="max-width:360px;color:var(--green-lite);font-size:17px;">
            From AI automation platforms and quick commerce to HR solutions and social media marketing — every project below is real, live, and shipped.
          </p>
        </div>
      </div>

      <div class="marquee-viewport">
        <div class="marquee-track">
          ${galleryCardsHtml}
        </div>
      </div>

      <div class="skill-ticker-wrap">
        <div class="marquee-track reverse" style="gap:34px;">
          ${tickerHtml}
        </div>
      </div>
    </section>

    <!-- Experience Section (Synexera Pvt Ltd) -->
    <section class="experience-section" id="experience">
      <div class="container">
        <article class="exp-card stripes-light" data-reveal>
          <div>
            <span class="exp-badge">Experience · Software Engineer</span>
            <h2 class="exp-role">Software Engineer</h2>
            <div class="exp-company">Synexera Pvt Ltd</div>
          </div>
          <ul class="exp-points">
            <li><span>Contributed to building and improving the <strong>Synexera</strong> official website with a clean, responsive UI.</span></li>
            <li><span>Worked directly with a <strong>UK-based client</strong> on the <strong>backend engineering</strong> — designing APIs, server-side logic, and reliable data workflows.</span></li>
          </ul>
        </article>
      </div>
    </section>

    <!-- Featured Projects Section -->
    <section class="projects-section" id="projects">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow" style="margin-bottom:14px;">VERCEL &amp; GITHUB</span>
            <h2 class="section-h2">Featured <span style="color:var(--orange);">Projects</span></h2>
          </div>
          <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" data-magnetic>
            All 53+ Repos ↗
          </a>
        </div>

        <div class="filter-bar" role="tablist" aria-label="Filter projects">
          ${CATEGORIES.map(
            (cat, i) => `
              <button class="filter-pill ${i === 0 ? 'is-active' : ''}" data-filter="${cat}" type="button">
                ${cat}
              </button>
            `,
          ).join('')}
        </div>

        <div class="projects-grid" id="projectsGrid">
          ${projectsHtml}
        </div>

        <div class="projects-view-all-wrap" id="projectsViewAllWrap">
          <button class="btn btn-primary" id="projectsViewAllBtn" type="button" data-magnetic>
            View All Projects (${FEATURED_PROJECTS.length}) ↓
          </button>
        </div>

        <div class="archive-wrap" data-reveal>
          <div class="archive-header">
            <h3 class="archive-title">More from <span class="serif-accent">GitHub</span></h3>
            <span style="font-size:14px;font-weight:700;color:var(--green-muted);">Backend, Mobile &amp; Utilities</span>
          </div>
          <div class="archive-grid">
            ${archiveHtml}
          </div>
        </div>
      </div>
    </section>

    <!-- Social Media Handling & Reels Showcase -->
    <section class="reels-section" id="reels">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow" style="margin-bottom:14px;">SOCIAL MEDIA HANDLING</span>
            <h2 class="section-h2">Content &amp; <span style="color:var(--orange);">Reels</span></h2>
          </div>
          <a href="${PROFILE.instagramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" data-magnetic>
            Social Work ↗
          </a>
        </div>

        <div class="reels-grid">
          ${reelsHtml}
        </div>
      </div>
    </section>

    <!-- What I Do / Services Section -->
    <section class="services-section" id="services">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow" style="margin-bottom:14px;">WHAT I DO</span>
            <h2 class="section-h2">Skills &amp; <span style="color:var(--orange);">Craft</span></h2>
          </div>
          <p style="max-width:340px;color:var(--green-lite);font-size:16px;">
            Tap any discipline to peek inside how I build, ship, and animate modern web products.
          </p>
        </div>

        <div class="services-list">
          ${servicesHtml}
        </div>
      </div>
    </section>

    <!-- ===================================================
         ZUPPO-EXACT STICKY FOLDER-TAB STACKING TECH FOLDERS
         =================================================== -->
    <section class="pricing-section" id="stack">
      <div class="container">
        <div class="section-header" data-reveal>
          <div>
            <span class="eyebrow" style="margin-bottom:14px;">TECH &amp; CAPABILITIES</span>
            <h2 class="section-h2">My Core <span style="color:var(--orange);">Stack</span></h2>
          </div>
          <p style="max-width:360px;color:var(--green-lite);font-size:16px;">
            Scroll down to stack the folders — from animated React frontends to Java backends and AI web apps.
          </p>
        </div>

        <div class="folder-stack">
          ${pricingHtml}
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="faq-section" id="faq">
      <div class="container">
        <div class="faq-layout">
          <div data-reveal>
            <span class="eyebrow" style="margin-bottom:14px;">QUICK ANSWERS</span>
            <h2 class="section-h2" style="margin-bottom:18px;">Got questions? <br/><span class="serif-accent" style="color:var(--orange);font-size:0.78em;">Here’s the story</span></h2>
            <p style="color:var(--green-lite);font-size:17px;max-width:360px;">
              Everything you need to know about my stack, live deployments, and how we can work together.
            </p>
          </div>
          <div class="faq-list">
            ${faqsHtml}
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ===================================================
       ZUPPO-EXACT GIANT GREEN MONSTER CTA + FOOTER
       =================================================== -->
  <footer class="monster-cta-section" id="contact">
    <div class="giant-cta-monster stripes-dark" id="ctaMonster">
      <span class="cta-tuft l1"></span>
      <span class="cta-tuft l2"></span>
      <span class="cta-tuft r1"></span>
      <span class="cta-tuft r2"></span>

      <div class="cta-eyes">
        <div class="cta-eye" data-eye>
          <span class="cta-pupil" data-pupil></span>
        </div>
        <div class="cta-eye" data-eye>
          <span class="cta-pupil" data-pupil></span>
        </div>
      </div>
      <div class="cta-mouth"></div>

      <div class="cta-eyebrow">Open to roles &amp; freelance</div>
      <h2 class="cta-headline">
        Let’s build something<br/>
        weirdly wonderful
      </h2>

      <button type="button" class="zuppo-split-btn" data-open-talk data-magnetic>
        <span class="zuppo-split-btn-label">Let's Talk</span>
        <span class="zuppo-split-btn-arrow">→|</span>
      </button>

      <div class="monster-footer-bar">
        <div>© 2026 ${PROFILE.name} · <a href="mailto:${PROFILE.email}" style="text-decoration:underline;">${PROFILE.email}</a></div>
        <div class="footer-links">
          <a href="#projects">Projects</a>
          <a href="#reels">Reels</a>
          <a href="mailto:${PROFILE.email}">Email ↗</a>
          <a href="${PROFILE.personalInstagramUrl}" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
        <button class="back-top" id="backTopBtn" type="button">Back to top ↑</button>
      </div>
    </div>
  </footer>

  <!-- Interactive "Let's Talk" Modal -->
  <div class="talk-modal-backdrop" id="talkModal" aria-hidden="true">
    <div class="talk-modal" role="dialog" aria-modal="true" aria-labelledby="talkModalTitle">
      <div class="talk-modal-head">
        <div>
          <span class="eyebrow" style="margin-bottom:8px;">OPEN TO WORK &amp; COLLABS</span>
          <h3 class="talk-modal-title" id="talkModalTitle">Let’s Connect</h3>
        </div>
        <button type="button" class="talk-close-btn" id="talkCloseBtn" aria-label="Close modal">✕</button>
      </div>

      <p style="font-size:15px;color:var(--green-lite);margin-bottom:14px;">
        Pick a topic and reach out directly via Email or Instagram:
      </p>

      <div class="talk-topics" id="talkTopics">
        <button type="button" class="talk-topic is-selected" data-topic="Full-Stack Web App">Full-Stack Web App</button>
        <button type="button" class="talk-topic" data-topic="Social Media Marketing">Social Media Marketing</button>
        <button type="button" class="talk-topic" data-topic="AI & Automation">AI &amp; Automation</button>
        <button type="button" class="talk-topic" data-topic="Full-Time / Freelance Role">Job / Freelance Role</button>
      </div>

      <div class="talk-note" id="talkNote">
        Selected: <strong>Full-Stack Web App</strong> — React, Next.js, TypeScript, Java &amp; Vercel deployments.
      </div>

      <div class="talk-actions">
        <a href="mailto:${PROFILE.email}?subject=Portfolio%20Inquiry" class="btn btn-primary">
          Email Me ↗
        </a>
        <a href="${PROFILE.personalInstagramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          Instagram (@anan.d.jpeg) ↗
        </a>
        <button type="button" class="btn btn-secondary" id="copyEmailBtn">
          Copy Email
        </button>
        <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          GitHub (@${PROFILE.handle}) ↗
        </a>
      </div>
    </div>
  </div>

  <!-- Music Prompt & Floating Mini Player ("cold/mess" by Prateek Kuhad) -->
  <audio id="bgAudio" src="/audio/cold-mess.m4a" loop preload="metadata"></audio>

  <div class="music-prompt" id="musicPrompt" role="dialog" aria-label="Background music prompt">
    <div class="music-prompt-top">
      <div class="music-disc is-spinning"></div>
      <div>
        <div class="music-prompt-title">Play my favourite song while scrolling?</div>
        <div class="music-prompt-song">cold/mess</div>
        <div class="music-prompt-artist">Prateek Kuhad</div>
      </div>
    </div>
    <div class="music-prompt-actions">
      <button type="button" class="music-btn-play" id="musicPlayBtn">Play Song ▶</button>
      <button type="button" class="music-btn-skip" id="musicSkipBtn">No thanks</button>
    </div>
  </div>

  <button type="button" class="music-mini-pill" id="musicMiniPill" aria-label="Toggle cold/mess music">
    <span class="music-disc" id="miniDisc"></span>
    <span id="miniLabel">cold/mess · Play ▶</span>
  </button>
`;

/* =========================================================
   1. LENIS SMOOTH SCROLL (Synced with GSAP ScrollTrigger)
   ========================================================= */
const lenis = new Lenis({
  lerp: 0.1,
  smoothWheel: true,
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
window.addEventListener('load', () => ScrollTrigger.refresh());

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      closeMenu();
      lenis.scrollTo(target as HTMLElement, { offset: -20, duration: 1.1 });
    }
  });
});

document.getElementById('backTopBtn')?.addEventListener('click', () => {
  lenis.scrollTo(0, { duration: 1.2 });
});

/* =========================================================
   2. ZUPPO PRELOADER + HERO ENTRANCE
   ========================================================= */
const loader = document.getElementById('loader')!;
const loaderLogo = document.getElementById('loaderLogo')!;
const loaderCounter = document.getElementById('loaderCounter')!;
const heroLines = document.querySelectorAll('[data-hero-line]');
const heroFades = document.querySelectorAll('[data-hero-fade]');

// Split WHO I AM paragraph into word spans for Zuppo's progressive reveal
const whoRevealText = document.getElementById('whoRevealText');
if (whoRevealText) {
  const words = whoRevealText.textContent?.trim().split(/\s+/) || [];
  whoRevealText.innerHTML = words.map((w) => `<span class="who-word">${w}</span>`).join(' ');
}

gsap.set(heroLines, { yPercent: 115, display: 'inline-block' });
gsap.set(heroFades, { opacity: 0, y: 20 });

const counter = { value: 0 };
document.body.style.overflow = 'hidden';

const introTl = gsap.timeline({
  onComplete: () => {
    gsap.set(loader, { display: 'none' });
    document.body.style.overflow = '';
    ScrollTrigger.refresh();
    window.setTimeout(() => {
      document.getElementById('musicPrompt')?.classList.add('is-visible');
    }, 350);
  },
});

introTl
  .to(counter, {
    value: 100,
    duration: 0.9,
    ease: 'power2.inOut',
    onUpdate: () => {
      loaderCounter.textContent = `${Math.round(counter.value)}%`;
    },
  })
  .to(loaderLogo, { y: -90, scale: 0.86, autoAlpha: 0, duration: 0.5, ease: 'power3.inOut' }, '-=0.05')
  .to(loader, { yPercent: -100, duration: 0.72, ease: 'power3.inOut' }, '<0.1')
  .to(heroLines, { yPercent: 0, duration: 0.85, stagger: 0.08, ease: 'power4.out' }, '-=0.35')
  .to(heroFades, { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' }, '-=0.6');

// Top scroll progress bar
const scrollProgress = document.getElementById('scrollProgress');
if (scrollProgress) {
  gsap.to(scrollProgress, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.2,
    },
  });
}

// Gentle floating corner mascot sticker + interactive tap bubble
const heroCornerSticker = document.getElementById('heroCornerSticker');
const stickerBubble = document.getElementById('stickerBubble');
if (heroCornerSticker) {
  gsap.to(heroCornerSticker, {
    y: -10,
    rotation: 9,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  const quotes = ['Scroll down ↓', '53+ Repos!', '20+ Live Sites!', '@liverofresh.gkp'];
  let qIdx = 0;
  heroCornerSticker.addEventListener('click', () => {
    gsap.fromTo(
      heroCornerSticker,
      { rotation: 6, scale: 0.9 },
      { rotation: 366, scale: 1, duration: 0.7, ease: 'back.out(1.6)' },
    );
    if (stickerBubble) {
      stickerBubble.textContent = quotes[qIdx % quotes.length];
      qIdx += 1;
      stickerBubble.classList.add('is-shown');
      window.setTimeout(() => stickerBubble.classList.remove('is-shown'), 1800);
    }
  });
}

// =========================================================
// EXACT 5-FRAME ZUPPO MONSTER SCROLL TIMELINE!
// Frame 1 (0%): Monster starts right below the viewport edge
// Frames 2-4 (0%-58%): Monster dome rises smoothly over headline
// Frame 5 (45%-100%): WHO I AM text lights up word-by-word!
// =========================================================
const monsterRiser = document.getElementById('monsterRiser');
const whoWords = document.querySelectorAll('.who-word');

if (monsterRiser) {
  // Set clean initial state via GSAP only (no CSS transform conflict!)
  gsap.set(monsterRiser, { y: 0, yPercent: 100 });

  const monsterTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#heroScrollTrack',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  });

  // Monster rises smoothly from fully below (100%) all the way up (0%)
  monsterTl.to(
    monsterRiser,
    { yPercent: 0, ease: 'none', duration: 0.58 },
    0,
  );

  // Subtle depth push-back on the green headline as the monster covers it
  monsterTl.to(
    '.hero-headline-stage, .hero-dev-card, .hero-side-copy',
    { scale: 0.94, opacity: 0.3, ease: 'none', duration: 0.45 },
    0.08,
  );

  // Progressive word-by-word opacity reveal on WHO I AM inside the monster belly
  if (whoWords.length > 0) {
    monsterTl.to(
      whoWords,
      {
        opacity: 1,
        stagger: 0.018,
        duration: 0.14,
        ease: 'none',
      },
      0.45,
    );
  }
}

// Gentle float on floating hero cursor tags
gsap.to('.hero-tag-left', {
  y: -10,
  rotation: -4,
  duration: 2.4,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
});
gsap.to('.hero-tag-right', {
  y: 10,
  rotation: 4,
  duration: 2.7,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
});

/* =========================================================
   3. MOUSE-TRACKING + BLINKING / CLICK-TO-WINK GOOGLY EYES
   ========================================================= */
const eyes = document.querySelectorAll<HTMLElement>('[data-eye]');

window.addEventListener('mousemove', (e) => {
  eyes.forEach((eye) => {
    const pupil = eye.querySelector<HTMLElement>('[data-pupil]');
    if (!pupil) return;
    const rect = eye.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
    const maxX = rect.width * 0.22;
    const maxY = rect.height * 0.24;
    const tx = Math.cos(angle) * maxX;
    const ty = Math.sin(angle) * maxY;
    gsap.to(pupil, {
      x: tx,
      y: ty,
      duration: 0.24,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });
});

// Natural periodic blink + tap-to-wink
window.setInterval(() => {
  eyes.forEach((eye) => eye.classList.add('is-blink'));
  window.setTimeout(() => eyes.forEach((eye) => eye.classList.remove('is-blink')), 130);
}, 3800);

eyes.forEach((eye) => {
  eye.addEventListener('click', () => {
    eye.classList.add('is-blink');
    window.setTimeout(() => eye.classList.remove('is-blink'), 220);
  });
});

/* =========================================================
   INTERACTIVE "LET'S TALK" MODAL
   ========================================================= */
const talkModal = document.getElementById('talkModal');
const talkCloseBtn = document.getElementById('talkCloseBtn');
const talkTopics = document.querySelectorAll<HTMLButtonElement>('.talk-topic');
const talkNote = document.getElementById('talkNote');
const copyEmailBtn = document.getElementById('copyEmailBtn');

copyEmailBtn?.addEventListener('click', () => {
  void navigator.clipboard?.writeText(PROFILE.email);
  copyEmailBtn.textContent = 'Copied ✓';
  window.setTimeout(() => {
    copyEmailBtn.textContent = 'Copy Email';
  }, 1800);
});

/* =========================================================
   BACKGROUND SONG PROMPT ("cold/mess" by Prateek Kuhad)
   ========================================================= */
const bgAudio = document.getElementById('bgAudio') as HTMLAudioElement | null;
const musicPrompt = document.getElementById('musicPrompt');
const musicPlayBtn = document.getElementById('musicPlayBtn');
const musicSkipBtn = document.getElementById('musicSkipBtn');
const musicMiniPill = document.getElementById('musicMiniPill');
const miniDisc = document.getElementById('miniDisc');
const miniLabel = document.getElementById('miniLabel');

function syncMiniPlayer() {
  if (!bgAudio || !miniDisc || !miniLabel) return;
  const playing = !bgAudio.paused;
  miniDisc.classList.toggle('is-spinning', playing);
  miniLabel.textContent = playing ? 'cold/mess · Pause ⏸' : 'cold/mess · Play ▶';
}

function dismissPromptToMini() {
  musicPrompt?.classList.remove('is-visible');
  musicMiniPill?.classList.add('is-visible');
  syncMiniPlayer();
}

musicPlayBtn?.addEventListener('click', () => {
  if (bgAudio) {
    bgAudio.volume = 0.45;
    void bgAudio.play();
  }
  dismissPromptToMini();
});

musicSkipBtn?.addEventListener('click', () => {
  dismissPromptToMini();
});

musicMiniPill?.addEventListener('click', () => {
  if (!bgAudio) return;
  if (bgAudio.paused) {
    bgAudio.volume = 0.45;
    void bgAudio.play();
  } else {
    bgAudio.pause();
  }
  syncMiniPlayer();
});

const TOPIC_NOTES: Record<string, string> = {
  'Full-Stack Web App': 'React, Next.js, TypeScript, Java backends & fast Vercel deployments.',
  'Social Media Marketing': 'Instagram reels, brand storytelling & audience growth (@liverofresh.gkp).',
  'AI & Automation': 'AI workflows, smart dashboards, chatbots & rapid SaaS builds.',
  'Full-Time / Freelance Role': 'Available for software engineering roles and high-impact freelance builds.',
};

function openTalkModal() {
  if (!talkModal) return;
  talkModal.classList.add('is-open');
  talkModal.setAttribute('aria-hidden', 'false');
  lenis.stop();
}

function closeTalkModal() {
  if (!talkModal) return;
  talkModal.classList.remove('is-open');
  talkModal.setAttribute('aria-hidden', 'true');
  lenis.start();
}

document.querySelectorAll('[data-open-talk]').forEach((btn) => {
  btn.addEventListener('click', openTalkModal);
});

talkCloseBtn?.addEventListener('click', closeTalkModal);
talkModal?.addEventListener('click', (e) => {
  if (e.target === talkModal) closeTalkModal();
});

talkTopics.forEach((btn) => {
  btn.addEventListener('click', () => {
    talkTopics.forEach((t) => t.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    const topic = btn.dataset.topic || 'Full-Stack Web App';
    if (talkNote) {
      talkNote.innerHTML = `Selected: <strong>${topic}</strong> — ${TOPIC_NOTES[topic] || ''}`;
    }
  });
});

/* =========================================================
   4. FULL-SCREEN MENU DRAWER
   ========================================================= */
const menuBtn = document.getElementById('menuBtn')!;
const menuOverlay = document.getElementById('menuOverlay')!;
const menuLinks = document.querySelectorAll('.menu-link');
let isMenuOpen = false;

function openMenu() {
  isMenuOpen = true;
  menuBtn.classList.add('is-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  menuOverlay.classList.add('is-open');
  lenis.stop();
  gsap.fromTo(menuOverlay, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.52, ease: 'power4.inOut' });
  gsap.fromTo(menuLinks, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.48, stagger: 0.055, delay: 0.16, ease: 'power3.out' });
}

function closeMenu() {
  if (!isMenuOpen) return;
  isMenuOpen = false;
  menuBtn.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  lenis.start();
  gsap.to(menuOverlay, {
    clipPath: 'inset(0 0 100% 0)',
    duration: 0.42,
    ease: 'power3.inOut',
    onComplete: () => menuOverlay.classList.remove('is-open'),
  });
}

menuBtn.addEventListener('click', () => (isMenuOpen ? closeMenu() : openMenu()));

/* =========================================================
   5. SCROLL REVEALS
   ========================================================= */
gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
  gsap.from(el, {
    y: 44,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 86%', once: true },
  });
});

gsap.from('.project-card', {
  y: 26,
  opacity: 0,
  duration: 0.65,
  stagger: 0.07,
  ease: 'power3.out',
  clearProps: 'transform',
  scrollTrigger: { trigger: '#projectsGrid', start: 'top 86%', once: true },
});

/* =========================================================
   6. PROJECT CATEGORY FILTERING + MOBILE 4-PROJECT LIMIT
   ========================================================= */
const filterPills = document.querySelectorAll<HTMLButtonElement>('.filter-pill');
const projectCards = document.querySelectorAll<HTMLElement>('.project-card');
const projectsViewAllBtn = document.getElementById('projectsViewAllBtn') as HTMLButtonElement | null;
const projectsViewAllWrap = document.getElementById('projectsViewAllWrap');
let showAllMobileProjects = false;
let activeCategory: ProjectCategory = 'ALL';

function applyProjectVisibility(animate = false) {
  const isMobile = window.innerWidth <= 720;
  let matchIndex = 0;
  let totalMatches = 0;
  const visible: HTMLElement[] = [];

  projectCards.forEach((card) => {
    const matches = activeCategory === 'ALL' || card.dataset.category === activeCategory;
    if (matches) totalMatches += 1;

    const withinMobileLimit = !isMobile || showAllMobileProjects || matchIndex < 4;
    const shouldShow = matches && withinMobileLimit;
    if (matches) matchIndex += 1;

    card.classList.toggle('is-hidden', !shouldShow);
    if (shouldShow) visible.push(card);
  });

  if (projectsViewAllWrap && projectsViewAllBtn) {
    const needsToggle = isMobile && totalMatches > 4;
    projectsViewAllWrap.style.display = needsToggle ? 'flex' : 'none';
    projectsViewAllBtn.textContent = showAllMobileProjects
      ? 'Show Less ↑'
      : `View All Projects (${totalMatches}) ↓`;
  }

  if (animate) {
    gsap.fromTo(
      visible,
      { y: 24, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out' },
    );
  }

  ScrollTrigger.refresh();
}

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    activeCategory = pill.dataset.filter as ProjectCategory;
    showAllMobileProjects = false;
    filterPills.forEach((p) => p.classList.remove('is-active'));
    pill.classList.add('is-active');
    applyProjectVisibility(true);
  });
});

projectsViewAllBtn?.addEventListener('click', () => {
  showAllMobileProjects = !showAllMobileProjects;
  applyProjectVisibility(true);
});

window.addEventListener('resize', () => applyProjectVisibility(false));
applyProjectVisibility(false);

/* =========================================================
   7. SERVICES & FAQ ACCORDIONS
   ========================================================= */
function setupAccordion(rowSelector: string, triggerSelector: string, panelSelector: string) {
  const rows = document.querySelectorAll<HTMLElement>(rowSelector);
  rows.forEach((row) => {
    const trigger = row.querySelector<HTMLButtonElement>(triggerSelector);
    const panel = row.querySelector<HTMLElement>(panelSelector);
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const willOpen = !row.classList.contains('is-open');
      rows.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector(triggerSelector)?.setAttribute('aria-expanded', 'false');
        const otherPanel = other.querySelector<HTMLElement>(panelSelector);
        if (otherPanel) otherPanel.style.maxHeight = '0px';
      });
      if (willOpen) {
        row.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight + 24}px`;
      }
    });
  });
}

setupAccordion('[data-service-row]', '.service-trigger', '.service-panel');
setupAccordion('[data-faq-item]', '.faq-trigger', '.faq-panel');

// Clean video-only reel sound & play/pause toggle
document.querySelectorAll<HTMLElement>('.reel-frame').forEach((frame) => {
  const video = frame.querySelector<HTMLVideoElement>('[data-reel-video]');
  const soundBtn = frame.querySelector<HTMLButtonElement>('[data-reel-sound]');
  if (!video || !soundBtn) return;

  video.addEventListener('click', () => {
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  });

  soundBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    video.muted = !video.muted;
    soundBtn.textContent = video.muted ? '🔇 Sound' : '🔊 Sound On';
    if (!video.muted && bgAudio && !bgAudio.paused) {
      bgAudio.pause();
      syncMiniPlayer();
    }
  });
});

/* =========================================================
   8. CUSTOM CURSOR & MAGNETIC BUTTONS
   ========================================================= */
const cursor = document.getElementById('cursor');
const cursorText = document.getElementById('cursorText');

if (cursor && cursorText && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const xTo = gsap.quickTo(cursor, 'left', { duration: 0.22, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'top', { duration: 0.22, ease: 'power3.out' });

  window.addEventListener('mousemove', (e) => {
    cursor.classList.add('is-visible');
    xTo(e.clientX);
    yTo(e.clientY);
  });

  document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));

  document.querySelectorAll<HTMLElement>('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursorText.textContent = el.dataset.cursor || '';
      cursor.classList.add('is-label');
      cursor.classList.remove('is-hovering');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-label');
      cursorText.textContent = '';
    });
  });

  document.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
    if (el.hasAttribute('data-cursor')) return;
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
  });

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
    });
  });
}
