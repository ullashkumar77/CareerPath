import React, { useState, useEffect, useRef } from 'react';
import SiteNavbar from './Navbar';
import './Landing.css';

/* Re-export SiteNavbar so existing imports from './Landing' continue working */
export { SiteNavbar };

/* =========================================
   1. SINGLE STATIC CURVED HERO CONTENT
========================================= */
const HERO_CONTENT = {
  eyebrow: 'AI CAREER INTELLIGENCE PLATFORM',
  titlePrefix: 'We Are Your',
  titleMain: 'Career Growth',
  titleAccent: 'Engine',
  desc: 'Upload any PDF or text resume to uncover missing ATS keywords, generate Google X-Y-Z bullet upgrades, and connect your skills directly to live engineering jobs and structured YouTube courses.',
  ctaLabel: 'START RESUME REVIEW',
  ctaRoute: 'resume-review',
  image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1100&q=85',
  alt: 'Engineer reviewing career analytics on a tablet',
};

/* =========================================
   2. SECTION A — NUMBERED SERVICES CAROUSEL (01 / 05)
========================================= */
const WHAT_WE_DO = [
  {
    id: 'svc-1',
    title: 'AI Resume & ATS Review',
    desc: 'Upload PDF or text resumes for instant ATS readiness scoring, missing keywords, and X-Y-Z bullet upgrades.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80',
    route: 'resume-review',
  },
  {
    id: 'svc-2',
    title: 'ATS Resume Builder',
    desc: 'Create crisp single-column recruiter-ready templates and export to vector PDF or Overleaf LaTeX.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    route: 'resume-builder',
  },
  {
    id: 'svc-3',
    title: 'Tech Role Roadmaps',
    desc: 'Interactive phase-by-phase skill maps across 24 engineering, AI, cloud, mobile, and security roles.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    route: 'roadmap',
  },
  {
    id: 'svc-4',
    title: 'Real-Time Job & Intern Feed',
    desc: 'Live job board displaying company roles, salary bands, and clear batch/degree eligibility details.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    route: 'jobs',
  },
  {
    id: 'svc-5',
    title: 'Gemini AI & YouTube Hub',
    desc: 'Ask Gemini AI any coding or interview question and pair weak skills with curated full-length courses.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    route: 'gemini-ai',
  },
];

/* =========================================
   3. SECTION B — 3D FANNED COVERFLOW SHOWCASE
========================================= */
const COVERFLOW_ITEMS = [
  {
    id: 'cf-1',
    title: 'Cloud & DevOps Track',
    subtitle: 'Docker · Kubernetes · AWS',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
    route: 'roadmap',
  },
  {
    id: 'cf-2',
    title: 'ATS Resume Studio',
    subtitle: 'Single-Column · LaTeX · PDF',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80',
    route: 'resume-builder',
  },
  {
    id: 'cf-3',
    title: 'Full-Stack Engineering Hub',
    subtitle: 'React · Node.js · System Design',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85',
    route: 'resume-review',
  },
  {
    id: 'cf-4',
    title: 'Applied AI & Gemini Lab',
    subtitle: 'RAG · PyTorch · Live Search',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    route: 'gemini-ai',
  },
  {
    id: 'cf-5',
    title: 'Global Engineering Jobs',
    subtitle: 'Internships · Remote · Hybrid',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    route: 'jobs',
  },
];

/* =========================================
   4. SECTION C — SEMI-CIRCLE ARC PILLARS
========================================= */
const ARC_PILLARS = [
  {
    pos: 'left-low',
    title: 'Seamless Workflow',
    desc: 'Your resume review, skill roadmap, YouTube notes, and timetable stay synced in one place.',
  },
  {
    pos: 'left-mid',
    title: 'ATS-First Accuracy',
    desc: 'Benchmarked against real software engineering job descriptions and modern hiring parsers.',
  },
  {
    pos: 'top-center',
    featured: true,
    title: 'Personalized Career Path',
    desc: 'Every recommendation is tailored around your uploaded resume, target role, and daily study hours.',
  },
  {
    pos: 'right-mid',
    title: 'AI-Powered Learning',
    desc: 'Turn missing keywords directly into concise study notes and targeted YouTube tutorials.',
  },
  {
    pos: 'right-low',
    title: 'Attention to Impact',
    desc: 'From quantified X-Y-Z bullets to clean PDF exports, every detail helps you stand out.',
  },
];

/* =========================================
   5. SECTION D — 4-STEP INTERACTIVE JOURNEY
========================================= */
const JOURNEY_STEPS = [
  {
    num: '01',
    label: 'Discover',
    desc: 'Upload your PDF or text resume and select your target software engineering or AI role to surface exact skill gaps.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=500&q=80',
    route: 'resume-review',
  },
  {
    num: '02',
    label: 'Upgrade',
    desc: 'Rewrite weak experience lines with Google X-Y-Z metrics and export a clean single-column ATS resume or Overleaf .tex.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=500&q=80',
    route: 'resume-builder',
  },
  {
    num: '03',
    label: 'Upskill',
    desc: 'Follow your interactive role roadmap with matched YouTube full courses, structured study notes, and an AI timetable.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80',
    route: 'roadmap',
  },
  {
    num: '04',
    label: 'Launch',
    desc: 'Track real-time job and internship openings with clear eligibility breakdowns and walk into interviews ready.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=80',
    route: 'jobs',
  },
];

/* =========================================
   6. SECTION G — ENGINEER TESTIMONIALS
========================================= */
const TESTIMONIALS = [
  {
    id: 'tm-1',
    featured: true,
    quoteTitle: '"Exceptional Career Clarity"',
    quote: 'From uploading my first draft to fixing missing TypeScript and Redis keywords, CareerOS gave me exact X-Y-Z bullets and matched tutorials that helped me land two SDE internship interviews.',
    name: 'Aarav Sharma',
    role: 'Full-Stack Intern · Bengaluru',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'tm-2',
    quoteTitle: '"Turning Gaps Into Offers"',
    quote: 'Seeing my exact missing keywords next to focused YouTube courses and study notes saved weeks of random searching.',
    name: 'Priya Nair',
    role: 'AI / ML Engineer',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'tm-3',
    quoteTitle: '"Structured At Every Step"',
    quote: 'The 24-role roadmap and daily AI timetable kept my DSA and system design prep consistent throughout placement season.',
    name: 'Rohan Verma',
    role: 'Backend Developer',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'tm-4',
    quoteTitle: '"Cleanest ATS Exports"',
    quote: 'Exporting straight to single-column PDF and Overleaf LaTeX made tailoring my resume for each company effortless.',
    name: 'Ananya Das',
    role: 'Frontend Engineer',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  },
];

/* =========================================
   7. FAQ DATA (USED ON LANDING & HELP PAGE)
========================================= */
const FAQ_ITEMS = [
  {
    q: 'What happens after I upload a PDF or text resume?',
    a: 'Once a PDF or text resume is uploaded, the Review Resume button unlocks and generates prioritized AI improvement tips, missing ATS keywords, Google X-Y-Z bullet upgrades, template format checks, and targeted skill videos.',
    route: 'resume-review',
    actionLabel: 'Open Resume Review →',
  },
  {
    q: 'Can I build a resume and export it to PDF or Overleaf LaTeX?',
    a: 'Yes. The ATS Resume Builder lets you edit your summary, technical skills, experience, and projects with live preview, print crisp single-column PDFs, or export directly to Overleaf .tex and JSON backups.',
    route: 'resume-builder',
    actionLabel: 'Open ATS Builder →',
  },
  {
    q: 'How many tech roadmaps are included in CareerOS?',
    a: 'CareerOS includes 24 interactive role roadmaps across Software Engineering, AI & Data, Cloud & DevOps, Mobile & Games, Security & QA, Product & Design, and Emerging Tech—with both Visual Map and Checklist Grid views.',
    route: 'roadmap',
    actionLabel: 'Explore Roadmaps →',
  },
  {
    q: 'How does the Live Job Board show role and eligibility details?',
    a: 'Click or press Enter on any live job or internship posting to inspect structured Post Details (company, role, salary/stipend, work mode) and Eligibility Details (degree, eligible batch, experience, and required skills).',
    route: 'jobs',
    actionLabel: 'Browse Live Jobs →',
  },
  {
    q: 'Can I ask Gemini AI coding and interview questions directly?',
    a: 'Yes. Open Services → Gemini AI Assistant in the navbar to ask coding, debugging, system design, or career questions with formatted code blocks, file/image uploads, and live web search grounding.',
    route: 'gemini-ai',
    actionLabel: 'Launch Gemini AI →',
  },
  {
    q: 'How do YouTube courses sync with my AI Timetable & To-Do list?',
    a: 'Every skill gap in Resume Review, roadmap milestone, or course in the YouTube Hub has an "Add to Timetable" action that queues tasks directly into your daily study schedule and prioritized To-Do board.',
    route: 'timetable',
    actionLabel: 'Open AI Timetable →',
  },
];

/* =========================================
   8. LIGHT-GRAY INDEED-STYLE FOOTER COLUMNS
========================================= */
const FOOTER_COLUMNS = [
  {
    heading: 'CareerOS',
    links: [
      { label: 'About CareerOS', route: 'landing' },
      { label: 'Blog & Insights', route: 'blog' },
      { label: 'Gemini AI Assistant', route: 'gemini-ai' },
      { label: 'Security', route: 'help' },
      { label: 'Terms', route: 'help' },
      { label: 'Privacy Centre and ad choices', route: 'help' },
      { label: 'Accessibility at CareerOS', route: 'help' },
      { label: 'Work at CareerOS', route: 'jobs' },
      { label: 'Global Hubs', route: 'jobs' },
      { label: 'Sitemap', route: 'roadmap' },
    ],
  },
  {
    heading: 'Platform',
    links: [
      { label: 'Live Job Board', route: 'jobs' },
      { label: 'AI Resume Review', route: 'resume-review' },
      { label: 'ATS Resume Builder', route: 'resume-builder' },
      { label: 'AI Timetable & To-Do', route: 'timetable' },
      { label: 'FAQ', route: 'help' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'All Tech Roadmaps', route: 'roadmap' },
      { label: 'How to write ATS bullets', route: 'resume-review' },
      { label: 'YouTube Courses Library', route: 'youtube-hub' },
      { label: 'Interview questions guide', route: 'gemini-ai' },
      { label: 'CareerOS Study Notes', route: 'blog' },
      { label: 'Product updates', route: 'blog' },
    ],
  },
];

/* =========================================
   BLOG & HELP PAGE DATA (FOR APP.JSX ROUTES)
========================================= */
const BLOG_POSTS = [
  {
    id: 'ats-guide',
    tag: 'RESUME AI',
    date: 'Dec 2026 · 5 min read',
    title: 'How to Pass Enterprise ATS Filters with Single-Column Engineering Resumes',
    excerpt: 'Quantified latency metrics, keyword density, and how AI role review spots missing stack requirements before recruiters do.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=700&q=80',
    route: 'resume-review',
    cta: 'Test Your Resume →',
  },
  {
    id: 'youtube-study',
    tag: 'LEARNING',
    date: 'Dec 2026 · 6 min read',
    title: 'Turning Free YouTube Courses into Structured Production Skills',
    excerpt: 'Why pairing 45-minute targeted tutorials with concise written study notes beats passive playlist watching.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
    route: 'youtube-hub',
    cta: 'Open YouTube Hub →',
  },
  {
    id: 'system-design-plan',
    tag: 'ROADMAPS',
    date: 'Nov 2026 · 7 min read',
    title: 'A 4-Hour Daily AI Timetable for Full-Stack & Cloud Interview Readiness',
    excerpt: 'Balance DSA recall, hands-on architecture sprints, and global job applications without burning out.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=700&q=80',
    route: 'timetable',
    cta: 'Generate Timetable →',
  },
  {
    id: 'global-hiring',
    tag: 'CAREERS',
    date: 'Nov 2026 · 4 min read',
    title: 'Landing Remote Roles Across 50+ Global Tech Hubs in 2027',
    excerpt: 'What global engineering teams look for in GitHub portfolios, TypeScript codebases, and containerized deployments.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80',
    route: 'jobs',
    cta: 'Browse Live Jobs →',
  },
];

const HELP_GUIDES = [
  { title: 'Getting Started with Resume AI', desc: 'Upload PDF/TXT resumes, choose a target role, and export missing skill notes to your timetable.', route: 'resume-review', cta: 'Launch Resume Review →' },
  { title: 'Using Services & Roadmaps', desc: 'Open Services in the fixed top navbar from any page to switch between roadmaps, jobs, and courses.', route: 'roadmap', cta: 'Open Roadmaps →' },
  { title: 'Exporting PDF & Overleaf .tex', desc: 'Build a single-column FAANG resume and export clean PDF or LaTeX files in one click.', route: 'resume-builder', cta: 'Open ATS Builder →' },
];

const FALLBACK_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#e5e7eb"/>
    </svg>`
  );

/* =========================================
   DEDICATED BLOG PAGE
========================================= */
export function BlogPage({ onNavigate }) {
  const [selectedTag, setSelectedTag] = useState('ALL');
  const tags = ['ALL', 'RESUME AI', 'LEARNING', 'ROADMAPS', 'CAREERS'];

  const visiblePosts =
    selectedTag === 'ALL'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.tag === selectedTag);

  return (
    <div className="subpage-root">
      <div className="container subpage-inner">
        <div className="subpage-header">
          <span className="badge-blue">CAREEROS BLOG</span>
          <h1>Engineering Career Insights &amp; Study Guides</h1>
          <p>
            Practical guides on ATS resumes, full-stack roadmaps, YouTube course study workflows,
            and global engineering interviews.
          </p>
        </div>

        <div className="subpage-filter-bar">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`subpage-filter-pill ${selectedTag === tag ? 'is-active' : ''}`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="blog-page-grid">
          {visiblePosts.map((post) => (
            <article key={post.id} className="blog-page-card">
              <div className="blog-page-img">
                <img src={post.image} alt={post.title} loading="lazy" referrerPolicy="no-referrer" />
              </div>
              <div className="blog-page-body">
                <div className="blog-page-meta">
                  <span className="blog-tag">{post.tag}</span>
                  <small>{post.date}</small>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <button
                  type="button"
                  className="inline-blue-cta"
                  onClick={() => onNavigate(post.route)}
                >
                  {post.cta}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================
   DEDICATED HELP PAGE
========================================= */
export function HelpPage({ onNavigate }) {
  const [openIdx, setOpenIdx] = useState(0);
  const [helpQuery, setHelpQuery] = useState('');

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const q = helpQuery.trim().toLowerCase();
    if (!q) return true;
    return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
  });

  return (
    <div className="subpage-root">
      <div className="container subpage-inner">
        <div className="subpage-header">
          <span className="badge-blue">HELP CENTER</span>
          <h1>How can we help you today?</h1>
          <p>
            Explore quick-start documentation, resume review workflows, export tools, and
            frequently asked questions.
          </p>
          <input
            type="text"
            className="help-search-input"
            placeholder="Search help articles or questions..."
            value={helpQuery}
            onChange={(e) => setHelpQuery(e.target.value)}
          />
        </div>

        <div className="help-guides-grid">
          {HELP_GUIDES.map((guide) => (
            <article key={guide.title} className="help-guide-card">
              <h3>{guide.title}</h3>
              <p>{guide.desc}</p>
              <button
                type="button"
                className="inline-blue-cta"
                onClick={() => onNavigate(guide.route)}
              >
                {guide.cta}
              </button>
            </article>
          ))}
        </div>

        <div className="faq-list">
          {filteredFaqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                <div className="faq-panel">
                  <div className="faq-panel-inner">
                    <p>{item.a}</p>
                    <button
                      type="button"
                      className="inline-blue-cta"
                      onClick={() => onNavigate(item.route)}
                    >
                      {item.actionLabel}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================
   MAIN LANDING PAGE COMPONENT
========================================= */
export default function Landing({ activeRoute = 'landing', onNavigate, showNavbar = true }) {
  const [serviceStart, setServiceStart] = useState(0);
  const [coverIdx, setCoverIdx] = useState(2);
  const [stepIdx, setStepIdx] = useState(0);
  const [storyOffset, setStoryOffset] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const rootRef = useRef(null);

  /* Scroll reveal animation for sections */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;
    const nodes = root.querySelectorAll('.reveal-sec');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const go = (route) => {
    if (typeof onNavigate === 'function') {
      onNavigate(route);
    }
  };

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_IMG;
  };

  const visibleServices = [0, 1, 2].map(
    (offset) => WHAT_WE_DO[(serviceStart + offset) % WHAT_WE_DO.length]
  );

  const orderedStories = TESTIMONIALS.map(
    (_, idx) => TESTIMONIALS[(storyOffset + idx) % TESTIMONIALS.length]
  );

  return (
    <div className="landing-root" ref={rootRef}>
      {showNavbar && <SiteNavbar activeRoute={activeRoute} onNavigate={onNavigate} />}

      {/* =========================================
          1. CURVED SPLIT HERO SECTION (SINGLE STATIC IMAGE)
      ========================================= */}
      <section className="arc-hero" aria-label="CareerOS Hero">
        <div className="container arc-hero-grid">
          <div className="arc-hero-left">
            <span className="arc-eyebrow">{HERO_CONTENT.eyebrow}</span>
            <h1 className="arc-title">
              {HERO_CONTENT.titlePrefix}
              <br />
              {HERO_CONTENT.titleMain}{' '}
              <span className="arc-title-accent">{HERO_CONTENT.titleAccent}</span>
            </h1>

            <div className="arc-accent-bar" aria-hidden="true">
              <span className="bar-dot" />
              <span className="bar-line" />
            </div>

            <p className="arc-desc">{HERO_CONTENT.desc}</p>

            <button
              type="button"
              className="arc-dark-cta"
              onClick={() => go(HERO_CONTENT.ctaRoute)}
            >
              {HERO_CONTENT.ctaLabel}
            </button>

            <div className="arc-hero-footer">
              <div className="arc-social-links">
                <button type="button" onClick={() => go('resume-review')}>RESUME AI</button>
                <span>-</span>
                <button type="button" onClick={() => go('roadmap')}>ROADMAPS</button>
                <span>-</span>
                <button type="button" onClick={() => go('youtube-hub')}>YOUTUBE</button>
                <span>-</span>
                <button type="button" onClick={() => go('jobs')}>JOBS</button>
              </div>
            </div>
          </div>

          <div className="arc-hero-right">
            <div className="arc-deco-pills" aria-hidden="true">
              <span className="pill-row">
                <i className="pill-short" />
                <i className="pill-long" />
              </span>
              <span className="pill-row offset">
                <i className="pill-mid" />
              </span>
            </div>

            <div className="arc-circle-ring">
              <div className="arc-circle-clip">
                <img
                  src={HERO_CONTENT.image}
                  alt={HERO_CONTENT.alt}
                  className="arc-hero-img"
                  referrerPolicy="no-referrer"
                  onError={handleImgError}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          2. SECTION A — NUMBERED SERVICES CAROUSEL (01 / 05)
      ========================================= */}
      <section className="ed-sec ed-services-sec reveal-sec">
        <div className="container">
          <div className="ed-top-split">
            <div>
              <span className="ed-eyebrow">WHAT WE DO</span>
              <h2 className="ed-heading">
                Thoughtful Tools.
                <br />
                <strong>Exceptional Careers.</strong>
              </h2>
            </div>
            <p className="ed-side-note">
              Comprehensive AI career tools, role-based roadmaps, and live job intelligence
              tailored to your target stack and growth goals.
            </p>
          </div>

          <div className="ed-svc-layout">
            <div className="ed-svc-controls">
              <div className="ed-counter">
                <span className="ed-count-cur">0{serviceStart + 1}</span>
                <span className="ed-count-tot">/0{WHAT_WE_DO.length}</span>
              </div>
              <div className="ed-nav-btns">
                <button
                  type="button"
                  className="ed-sq-btn"
                  aria-label="Previous service"
                  onClick={() =>
                    setServiceStart((prev) => (prev - 1 + WHAT_WE_DO.length) % WHAT_WE_DO.length)
                  }
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="ed-sq-btn dark"
                  aria-label="Next service"
                  onClick={() => setServiceStart((prev) => (prev + 1) % WHAT_WE_DO.length)}
                >
                  ›
                </button>
              </div>
            </div>

            <div className="ed-svc-cards">
              {visibleServices.map((item) => (
                <article
                  key={item.id}
                  className="ed-svc-card"
                  onClick={() => go(item.route)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      go(item.route);
                    }
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="ed-svc-img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={handleImgError}
                  />
                  <div className="ed-svc-scrim" aria-hidden="true" />
                  <span className="ed-gold-corner" aria-hidden="true">↗</span>
                  <div className="ed-svc-body">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          3. SECTION B — FANNED 3D COVERFLOW CAROUSEL
      ========================================= */}
      <section className="ed-sec ed-coverflow-sec reveal-sec">
        <div className="container">
          <div className="ed-center-head">
            <span className="ed-eyebrow">SELECTED TRACKS</span>
            <h2 className="ed-heading">
              Skills Transformed
              <br />
              <strong>Into Engineering Offers.</strong>
            </h2>
          </div>

          <div className="ed-cf-stage">
            {COVERFLOW_ITEMS.map((item, idx) => {
              const offset = idx - coverIdx;
              const abs = Math.abs(offset);
              const isCenter = offset === 0;
              return (
                <article
                  key={item.id}
                  className={`ed-cf-card ${isCenter ? 'is-center' : ''}`}
                  style={{
                    '--offset': offset,
                    '--abs': abs,
                    zIndex: 10 - abs,
                  }}
                  onClick={() => {
                    if (isCenter) go(item.route);
                    else setCoverIdx(idx);
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={handleImgError}
                  />
                  <div className="ed-cf-overlay" />
                  <div className="ed-cf-caption">
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </div>
                    <span className="ed-cf-circle" aria-hidden="true">↗</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="ed-center-cta">
            <button
              type="button"
              className="ed-pill-black"
              onClick={() => go('roadmap')}
            >
              View All Tracks <span>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================
          4. SECTION C — SEMI-CIRCULAR ARC PILLARS
      ========================================= */}
      <section className="ed-sec ed-arc-sec reveal-sec">
        <div className="container">
          <div className="ed-arc-stage">
            <div className="ed-arc-ring" aria-hidden="true" />

            <div className="ed-arc-center">
              <span className="ed-eyebrow">THE DIFFERENCE WE MAKE</span>
              <h2 className="ed-heading">
                Designed With Purpose.
                <br />
                <strong>Built Around You.</strong>
              </h2>
              <p>
                Every career leap begins with clarity—aligning your resume, roadmap, and daily
                sprints to bring measurable impact to your job search.
              </p>
            </div>

            {ARC_PILLARS.map((card) => (
              <div
                key={card.title}
                className={`ed-arc-card pos-${card.pos} ${card.featured ? 'is-featured' : ''}`}
              >
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          5. SECTION D — 4-STEP INTERACTIVE PROCESS
      ========================================= */}
      <section className="ed-sec ed-journey-sec reveal-sec">
        <div className="container">
          <div className="ed-top-split">
            <div>
              <span className="ed-eyebrow">FROM RESUME TO OFFER</span>
              <h2 className="ed-heading">
                Your Ambition. Our AI.
                <br />
                <strong>One Seamless Journey.</strong>
              </h2>
            </div>
            <p className="ed-side-note">
              From your first resume audit to final interview readiness, our streamlined workflow
              ensures every study block and application stays focused.
            </p>
          </div>

          <div className="ed-steps-rail" role="tablist" aria-label="Career journey steps">
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = idx === stepIdx;
              return (
                <div key={step.num} className="ed-step-col">
                  <div className="ed-step-node-row">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`ed-step-circle ${isActive ? 'is-active' : ''}`}
                      onClick={() => setStepIdx(idx)}
                    >
                      {step.num}
                    </button>
                    {idx < JOURNEY_STEPS.length - 1 && (
                      <span className="ed-step-connector" aria-hidden="true">→</span>
                    )}
                  </div>

                  <button
                    type="button"
                    className={`ed-step-label ${isActive ? 'is-active' : ''}`}
                    onClick={() => setStepIdx(idx)}
                  >
                    {step.label}
                  </button>

                  {isActive && (
                    <div
                      className="ed-step-card"
                      onClick={() => go(step.route)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') go(step.route);
                      }}
                    >
                      <img
                        src={step.image}
                        alt={step.label}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={handleImgError}
                      />
                      <p>{step.desc}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          6. SECTION E — OFFSET FRAME FEATURE STORY
      ========================================= */}
      <section className="ed-sec ed-about-sec reveal-sec">
        <div className="container ed-about-grid">
          <div className="ed-about-visual">
            <div className="ed-offset-frame" aria-hidden="true" />
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=950&q=85"
              alt="Engineers collaborating around architecture plans"
              className="ed-about-photo"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={handleImgError}
            />
            <div className="ed-exp-badge">
              <strong>94%+</strong>
              <span>ATS Match<br />Readiness</span>
            </div>
          </div>

          <div className="ed-about-copy">
            <span className="ed-eyebrow">WHO WE ARE</span>
            <h2 className="ed-heading">
              Beyond Resumes.
              <br />
              <strong>We Design Careers.</strong>
            </h2>
            <p>
              We believe great career tools do more than check spelling. They surface real hiring
              standards, map weak skills to crisp video lessons, and turn daily focus into
              interview callbacks.
            </p>
            <p>
              From first-year engineering interns to full-stack and AI engineers, CareerOS brings
              together Gemini AI intelligence, verified job feeds, and structured roadmaps in one
              calm workspace.
            </p>

            <div className="ed-about-actions">
              <button
                type="button"
                className="ed-pill-black"
                onClick={() => go('resume-review')}
              >
                Discover Our Platform <span>→</span>
              </button>

              <button
                type="button"
                className="ed-video-preview-btn"
                onClick={() => go('youtube-hub')}
              >
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=70"
                  alt=""
                  aria-hidden="true"
                />
                <span>Explore 300+ Free<br />YouTube Courses</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          7. SECTION F — FULL-WIDTH DARK BANNER
      ========================================= */}
      <section className="ed-banner-sec reveal-sec">
        <img
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85"
          alt=""
          aria-hidden="true"
          className="ed-banner-bg"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleImgError}
        />
        <div className="ed-banner-scrim" aria-hidden="true" />
        <div className="container ed-banner-inner">
          <span className="ed-eyebrow light">CAREER ARCHITECTURE WITH INTENTION</span>
          <h2>
            Beyond Applications.
            <br />
            <strong>We Engineer Opportunities.</strong>
          </h2>
          <p>
            We combine ATS precision, transparent role roadmaps, and real-time Gemini AI guidance
            so every project and resume bullet works harder for your next offer.
          </p>
        </div>
      </section>

      {/* =========================================
          8. SECTION G — CLIENT / ENGINEER STORIES
      ========================================= */}
      <section className="ed-sec ed-stories-sec reveal-sec">
        <div className="container">
          <div className="ed-center-head">
            <span className="ed-eyebrow">ENGINEER STORIES</span>
            <h2 className="ed-heading">
              Great Careers Begin With
              <br />
              <strong>Great Preparation.</strong>
            </h2>
          </div>

          <div className="ed-stories-grid">
            {orderedStories.map((story, idx) => {
              const isLead = idx === 0;
              return (
                <article
                  key={story.id}
                  className={`ed-story-card ${isLead ? 'is-lead' : ''}`}
                >
                  <div className="ed-story-body">
                    <h3>{story.quoteTitle}</h3>
                    <p>{story.quote}</p>
                    <div className="ed-story-meta">
                      <div>
                        <strong>{story.name}</strong>
                        <span>{story.role}</span>
                      </div>
                      <div className="ed-stars" aria-label="5 out of 5 stars">
                        ★★★★★
                      </div>
                    </div>
                  </div>

                  {isLead ? (
                    <div className="ed-story-portrait">
                      <img
                        src={story.image}
                        alt={story.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={handleImgError}
                      />
                    </div>
                  ) : (
                    <img
                      src={story.image}
                      alt={story.name}
                      className="ed-story-avatar"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={handleImgError}
                    />
                  )}
                </article>
              );
            })}
          </div>

          <div className="ed-stories-nav">
            <button
              type="button"
              className="ed-sq-btn"
              aria-label="Previous story"
              onClick={() =>
                setStoryOffset((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
            >
              ‹
            </button>
            <button
              type="button"
              className="ed-sq-btn dark"
              aria-label="Next story"
              onClick={() => setStoryOffset((prev) => (prev + 1) % TESTIMONIALS.length)}
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* =========================================
          9. SECTION H — FREQUENTLY ASKED QUESTIONS
      ========================================= */}
      <section className="ed-sec ed-faq-sec reveal-sec" id="faq">
        <div className="container ed-faq-grid">
          <div className="ed-faq-left">
            <span className="ed-eyebrow">HELP &amp; FAQ</span>
            <h2 className="ed-heading">
              Common
              <br />
              <strong>Questions.</strong>
            </h2>
            <p className="ed-faq-sub">
              Clear answers on PDF resume reviews, Overleaf exports, 24 tech roadmaps, live job
              eligibility, and Gemini AI.
            </p>
            <button
              type="button"
              className="ed-pill-black"
              onClick={() => go('gemini-ai')}
            >
              Ask Gemini AI <span>→</span>
            </button>
          </div>

          <div className="ed-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`ed-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="ed-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span className="ed-faq-q">
                      <span className="ed-faq-num">0{idx + 1}</span>
                      {item.q}
                    </span>
                    <span className="ed-faq-toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div className="ed-faq-panel">
                    <div className="ed-faq-panel-inner">
                      <p>{item.a}</p>
                      <button
                        type="button"
                        className="ed-faq-link"
                        onClick={() => go(item.route)}
                      >
                        {item.actionLabel}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          10. CLEAN LIGHT-GRAY INDEED-STYLE FOOTER
      ========================================= */}
      <footer className="ind-footer">
        <div className="container">
          <div className="ind-footer-grid">
            <div className="ind-footer-help">
              <h2>We&apos;re here to help</h2>
              <p>
                Visit our Help Centre for answers to common questions or contact us directly.
              </p>
              <div className="ind-footer-btns">
                <button
                  type="button"
                  className="ind-help-btn"
                  onClick={() => go('help')}
                >
                  Help Centre
                </button>
                <button
                  type="button"
                  className="ind-help-btn"
                  onClick={() => go('gemini-ai')}
                >
                  Contact support
                </button>
              </div>
            </div>

            <div className="ind-footer-cols">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading} className="ind-footer-col">
                  <h3>{col.heading}</h3>
                  <ul>
                    {col.links.map((lnk) => (
                      <li key={lnk.label}>
                        <button type="button" onClick={() => go(lnk.route)}>
                          {lnk.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="ind-footer-bottom">
            <span>© {new Date().getFullYear()} CareerOS. All rights reserved.</span>
            <div className="ind-footer-legal">
              <button type="button" onClick={() => go('help')}>Privacy</button>
              <button type="button" onClick={() => go('help')}>Terms</button>
              <button type="button" onClick={() => go('help')}>Accessibility</button>
              <button type="button" onClick={() => go('timetable')}>Cookie Preferences</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
