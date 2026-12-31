import React, { useState, useRef, useEffect } from 'react';
import './Navbar.css';

/* =========================================
   FIXED NAVBAR DATA (INCLUDES GEMINI AI IN SERVICES)
========================================= */
const SERVICE_ROUTES = [
  'gemini-ai',
  'resume-review',
  'resume-builder',
  'roadmap',
  'jobs',
  'timetable',
  'youtube-hub',
];

const SERVICE_TABS = [
  
  {
    id: 'career-ai',
    label: 'Career & Resume AI',
    route: 'resume-review',
    items: [
      {
        title: 'Gemini AI Assistant',
        desc: 'Open full Gemini AI chat to find real-time answers to any question.',
        route: 'gemini-ai',
      },
      {
        title: 'Resume Upload & Role Review',
        desc: 'Upload resume, compare with target role, get AI requirements + YouTube videos + notes.',
        route: 'resume-review',
      },
      {
        title: 'ATS Resume Builder',
        desc: 'Build clean white recruiter-ready resumes with instant AI skill-gap sync.',
        route: 'resume-builder',
      },
      {
        title: 'Learning Roadmap',
        desc: 'Interactive milestone-by-milestone engineering learning paths.',
        route: 'roadmap',
      },
      {
        title: 'AI Timetable & To-Do',
        desc: 'Generate personalized study timetables and manage prioritized daily tasks.',
        route: 'timetable',
      },
      {
        title: 'YouTube Skill Improver',
        desc: 'Find accurate YouTube tutorials for weak skills with concise study notes.',
        route: 'youtube-hub',
      },
      {
        title: 'Internet Job Posts',
        desc: 'Discover live remote & global roles with instant resume fit checks.',
        route: 'jobs',
      },
    ],
  },
  {
    id: 'roadmaps',
    label: 'Learning Roadmaps',
    route: 'roadmap',
    items: [
      { title: 'Full-Stack Engineering Path', desc: 'Frontend, APIs, databases, containers, and cloud deployment stages.', route: 'roadmap' },
      { title: 'AI / ML Engineer Path', desc: 'Python, PyTorch, LLMs, RAG pipelines, and model evaluation.', route: 'roadmap' },
      { title: 'Cloud & DevOps Path', desc: 'Linux, Docker, Kubernetes, Terraform, and CI/CD automation.', route: 'roadmap' },
    ],
  },
  {
    id: 'youtube',
    label: 'YouTube Courses & Skills',
    route: 'youtube-hub',
    items: [
      { title: 'Accurate Skill Improver', desc: 'Targeted tutorials matched directly to your missing job skills.', route: 'youtube-hub' },
      { title: 'All YouTube Full Courses', desc: 'Complete free multi-hour courses organized by role and level.', route: 'youtube-hub' },
      { title: 'Video Study Notes', desc: 'Structured takeaways and hands-on checklists for every course.', route: 'resume-review' },
    ],
  },
  {
    id: 'jobs',
    label: 'Internet Job Posts',
    route: 'jobs',
    items: [
      { title: 'Live Global Job Feed', desc: 'Filter software, AI, cloud, and product roles across global companies.', route: 'jobs' },
      { title: 'One-Click Role Review', desc: 'Send any job posting directly into the AI Resume Analyzer.', route: 'resume-review' },
      { title: 'Prep Task Generator', desc: 'Convert target job skills into scheduled timetable blocks.', route: 'timetable' },
    ],
  },
  {
    id: 'productivity',
    label: 'AI Timetable & Voice Bot',
    route: 'timetable',
    items: [
      { title: 'AI Timetable Builder', desc: 'Auto-balance study hours, interview prep, and project sprints.', route: 'timetable' },
      { title: 'Smart To-Do Board', desc: 'Track progress across roadmap items, resume fixes, and videos.', route: 'timetable' },
      { title: 'Gemini AI Workspace', desc: 'Ask any technical, academic, or career question directly to Gemini.', route: 'gemini-ai' },
    ],
  },
  {
    id: 'gemini-ai-tab',
    label: 'AI Assistant',
    route: 'gemini-ai',
    items: [
      {
        title: 'Gemini AI — Ask Anything',
        desc: 'Direct Gemini AI workspace with live web search, code debugging, and file analysis.',
        route: 'gemini-ai',
      },
      {
        title: 'Code & System Design Solver',
        desc: 'Ask Gemini AI to write, explain, or optimize algorithms, React, Node.js, and SQL.',
        route: 'gemini-ai',
      },
      {
        title: 'Resume & Interview Q&A',
        desc: 'Practice mock interview answers and rewrite resume impact bullets with Gemini AI.',
        route: 'gemini-ai',
      },
    ],
  }
];

const SUPPORT_LINKS = [
  { title: 'Ask Gemini AI', desc: 'Instant answers, troubleshooting, and code help powered by Gemini.', route: 'gemini-ai' },
  { title: 'Help Center & FAQ', desc: 'Browse answers for resume reviews, courses, roadmaps, and AI tools.', route: 'help' },
  { title: 'Resume Guide', desc: 'Best practices for ATS keywords and quantified impact.', route: 'resume-review' },
  { title: 'Course Library', desc: 'Explore verified full-length YouTube engineering courses.', route: 'youtube-hub' },
  { title: 'Roadmap Docs', desc: 'Track completion milestones across role-based tracks.', route: 'roadmap' },
  { title: 'CareerOS Blog', desc: 'Read engineering hiring insights, study strategies, and platform updates.', route: 'blog' },
];

const SEARCH_CATALOG = [
  { title: 'Gemini AI Assistant', category: 'Services', desc: 'Ask Gemini AI any question with live web search, code blocks, and file uploads.', route: 'gemini-ai' },
  { title: 'Resume Upload & Target Role Review', category: 'Services', desc: 'Get AI requirements, missing skills, YouTube videos & study notes.', route: 'resume-review' },
  { title: 'ATS Resume Builder', category: 'Services', desc: 'Create recruiter-ready resumes with live preview and PDF export.', route: 'resume-builder' },
  { title: 'Learning Roadmap', category: 'Services', desc: 'Full-Stack, AI/ML, and Cloud DevOps milestone checklists.', route: 'roadmap' },
  { title: 'Internet Job Posts', category: 'Services', desc: 'Search global remote & hybrid tech openings with resume fit check.', route: 'jobs' },
  { title: 'AI Timetable & To-Do Workspace', category: 'Services', desc: 'Generate daily study schedules and manage prioritized tasks.', route: 'timetable' },
  { title: 'YouTube Skill & Course Hub', category: 'Services', desc: 'Pinpoint short tutorials and free multi-hour courses with notes.', route: 'youtube-hub' },
  { title: 'CareerOS Engineering Blog', category: 'Blog', desc: 'Articles on ATS optimization, system design prep, and AI career growth.', route: 'blog' },
  { title: 'Help Center & Documentation', category: 'Help', desc: 'Step-by-step guides, troubleshooting, and voice assistant commands.', route: 'help' },
];

const REGIONS_LIST = [
  { id: 'in-en', shortLabel: 'India – English', fullLabel: 'India – English (English)' },
  { id: 'au-en', shortLabel: 'Australia – English', fullLabel: 'Australia – English (English)' },
  { id: 'br-pt', shortLabel: 'Brazil – Português', fullLabel: 'Brazil – Português (Portuguese)' },
  { id: 'ca-en', shortLabel: 'Canada – English', fullLabel: 'Canada – English (English)' },
  { id: 'ca-fr', shortLabel: 'Canada – Français', fullLabel: 'Canada – Français (French)' },
  { id: 'cn-zh', shortLabel: 'China – 中文', fullLabel: 'China – 中文 (Simplified Chinese)' },
  { id: 'fr-fr', shortLabel: 'France – Français', fullLabel: 'France – Français (French)' },
  { id: 'de-de', shortLabel: 'Germany – Deutsch', fullLabel: 'Germany – Deutsch (German)' },
  { id: 'id-id', shortLabel: 'Indonesia – Bahasa', fullLabel: 'Indonesia – Bahasa (Indonesian)' },
  { id: 'it-it', shortLabel: 'Italy – Italiano', fullLabel: 'Italy – Italiano (Italian)' },
  { id: 'jp-ja', shortLabel: 'Japan – 日本語', fullLabel: 'Japan – 日本語 (Japanese)' },
  { id: 'uk-en', shortLabel: 'United Kingdom – English', fullLabel: 'United Kingdom – English (English)' },
  { id: 'us-en', shortLabel: 'United States – English', fullLabel: 'United States – English (English)' },
];

function getClientDeviceSummary() {
  if (typeof navigator === 'undefined') return 'Web Browser';
  const ua = navigator.userAgent;
  const browser = ua.includes('Edg')
    ? 'Microsoft Edge'
    : ua.includes('Chrome')
      ? 'Google Chrome'
      : ua.includes('Firefox')
        ? 'Mozilla Firefox'
        : ua.includes('Safari')
          ? 'Safari'
          : 'Web Browser';
  const os = ua.includes('Windows')
    ? 'Windows'
    : ua.includes('Mac')
      ? 'macOS'
      : ua.includes('Android')
        ? 'Android'
        : ua.includes('iPhone') || ua.includes('iPad')
          ? 'iOS'
          : ua.includes('Linux')
            ? 'Linux'
            : 'Desktop';
  return `${browser} · ${os}`;
}

function resolveRouteFromQuery(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return null;
  if (q.includes('gemini') || q.includes('ask ai') || q.includes('chatbot')) return 'gemini-ai';
  const direct = SEARCH_CATALOG.find(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q)
  );
  if (direct) return direct.route;
  if (q.includes('road')) return 'roadmap';
  if (q.includes('build')) return 'resume-builder';
  if (q.includes('resume') || q.includes('review') || q.includes('ats')) return 'resume-review';
  if (q.includes('job') || q.includes('hire') || q.includes('career')) return 'jobs';
  if (q.includes('time') || q.includes('todo') || q.includes('schedule')) return 'timetable';
  if (q.includes('help') || q.includes('faq')) return 'help';
  if (q.includes('blog') || q.includes('article')) return 'blog';
  return 'gemini-ai';
}

export function SiteNavbar({ activeRoute = 'landing', onNavigate }) {
  const [activePanel, setActivePanel] = useState(null);
  const [activeCat, setActiveCat] = useState(SERVICE_TABS[0].id);
  const [query, setQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState(REGIONS_LIST[0]);

  const [authUser, setAuthUser] = useState(() => {
    try {
      const saved = localStorage.getItem('careeros_auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [botInput, setBotInput] = useState('');
  const [botListening, setBotListening] = useState(false);
  const [botVoiceOn, setBotVoiceOn] = useState(true);
  const [botMessages, setBotMessages] = useState([
    {
      from: 'bot',
      text: 'Hello! I am your CareerOS AI Bot. Say "Open Gemini AI" to ask any question, or open Resume Review, Jobs, Roadmaps, or YouTube courses.',
    },
  ]);

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const recRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActivePanel(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setActivePanel(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (activePanel === 'search' && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [activePanel]);

  const currentCat = SERVICE_TABS.find((c) => c.id === activeCat) || SERVICE_TABS[0];

  const closePanel = () => setActivePanel(null);

  const togglePanel = (panelName) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActivePanel((prev) => {
      if (prev === panelName) {
        if (panelName === 'search') setQuery('');
        return null;
      }
      return panelName;
    });
  };

  const go = (route) => {
    setActivePanel(null);
    setQuery('');
    if (typeof onNavigate === 'function') {
      onNavigate(route);
    }
  };

  const trimmedQuery = query.trim().toLowerCase();
  const filteredResults = trimmedQuery
    ? SEARCH_CATALOG.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmedQuery) ||
          item.category.toLowerCase().includes(trimmedQuery) ||
          item.desc.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const submitSearch = (e) => {
    e.preventDefault();
    const targetRoute = resolveRouteFromQuery(query);
    if (targetRoute) go(targetRoute);
  };

  const handlePlatformLogin = (provider) => {
    const providerProfiles = {
      Google: {
        name: 'Aarav Sharma',
        email: 'aarav.sharma@gmail.com',
        platform: 'Google',
        platformKey: 'google',
        authMethod: 'Google OAuth 2.0',
        targetRole: 'Full-Stack Software Engineer',
      },
      GitHub: {
        name: 'Aarav Sharma',
        email: 'aarav-dev@users.noreply.github.com',
        platform: 'GitHub',
        platformKey: 'github',
        authMethod: 'GitHub OAuth App',
        targetRole: 'Full-Stack Software Engineer',
      },
      LinkedIn: {
        name: 'Aarav Sharma',
        email: 'aarav.sharma@linkedin-mail.com',
        platform: 'LinkedIn',
        platformKey: 'linkedin',
        authMethod: 'LinkedIn OpenID Connect',
        targetRole: 'Full-Stack Software Engineer',
      },
      Microsoft: {
        name: 'Aarav Sharma',
        email: 'aarav.sharma@outlook.com',
        platform: 'Microsoft',
        platformKey: 'microsoft',
        authMethod: 'Microsoft Entra ID (SSO)',
        targetRole: 'Cloud & DevOps Engineer',
      },
    };

    const base = providerProfiles[provider];
    const now = new Date();
    const userObj = {
      ...base,
      initials: base.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
      accountStatus: 'Verified & Active',
      userId: `USR-${Math.floor(100000 + Math.random() * 900000)}`,
      sessionId: `COS-${Math.floor(100000 + Math.random() * 900000)}`,
      loginTime: `${now.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })} · ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      device: getClientDeviceSummary(),
      plan: 'CareerOS Pro',
    };

    setAuthUser(userObj);
    try {
      localStorage.setItem('careeros_auth_user', JSON.stringify(userObj));
    } catch {
      /* ignore storage errors */
    }
  };

  const handleSignOut = () => {
    setAuthUser(null);
    try {
      localStorage.removeItem('careeros_auth_user');
    } catch {
      /* ignore storage errors */
    }
  };

  const speakText = (text) => {
    if (!botVoiceOn || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.04;
    window.speechSynthesis.speak(utterance);
  };

  const sendBotCommand = (rawText) => {
    const text = rawText.trim();
    if (!text) return;
    const low = text.toLowerCase();
    let reply =
      'I can jump to any page for you. Try "Gemini AI", "Resume review", "Resume builder", "Learning roadmap", "Job posts", "AI timetable", "Blog", or "Help".';

    if (low.includes('gemini') || low.includes('ask ai')) {
      if (typeof onNavigate === 'function') onNavigate('gemini-ai');
      reply = 'Opened the Gemini AI workspace so you can ask any question directly.';
    } else if (low.includes('roadmap')) {
      if (typeof onNavigate === 'function') onNavigate('roadmap');
      reply = 'Opened Learning Roadmaps for your target engineering track.';
    } else if (low.includes('build')) {
      if (typeof onNavigate === 'function') onNavigate('resume-builder');
      reply = 'Opened the ATS Resume Builder.';
    } else if (low.includes('resume') || low.includes('review')) {
      if (typeof onNavigate === 'function') onNavigate('resume-review');
      reply = 'Opened Resume Upload & Role Review with AI suggestions and YouTube study notes.';
    } else if (low.includes('job')) {
      if (typeof onNavigate === 'function') onNavigate('jobs');
      reply = `Opened live Internet Job Posts for ${selectedRegion.shortLabel}.`;
    } else if (low.includes('time') || low.includes('todo') || low.includes('schedule')) {
      if (typeof onNavigate === 'function') onNavigate('timetable');
      reply = 'Opened your AI Timetable & To-Do Workspace.';
    } else if (low.includes('youtube') || low.includes('course') || low.includes('video')) {
      if (typeof onNavigate === 'function') onNavigate('youtube-hub');
      reply = 'Opened the YouTube Skill Improver & All Courses Hub.';
    } else if (low.includes('help') || low.includes('faq')) {
      if (typeof onNavigate === 'function') onNavigate('help');
      reply = 'Opened the Help Center & FAQ page.';
    } else if (low.includes('blog')) {
      if (typeof onNavigate === 'function') onNavigate('blog');
      reply = 'Opened the CareerOS Blog page.';
    } else if (low.includes('landing')) {
      if (typeof onNavigate === 'function') onNavigate('landing');
      reply = 'Opened the main CareerOS overview page.';
    }

    setBotMessages((prev) => [...prev, { from: 'user', text }, { from: 'bot', text: reply }]);
    speakText(reply);
    setBotInput('');
  };

  const toggleBotMic = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setBotMessages((prev) => [
        ...prev,
        { from: 'bot', text: 'Voice recognition is not supported in this browser. Please type your request below.' },
      ]);
      return;
    }
    if (botListening && recRef.current) {
      recRef.current.stop();
      setBotListening(false);
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.onstart = () => setBotListening(true);
    rec.onend = () => setBotListening(false);
    rec.onresult = (e) => sendBotCommand(e.results[0][0].transcript);
    recRef.current = rec;
    rec.start();
  };

  const isSearchActive = activePanel === 'search';
  const isOnServicePage = SERVICE_ROUTES.includes(activeRoute);

  return (
    <header className={`ent-header ${isSearchActive ? 'is-searching' : ''}`} ref={headerRef}>
      <div className="ent-bar">
        <div className={`ent-logo-zone ${isSearchActive ? 'is-tinted' : ''}`}>
          <button type="button" className="ent-logo" onClick={() => go('landing')} aria-label="CareerOS">
            <svg width="24" height="24" viewBox="0 0 21 21" className="ms-brand-squares" aria-hidden="true">
              <rect x="1" y="1" width="9" height="9" fill="#f25022" />
              <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
              <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
              <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
            </svg>
            <span className="ms-brand-wordmark">CareerPath</span>
          </button>
        </div>

        {!isSearchActive ? (
          <div className="ent-center-nav">
            <span className="ent-sep" />
            <nav className="ent-nav" aria-label="Main navigation">
              <button
                type="button"
                className={`ent-link ${activePanel === 'services' ? 'is-open' : ''} ${isOnServicePage ? 'is-current' : ''}`}
                onClick={togglePanel('services')}
              >
                Services
                <svg className={`ent-chev ${activePanel === 'services' ? 'up' : ''}`} width="14" height="14" viewBox="0 0 12 12">
                  <path d="M2.5 4.2L6 7.7L9.5 4.2" stroke="currentColor" strokeWidth="1.3" fill="none" />
                </svg>
              </button>

              <button
                type="button"
                className={`ent-link ${activePanel === 'support' ? 'is-open' : ''}`}
                onClick={togglePanel('support')}
              >
                Support
                <svg className={`ent-chev ${activePanel === 'support' ? 'up' : ''}`} width="14" height="14" viewBox="0 0 12 12">
                  <path d="M2.5 4.2L6 7.7L9.5 4.2" stroke="currentColor" strokeWidth="1.3" fill="none" />
                </svg>
              </button>

              <button
                type="button"
                className={`ent-link ${activeRoute === 'blog' ? 'is-current' : ''}`}
                onClick={() => go('blog')}
              >
                Blog
              </button>

              <button
                type="button"
                className={`ent-link ${activeRoute === 'help' ? 'is-current' : ''}`}
                onClick={() => go('help')}
              >
                Help
              </button>
            </nav>
          </div>
        ) : (
          <form className="inline-search-bar" onSubmit={submitSearch}>
            <input
              ref={searchInputRef}
              type="text"
              className="inline-search-input"
              placeholder="Search Gemini AI, Roadmaps, Jobs, Courses..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="inline-search-action" aria-label="Submit search">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20L16.2 16.2" />
              </svg>
            </button>
            <button
              type="button"
              className="inline-search-action inline-search-close"
              onClick={togglePanel('search')}
              aria-label="Close search"
            >
              ✕
            </button>
          </form>
        )}

        <div className="ent-right">
          {!isSearchActive && (
            <button
              type="button"
              className="ent-icon"
              aria-label="Search"
              onClick={togglePanel('search')}
            >
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20L16.2 16.2" />
              </svg>
            </button>
          )}

          <button
            type="button"
            className={`ent-icon ${activePanel === 'bot' ? 'is-active' : ''}`}
            aria-label="AI Chat & Voice Bot"
            aria-expanded={activePanel === 'bot'}
            onClick={togglePanel('bot')}
          >
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 5h16v11H8l-4 4V5z" />
              <path d="M8 9h8M8 12.5h5" />
            </svg>
          </button>

          <button
            type="button"
            className={`ent-icon ${activePanel === 'region' ? 'is-active' : ''}`}
            aria-label="Region & Language"
            aria-expanded={activePanel === 'region'}
            onClick={togglePanel('region')}
          >
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9" />
              <ellipse cx="12" cy="12" rx="4" ry="9" />
              <path d="M3.5 9h17M3.5 15h17" />
            </svg>
          </button>

          {!authUser ? (
            <button
              type="button"
              className={`ent-signin-btn ${activePanel === 'auth' ? 'is-active' : ''}`}
              aria-expanded={activePanel === 'auth'}
              onClick={togglePanel('auth')}
            >
              Sign In
            </button>
          ) : (
            <button
              type="button"
              className={`ent-signed-btn ${activePanel === 'auth' ? 'is-active' : ''}`}
              aria-expanded={activePanel === 'auth'}
              onClick={togglePanel('auth')}
            >
              <span className="ent-user-dot">{authUser.initials}</span>
              <span className="ent-user-name">{authUser.name.split(' ')[0]}</span>
            </button>
          )}

          {!isSearchActive && (
            <button
              type="button"
              className="ent-burger"
              aria-label="Menu"
              onClick={togglePanel('mobile')}
            >
              {activePanel === 'mobile' ? '✕' : '☰'}
            </button>
          )}
        </div>
      </div>

      {isSearchActive && trimmedQuery.length > 0 && (
        <div className="inline-search-dropdown">
          <div className="inline-search-results">
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <button type="button" key={item.title} className="inline-search-row" onClick={() => go(item.route)}>
                  <div>
                    <span className="inline-search-cat">{item.category}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                  <span className="inline-search-arrow">→</span>
                </button>
              ))
            ) : (
              <div className="inline-search-empty">
                No direct match for "{query}". Press Enter to ask Gemini AI.
              </div>
            )}
          </div>
        </div>
      )}

      {activePanel === 'services' && (
        <div className="mega-drop">
          <div className="mega-services">
            <aside className="mega-side">
              <div className="mega-side-list">
                {SERVICE_TABS.map((cat) => (
                  <button
                    type="button"
                    key={cat.id}
                    className={`mega-side-btn ${activeCat === cat.id ? 'active' : ''}`}
                    onMouseEnter={() => setActiveCat(cat.id)}
                    onClick={() => {
                      if (cat.id === 'gemini-ai-tab') {
                        go('gemini-ai');
                      } else {
                        setActiveCat(cat.id);
                      }
                    }}
                  >
                    {cat.id === 'gemini-ai-tab' ? (
                      <span className="mega-gemini-label">
                        {/* <span className="mega-gemini-star" aria-hidden="true"></span> */}
                        {cat.label}
                      </span>
                    ) : (
                      cat.label
                    )}
                  </button>
                ))}
              </div>
              <button type="button" className="mega-cta" onClick={() => go(currentCat.route)}>
                <span>{currentCat.id === 'gemini-ai-tab' ? 'Launch Gemini AI' : 'Explore all services'}</span>
                <span>→</span>
              </button>
            </aside>
            <section className="mega-body">
              <button type="button" className="mega-title" onClick={() => go(currentCat.route)}>
                <span>{currentCat.label}</span>
                <span>→</span>
              </button>
              <div className="mega-grid">
                {currentCat.items.map((item) => (
                  <button type="button" key={item.title} className="mega-item" onClick={() => go(item.route)}>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {activePanel === 'support' && (
        <div className="mega-drop">
          <div className="mega-support">
            <aside className="mega-sup-left">
              <h2>Support</h2>
              <button type="button" className="mega-blue-link" onClick={() => go('help')}>
                Visit Help Center →
              </button>
            </aside>
            <div className="mega-grid">
              {SUPPORT_LINKS.map((s) => (
                <button type="button" key={s.title} className="mega-item" onClick={() => go(s.route)}>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activePanel === 'bot' && (
        <div className="nav-popover nav-bot-window" role="dialog" aria-label="AI Assistant Window">
          <div className="nav-bot-head">
            <div>
              <strong>CareerOS AI Bot</strong>
              <small>{botListening ? 'Listening via Microphone...' : 'Chat & Voice Multi-Tasking Ready'}</small>
            </div>
            <div className="nav-bot-head-actions">
              <button
                type="button"
                className="nav-bot-toggle"
                onClick={() => setBotVoiceOn((v) => !v)}
                title="Toggle voice output"
              >
                {botVoiceOn ? '🔊' : '🔇'}
              </button>
              <button type="button" className="nav-bot-close" onClick={closePanel} aria-label="Close AI Bot">
                ✕
              </button>
            </div>
          </div>

          <div className="nav-bot-quick">
            <button type="button" onClick={() => go('gemini-ai')}> Gemini AI</button>
            <button type="button" onClick={() => sendBotCommand('Open resume review')}>Resume AI</button>
            <button type="button" onClick={() => sendBotCommand('Open youtube courses')}>YT Courses</button>
            <button type="button" onClick={() => sendBotCommand('Open blog')}>Blog</button>
          </div>

          <div className="nav-bot-messages">
            {botMessages.map((msg, idx) => (
              <div key={idx} className={`nav-bot-bubble ${msg.from}`}>
                {msg.text}
              </div>
            ))}
          </div>

          <form
            className="nav-bot-form"
            onSubmit={(e) => {
              e.preventDefault();
              sendBotCommand(botInput);
            }}
          >
            <button
              type="button"
              className={`nav-bot-mic ${botListening ? 'is-live' : ''}`}
              onClick={toggleBotMic}
              title="Speak command"
            >
              🎤
            </button>
            <input
              type="text"
              placeholder="Ask AI or navigate to a page..."
              value={botInput}
              onChange={(e) => setBotInput(e.target.value)}
              autoFocus
            />
            <button type="submit" className="nav-bot-send">
              →
            </button>
          </form>
        </div>
      )}

      {activePanel === 'region' && (
        <div className="nav-popover region-sheet" role="dialog" aria-label="Select region">
          <div className="region-current-header">
            <span className="region-current-label">Your current region is:</span>
            <strong className="region-current-value">{selectedRegion.shortLabel}</strong>
          </div>

          <div className="region-subheader">Select a different region:</div>

          <div className="region-scroll-list">
            {REGIONS_LIST.filter((r) => r.id !== selectedRegion.id).map((reg) => (
              <button
                key={reg.id}
                type="button"
                className="region-row-btn"
                onClick={() => {
                  setSelectedRegion(reg);
                  closePanel();
                }}
              >
                {reg.fullLabel}
              </button>
            ))}
          </div>
        </div>
      )}

      {activePanel === 'auth' && (
        <div className="nav-popover auth-window" role="dialog" aria-label="CareerOS Account Sign In">
          {!authUser ? (
            <>
              <div className="auth-dark-head">
                <div>
                  <span className="auth-eyebrow">CAREEROS ACCOUNT</span>
                  <h3>Log in to your account</h3>
                </div>
                <button
                  type="button"
                  className="auth-close-light"
                  onClick={closePanel}
                  aria-label="Close login popup"
                >
                  ✕
                </button>
              </div>

              <div className="auth-login-hub">
                <p className="auth-hub-note">
                  Choose a platform to sign in and sync your Gemini AI chats, resume reviews, and roadmaps.
                </p>

                <div className="auth-provider-list">
                  <button
                    type="button"
                    className="auth-provider-btn"
                    onClick={() => handlePlatformLogin('Google')}
                  >
                    <span className="provider-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24">
                        <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C17.1 3.3 14.8 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12S6.7 21.6 12 21.6c6.9 0 9.2-4.8 9.2-7.3 0-.5-.1-.9-.1-1.3H12z" />
                      </svg>
                    </span>
                    <span className="provider-label">Continue with Google</span>
                    <span className="provider-arrow">→</span>
                  </button>

                  <button
                    type="button"
                    className="auth-provider-btn"
                    onClick={() => handlePlatformLogin('GitHub')}
                  >
                    <span className="provider-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#161616">
                        <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
                      </svg>
                    </span>
                    <span className="provider-label">Continue with GitHub</span>
                    <span className="provider-arrow">→</span>
                  </button>

                  <button
                    type="button"
                    className="auth-provider-btn"
                    onClick={() => handlePlatformLogin('LinkedIn')}
                  >
                    <span className="provider-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </span>
                    <span className="provider-label">Continue with LinkedIn</span>
                    <span className="provider-arrow">→</span>
                  </button>

                  <button
                    type="button"
                    className="auth-provider-btn"
                    onClick={() => handlePlatformLogin('Microsoft')}
                  >
                    <span className="provider-icon">
                      <svg width="19" height="19" viewBox="0 0 21 21">
                        <rect x="1" y="1" width="9" height="9" fill="#f25022" />
                        <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
                        <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
                        <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
                      </svg>
                    </span>
                    <span className="provider-label">Continue with Microsoft</span>
                    <span className="provider-arrow">→</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="auth-dark-head">
                <div className="auth-user-summary">
                  <div className="auth-avatar">{authUser.initials}</div>
                  <div>
                    <span className="auth-status-pill">● {authUser.accountStatus}</span>
                    <h3>{authUser.name}</h3>
                    <p>{authUser.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="auth-close-light"
                  onClick={closePanel}
                  aria-label="Close account window"
                >
                  ✕
                </button>
              </div>

              <div className="auth-platform-banner">
                <span>Logged in via</span>
                <strong className={`platform-pill pill-${authUser.platformKey}`}>
                  {authUser.platform}
                </strong>
              </div>

              <div className="auth-details-scroll">
                <div className="auth-details-card">
                  <div className="auth-section-title">AUTHENTICATION DETAILS</div>
                  <div className="auth-detail-row">
                    <span>User Name</span>
                    <strong>{authUser.name}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Email</span>
                    <strong>{authUser.email}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Login Platform</span>
                    <strong>{authUser.platform}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Auth Protocol</span>
                    <strong>{authUser.authMethod}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Account Status</span>
                    <strong className="auth-verified-text">{authUser.accountStatus}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>User ID</span>
                    <strong>{authUser.userId}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Session ID</span>
                    <strong>{authUser.sessionId}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Login Time</span>
                    <strong>{authUser.loginTime}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Device</span>
                    <strong>{authUser.device}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Target Role</span>
                    <strong>{authUser.targetRole}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Active Region</span>
                    <strong>{selectedRegion.shortLabel}</strong>
                  </div>
                  <div className="auth-detail-row">
                    <span>Workspace Plan</span>
                    <strong className="auth-plan-text">{authUser.plan}</strong>
                  </div>
                </div>

                <div className="auth-quick-links">
                  <button type="button" onClick={() => go('gemini-ai')}>
                    <span> Gemini AI Assistant</span>
                    <span>→</span>
                  </button>
                  <button type="button" onClick={() => go('resume-review')}>
                    <span>Resume Upload & Role Review</span>
                    <span>→</span>
                  </button>
                  <button type="button" onClick={() => go('resume-builder')}>
                    <span>ATS Resume Builder</span>
                    <span>→</span>
                  </button>
                  <button type="button" onClick={() => go('timetable')}>
                    <span>AI Timetable & To-Do</span>
                    <span>→</span>
                  </button>
                </div>
              </div>

              <div className="auth-footer-bar">
                <button type="button" className="auth-signout-btn" onClick={handleSignOut}>
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {activePanel === 'mobile' && (
        <div className="mobile-drawer">
          <button type="button" onClick={() => go('gemini-ai')}> Gemini AI</button>
          <button type="button" onClick={togglePanel('services')}>Services</button>
          <button type="button" onClick={togglePanel('support')}>Support</button>
          <button type="button" onClick={() => go('blog')}>Blog</button>
          <button type="button" onClick={() => go('help')}>Help</button>
        </div>
      )}

      {activePanel && activePanel !== 'search' && (
        <div className="mega-scrim" onClick={closePanel} />
      )}
    </header>
  );
}

export default SiteNavbar;
