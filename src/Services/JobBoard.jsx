import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import './JobBoard.css';

const SAVED_KEY = 'careeros_rt_saved_jobs_v1';
const CACHE_PREFIX = 'careeros_rt_jobs_cache_v1_';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10-minute session cache
const AUTO_POLL_MS = 5 * 60 * 1000; // Auto-sync every 5 minutes

const getEnv = (viteKey, craKey) =>
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[viteKey]) ||
  (typeof process !== 'undefined' && process.env && process.env[craKey]) ||
  '';

const RAPIDAPI_KEY = getEnv('VITE_RAPIDAPI_KEY', 'REACT_APP_RAPIDAPI_KEY').trim();
const ADZUNA_APP_ID = getEnv('VITE_ADZUNA_APP_ID', 'REACT_APP_ADZUNA_APP_ID').trim();
const ADZUNA_APP_KEY = getEnv('VITE_ADZUNA_APP_KEY', 'REACT_APP_ADZUNA_APP_KEY').trim();

/* ---------- Helpers ---------- */
function getInitials(name = 'CO') {
  return (
    String(name)
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || 'JB'
  );
}

function hashColor(str = '') {
  const palette = [
    '#0a66c2',
    '#190061',
    '#0f766e',
    '#4f46e5',
    '#ea580c',
    '#be123c',
    '#15803d',
    '#1e293b',
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
}

function parseTimestamp(dateInput) {
  if (!dateInput) return 0;
  const ts = typeof dateInput === 'number' ? dateInput * 1000 : Date.parse(dateInput);
  return Number.isNaN(ts) ? 0 : ts;
}

function formatRelativeDate(dateInput) {
  const ts = parseTimestamp(dateInput);
  if (!ts) return 'Recently';
  const mins = Math.max(1, Math.floor((Date.now() - ts) / 60_000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

function stripTags(html = '') {
  return String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#8211;|&ndash;/gi, '–')
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function detectJobKind(title = '', typeStr = '', levelStr = '') {
  const combined = `${title} ${typeStr} ${levelStr}`.toLowerCase();
  if (/(intern|internship|trainee|apprentice|co-op)/i.test(combined)) return 'Internship';
  if (/(contract|freelance|part[\s-]?time)/i.test(combined)) return 'Contract';
  return 'Full-Time';
}

function detectWorkMode(location = '', remoteFlag = false, title = '') {
  const combined = `${location} ${title}`.toLowerCase();
  if (remoteFlag || /remote|anywhere|worldwide|wfh/i.test(combined)) return 'Remote';
  if (/hybrid/i.test(combined)) return 'Hybrid';
  return 'On-site';
}

function extractSkills(title = '', tags = [], rawText = '') {
  const cleanTags = (Array.isArray(tags) ? tags : [])
    .map((t) => String(t).trim())
    .filter((t) => t.length > 1 && t.length <= 24);

  const dictionary = [
    'React',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express',
    'Python',
    'Java',
    'C++',
    'Go',
    'SQL',
    'PostgreSQL',
    'MySQL',
    'MongoDB',
    'Redis',
    'Docker',
    'Kubernetes',
    'AWS',
    'FastAPI',
    'PyTorch',
    'Next.js',
    'GraphQL',
    'Git',
    'CI/CD',
    'Linux',
    'REST APIs',
  ];

  const haystack = `${title} ${stripTags(rawText)}`.toLowerCase();
  const matched = dictionary.filter((kw) => haystack.includes(kw.toLowerCase()));
  return [...new Set([...cleanTags, ...matched])].slice(0, 6);
}

function inferEligibility({ title, rawText, location, jobKind, level, skills }) {
  const text = stripTags(rawText);
  const yrsMatch = text.match(/(\d+\s*[\-–+to]+\s*\d*\s*years?|\d+\+\s*years?)/i);
  const degreeMatch = text.match(
    /(b\.?\s?tech|b\.?\s?e\.?|bachelor'?s?|master'?s?|m\.?\s?tech|computer science|bs\/ms|mca)/i
  );
  const isIntern = jobKind === 'Internship';
  const isSenior = /(senior|staff|lead|principal|manager|director)/i.test(`${title} ${level}`);

  return {
    degree: degreeMatch
      ? 'B.Tech / B.E / Bachelor’s / Master’s in Computer Science or related field'
      : isIntern
      ? 'Pursuing B.Tech / B.E / BS / MCA in CS, IT, or related field'
      : 'Bachelor’s in CS/IT or equivalent hands-on engineering experience',
    batch: isIntern
      ? 'Current Students (2026 / 2027 / 2028 Batches)'
      : isSenior
      ? 'Experienced Graduates'
      : 'Recent Graduates & Early-Career Engineers',
    experience: yrsMatch
      ? `${yrsMatch[1]} relevant experience`
      : isIntern
      ? '0–1 yr (Student / Fresher eligible)'
      : level && level !== 'Any'
      ? level
      : isSenior
      ? '3+ years professional experience'
      : '0–2 years experience',
    criteria:
      skills.length > 0
        ? `Proficiency in ${skills.slice(0, 4).join(', ')}`
        : 'Strong programming, problem-solving, and software engineering fundamentals',
    locationEligibility: location || 'Remote / Open Location',
  };
}

function formatSalary(min, max, currency = 'USD', period = '') {
  if (!min && !max) return 'Not disclosed';
  const fmt = (n) => Number(n).toLocaleString();
  const suffix = period ? ` / ${period}` : '';
  if (min && max) return `${currency} ${fmt(min)} – ${fmt(max)}${suffix}`;
  return `${currency} ${fmt(min || max)}${suffix}`;
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/* ---------- Real-Time Job API Connectors ---------- */
async function fetchJobicy(query, jobKind, signal) {
  const url = new URL('https://jobicy.com/api/jobs');
  url.searchParams.set('count', '20');
  if (query.trim().length >= 2) {
    url.searchParams.set('tag', query.trim().slice(0, 60));
  } else {
    url.searchParams.set('industry', 'engineering');
  }
  if (jobKind === 'Internship') url.searchParams.set('type', 'internship');
  else if (jobKind === 'Full-Time') url.searchParams.set('type', 'full-time');

  const res = await fetch(url.toString(), { signal });
  if (!res.ok) throw new Error(`Jobicy HTTP ${res.status}`);
  const data = await res.json();

  return (data.jobs || []).map((j) => {
    const typeLabel = Array.isArray(j.jobType) ? j.jobType.join(', ') : String(j.jobType || '');
    const kind = detectJobKind(j.jobTitle, typeLabel, j.jobLevel);
    const loc = j.jobGeo || 'Remote · Worldwide';
    const skills = extractSkills(j.jobTitle, j.jobIndustry, j.jobDescription || j.jobExcerpt);

    return {
      id: `jobicy-${j.id}`,
      role: stripTags(j.jobTitle),
      company: stripTags(j.companyName || 'Remote Employer'),
      location: loc,
      logoUrl: j.companyLogo || '',
      logoBg: hashColor(j.companyName),
      logoText: getInitials(j.companyName),
      department: Array.isArray(j.jobIndustry) ? j.jobIndustry[0] || 'Engineering' : 'Engineering',
      jobKind: kind,
      workMode: 'Remote',
      salary: formatSalary(j.salaryMin, j.salaryMax, j.salaryCurrency || 'USD', j.salaryPeriod),
      posted: formatRelativeDate(j.pubDate),
      postedTs: parseTimestamp(j.pubDate),
      source: 'Jobicy',
      skills,
      summary: stripTags(j.jobExcerpt || j.jobDescription || '').slice(0, 600),
      eligibility: inferEligibility({
        title: j.jobTitle,
        rawText: j.jobDescription || j.jobExcerpt,
        location: loc,
        jobKind: kind,
        level: j.jobLevel || '',
        skills,
      }),
    };
  });
}

async function fetchArbeitnow(signal) {
  const res = await fetch('https://www.arbeitnow.com/api/job-board-api', { signal });
  if (!res.ok) throw new Error(`Arbeitnow HTTP ${res.status}`);
  const data = await res.json();

  return (data.data || []).slice(0, 25).map((j) => {
    const types = Array.isArray(j.job_types) ? j.job_types.join(' ') : '';
    const kind = detectJobKind(j.title, types);
    const loc = j.location || (j.remote ? 'Remote' : 'Global');
    const skills = extractSkills(j.title, j.tags, j.description);

    return {
      id: `arb-${j.slug}`,
      role: stripTags(j.title),
      company: stripTags(j.company_name || 'Hiring Company'),
      location: loc,
      logoUrl: '',
      logoBg: hashColor(j.company_name),
      logoText: getInitials(j.company_name),
      department: 'ATS Direct Feed',
      jobKind: kind,
      workMode: detectWorkMode(loc, j.remote, j.title),
      salary: 'Not disclosed',
      posted: formatRelativeDate(j.created_at),
      postedTs: parseTimestamp(j.created_at),
      source: 'Arbeitnow',
      skills,
      summary: stripTags(j.description || '').slice(0, 600),
      eligibility: inferEligibility({
        title: j.title,
        rawText: j.description,
        location: loc,
        jobKind: kind,
        level: (j.job_types || [])[0] || '',
        skills,
      }),
    };
  });
}

async function fetchRemotive(query, signal) {
  const url = new URL('https://remotive.com/api/remote-jobs');
  url.searchParams.set('limit', '20');
  if (query.trim()) url.searchParams.set('search', query.trim());
  else url.searchParams.set('category', 'software-dev');

  const res = await fetch(url.toString(), { signal });
  if (!res.ok) throw new Error(`Remotive HTTP ${res.status}`);
  const data = await res.json();

  return (data.jobs || []).map((j) => {
    const kind = detectJobKind(j.title, j.job_type);
    const loc = j.candidate_required_location || 'Remote · Worldwide';
    const skills = extractSkills(j.title, j.tags, j.description);

    return {
      id: `rem-${j.id}`,
      role: stripTags(j.title),
      company: stripTags(j.company_name || 'Remote Company'),
      location: loc,
      logoUrl: j.company_logo_url || j.company_logo || '',
      logoBg: hashColor(j.company_name),
      logoText: getInitials(j.company_name),
      department: j.category || 'Software Development',
      jobKind: kind,
      workMode: 'Remote',
      salary: j.salary || 'Not disclosed',
      posted: formatRelativeDate(j.publication_date),
      postedTs: parseTimestamp(j.publication_date),
      source: 'Remotive',
      skills,
      summary: stripTags(j.description || '').slice(0, 600),
      eligibility: inferEligibility({
        title: j.title,
        rawText: j.description,
        location: loc,
        jobKind: kind,
        level: j.job_type ? j.job_type.replace('_', ' ') : '',
        skills,
      }),
    };
  });
}

async function fetchJSearch(query, location, signal) {
  if (!RAPIDAPI_KEY) return [];
  const q = `${query.trim() || 'Software Engineer Intern'} in ${location.trim() || 'India'}`;
  const url = new URL('https://jsearch.p.rapidapi.com/search');
  url.searchParams.set('query', q);
  url.searchParams.set('page', '1');
  url.searchParams.set('num_pages', '1');
  url.searchParams.set('country', 'in');
  url.searchParams.set('date_posted', 'week');

  const res = await fetch(url.toString(), {
    signal,
    headers: {
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': 'jsearch.p.rapidapi.com',
    },
  });
  if (!res.ok) throw new Error(`JSearch HTTP ${res.status}`);
  const data = await res.json();

  return (data.data || []).map((j) => {
    const loc = [j.job_city, j.job_state, j.job_country].filter(Boolean).join(', ') || 'Remote';
    const kind = detectJobKind(j.job_title, j.job_employment_type);
    const skills = extractSkills(j.job_title, j.job_required_skills || [], j.job_description || '');
    const quals = (j.job_highlights?.Qualifications || []).slice(0, 2).join(' · ');

    return {
      id: `js-${j.job_id}`,
      role: j.job_title,
      company: j.employer_name || 'Company',
      location: loc,
      logoUrl: j.employer_logo || '',
      logoBg: hashColor(j.employer_name),
      logoText: getInitials(j.employer_name),
      department: j.job_publisher || 'Engineering',
      jobKind: kind,
      workMode: detectWorkMode(loc, j.job_is_remote, j.job_title),
      salary: formatSalary(
        j.job_min_salary,
        j.job_max_salary,
        j.job_salary_currency || 'INR',
        j.job_salary_period
      ),
      posted: formatRelativeDate(j.job_posted_at_datetime_utc),
      postedTs: parseTimestamp(j.job_posted_at_datetime_utc),
      source: j.job_publisher || 'LinkedIn / Indeed',
      skills,
      summary: stripTags(j.job_description || '').slice(0, 600),
      eligibility: {
        ...inferEligibility({
          title: j.job_title,
          rawText: j.job_description || '',
          location: loc,
          jobKind: kind,
          level: j.job_employment_type || '',
          skills,
        }),
        ...(quals ? { criteria: quals } : {}),
      },
    };
  });
}

async function fetchAdzunaIndia(query, location, signal) {
  if (!ADZUNA_APP_ID || !ADZUNA_APP_KEY) return [];
  const url = new URL('https://api.adzuna.com/v1/api/jobs/in/search/1');
  url.searchParams.set('app_id', ADZUNA_APP_ID);
  url.searchParams.set('app_key', ADZUNA_APP_KEY);
  url.searchParams.set('results_per_page', '15');
  url.searchParams.set('what', query.trim() || 'software engineer');
  if (location.trim()) url.searchParams.set('where', location.trim());

  const res = await fetch(url.toString(), { signal });
  if (!res.ok) throw new Error(`Adzuna HTTP ${res.status}`);
  const data = await res.json();

  return (data.results || []).map((j) => {
    const loc = j.location?.display_name || 'India';
    const kind = detectJobKind(j.title, j.contract_time || j.contract_type);
    const skills = extractSkills(j.title, [j.category?.label].filter(Boolean), j.description);

    return {
      id: `adz-${j.id}`,
      role: stripTags(j.title),
      company: stripTags(j.company?.display_name || 'Hiring Company'),
      location: loc,
      logoUrl: '',
      logoBg: hashColor(j.company?.display_name),
      logoText: getInitials(j.company?.display_name),
      department: j.category?.label || 'IT Jobs',
      jobKind: kind,
      workMode: detectWorkMode(loc, false, j.title),
      salary: formatSalary(j.salary_min, j.salary_max, 'INR', 'yr'),
      posted: formatRelativeDate(j.created),
      postedTs: parseTimestamp(j.created),
      source: 'Adzuna India',
      skills,
      summary: stripTags(j.description || '').slice(0, 600),
      eligibility: inferEligibility({
        title: j.title,
        rawText: j.description,
        location: loc,
        jobKind: kind,
        level: j.contract_time || '',
        skills,
      }),
    };
  });
}

async function fetchRealtimeJobs({
  query = '',
  location = '',
  jobKind = 'All',
  forceRefresh = false,
  signal,
} = {}) {
  const cacheKey = `${CACHE_PREFIX}${query.trim().toLowerCase()}|${location.trim().toLowerCase()}|${jobKind}`;

  if (!forceRefresh) {
    try {
      const raw = sessionStorage.getItem(cacheKey);
      if (raw) {
        const cached = JSON.parse(raw);
        if (Date.now() - cached.fetchedAt < CACHE_TTL_MS && Array.isArray(cached.jobs)) {
          return cached;
        }
      }
    } catch {
      /* ignore storage errors */
    }
  }

  const connectors = [
    { name: 'Jobicy', run: () => fetchJobicy(query, jobKind, signal) },
    { name: 'Arbeitnow', run: () => fetchArbeitnow(signal) },
    { name: 'Remotive', run: () => fetchRemotive(query, signal) },
  ];

  if (RAPIDAPI_KEY) {
    connectors.push({
      name: 'JSearch (LinkedIn/Indeed)',
      run: () => fetchJSearch(query, location, signal),
    });
  }

  if (ADZUNA_APP_ID && ADZUNA_APP_KEY) {
    connectors.push({
      name: 'Adzuna India',
      run: () => fetchAdzunaIndia(query, location, signal),
    });
  }

  const settled = await Promise.allSettled(connectors.map((c) => c.run()));
  const rawJobs = [];
  const activeSources = [];

  settled.forEach((result, idx) => {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      if (result.value.length > 0) activeSources.push(connectors[idx].name);
      rawJobs.push(...result.value);
    }
  });

  const seen = new Set();
  const jobs = rawJobs
    .filter((j) => {
      const key = `${j.company.toLowerCase()}__${j.role.toLowerCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => (b.postedTs || 0) - (a.postedTs || 0));

  const payload = { jobs, activeSources, fetchedAt: Date.now() };

  if (jobs.length > 0) {
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch {
      /* ignore quota errors */
    }
  }

  return payload;
}

/* ---------- Company Square Logo ---------- */
function BrandSquare({ job, size = 'md' }) {
  const [imgErr, setImgErr] = useState(false);

  if (job.logoUrl && !imgErr) {
    return (
      <div className={`jb-sq jb-sq-${size} jb-sq-img`}>
        <img src={job.logoUrl} alt={job.company} loading="lazy" onError={() => setImgErr(true)} />
      </div>
    );
  }

  return (
    <div
      className={`jb-sq jb-sq-${size}`}
      style={{ backgroundColor: job.logoBg || '#0a66c2' }}
      aria-hidden="true"
    >
      <span className="jb-sq-mono">{job.logoText || getInitials(job.company)}</span>
    </div>
  );
}

/* ---------- Main Exported Component ---------- */
export default function JobBoard({ onCheckFit }) {
  const [search, setSearch] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [kindFilter, setKindFilter] = useState('All'); // All | Internship | Full-Time | Saved
  const [workFilter, setWorkFilter] = useState('All'); // All | Remote | Hybrid | On-site

  const [jobs, setJobs] = useState([]);
  const [activeSources, setActiveSources] = useState([]);
  const [lastSynced, setLastSynced] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [saved, setSaved] = useState(loadSaved);
  const [activeJob, setActiveJob] = useState(null);

  const abortRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch {
      /* ignore storage errors */
    }
  }, [saved]);

  // Press Esc inside Job Details to go back to the jobs list
  useEffect(() => {
    if (!activeJob) return undefined;
    const onEsc = (e) => {
      if (e.key === 'Escape') setActiveJob(null);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [activeJob]);

  const loadLiveJobs = useCallback(
    async ({ q = search, loc = locationQuery, kind = kindFilter, force = false } = {}) => {
      if (abortRef.current) abortRef.current.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setError('');

      try {
        const res = await fetchRealtimeJobs({
          query: q,
          location: loc,
          jobKind: kind === 'Saved' ? 'All' : kind,
          forceRefresh: force,
          signal: controller.signal,
        });

        setJobs(res.jobs);
        setActiveSources(res.activeSources);
        setLastSynced(res.fetchedAt);

        if (res.jobs.length === 0) {
          setError('No live postings returned for this query. Try a broader skill or click Sync Now.');
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Unable to reach live job APIs. Check your internet connection and retry.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    },
    [search, locationQuery, kindFilter]
  );

  // Initial fetch + background auto-refresh every 5 minutes
  useEffect(() => {
    loadLiveJobs({ q: '', loc: '', kind: 'All', force: false });

    const intervalId = setInterval(() => {
      loadLiveJobs({ force: true });
    }, AUTO_POLL_MS);

    return () => {
      clearInterval(intervalId);
      if (abortRef.current) abortRef.current.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const loc = locationQuery.trim().toLowerCase();

    return jobs.filter((j) => {
      const matchKind =
        kindFilter === 'All'
          ? true
          : kindFilter === 'Saved'
          ? Boolean(saved[j.id])
          : j.jobKind === kindFilter;

      const matchWork = workFilter === 'All' || j.workMode === workFilter;

      const matchQ =
        !q ||
        j.role.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.skills.some((s) => s.toLowerCase().includes(q));

      const matchLoc = !loc || j.location.toLowerCase().includes(loc);

      return matchKind && matchWork && matchQ && matchLoc;
    });
  }, [jobs, search, locationQuery, kindFilter, workFilter, saved]);

  const toggleSave = (id, e) => {
    if (e) e.stopPropagation();
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenJob = (job) => {
    setActiveJob(job);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRowKeyDown = (e, job) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenJob(job);
    }
  };

  const handleCheckFit = (job) => {
    if (typeof onCheckFit !== 'function') return;
    const roleType = /ai|ml|machine|llm|data/i.test(job.role)
      ? 'AI / ML Engineer'
      : 'Full-Stack Software Engineer';
    onCheckFit(roleType);
  };

  const savedCount = Object.values(saved).filter(Boolean).length;
  const syncTimeStr = lastSynced
    ? new Date(lastSynced).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '';

  /* =========================================================
     VIEW 2: JOB DETAILS & ELIGIBILITY (No Apply Button)
     ========================================================= */
  if (activeJob) {
    const isSaved = Boolean(saved[activeJob.id]);

    return (
      <div className="jb-clean-page">
        <div className="jb-detail-wrap">
          <div className="jb-detail-topbar">
            <button type="button" className="jb-back-btn" onClick={() => setActiveJob(null)}>
              ← Back to live jobs
            </button>
            <span className="jb-esc-hint">Press Esc to return</span>
          </div>

          <article className="jb-detail-sheet">
            <header className="jb-detail-header">
              <BrandSquare job={activeJob} size="lg" />
              <div className="jb-detail-heading">
                <h1>{activeJob.role}</h1>
                <p className="jb-detail-company-loc">
                  {activeJob.company} · {activeJob.location}
                </p>
                <div className="jb-detail-meta-line">
                  <span>{activeJob.jobKind}</span>
                  <span>·</span>
                  <span>{activeJob.workMode}</span>
                  <span>·</span>
                  <strong className="jb-detail-salary">{activeJob.salary}</strong>
                  <span>·</span>
                  <span>Posted {activeJob.posted}</span>
                  <span>·</span>
                  <span>via {activeJob.source}</span>
                </div>
              </div>
            </header>

            <div className="jb-detail-actions">
              {typeof onCheckFit === 'function' && (
                <button
                  type="button"
                  className="jb-btn-fit"
                  onClick={() => handleCheckFit(activeJob)}
                >
                  Check AI Resume Fit →
                </button>
              )}

              <button
                type="button"
                className={`jb-btn-save ${isSaved ? 'saved' : ''}`}
                onClick={() => toggleSave(activeJob.id)}
              >
                {isSaved ? '★ Saved' : '☆ Save Job'}
              </button>
            </div>

            <section className="jb-detail-sec">
              <h2>Post Details</h2>
              <div className="jb-info-grid">
                <div className="jb-info-cell">
                  <span>Company Name</span>
                  <strong>{activeJob.company}</strong>
                </div>
                <div className="jb-info-cell">
                  <span>Role</span>
                  <strong>{activeJob.role}</strong>
                </div>
                <div className="jb-info-cell">
                  <span>Category / Team</span>
                  <strong>{activeJob.department}</strong>
                </div>
                <div className="jb-info-cell">
                  <span>Type &amp; Mode</span>
                  <strong>
                    {activeJob.jobKind} · {activeJob.workMode}
                  </strong>
                </div>
                <div className="jb-info-cell">
                  <span>Pay / Stipend</span>
                  <strong className="jb-green">{activeJob.salary}</strong>
                </div>
                <div className="jb-info-cell">
                  <span>Live Feed Source</span>
                  <strong>{activeJob.source}</strong>
                </div>
              </div>
            </section>

            <section className="jb-detail-sec jb-elig-card">
              <h2>Eligibility Details</h2>
              <dl className="jb-elig-dl">
                <div className="jb-elig-row">
                  <dt>Degree / Qualification</dt>
                  <dd>{activeJob.eligibility.degree}</dd>
                </div>
                <div className="jb-elig-row">
                  <dt>Eligible Batch / Year</dt>
                  <dd>{activeJob.eligibility.batch}</dd>
                </div>
                <div className="jb-elig-row">
                  <dt>Experience Required</dt>
                  <dd>{activeJob.eligibility.experience}</dd>
                </div>
                <div className="jb-elig-row">
                  <dt>Skills &amp; Criteria</dt>
                  <dd>{activeJob.eligibility.criteria}</dd>
                </div>
                <div className="jb-elig-row">
                  <dt>Location Eligibility</dt>
                  <dd>{activeJob.eligibility.locationEligibility}</dd>
                </div>
              </dl>
            </section>

            {activeJob.skills?.length > 0 && (
              <section className="jb-detail-sec">
                <h2>Required Skills</h2>
                <div className="jb-skill-pills">
                  {activeJob.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </section>
            )}

            {activeJob.summary && (
              <section className="jb-detail-sec">
                <h2>Role Overview</h2>
                <p className="jb-summary-text">{activeJob.summary}</p>
              </section>
            )}
          </article>
        </div>
      </div>
    );
  }

  /* =========================================================
     VIEW 1: REAL-TIME MINIMALIST JOB LIST (Click / Press Enter)
     ========================================================= */
  return (
    <div className="jb-clean-page">
      <div className="jb-clean-container">
        <header className="jb-clean-toolbar">
          <div className="jb-live-header">
            <div className="jb-live-badge">
              <span className={`jb-live-dot ${loading ? 'pulsing' : ''}`} />
              {loading
                ? 'Fetching real-time job postings…'
                : `Live · ${activeSources.join(' • ') || 'Ready'}${
                    syncTimeStr ? ` (Updated ${syncTimeStr})` : ''
                  }`}
            </div>

            <button
              type="button"
              className="jb-refresh-btn"
              disabled={loading}
              onClick={() => loadLiveJobs({ force: true })}
            >
              ↻ {loading ? 'Syncing…' : 'Sync Now'}
            </button>
          </div>

          <form
            className="jb-search-form"
            onSubmit={(e) => {
              e.preventDefault();
              loadLiveJobs({ q: search, loc: locationQuery, kind: kindFilter, force: true });
            }}
          >
            <input
              type="text"
              placeholder="Search live role, company, or skill (e.g. React, Python, Intern)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <input
              type="text"
              className="jb-loc-input"
              placeholder="Location (e.g. India, Remote)..."
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Searching…' : 'Search Live'}
            </button>
          </form>

          <div className="jb-filter-strip">
            {['All', 'Internship', 'Full-Time', 'Saved'].map((k) => (
              <button
                type="button"
                key={k}
                className={`jb-filter-chip ${kindFilter === k ? 'active' : ''}`}
                onClick={() => setKindFilter(k)}
              >
                {k === 'Saved' ? `Saved (${savedCount})` : k === 'Internship' ? 'Internships' : k}
              </button>
            ))}

            <span className="jb-chip-divider" />

            {['All', 'Remote', 'Hybrid', 'On-site'].map((w) => (
              <button
                type="button"
                key={w}
                className={`jb-filter-chip ${workFilter === w ? 'active' : ''}`}
                onClick={() => setWorkFilter(w)}
              >
                {w === 'All' ? 'All Modes' : w}
              </button>
            ))}

            <span className="jb-result-count">
              {filtered.length} live {filtered.length === 1 ? 'post' : 'posts'} · Click or press Enter
            </span>
          </div>
        </header>

        {error && (
          <div className="jb-error-banner">
            <span>{error}</span>
            <button type="button" onClick={() => loadLiveJobs({ force: true })}>
              Retry
            </button>
          </div>
        )}

        {loading && jobs.length === 0 ? (
          <ul className="jb-feed-list" aria-busy="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <li key={idx} className="jb-row jb-skel-row">
                <div className="jb-sq jb-sq-md jb-skel-box" />
                <div className="jb-row-content">
                  <div className="jb-skel-line w60" />
                  <div className="jb-skel-line w40" />
                  <div className="jb-skel-line w30" />
                </div>
              </li>
            ))}
          </ul>
        ) : filtered.length === 0 ? (
          <div className="jb-empty-box">
            <p>No live jobs match your active filters.</p>
            <button
              type="button"
              className="jb-back-btn"
              onClick={() => {
                setSearch('');
                setLocationQuery('');
                setKindFilter('All');
                setWorkFilter('All');
                loadLiveJobs({ q: '', loc: '', kind: 'All', force: false });
              }}
            >
              Reset &amp; Load All Live Jobs
            </button>
          </div>
        ) : (
          <ul className="jb-feed-list" role="list">
            {filtered.map((job) => {
              const isSaved = Boolean(saved[job.id]);
              return (
                <li key={job.id} className="jb-feed-item">
                  <div
                    className="jb-row"
                    role="button"
                    tabIndex={0}
                    onClick={() => handleOpenJob(job)}
                    onKeyDown={(e) => handleRowKeyDown(e, job)}
                    aria-label={`${job.role} at ${job.company}, ${job.location}. Press Enter to open details.`}
                  >
                    <BrandSquare job={job} size="md" />

                    <div className="jb-row-content">
                      <h2 className="jb-row-title">{job.role}</h2>
                      <p className="jb-row-sub">
                        {job.company} · {job.location}
                      </p>

                      <div className="jb-row-tags">
                        <span className={`jb-tag-kind ${job.jobKind === 'Internship' ? 'intern' : ''}`}>
                          {job.jobKind}
                        </span>
                        <span>{job.workMode}</span>
                        <span>·</span>
                        <span>{job.posted}</span>
                        <span>·</span>
                        <span className="jb-tag-src">{job.source}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`jb-row-save ${isSaved ? 'saved' : ''}`}
                      onClick={(e) => toggleSave(job.id, e)}
                      aria-label={isSaved ? 'Remove from saved' : 'Save job'}
                      title={isSaved ? 'Saved' : 'Save'}
                    >
                      {isSaved ? '★' : '☆'}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
