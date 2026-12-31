import React, { useState, useEffect, useRef, useMemo } from 'react';
import './ResumeBuilder.css';

const STORAGE_KEY = 'careeros_premium_resume_v2';

const TEMPLATES = [
  {
    id: 'jake',
    name: 'FAANG Classic',
    tag: 'Google #1 ATS',
    atsSafe: true,
    desc: 'Single-column Harvard/Jake layout trusted by Big Tech recruiters.',
  },
  {
    id: 'google-modern',
    name: 'Google Clean',
    tag: 'Modern Sans',
    atsSafe: true,
    desc: 'Crisp minimalist hierarchy with clean blue-accent dividers.',
  },
  {
    id: 'executive-split',
    name: 'Executive Split',
    tag: 'Two-Column',
    atsSafe: false,
    desc: 'High-contrast sidebar for skills, links, and credentials.',
  },
  {
    id: 'swiss-grid',
    name: 'Swiss Minimal',
    tag: 'L5+ / Staff',
    atsSafe: true,
    desc: 'Left-labeled editorial rows built for high scannability.',
  },
  {
    id: 'oxford-serif',
    name: 'Ivy Serif',
    tag: 'Research & AI',
    atsSafe: true,
    desc: 'Prestige centered serif aesthetic ideal for ML & academia.',
  },
  {
    id: 'midnight-header',
    name: 'Product Bold',
    tag: 'Standout',
    atsSafe: true,
    desc: 'Full-width hero header with clean ATS-friendly single-column body.',
  },
];

const ACCENT_COLORS = [
  { label: 'Google Blue', hex: '#1a73e8' },
  { label: 'Obsidian', hex: '#18181b' },
  { label: 'Deep Navy', hex: '#0f2942' },
  { label: 'Emerald', hex: '#047857' },
  { label: 'Burnt Orange', hex: '#ea580c' },
  { label: 'Royal Plum', hex: '#6d28d9' },
];

const FONT_OPTIONS = [
  { id: 'sans', label: 'Modern Sans', value: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif' },
  { id: 'serif', label: 'Classic Serif', value: 'Georgia, "Cambria", "Times New Roman", serif' },
  { id: 'humanist', label: 'Clean Corporate', value: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif' },
  { id: 'crisp', label: 'Tech Geometric', value: '"Trebuchet MS", "Segoe UI", Arial, sans-serif' },
];

const DENSITY_OPTIONS = [
  { id: 'compact', label: 'Compact (Fit 1 Page)' },
  { id: 'normal', label: 'Balanced' },
  { id: 'relaxed', label: 'Airy' },
];

const STEPS = [
  { id: 0, title: 'Template', sub: 'Layout & Role' },
  { id: 1, title: 'Contact', sub: 'Links & Info' },
  { id: 2, title: 'Skills', sub: 'Summary & Stack' },
  { id: 3, title: 'Education', sub: 'Degree & GPA' },
  { id: 4, title: 'Experience', sub: 'X-Y-Z Impact' },
  { id: 5, title: 'Projects', sub: 'Built Systems' },
  { id: 6, title: 'More', sub: 'Certs & Awards' },
];

const TARGET_ROLES = [
  'Full-Stack Software Engineer',
  'Software Engineer (Backend)',
  'Frontend Engineer',
  'AI / ML Engineer',
  'Data Engineer',
  'Cloud / DevOps Engineer',
  'Product Manager (Technical)',
  'Cybersecurity Engineer',
];

const ACTION_VERBS = [
  'Architected',
  'Engineered',
  'Reduced',
  'Optimized',
  'Scaled',
  'Automated',
  'Deployed',
  'Led',
  'Built',
  'Accelerated',
  'Refactored',
  'Delivered',
];

const ROLE_SKILL_SUGGESTIONS = {
  'Full-Stack Software Engineer': {
    languages: 'TypeScript, JavaScript (ES6+), Java, Python, SQL, C++',
    frameworks: 'React, Next.js, Node.js, Express, Tailwind CSS, GraphQL',
    cloud: 'Docker, Kubernetes, AWS (EC2, S3, RDS), PostgreSQL, MongoDB, Redis, CI/CD',
    concepts: 'System Design, REST APIs, Microservices, Web Performance, DSA, OAuth/JWT',
  },
  'AI / ML Engineer': {
    languages: 'Python, C++, SQL, CUDA',
    frameworks: 'PyTorch, TensorFlow, Hugging Face, FastAPI, LangChain, scikit-learn',
    cloud: 'Docker, AWS SageMaker, Kubernetes, Vector DBs (FAISS/Pinecone), MLflow, Linux',
    concepts: 'Transformers, RAG, Fine-Tuning, NLP, Distributed Training, Linear Algebra',
  },
  'Software Engineer (Backend)': {
    languages: 'Go, Java, Python, C++, SQL',
    frameworks: 'Spring Boot, Node.js, FastAPI, gRPC, Kafka',
    cloud: 'PostgreSQL, Redis, Docker, Kubernetes, AWS, Terraform, Prometheus',
    concepts: 'Distributed Systems, Concurrency, Sharding, Caching, ACID, Low-Latency APIs',
  },
};

const DEFAULT_DATA = {
  template: 'jake',
  accent: '#1a73e8',
  fontId: 'sans',
  density: 'compact',
  targetCompany: 'Google',
  role: 'Full-Stack Software Engineer',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@email.com',
  phone: '+91 98765 43210',
  location: 'Bhubaneswar, India',
  linkedin: 'linkedin.com/in/aaravsharma',
  github: 'github.com/aaravsharma',
  portfolio: 'aaravsharma.dev',
  codingProfile: 'leetcode.com/u/aaravsharma',
  showSummary: true,
  summary:
    'Frontend-focused Full-Stack Engineer specializing in low-latency React architectures, distributed REST APIs, and AI-powered developer tools. Passionate about shipping measurable performance wins and clean, testable systems.',
  skillGroups: {
    languages: 'JavaScript (ES6+), TypeScript, Python, Java, C++, SQL',
    frameworks: 'React, Node.js, Express, FastAPI, HTML5, CSS3',
    cloud: 'PostgreSQL, MongoDB, Redis, Docker, AWS (EC2, S3, RDS), Git, GitHub Actions',
    concepts: 'Data Structures & Algorithms, System Design, RESTful APIs, Caching, CI/CD',
  },
  education: [
    {
      id: 'edu-1',
      school: 'National Institute of Technology, Rourkela',
      degree: 'B.Tech in Computer Science and Engineering',
      location: 'Odisha, India',
      dates: '2022 – 2026',
      gpa: '8.72 / 10.0',
      coursework: 'Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, Distributed Systems',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Software Engineer Intern',
      company: 'TechNova Cloud Systems',
      location: 'Bengaluru, India (Remote)',
      dates: 'May 2025 – Present',
      bullets: [
        'Re-architected modular React dashboard state and virtualized tables, reducing Largest Contentful Paint by 38% across 120K monthly sessions.',
        'Engineered Redis read-through caching and indexed PostgreSQL queries for analytics APIs, lowering p95 latency from 640 ms to 118 ms.',
        'Automated pull-request linting, unit tests, and Docker build pipelines using GitHub Actions, cutting deployment rollbacks by 45%.',
      ].join('\n'),
    },
    {
      id: 'exp-2',
      role: 'Open Source Contributor',
      company: 'DevTools Collective',
      location: 'Remote',
      dates: 'Nov 2024 – Apr 2025',
      bullets: [
        'Shipped 14 merged pull requests adding keyboard navigation and schema validation, resolving 9 high-priority issues with 95% test coverage.',
        'Collaborated with 6 maintainers through async code reviews to optimize bundle size by 22% via tree-shaking.',
      ].join('\n'),
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'CareerOS AI Platform',
      tech: 'React, Node.js, Express, Redis, Gemini API',
      dates: '2025 – 2026',
      link: 'github.com/aaravsharma/careeros-ai',
      bullets: [
        'Built an end-to-end ATS resume analyzer and skill-gap career hub parsing 500+ PDF resumes with 92% field extraction accuracy.',
        'Designed multi-view learning workflow integrating YouTube course curation, AI study scheduling, and live interview prep notes.',
      ].join('\n'),
    },
    {
      id: 'proj-2',
      name: 'PulseTrace — Real-Time Log Visualizer',
      tech: 'Python, FastAPI, WebSockets, PostgreSQL, Docker',
      dates: '2025',
      link: 'github.com/aaravsharma/pulsetrace',
      bullets: [
        'Developed a WebSocket log ingestion engine streaming 2,500+ events/sec with live regex filtering and error anomaly alerts.',
        'Containerized microservices with Docker Compose and achieved zero-downtime staging deployments under 90 seconds.',
      ].join('\n'),
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2025',
      credId: 'AWS-CCP-2025',
    },
    {
      id: 'cert-2',
      name: 'Google AI Essentials',
      issuer: 'Google',
      date: '2025',
      credId: 'GAIE-2025',
    },
  ],
  achievements: [
    'Solved 650+ DSA problems on LeetCode (Knight Badge, top 5% globally in weekly contests).',
    'Finalist (Top 8 of 240+ teams) at Smart India Hackathon 2025 for building an offline-first triage workflow.',
    'Led 40-member college Web Engineering Club, running 6 hands-on React & System Design workshops.',
  ].join('\n'),
};

const uid = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

const splitLines = (text = '') =>
  String(text)
    .split('\n')
    .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);

const ensureHref = (url = '') => {
  const clean = url.trim();
  if (!clean) return '#';
  if (/^https?:\/\//i.test(clean)) return clean;
  return `https://${clean}`;
};

const hasMetric = (line = '') =>
  /\d+%|\d+\+|\b\d+[kKmMbB]\b|\$\d+|\d+\s?(ms|s|sec|min|hr|hrs|days?|x|users?|requests?|req\/s|events?|prs?|teams?|projects?|sessions?|rollbacks?)/i.test(
    line
  ) || /\b\d+(\.\d+)?\b/.test(line);

const startsWithStrongVerb = (line = '') => {
  const first = (line.trim().split(/\s+/)[0] || '').replace(/[^a-zA-Z]/g, '').toLowerCase();
  const strongSet = new Set([
    ...ACTION_VERBS.map((v) => v.toLowerCase()),
    'shipped',
    'designed',
    'developed',
    'created',
    'implemented',
    'launched',
    'migrated',
    'improved',
    'streamlined',
    'collaborated',
    'containerized',
    'resolved',
    'increased',
    'decreased',
    'cut',
    'achieved',
    'mentored',
    'integrated',
    'authored',
    'built',
    'spearheaded',
  ]);
  return strongSet.has(first);
};

const escTex = (str = '') =>
  String(str)
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');

const triggerDownload = (filename, content, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

function generateLatex(data) {
  const skillLines = [
    data.skillGroups.languages && `\\textbf{Languages}{: ${escTex(data.skillGroups.languages)}}`,
    data.skillGroups.frameworks && `\\textbf{Frameworks \\& Libraries}{: ${escTex(data.skillGroups.frameworks)}}`,
    data.skillGroups.cloud && `\\textbf{Cloud, DevOps \\& Databases}{: ${escTex(data.skillGroups.cloud)}}`,
    data.skillGroups.concepts && `\\textbf{Core CS \\& Concepts}{: ${escTex(data.skillGroups.concepts)}}`,
  ].filter(Boolean);

  const eduBlock = data.education
    .filter((e) => e.school || e.degree)
    .map(
      (e) => `  \\item
    \\textbf{${escTex(e.school)}} \\hfill ${escTex(e.location)} \\\\
    \\textit{${escTex(e.degree)}}${e.gpa ? ` $|$ GPA: ${escTex(e.gpa)}` : ''} \\hfill ${escTex(e.dates)}${
        e.coursework ? ` \\\\\n    \\small{\\textbf{Coursework:} ${escTex(e.coursework)}}` : ''
      }`
    )
    .join('\n');

  const expBlock = data.experience
    .filter((e) => e.company || e.role)
    .map((e) => {
      const bullets = splitLines(e.bullets)
        .map((b) => `      \\item ${escTex(b)}`)
        .join('\n');
      return `  \\item
    \\textbf{${escTex(e.role)}} \\hfill ${escTex(e.dates)} \\\\
    \\textit{${escTex(e.company)}} \\hfill \\textit{${escTex(e.location)}}
    \\begin{itemize}[leftmargin=0.16in, label=\\textbullet, itemsep=1pt, parsep=0pt]
${bullets}
    \\end{itemize}`;
    })
    .join('\n');

  const projBlock = data.projects
    .filter((p) => p.name)
    .map((p) => {
      const bullets = splitLines(p.bullets)
        .map((b) => `      \\item ${escTex(b)}`)
        .join('\n');
      const linkPart = p.link
        ? ` $|$ \\href{${ensureHref(p.link).replace(/\s+/g, '')}}{\\underline{Source}}`
        : '';
      return `  \\item
    \\textbf{${escTex(p.name)}} $|$ \\emph{${escTex(p.tech)}}${linkPart} \\hfill ${escTex(p.dates)}
    \\begin{itemize}[leftmargin=0.16in, label=\\textbullet, itemsep=1pt, parsep=0pt]
${bullets}
    \\end{itemize}`;
    })
    .join('\n');

  const certLines = data.certifications
    .filter((c) => c.name)
    .map(
      (c) =>
        `  \\item \\textbf{${escTex(c.name)}} --- ${escTex(c.issuer)} (${escTex(c.date)})${
          c.credId ? ` [ID: ${escTex(c.credId)}]` : ''
        }`
    )
    .join('\n');

  const achLines = splitLines(data.achievements)
    .map((a) => `  \\item ${escTex(a)}`)
    .join('\n');

  const contactItems = [
    data.phone && `\\faPhone\\ ${escTex(data.phone)}`,
    data.email && `\\href{mailto:${data.email.trim()}}{\\faEnvelope\\ ${escTex(data.email)}}`,
    data.linkedin && `\\href{${ensureHref(data.linkedin).replace(/\s+/g, '')}}{\\faLinkedin\\ LinkedIn}`,
    data.github && `\\href{${ensureHref(data.github).replace(/\s+/g, '')}}{\\faGithub\\ GitHub}`,
    data.portfolio && `\\href{${ensureHref(data.portfolio).replace(/\s+/g, '')}}{\\faGlobe\\ Portfolio}`,
    data.codingProfile && `\\href{${ensureHref(data.codingProfile).replace(/\s+/g, '')}}{\\faCode\\ Coding}`,
  ].filter(Boolean);

  return `\\documentclass[letterpaper,10.5pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[default]{lato}
\\usepackage{fontawesome5}
\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{geometry}
\\usepackage{xcolor}
\\geometry{left=0.55in,right=0.55in,top=0.45in,bottom=0.45in}

\\definecolor{accent}{HTML}{${data.accent.replace('#', '')}}
\\urlstyle{same}
\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}

\\titleformat{\\section}{\\vspace{-4pt}\\scshape\\raggedright\\large\\bfseries\\color{accent}}{}{0em}{}[\\color{accent}\\titlerule\\vspace{-4pt}]

\\begin{document}

\\begin{center}
  {\\Huge \\bfseries ${escTex(data.name)}} \\\\[2pt]
  {\\large \\color{accent} ${escTex(data.role)}} \\\\[4pt]
  \\small ${contactItems.join(' \\enspace $|$ \\enspace ')} \\\\
  \\small ${escTex(data.location)}
\\end{center}
${
  data.showSummary && data.summary.trim()
    ? `\n\\section{Summary}\n\\small{${escTex(data.summary)}}\n`
    : ''
}
\\section{Technical Skills}
\\begin{itemize}[leftmargin=0in, label={}, itemsep=2pt]
  \\item{\\small{
    ${skillLines.join(' \\\\\n    ')}
  }}
\\end{itemize}

\\section{Education}
\\begin{itemize}[leftmargin=0in, label={}, itemsep=4pt]
${eduBlock}
\\end{itemize}

\\section{Experience}
\\begin{itemize}[leftmargin=0in, label={}, itemsep=5pt]
${expBlock}
\\end{itemize}

\\section{Projects}
\\begin{itemize}[leftmargin=0in, label={}, itemsep=5pt]
${projBlock}
\\end{itemize}
${
  certLines || achLines
    ? `\n\\section{Certifications \\& Achievements}\n\\begin{itemize}[leftmargin=0.16in, label=\\textbullet, itemsep=2pt]\n${certLines}${
        certLines && achLines ? '\n' : ''
      }${achLines}\n\\end{itemize}`
    : ''
}

\\end{document}
`;
}

function generatePlainText(data) {
  const sections = [];
  sections.push(`${data.name.toUpperCase()} — ${data.role}`);
  sections.push(
    [data.email, data.phone, data.location, data.linkedin, data.github, data.portfolio, data.codingProfile]
      .filter(Boolean)
      .join(' | ')
  );

  if (data.showSummary && data.summary.trim()) {
    sections.push(`\nSUMMARY\n${data.summary}`);
  }

  sections.push(
    `\nTECHNICAL SKILLS\n` +
      [
        data.skillGroups.languages && `Languages: ${data.skillGroups.languages}`,
        data.skillGroups.frameworks && `Frameworks & Libraries: ${data.skillGroups.frameworks}`,
        data.skillGroups.cloud && `Cloud, DevOps & DBs: ${data.skillGroups.cloud}`,
        data.skillGroups.concepts && `Core CS & Concepts: ${data.skillGroups.concepts}`,
      ]
        .filter(Boolean)
        .join('\n')
  );

  if (data.education.length) {
    sections.push(
      `\nEDUCATION\n` +
        data.education
          .filter((e) => e.school || e.degree)
          .map(
            (e) =>
              `${e.school} (${e.location}) | ${e.dates}\n${e.degree}${e.gpa ? ` | GPA: ${e.gpa}` : ''}${
                e.coursework ? `\nCoursework: ${e.coursework}` : ''
              }`
          )
          .join('\n\n')
    );
  }

  if (data.experience.length) {
    sections.push(
      `\nEXPERIENCE\n` +
        data.experience
          .filter((e) => e.company || e.role)
          .map(
            (e) =>
              `${e.role} — ${e.company} (${e.location}) | ${e.dates}\n` +
              splitLines(e.bullets)
                .map((b) => `- ${b}`)
                .join('\n')
          )
          .join('\n\n')
    );
  }

  if (data.projects.length) {
    sections.push(
      `\nPROJECTS\n` +
        data.projects
          .filter((p) => p.name)
          .map(
            (p) =>
              `${p.name} [${p.tech}] | ${p.dates}${p.link ? ` | ${p.link}` : ''}\n` +
              splitLines(p.bullets)
                .map((b) => `- ${b}`)
                .join('\n')
          )
          .join('\n\n')
    );
  }

  const certs = data.certifications
    .filter((c) => c.name)
    .map((c) => `- ${c.name} — ${c.issuer} (${c.date})${c.credId ? ` [${c.credId}]` : ''}`);
  const achs = splitLines(data.achievements).map((a) => `- ${a}`);
  if (certs.length || achs.length) {
    sections.push(`\nCERTIFICATIONS & ACHIEVEMENTS\n${[...certs, ...achs].join('\n')}`);
  }

  return sections.join('\n');
}

function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_DATA,
      ...parsed,
      skillGroups: { ...DEFAULT_DATA.skillGroups, ...(parsed.skillGroups || {}) },
    };
  } catch {
    return DEFAULT_DATA;
  }
}

/* Lightweight inline icons (no external icon library required) */
const Icon = ({ name, size = 14 }) => {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'download':
      return <svg {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>;
    case 'print':
      return <svg {...props}><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>;
    case 'spark':
      return <svg {...props}><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" /></svg>;
    case 'check':
      return <svg {...props}><polyline points="20 6 9 17 4 12" /></svg>;
    case 'plus':
      return <svg {...props}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>;
    case 'trash':
      return <svg {...props}><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /></svg>;
    case 'code':
      return <svg {...props}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>;
    case 'chevronDown':
      return <svg {...props}><polyline points="6 9 12 15 18 9" /></svg>;
    case 'reset':
      return <svg {...props}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>;
    default:
      return null;
  }
};

/* Miniature wireframe preview rendered inside each template selector card */
function TemplateThumb({ id, accent }) {
  return (
    <div className={`rb-thumb rb-thumb-${id}`} style={{ '--t-accent': accent }}>
      {id === 'executive-split' ? (
        <>
          <div className="rb-thumb-side">
            <span className="line w80 light" />
            <span className="line w60 light" />
            <span className="gap" />
            <span className="line w70 light" />
            <span className="line w90 light" />
            <span className="line w50 light" />
          </div>
          <div className="rb-thumb-main">
            <span className="line w70 bold" />
            <span className="line w90" />
            <span className="line w85" />
            <span className="gap" />
            <span className="line w50 accent" />
            <span className="line w95" />
            <span className="line w80" />
          </div>
        </>
      ) : id === 'midnight-header' ? (
        <>
          <div className="rb-thumb-banner">
            <span className="line w60 light bold" />
            <span className="line w80 light" />
          </div>
          <div className="rb-thumb-body">
            <span className="line w45 accent" />
            <span className="line w95" />
            <span className="line w85" />
            <span className="line w45 accent" />
            <span className="line w90" />
            <span className="line w75" />
          </div>
        </>
      ) : id === 'swiss-grid' ? (
        <div className="rb-thumb-body">
          <div className="rb-thumb-head-left">
            <span className="line w55 bold" />
            <span className="line w35 accent" />
          </div>
          <div className="rb-thumb-split-row">
            <span className="line w25 accent" />
            <div className="col"><span className="line w95" /><span className="line w80" /></div>
          </div>
          <div className="rb-thumb-split-row">
            <span className="line w25 accent" />
            <div className="col"><span className="line w90" /><span className="line w70" /></div>
          </div>
          <div className="rb-thumb-split-row">
            <span className="line w25 accent" />
            <div className="col"><span className="line w85" /></div>
          </div>
        </div>
      ) : (
        <div className="rb-thumb-body">
          <div className={`rb-thumb-head ${id === 'google-modern' ? 'left' : 'center'}`}>
            <span className="line w55 bold" />
            <span className="line w75" />
          </div>
          <span className="line w40 accent rule" />
          <span className="line w95" />
          <span className="line w85" />
          <span className="line w40 accent rule" />
          <span className="line w90" />
          <span className="line w70" />
        </div>
      )}
    </div>
  );
}

/* Live rendered resume paper supporting all 6 world-class layouts */
function ResumePaper({ data, paperRef }) {
  const fontObj = FONT_OPTIONS.find((f) => f.id === data.fontId) || FONT_OPTIONS[0];
  const tpl = data.template;

  const contactItems = [
    data.email && { label: data.email, href: `mailto:${data.email}` },
    data.phone && { label: data.phone, href: null },
    data.location && { label: data.location, href: null },
    data.linkedin && { label: data.linkedin.replace(/^https?:\/\/(www\.)?/i, ''), href: ensureHref(data.linkedin) },
    data.github && { label: data.github.replace(/^https?:\/\/(www\.)?/i, ''), href: ensureHref(data.github) },
    data.portfolio && { label: data.portfolio.replace(/^https?:\/\/(www\.)?/i, ''), href: ensureHref(data.portfolio) },
    data.codingProfile && { label: data.codingProfile.replace(/^https?:\/\/(www\.)?/i, ''), href: ensureHref(data.codingProfile) },
  ].filter(Boolean);

  const skillRows = [
    { label: 'Languages', val: data.skillGroups.languages },
    { label: 'Frameworks & Libraries', val: data.skillGroups.frameworks },
    { label: 'Cloud, DevOps & DBs', val: data.skillGroups.cloud },
    { label: 'Core CS & Concepts', val: data.skillGroups.concepts },
  ].filter((r) => r.val && r.val.trim());

  const achList = splitLines(data.achievements);
  const validEdu = data.education.filter((e) => e.school || e.degree);
  const validExp = data.experience.filter((e) => e.company || e.role);
  const validProj = data.projects.filter((p) => p.name);
  const validCerts = data.certifications.filter((c) => c.name);

  const renderSection = (title, content, key) => (
    <section key={key} className="cv-section">
      <div className="cv-sec-label">
        <h3>{title}</h3>
      </div>
      <div className="cv-sec-body">{content}</div>
    </section>
  );

  const summaryContent =
    data.showSummary && data.summary.trim() ? <p className="cv-text">{data.summary}</p> : null;

  const skillsContent = skillRows.length ? (
    <div className="cv-skills-list">
      {skillRows.map((row) => (
        <div key={row.label} className="cv-skill-row">
          <span className="cv-skill-cat">{row.label}:</span>{' '}
          <span className="cv-skill-vals">{row.val}</span>
        </div>
      ))}
    </div>
  ) : null;

  const eduContent = validEdu.length ? (
    <div className="cv-stack">
      {validEdu.map((e) => (
        <div key={e.id} className="cv-entry">
          <div className="cv-entry-row">
            <strong>{e.school}</strong>
            <span className="cv-meta">{e.location}</span>
          </div>
          <div className="cv-entry-row sub">
            <em>
              {e.degree}
              {e.gpa ? ` · GPA: ${e.gpa}` : ''}
            </em>
            <span className="cv-meta">{e.dates}</span>
          </div>
          {e.coursework && (
            <p className="cv-coursework">
              <strong>Relevant Coursework:</strong> {e.coursework}
            </p>
          )}
        </div>
      ))}
    </div>
  ) : null;

  const expContent = validExp.length ? (
    <div className="cv-stack">
      {validExp.map((e) => (
        <div key={e.id} className="cv-entry">
          <div className="cv-entry-row">
            <strong>{e.role}</strong>
            <span className="cv-meta">{e.dates}</span>
          </div>
          <div className="cv-entry-row sub">
            <em>{e.company}</em>
            <span className="cv-meta">{e.location}</span>
          </div>
          {splitLines(e.bullets).length > 0 && (
            <ul className="cv-bullets">
              {splitLines(e.bullets).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  ) : null;

  const projContent = validProj.length ? (
    <div className="cv-stack">
      {validProj.map((p) => (
        <div key={p.id} className="cv-entry">
          <div className="cv-entry-row">
            <div className="cv-proj-title">
              <strong>{p.name}</strong>
              {p.tech && <span className="cv-tech"> | {p.tech}</span>}
              {p.link && (
                <a className="cv-inline-link" href={ensureHref(p.link)} target="_blank" rel="noreferrer">
                  Link ↗
                </a>
              )}
            </div>
            <span className="cv-meta">{p.dates}</span>
          </div>
          {splitLines(p.bullets).length > 0 && (
            <ul className="cv-bullets">
              {splitLines(p.bullets).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  ) : null;

  const certsAchContent =
    validCerts.length || achList.length ? (
      <ul className="cv-bullets">
        {validCerts.map((c) => (
          <li key={c.id}>
            <strong>{c.name}</strong> — {c.issuer}
            {c.date ? ` (${c.date})` : ''}
            {c.credId ? ` · ID: ${c.credId}` : ''}
          </li>
        ))}
        {achList.map((a, idx) => (
          <li key={`ach-${idx}`}>{a}</li>
        ))}
      </ul>
    ) : null;

  const headerBlock = (
    <header className="cv-header">
      <h1>{data.name || 'Your Name'}</h1>
      {data.role && <p className="cv-role">{data.role}</p>}
      <div className="cv-contact-line">
        {contactItems.map((item, idx) => (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <span className="cv-sep">•</span>}
            {item.href ? (
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ) : (
              <span>{item.label}</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </header>
  );

  return (
    <article
      ref={paperRef}
      className={`rb-paper tpl-${tpl} density-${data.density}`}
      style={{ '--cv-accent': data.accent, '--cv-font': fontObj.value }}
    >
      {tpl === 'executive-split' ? (
        <div className="cv-split-layout">
          <aside className="cv-sidebar">
            <div className="cv-side-head">
              <h1>{data.name || 'Your Name'}</h1>
              <p className="cv-role">{data.role}</p>
            </div>

            <div className="cv-side-sec">
              <h3>CONTACT</h3>
              <ul className="cv-side-links">
                {contactItems.map((item, idx) => (
                  <li key={`${item.label}-${idx}`}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.label}
                      </a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {skillRows.length > 0 && (
              <div className="cv-side-sec">
                <h3>TECHNICAL SKILLS</h3>
                {skillRows.map((row) => (
                  <div key={row.label} className="cv-side-skill">
                    <strong>{row.label}</strong>
                    <div className="cv-side-chips">
                      {row.val
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean)
                        .map((chip) => (
                          <span key={chip}>{chip}</span>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {validEdu.length > 0 && (
              <div className="cv-side-sec">
                <h3>EDUCATION</h3>
                {validEdu.map((e) => (
                  <div key={e.id} className="cv-side-edu">
                    <strong>{e.school}</strong>
                    <p>{e.degree}</p>
                    <small>
                      {e.dates}
                      {e.gpa ? ` · GPA ${e.gpa}` : ''}
                    </small>
                  </div>
                ))}
              </div>
            )}

            {validCerts.length > 0 && (
              <div className="cv-side-sec">
                <h3>CERTIFICATIONS</h3>
                {validCerts.map((c) => (
                  <div key={c.id} className="cv-side-edu">
                    <strong>{c.name}</strong>
                    <small>
                      {c.issuer} ({c.date})
                    </small>
                  </div>
                ))}
              </div>
            )}
          </aside>

          <main className="cv-main">
            {summaryContent && renderSection('Summary', summaryContent, 'summary')}
            {expContent && renderSection('Experience', expContent, 'experience')}
            {projContent && renderSection('Projects', projContent, 'projects')}
            {achList.length > 0 &&
              renderSection(
                'Achievements & Leadership',
                <ul className="cv-bullets">
                  {achList.map((a, idx) => (
                    <li key={idx}>{a}</li>
                  ))}
                </ul>,
                'achievements'
              )}
          </main>
        </div>
      ) : (
        <>
          {headerBlock}
          <div className="cv-content">
            {summaryContent && renderSection('Summary', summaryContent, 'summary')}
            {skillsContent && renderSection('Technical Skills', skillsContent, 'skills')}
            {expContent && renderSection('Experience', expContent, 'experience')}
            {projContent && renderSection('Projects', projContent, 'projects')}
            {eduContent && renderSection('Education', eduContent, 'education')}
            {certsAchContent &&
              renderSection('Certifications & Achievements', certsAchContent, 'certs')}
          </div>
        </>
      )}
    </article>
  );
}

export default function ResumeBuilder({ onSendToReview }) {
  const [data, setData] = useState(loadSavedData);
  const [step, setStep] = useState(0);
  const [zoom, setZoom] = useState(0.88);
  const [exportOpen, setExportOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [fullPreview, setFullPreview] = useState(false);

  const paperRef = useRef(null);
  const fileInputRef = useRef(null);
  const exportRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore quota errors */
    }
  }, [data]);

  useEffect(() => {
    const closeMenu = (e) => {
      if (exportRef.current && !exportRef.current.contains(e.target)) {
        setExportOpen(false);
      }
    };
    document.addEventListener('mousedown', closeMenu);
    return () => document.removeEventListener('mousedown', closeMenu);
  }, []);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const setField = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setData((prev) => ({ ...prev, [k]: val }));
  };

  const setSkillGroup = (k) => (e) => {
    const val = e.target.value;
    setData((prev) => ({
      ...prev,
      skillGroups: { ...prev.skillGroups, [k]: val },
    }));
  };

  const updateItem = (section, id, key, val) => {
    setData((prev) => ({
      ...prev,
      [section]: prev[section].map((item) => (item.id === id ? { ...item, [key]: val } : item)),
    }));
  };

  const addItem = (section, template) => {
    setData((prev) => ({
      ...prev,
      [section]: [...prev[section], { ...template, id: uid(section) }],
    }));
  };

  const removeItem = (section, id) => {
    setData((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }));
  };

  const appendVerbToBullet = (section, id, verb) => {
    setData((prev) => ({
      ...prev,
      [section]: prev[section].map((item) => {
        if (item.id !== id) return item;
        const current = (item.bullets || '').trim();
        const nextLine = `${verb} [feature/system] resulting in [X% metric improvement] by using [tool/approach].`;
        return { ...item, bullets: current ? `${current}\n${nextLine}` : nextLine };
      }),
    }));
    flash(`Added "${verb}" X-Y-Z template — replace bracketed text with your numbers.`);
  };

  const applyRoleSkills = () => {
    const preset =
      ROLE_SKILL_SUGGESTIONS[data.role] || ROLE_SKILL_SUGGESTIONS['Full-Stack Software Engineer'];
    setData((prev) => ({ ...prev, skillGroups: { ...preset } }));
    flash(`Loaded curated skills for ${data.role}`);
  };

  /* Live Google/FAANG ATS Readiness Score */
  const audit = useMemo(() => {
    const allBullets = [
      ...data.experience.flatMap((e) => splitLines(e.bullets)),
      ...data.projects.flatMap((p) => splitLines(p.bullets)),
    ];
    const quantifiedCount = allBullets.filter(hasMetric).length;
    const verbCount = allBullets.filter(startsWithStrongVerb).length;
    const totalSkills = Object.values(data.skillGroups)
      .join(',')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean).length;

    const wordCount = generatePlainText(data)
      .split(/\s+/)
      .filter(Boolean).length;

    const checks = [
      {
        label: 'Email, Phone & Links',
        ok: Boolean(data.name && data.email && data.phone && (data.linkedin || data.github)),
        pts: 15,
        step: 1,
      },
      {
        label: 'Categorized Skills (8+)',
        ok: totalSkills >= 8,
        pts: 15,
        step: 2,
      },
      {
        label: 'Education + GPA/Courses',
        ok: data.education.some((e) => e.school && e.degree && (e.gpa || e.coursework)),
        pts: 10,
        step: 3,
      },
      {
        label: 'Quantified Metrics (X-Y-Z)',
        ok: allBullets.length >= 2 && quantifiedCount / allBullets.length >= 0.5,
        pts: 25,
        step: 4,
        detail: `${quantifiedCount}/${allBullets.length} bullets have numbers`,
      },
      {
        label: 'Strong Action Verbs',
        ok: allBullets.length >= 2 && verbCount / allBullets.length >= 0.6,
        pts: 15,
        step: 4,
        detail: `${verbCount}/${allBullets.length} start strong`,
      },
      {
        label: 'Technical Projects',
        ok: data.projects.filter((p) => p.name && splitLines(p.bullets).length >= 1).length >= 1,
        pts: 10,
        step: 5,
      },
      {
        label: '1-Page Density (250–700w)',
        ok: wordCount >= 220 && wordCount <= 720,
        pts: 10,
        step: 0,
        detail: `${wordCount} words`,
      },
    ];

    const score = checks.reduce((sum, c) => sum + (c.ok ? c.pts : 0), 0);
    return { score, checks, wordCount, quantifiedCount, totalBullets: allBullets.length };
  }, [data]);

  const fileSlug = (data.name || 'resume').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const handlePrintPdf = () => {
    setExportOpen(false);
    const prevTitle = document.title;
    document.title = `${data.name || 'Resume'} - ${data.role || 'Resume'}`;
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 600);
  };

  const handleDownloadLatex = () => {
    triggerDownload(`${fileSlug}-overleaf.tex`, generateLatex(data), 'application/x-tex;charset=utf-8');
    setExportOpen(false);
    flash('Downloaded Overleaf LaTeX (.tex) with Lato & FontAwesome5');
  };

  const handleDownloadTxt = () => {
    triggerDownload(`${fileSlug}-ats.txt`, generatePlainText(data), 'text/plain;charset=utf-8');
    setExportOpen(false);
    flash('Downloaded ATS plain text (.txt)');
  };

  const handleDownloadJson = () => {
    triggerDownload(`${fileSlug}-backup.json`, JSON.stringify(data, null, 2), 'application/json');
    setExportOpen(false);
    flash('Saved editable JSON backup');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        setData((prev) => ({
          ...prev,
          ...parsed,
          skillGroups: { ...prev.skillGroups, ...(parsed.skillGroups || {}) },
        }));
        flash('Resume backup imported!');
      } catch {
        flash('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSendReview = () => {
    const compiled = generatePlainText(data);
    if (typeof onSendToReview === 'function') {
      onSendToReview(compiled, data.role);
    } else {
      navigator.clipboard?.writeText(compiled);
      flash('Resume copied to clipboard (connect onSendToReview to open AI Review).');
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all fields back to the starter example?')) {
      setData(DEFAULT_DATA);
      setStep(0);
      flash('Reset to starter resume.');
    }
  };

  const activeTemplate = TEMPLATES.find((t) => t.id === data.template) || TEMPLATES[0];

  return (
    <div className="rb-page">
      {/* Top Action Bar */}
      <header className="rb-topbar no-print">
        <div className="rb-title-group">
          <span className="rb-badge">ATS RESUME STUDIO · {data.targetCompany.toUpperCase()} READY</span>
          <h1>Premium Resume Builder</h1>
          <p>
            Pick a recruiter-tested template, follow the Google X-Y-Z steps, and export crisp PDF or Overleaf LaTeX.
          </p>
        </div>

        <div className="rb-top-actions">
          <button type="button" className="rb-btn-ghost" onClick={handleReset} title="Reset starter data">
            <Icon name="reset" /> Reset
          </button>

          <button type="button" className="rb-btn-outline" onClick={handlePrintPdf}>
            <Icon name="print" /> Download PDF
          </button>

          <div className="rb-export-wrap" ref={exportRef}>
            <button
              type="button"
              className="rb-btn-outline"
              onClick={() => setExportOpen((o) => !o)}
            >
              <Icon name="download" /> More Formats <Icon name="chevronDown" size={12} />
            </button>

            {exportOpen && (
              <div className="rb-export-menu">
                <button type="button" onClick={handlePrintPdf}>
                  <strong>Save as Vector PDF</strong>
                  <span>Best for job portals &amp; Google Careers</span>
                </button>
                <button type="button" onClick={handleDownloadLatex}>
                  <strong>Overleaf LaTeX (.tex)</strong>
                  <span>Uses Lato font &amp; FontAwesome5 icons</span>
                </button>
                <button type="button" onClick={handleDownloadTxt}>
                  <strong>ATS Plain Text (.txt)</strong>
                  <span>Check how raw parsers read your CV</span>
                </button>
                <button type="button" onClick={handleDownloadJson}>
                  <strong>Export Draft (.json)</strong>
                  <span>Back up &amp; re-edit anytime</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExportOpen(false);
                    fileInputRef.current?.click();
                  }}
                >
                  <strong>Import Draft (.json)</strong>
                  <span>Restore a previously saved backup</span>
                </button>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={handleImportJson}
          />

          <button type="button" className="rb-btn-primary" onClick={handleSendReview}>
            <Icon name="spark" /> Send to AI Review →
          </button>
        </div>
      </header>

      {/* Google-Crack Live Readiness Bar */}
      <section className="rb-audit-bar no-print" aria-label="ATS Readiness Score">
        <div className="rb-score-pill">
          <div
            className="rb-score-ring"
            style={{
              '--score-pct': `${audit.score}%`,
              '--score-color': audit.score >= 80 ? '#059669' : audit.score >= 55 ? '#d97706' : '#dc2626',
            }}
          >
            <span>{audit.score}</span>
          </div>
          <div>
            <strong>{audit.score >= 85 ? 'FAANG-Ready' : audit.score >= 65 ? 'Strong Draft' : 'Needs Impact'}</strong>
            <small>
              {audit.wordCount} words · {audit.quantifiedCount}/{audit.totalBullets} quantified
            </small>
          </div>
        </div>

        <div className="rb-check-chips">
          {audit.checks.map((c) => (
            <button
              type="button"
              key={c.label}
              className={`rb-check-chip ${c.ok ? 'ok' : 'warn'}`}
              onClick={() => setStep(c.step)}
              title={c.detail ? `${c.label} (${c.detail}) — click to edit` : 'Click to jump to step'}
            >
              <span>{c.ok ? '✓' : '!'}</span> {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* Stepper Bar */}
      <nav className="rb-stepper no-print" aria-label="Resume steps">
        {STEPS.map((s) => {
          const isCurrent = step === s.id;
          const isDone = s.id < step;
          return (
            <button
              type="button"
              key={s.id}
              className={`rb-step ${isCurrent ? 'active' : ''} ${isDone ? 'done' : ''}`}
              onClick={() => setStep(s.id)}
            >
              <span className="rb-step-num">{isDone ? <Icon name="check" size={12} /> : s.id + 1}</span>
              <span className="rb-step-meta">
                <strong>{s.title}</strong>
                <small>{s.sub}</small>
              </span>
            </button>
          );
        })}
      </nav>

      {/* Main Split Workspace */}
      <div className={`rb-workspace ${fullPreview ? 'full-preview' : ''}`}>
        {/* Left Step-by-Step Editor */}
        {!fullPreview && (
          <aside className="rb-editor-pane no-print">
            {/* Step 0: Template Gallery & Style */}
            {step === 0 && (
              <div className="rb-panel">
                <div className="rb-panel-head">
                  <h2>1. Choose World-Class Template &amp; Target Role</h2>
                  <p>Click any template to apply instantly. Single-column layouts usually parse best in automated ATS systems.</p>
                </div>

                <div className="rb-tpl-grid">
                  {TEMPLATES.map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      className={`rb-tpl-card ${data.template === t.id ? 'selected' : ''}`}
                      onClick={() => setData((prev) => ({ ...prev, template: t.id }))}
                    >
                      <TemplateThumb id={t.id} accent={data.accent} />
                      <div className="rb-tpl-info">
                        <div className="rb-tpl-row">
                          <strong>{t.name}</strong>
                          <span className={`rb-tpl-tag ${t.atsSafe ? 'safe' : 'visual'}`}>{t.tag}</span>
                        </div>
                        <small>{t.desc}</small>
                      </div>
                    </button>
                  ))}
                </div>

                {!activeTemplate.atsSafe && (
                  <div className="rb-tip-box amber">
                    <strong>ATS Note:</strong> Two-column designs look great for direct referrals and PDF sharing. For automated Google Careers or Workday portals, consider switching to <em>FAANG Classic</em> or <em>Google Clean</em> before submitting.
                  </div>
                )}

                <div className="rb-style-controls">
                  <div className="rb-field">
                    <label>Accent Color</label>
                    <div className="rb-swatches">
                      {ACCENT_COLORS.map((c) => (
                        <button
                          type="button"
                          key={c.hex}
                          className={`rb-swatch ${data.accent === c.hex ? 'active' : ''}`}
                          style={{ background: c.hex }}
                          title={c.label}
                          aria-label={c.label}
                          onClick={() => setData((prev) => ({ ...prev, accent: c.hex }))}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="rb-row-2">
                    <div className="rb-field">
                      <label htmlFor="rb-font">Typography</label>
                      <select id="rb-font" value={data.fontId} onChange={setField('fontId')}>
                        {FONT_OPTIONS.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="rb-field">
                      <label htmlFor="rb-density">Page Spacing</label>
                      <select id="rb-density" value={data.density} onChange={setField('density')}>
                        {DENSITY_OPTIONS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="rb-row-2">
                    <div className="rb-field">
                      <label htmlFor="rb-role">Target Role</label>
                      <select id="rb-role" value={data.role} onChange={setField('role')}>
                        {TARGET_ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="rb-field">
                      <label htmlFor="rb-target-co">Target Company</label>
                      <input
                        id="rb-target-co"
                        placeholder="Google, Amazon, Stripe..."
                        value={data.targetCompany}
                        onChange={setField('targetCompany')}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Contact & Essential Links */}
            {step === 1 && (
              <div className="rb-panel">
                <div className="rb-panel-head">
                  <h2>2. Contact &amp; Recruiter Links</h2>
                  <p>Google recruiters verify live code and profiles within seconds — keep links short and clickable without https://.</p>
                </div>

                <div className="rb-field">
                  <label htmlFor="rb-name">Full Name *</label>
                  <input id="rb-name" value={data.name} onChange={setField('name')} placeholder="Aarav Sharma" />
                </div>

                <div className="rb-row-2">
                  <div className="rb-field">
                    <label htmlFor="rb-email">Professional Email *</label>
                    <input id="rb-email" type="email" value={data.email} onChange={setField('email')} />
                  </div>
                  <div className="rb-field">
                    <label htmlFor="rb-phone">Phone Number *</label>
                    <input id="rb-phone" value={data.phone} onChange={setField('phone')} placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="rb-field">
                  <label htmlFor="rb-location">City, Country (no full street address needed)</label>
                  <input id="rb-location" value={data.location} onChange={setField('location')} placeholder="Bengaluru, India" />
                </div>

                <div className="rb-row-2">
                  <div className="rb-field">
                    <label htmlFor="rb-linkedin">LinkedIn URL</label>
                    <input id="rb-linkedin" value={data.linkedin} onChange={setField('linkedin')} placeholder="linkedin.com/in/yourname" />
                  </div>
                  <div className="rb-field">
                    <label htmlFor="rb-github">GitHub URL</label>
                    <input id="rb-github" value={data.github} onChange={setField('github')} placeholder="github.com/yourname" />
                  </div>
                </div>

                <div className="rb-row-2">
                  <div className="rb-field">
                    <label htmlFor="rb-portfolio">Portfolio / Live Site</label>
                    <input id="rb-portfolio" value={data.portfolio} onChange={setField('portfolio')} placeholder="yourname.dev" />
                  </div>
                  <div className="rb-field">
                    <label htmlFor="rb-cp">LeetCode / Codeforces</label>
                    <input id="rb-cp" value={data.codingProfile} onChange={setField('codingProfile')} placeholder="leetcode.com/u/yourname" />
                  </div>
                </div>

                <div className="rb-tip-box">
                  <strong>Google Screening Tip:</strong> Skip date of birth, photo, gender, and full postal address — modern Big Tech hiring guidelines omit personal identifiers to prevent bias.
                </div>
              </div>
            )}

            {/* Step 2: Summary & Categorized Technical Skills */}
            {step === 2 && (
              <div className="rb-panel">
                <div className="rb-panel-head">
                  <h2>3. Summary &amp; Categorized Skills</h2>
                  <p>Group skills cleanly so recruiters and ATS matchers spot your primary stack in under 6 seconds.</p>
                </div>

                <div className="rb-toggle-row">
                  <label className="rb-switch-label">
                    <input type="checkbox" checked={data.showSummary} onChange={setField('showSummary')} />
                    <span>Include Summary section (uncheck to save space for 1-page student resumes)</span>
                  </label>
                </div>

                {data.showSummary && (
                  <div className="rb-field">
                    <label htmlFor="rb-summary">Professional Summary (2–3 crisp lines)</label>
                    <textarea id="rb-summary" rows="3" value={data.summary} onChange={setField('summary')} />
                  </div>
                )}

                <div className="rb-subhead-row">
                  <h3>Categorized Technical Skills</h3>
                  <button type="button" className="rb-mini-btn" onClick={applyRoleSkills}>
                    <Icon name="spark" size={12} /> Auto-fill for {data.role.split(' ')[0]}
                  </button>
                </div>

                <div className="rb-field">
                  <label>Programming Languages</label>
                  <input value={data.skillGroups.languages} onChange={setSkillGroup('languages')} placeholder="Java, Python, C++, TypeScript, SQL" />
                </div>
                <div className="rb-field">
                  <label>Frameworks &amp; Libraries</label>
                  <input value={data.skillGroups.frameworks} onChange={setSkillGroup('frameworks')} placeholder="React, Node.js, Express, FastAPI" />
                </div>
                <div className="rb-field">
                  <label>Cloud, DevOps &amp; Databases</label>
                  <input value={data.skillGroups.cloud} onChange={setSkillGroup('cloud')} placeholder="AWS, Docker, Kubernetes, PostgreSQL, Redis" />
                </div>
                <div className="rb-field">
                  <label>Core CS &amp; Engineering Concepts</label>
                  <input value={data.skillGroups.concepts} onChange={setSkillGroup('concepts')} placeholder="DSA, System Design, REST APIs, CI/CD" />
                </div>

                <div className="rb-tip-box">
                  <strong>Rule of Thumb:</strong> List your strongest language first. Only put technologies you can comfortably code or whiteboard in a live technical interview.
                </div>
              </div>
            )}

            {/* Step 3: Education */}
            {step === 3 && (
              <div className="rb-panel">
                <div className="rb-panel-head">
                  <h2>4. Education &amp; Core Coursework</h2>
                  <p>Students and early-career candidates should highlight GPA/CGPA and relevant CS coursework for interview routing.</p>
                </div>

                {data.education.map((edu, idx) => (
                  <div key={edu.id} className="rb-repeat-card">
                    <div className="rb-repeat-head">
                      <strong>Education #{idx + 1}</strong>
                      {data.education.length > 1 && (
                        <button type="button" className="rb-icon-del" onClick={() => removeItem('education', edu.id)} aria-label="Remove education">
                          <Icon name="trash" />
                        </button>
                      )}
                    </div>

                    <div className="rb-field">
                      <label>University / College</label>
                      <input value={edu.school} onChange={(e) => updateItem('education', edu.id, 'school', e.target.value)} />
                    </div>
                    <div className="rb-field">
                      <label>Degree &amp; Branch</label>
                      <input value={edu.degree} onChange={(e) => updateItem('education', edu.id, 'degree', e.target.value)} />
                    </div>
                    <div className="rb-row-2">
                      <div className="rb-field">
                        <label>Location</label>
                        <input value={edu.location} onChange={(e) => updateItem('education', edu.id, 'location', e.target.value)} />
                      </div>
                      <div className="rb-field">
                        <label>Graduation Dates</label>
                        <input value={edu.dates} onChange={(e) => updateItem('education', edu.id, 'dates', e.target.value)} placeholder="2024 – 2028" />
                      </div>
                    </div>
                    <div className="rb-field">
                      <label>GPA / CGPA (optional)</label>
                      <input value={edu.gpa} onChange={(e) => updateItem('education', edu.id, 'gpa', e.target.value)} placeholder="8.7 / 10.0" />
                    </div>
                    <div className="rb-field">
                      <label>Relevant Coursework</label>
                      <input value={edu.coursework} onChange={(e) => updateItem('education', edu.id, 'coursework', e.target.value)} placeholder="DSA, OS, DBMS, Computer Networks" />
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  className="rb-add-btn"
                  onClick={() =>
                    addItem('education', { school: '', degree: '', location: '', dates: '', gpa: '', coursework: '' })
                  }
                >
                  <Icon name="plus" /> Add Another Degree
                </button>
              </div>
            )}

            {/* Step 4: Experience with Google X-Y-Z Formula Helper */}
            {step === 4 && (
              <div className="rb-panel">
                <div className="rb-panel-head">
                  <h2>5. Experience — Google X-Y-Z Formula</h2>
                  <p>
                    Follow Google’s formula: <strong>“Accomplished [X] as measured by [Y], by doing [Z].”</strong> Enter one bullet per line.
                  </p>
                </div>

                <div className="rb-xyz-banner">
                  <strong>Weak:</strong> “Worked on backend caching.”<br />
                  <strong>Google X-Y-Z:</strong> “Cut p95 API latency from 640 ms to 118 ms [Y] for 120K sessions [X] by deploying Redis read-through caching [Z].”
                </div>

                {data.experience.map((exp, idx) => {
                  const bullets = splitLines(exp.bullets);
                  const numOk = bullets.filter(hasMetric).length;
                  return (
                    <div key={exp.id} className="rb-repeat-card">
                      <div className="rb-repeat-head">
                        <div>
                          <strong>Experience #{idx + 1}</strong>
                          <span className={`rb-inline-stat ${numOk === bullets.length && bullets.length > 0 ? 'ok' : ''}`}>
                            {numOk}/{bullets.length} quantified
                          </span>
                        </div>
                        {data.experience.length > 1 && (
                          <button type="button" className="rb-icon-del" onClick={() => removeItem('experience', exp.id)} aria-label="Remove experience">
                            <Icon name="trash" />
                          </button>
                        )}
                      </div>

                      <div className="rb-row-2">
                        <div className="rb-field">
                          <label>Job Title</label>
                          <input value={exp.role} onChange={(e) => updateItem('experience', exp.id, 'role', e.target.value)} />
                        </div>
                        <div className="rb-field">
                          <label>Company / Org</label>
                          <input value={exp.company} onChange={(e) => updateItem('experience', exp.id, 'company', e.target.value)} />
                        </div>
                      </div>

                      <div className="rb-row-2">
                        <div className="rb-field">
                          <label>Location</label>
                          <input value={exp.location} onChange={(e) => updateItem('experience', exp.id, 'location', e.target.value)} />
                        </div>
                        <div className="rb-field">
                          <label>Dates</label>
                          <input value={exp.dates} onChange={(e) => updateItem('experience', exp.id, 'dates', e.target.value)} placeholder="May 2025 – Aug 2025" />
                        </div>
                      </div>

                      <div className="rb-field">
                        <label>Impact Bullets (one per line)</label>
                        <textarea
                          rows="4"
                          value={exp.bullets}
                          onChange={(e) => updateItem('experience', exp.id, 'bullets', e.target.value)}
                          placeholder="Engineered ... reducing ... by 35% using ..."
                        />
                      </div>

                      <div className="rb-verb-bar">
                        <small>Quick-insert X-Y-Z starter:</small>
                        {ACTION_VERBS.slice(0, 6).map((v) => (
                          <button type="button" key={v} onClick={() => appendVerbToBullet('experience', exp.id, v)}>
                            + {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}

                <button
                  type="button"
                  className="rb-add-btn"
                  onClick={() =>
                    addItem('experience', { role: '', company: '', location: '', dates: '', bullets: '' })
                  }
                >
                  <Icon name="plus" /> Add Experience / Internship
                </button>
              </div>
            )}

            {/* Step 5: Projects */}
            {step === 5 && (
              <div className="rb-panel">
                <div className="rb-panel-head">
                  <h2>6. High-Signal Technical Projects</h2>
                  <p>Pick 2–3 deployed projects that demonstrate end-to-end engineering, scale, or novel AI/systems work.</p>
                </div>

                {data.projects.map((proj, idx) => (
                  <div key={proj.id} className="rb-repeat-card">
                    <div className="rb-repeat-head">
                      <strong>Project #{idx + 1}</strong>
                      {data.projects.length > 1 && (
                        <button type="button" className="rb-icon-del" onClick={() => removeItem('projects', proj.id)} aria-label="Remove project">
                          <Icon name="trash" />
                        </button>
                      )}
                    </div>

                    <div className="rb-row-2">
                      <div className="rb-field">
                        <label>Project Name</label>
                        <input value={proj.name} onChange={(e) => updateItem('projects', proj.id, 'name', e.target.value)} />
                      </div>
                      <div className="rb-field">
                        <label>Year / Dates</label>
                        <input value={proj.dates} onChange={(e) => updateItem('projects', proj.id, 'dates', e.target.value)} placeholder="2026" />
                      </div>
                    </div>

                    <div className="rb-row-2">
                      <div className="rb-field">
                        <label>Tech Stack</label>
                        <input value={proj.tech} onChange={(e) => updateItem('projects', proj.id, 'tech', e.target.value)} placeholder="React, Node.js, Redis" />
                      </div>
                      <div className="rb-field">
                        <label>GitHub / Live Demo Link</label>
                        <input value={proj.link} onChange={(e) => updateItem('projects', proj.id, 'link', e.target.value)} placeholder="github.com/you/repo" />
                      </div>
                    </div>

                    <div className="rb-field">
                      <label>Engineering Impact Bullets (one per line)</label>
                      <textarea rows="3" value={proj.bullets} onChange={(e) => updateItem('projects', proj.id, 'bullets', e.target.value)} />
                    </div>

                    <div className="rb-verb-bar">
                      <small>Quick-insert starter:</small>
                      {['Architected', 'Built', 'Automated', 'Optimized'].map((v) => (
                        <button type="button" key={v} onClick={() => appendVerbToBullet('projects', proj.id, v)}>
                          + {v}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  className="rb-add-btn"
                  onClick={() => addItem('projects', { name: '', tech: '', dates: '', link: '', bullets: '' })}
                >
                  <Icon name="plus" /> Add Another Project
                </button>
              </div>
            )}

            {/* Step 6: Certifications & Achievements */}
            {step === 6 && (
              <div className="rb-panel">
                <div className="rb-panel-head">
                  <h2>7. Certifications, Awards &amp; Leadership</h2>
                  <p>Highlight verified technical credentials, hackathon podiums, competitive programming ratings, and leadership.</p>
                </div>

                {data.certifications.map((cert, idx) => (
                  <div key={cert.id} className="rb-repeat-card">
                    <div className="rb-repeat-head">
                      <strong>Certification #{idx + 1}</strong>
                      <button type="button" className="rb-icon-del" onClick={() => removeItem('certifications', cert.id)} aria-label="Remove certification">
                        <Icon name="trash" />
                      </button>
                    </div>
                    <div className="rb-row-2">
                      <div className="rb-field">
                        <label>Certificate Name</label>
                        <input value={cert.name} onChange={(e) => updateItem('certifications', cert.id, 'name', e.target.value)} />
                      </div>
                      <div className="rb-field">
                        <label>Issuer</label>
                        <input value={cert.issuer} onChange={(e) => updateItem('certifications', cert.id, 'issuer', e.target.value)} />
                      </div>
                    </div>
                    <div className="rb-row-2">
                      <div className="rb-field">
                        <label>Year / Date</label>
                        <input value={cert.date} onChange={(e) => updateItem('certifications', cert.id, 'date', e.target.value)} />
                      </div>
                      <div className="rb-field">
                        <label>Credential ID (optional)</label>
                        <input value={cert.credId} onChange={(e) => updateItem('certifications', cert.id, 'credId', e.target.value)} />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  className="rb-add-btn"
                  onClick={() => addItem('certifications', { name: '', issuer: '', date: '', credId: '' })}
                >
                  <Icon name="plus" /> Add Certification
                </button>

                <div className="rb-field" style={{ marginTop: 14 }}>
                  <label htmlFor="rb-achievements">Hackathons, CP Ratings, Open Source &amp; Leadership (one per line)</label>
                  <textarea id="rb-achievements" rows="5" value={data.achievements} onChange={setField('achievements')} />
                </div>

                <div className="rb-final-cta">
                  <button type="button" className="rb-btn-primary" onClick={handlePrintPdf}>
                    <Icon name="print" /> Download Final PDF
                  </button>
                  <button type="button" className="rb-btn-outline" onClick={handleDownloadLatex}>
                    <Icon name="code" /> Export Overleaf .tex
                  </button>
                </div>
              </div>
            )}

            {/* Step Navigation Footer */}
            <div className="rb-step-footer">
              <button
                type="button"
                className="rb-btn-outline"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                ← Back
              </button>
              <span className="rb-step-counter">
                Step {step + 1} of {STEPS.length}
              </span>
              {step < STEPS.length - 1 ? (
                <button type="button" className="rb-btn-primary" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
                  Next: {STEPS[step + 1].title} →
                </button>
              ) : (
                <button type="button" className="rb-btn-primary" onClick={handlePrintPdf}>
                  <Icon name="download" /> Export PDF
                </button>
              )}
            </div>
          </aside>
        )}

        {/* Right Live Preview Canvas */}
        <section className="rb-preview-pane">
          <div className="rb-preview-toolbar no-print">
            <div className="rb-preview-meta">
              <span className="rb-dot-live" />
              <strong>{activeTemplate.name}</strong>
              <span className={`rb-page-badge ${audit.wordCount > 720 ? 'over' : ''}`}>
                {audit.wordCount > 720 ? '~1.5–2 Pages' : 'Fits ~1 Page'}
              </span>
            </div>
            <div className="rb-zoom-controls">
              <button type="button" onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.1).toFixed(2)))}>−</button>
              <span>{Math.round(zoom * 100)}%</span>
              <button type="button" onClick={() => setZoom((z) => Math.min(1.15, +(z + 0.1).toFixed(2)))}>+</button>
              <button type="button" className="rb-expand-btn" onClick={() => setFullPreview((v) => !v)}>
                {fullPreview ? 'Show Editor' : 'Full Preview'}
              </button>
            </div>
          </div>

          <div className="rb-stage">
            <div className="rb-scale-shell" style={{ '--rb-zoom': zoom }}>
              <ResumePaper data={data} paperRef={paperRef} />
            </div>
          </div>
        </section>
      </div>

      {toast && (
        <div className="rb-toast no-print" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
