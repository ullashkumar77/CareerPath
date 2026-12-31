import React, { useState, useEffect, useMemo, useRef } from 'react';
import './ResumeReview.css';

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

const GEMINI_API_KEY =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_GEMINI_API_KEY) ||
  (typeof process !== 'undefined' &&
    process.env &&
    process.env.REACT_APP_GEMINI_API_KEY) ||
  '';

const ROLE_DATA = {
  'Full-Stack Software Engineer': {
    recommendedTemplate: {
      name: 'FAANG Classic (Single-Column ATS)',
      why: 'Clean single-column structure passes Workday, Greenhouse, and Lever parsers with zero column-reading errors.',
      sections: [
        'Header + GitHub/LinkedIn',
        'Categorized Technical Skills',
        'Experience (X-Y-Z Bullets)',
        '2–3 Deployed Projects',
        'Education',
      ],
    },
    keywords: [
      'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'REST APIs',
      'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS', 'CI/CD',
      'System Design', 'JWT', 'Git', 'Unit Testing', 'Performance Optimization',
    ],
    requirements: [
      {
        skill: 'TypeScript',
        level: 'Required',
        suggestion: 'Convert core React components to strict TypeScript interfaces and add generic API response types.',
        bulletExample: 'Migrated 45+ React components and REST payload contracts to strict TypeScript, cutting production runtime type bugs by 41%.',
        videoTitle: 'TypeScript Full Course for React Developers',
        channel: 'Matt Pocock / Net Ninja',
        duration: '2h 15m',
        ytUrl: 'https://www.youtube.com/results?search_query=typescript+full+course+for+react+developers',
        notes: [
          'Use `interface` for extendable object shapes and `type` for unions/intersections.',
          'Prefer `unknown` over `any` at API boundaries and validate payloads with Zod.',
          'Use Generic hooks like `useFetch<T>(url: string)` to eliminate manual casting.',
        ],
      },
      {
        skill: 'Node.js',
        level: 'Required',
        suggestion: 'Highlight REST API architecture, middleware error handling, and SQL/NoSQL query tuning.',
        bulletExample: 'Engineered modular Node.js & Express REST APIs with JWT authentication and rate limiting, sustaining 1,800 req/min at 99.9% uptime.',
        videoTitle: 'Node.js & Express Production Architecture',
        channel: 'freeCodeCamp',
        duration: '8h 16m',
        ytUrl: 'https://www.youtube.com/results?search_query=nodejs+express+production+architecture+course',
        notes: [
          'Separate routes, controllers, and service layers for clean testable backend modules.',
          'Use centralized Express error middleware and consistent HTTP status codes.',
          'Offload heavy CPU or file jobs to worker queues to prevent blocking the event loop.',
        ],
      },
      {
        skill: 'React',
        level: 'Required',
        suggestion: 'Quantify frontend impact: Core Web Vitals, bundle reduction, or reusable component libraries.',
        bulletExample: 'Architected reusable React dashboard components with lazy loading and memoized state, improving Largest Contentful Paint by 38%.',
        videoTitle: 'Advanced React Patterns & Performance Optimization',
        channel: 'Jack Herrington',
        duration: '48m',
        ytUrl: 'https://www.youtube.com/results?search_query=stop+unnecessary+react+re+renders+jack+herrington',
        notes: [
          'Colocate state close to where it is used to prevent cascading tree re-renders.',
          'Profile real renders in React DevTools before adding `useMemo` or `useCallback`.',
        ],
      },
      {
        skill: 'System Design',
        level: 'Required',
        suggestion: 'Show measurable latency, caching, or throughput gains (e.g., Redis caching, database indexing).',
        bulletExample: 'Implemented Redis read-through caching and composite B-Tree indexes on PostgreSQL, dropping p95 API latency from 620 ms to 115 ms.',
        videoTitle: 'Caching, Sharding & Load Balancers Visualized',
        channel: 'ByteByteGo',
        duration: '55m',
        ytUrl: 'https://www.youtube.com/results?search_query=system+design+fundamentals+bytebytego',
        notes: [
          'Use Cache-Aside with TTL eviction (LRU) to reduce database read load safely.',
          'Apply Token Bucket rate limiting at the gateway to protect downstream services.',
          'Verify index usage with `EXPLAIN ANALYZE` on high-traffic filter columns.',
        ],
      },
      {
        skill: 'Docker',
        level: 'Preferred',
        suggestion: 'Add a containerized full-stack project with multi-stage Dockerfiles and GitHub Actions CI/CD.',
        bulletExample: 'Containerized frontend, API, and Redis services with multi-stage Dockerfiles and GitHub Actions CI/CD, cutting deployment rollbacks by 45%.',
        videoTitle: 'Docker & Containers Crash Course',
        channel: 'TechWorld with Nana',
        duration: '3h 10m',
        ytUrl: 'https://www.youtube.com/results?search_query=docker+crash+course+techworld+with+nana',
        notes: [
          'Use multi-stage builds (`node:20-alpine` builder -> slim runtime) to cut image size by 70%.',
          'Copy `package*.json` and install dependencies before copying source files for faster cached builds.',
          'Pass API keys via runtime environment variables—never bake secrets into Docker images.',
        ],
      },
      {
        skill: 'PostgreSQL',
        level: 'Preferred',
        suggestion: 'Mention schema design, ACID transactions, joins, and query optimization in your projects.',
        bulletExample: 'Designed normalized PostgreSQL schemas with ACID transaction guards for 50K+ user records, reducing query timeouts to zero.',
        videoTitle: 'SQL & PostgreSQL Indexing Deep Dive',
        channel: 'Hussein Nasser / freeCodeCamp',
        duration: '4h 20m',
        ytUrl: 'https://www.youtube.com/results?search_query=postgresql+indexing+query+optimization+course',
        notes: [
          'Always index foreign keys and columns frequently used in `WHERE` and `ORDER BY`.',
          'Use parameterized queries or prepared statements to eliminate SQL injection risk.',
        ],
      },
    ],
  },

  'AI / ML Engineer': {
    recommendedTemplate: {
      name: 'Ivy Serif / FAANG Classic (Single-Column)',
      why: 'Highlights models, benchmarks, datasets, and publications cleanly so recruiters and ML engineers can scan metrics quickly.',
      sections: [
        'Header + GitHub/HuggingFace',
        'Technical Skills (ML/LLM Stack)',
        'Experience & Research',
        'AI Systems & Benchmarks',
        'Education',
      ],
    },
    keywords: [
      'Python', 'PyTorch', 'FastAPI', 'Transformers', 'RAG', 'LLMs',
      'Vector DB', 'Embeddings', 'Fine-Tuning', 'LoRA', 'Evaluation',
      'Docker', 'Scikit-Learn', 'SQL', 'Prompt Engineering', 'MLOps',
    ],
    requirements: [
      {
        skill: 'Python',
        level: 'Required',
        suggestion: 'Showcase vectorized pipelines, clean modular Python packages, and async FastAPI inference endpoints.',
        bulletExample: 'Built async FastAPI inference microservices in Python with Pydantic validation, serving 120+ concurrent requests at <180 ms overhead.',
        videoTitle: 'Python for AI & FastAPI Production Systems',
        channel: 'freeCodeCamp',
        duration: '5h 30m',
        ytUrl: 'https://www.youtube.com/results?search_query=python+fastapi+machine+learning+production',
        notes: [
          'Use Pydantic v2 schemas for strict request/response validation.',
          'Profile CPU/GPU bottlenecks before optimizing Python loops.',
        ],
      },
      {
        skill: 'PyTorch',
        level: 'Required',
        suggestion: 'Document training loops, validation accuracy/F1 metrics, and model optimization (mixed precision / ONNX).',
        bulletExample: 'Fine-tuned a PyTorch transformer classifier with mixed-precision training (AMP), lifting macro-F1 score from 0.78 to 0.91.',
        videoTitle: 'PyTorch Deep Learning Full Course',
        channel: 'Andrej Karpathy / Daniel Bourke',
        duration: '10h 15m',
        ytUrl: 'https://www.youtube.com/results?search_query=pytorch+full+course+deep+learning',
        notes: [
          'Always call `model.eval()` and `torch.no_grad()` during evaluation and inference.',
          'Use Automatic Mixed Precision (`torch.amp`) to cut VRAM usage and speed up training.',
        ],
      },
      {
        skill: 'RAG',
        level: 'Required',
        suggestion: 'Detail chunking strategies, hybrid retrieval (BM25 + dense embeddings), reranking, and faithfulness evals.',
        bulletExample: 'Architected a hybrid RAG pipeline (BM25 + dense embeddings + reranker) over 12K PDFs, improving retrieval Recall@5 by 31%.',
        videoTitle: 'Production RAG & LLM Agents Bootcamp',
        channel: 'Krish Naik / DeepLearning.AI',
        duration: '4h 40m',
        ytUrl: 'https://www.youtube.com/results?search_query=production+rag+llm+engineering+tutorial',
        notes: [
          'Measure retrieval recall@k separately from LLM answer faithfulness.',
          'Reranking top-20 retrieved chunks down to top-5 dramatically reduces hallucinations.',
        ],
      },
      {
        skill: 'FastAPI',
        level: 'Preferred',
        suggestion: 'Show streaming SSE responses, structured JSON outputs, and containerized model serving.',
        bulletExample: 'Deployed streaming LLM endpoints in FastAPI with token-level caching and fallback routing, lowering API spend by 34%.',
        videoTitle: 'FastAPI Complete Production Course',
        channel: 'freeCodeCamp',
        duration: '3h 50m',
        ytUrl: 'https://www.youtube.com/results?search_query=fastapi+full+course+python',
        notes: [
          'Stream tokens using Server-Sent Events (SSE) to improve perceived latency.',
          'Enforce timeouts, retries, and rate limits on external LLM provider calls.',
        ],
      },
    ],
  },

  'Backend Engineer': {
    recommendedTemplate: {
      name: 'FAANG Classic (Single-Column ATS)',
      why: 'Prioritizes throughput numbers, latency improvements, concurrency, and database design without visual clutter.',
      sections: [
        'Header + GitHub/LeetCode',
        'Languages, DBs & Cloud',
        'Backend Experience',
        'Distributed Projects',
        'Education',
      ],
    },
    keywords: [
      'Java', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'MySQL', 'Redis',
      'Kafka', 'Microservices', 'REST APIs', 'gRPC', 'Docker', 'Kubernetes',
      'AWS', 'System Design', 'Concurrency', 'SQL', 'OAuth 2.0',
    ],
    requirements: [
      {
        skill: 'SQL',
        level: 'Required',
        suggestion: 'Highlight complex indexing, partitioning, isolation levels, and slow-query remediation.',
        bulletExample: 'Refactored N+1 ORM calls into indexed SQL queries and connection pooling, cutting database CPU utilization by 52%.',
        videoTitle: 'Database Engineering & SQL Performance Tuning',
        channel: 'Hussein Nasser',
        duration: '1h 40m',
        ytUrl: 'https://www.youtube.com/results?search_query=sql+query+optimization+hussein+nasser',
        notes: [
          'Eliminate N+1 queries using eager joins or batched `IN` lookups.',
          'Inspect execution plans (`EXPLAIN ANALYZE`) to avoid full table scans.',
        ],
      },
      {
        skill: 'Redis',
        level: 'Required',
        suggestion: 'Show practical caching, distributed locks, pub/sub, or sliding-window rate limiting.',
        bulletExample: 'Introduced Redis cache-aside and token-bucket rate limiting across 14 endpoints, reducing DB read QPS by 68%.',
        videoTitle: 'Redis Crash Course & Caching Patterns',
        channel: 'Traversy Media / ByteByteGo',
        duration: '1h 10m',
        ytUrl: 'https://www.youtube.com/results?search_query=redis+crash+course+caching+patterns',
        notes: [
          'Set jittered TTLs on cache keys to avoid thundering-herd cache stampedes.',
          'Use Redis atomic commands (`INCR` + `EXPIRE`) for accurate rate limiting.',
        ],
      },
      {
        skill: 'Microservices',
        level: 'Required',
        suggestion: 'Describe service boundaries, async message queues, idempotency keys, and observability.',
        bulletExample: 'Decoupled payment notifications into an async queue worker with idempotency keys, guaranteeing zero duplicate charges.',
        videoTitle: 'Microservices & Event-Driven Architecture',
        channel: 'ByteByteGo',
        duration: '1h 05m',
        ytUrl: 'https://www.youtube.com/results?search_query=microservices+event+driven+architecture+bytebytego',
        notes: [
          'Use idempotency keys on mutating endpoints so retries never double-execute.',
          'Adopt correlation IDs across logs to trace requests across services.',
        ],
      },
      {
        skill: 'Docker',
        level: 'Preferred',
        suggestion: 'Show containerized local stacks, health checks, and automated CI/CD pipelines.',
        bulletExample: 'Standardized microservice deployments using Docker Compose and CI/CD health checks, cutting onboarding setup from 2 days to 10 minutes.',
        videoTitle: 'Docker & Kubernetes for Backend Engineers',
        channel: 'TechWorld with Nana',
        duration: '3h 36m',
        ytUrl: 'https://www.youtube.com/results?search_query=docker+kubernetes+techworld+with+nana',
        notes: [
          'Define explicit `HEALTHCHECK` probes and non-root container users.',
          'Keep images minimal using Alpine or Distroless base images.',
        ],
      },
    ],
  },

  'Cloud & DevOps Engineer': {
    recommendedTemplate: {
      name: 'Google Clean (Modern Sans ATS)',
      why: 'Cleanly separates cloud providers, IaC tools, container orchestration, and reliability SLAs.',
      sections: [
        'Header + GitHub/Certifications',
        'Cloud, IaC & CI/CD Stack',
        'Infrastructure Experience',
        'Automation Projects',
        'Certifications & Education',
      ],
    },
    keywords: [
      'Linux', 'Docker', 'Kubernetes', 'Terraform', 'AWS', 'CI/CD',
      'GitHub Actions', 'Prometheus', 'Grafana', 'Nginx', 'VPC',
      'IAM', 'Helm', 'Bash', 'Python', 'Monitoring', 'ArgoCD',
    ],
    requirements: [
      {
        skill: 'Docker',
        level: 'Required',
        suggestion: 'Highlight image hardening, multi-stage builds, and vulnerability scanning in CI.',
        bulletExample: 'Hardened production Docker images with multi-stage builds and Trivy scanning, cutting container size by 65% and critical CVEs to zero.',
        videoTitle: 'Docker Full Course for DevOps',
        channel: 'TechWorld with Nana',
        duration: '3h 10m',
        ytUrl: 'https://www.youtube.com/results?search_query=docker+full+course+techworld+with+nana',
        notes: [
          'Pin base image digests and run containers as non-root users.',
          'Use `.dockerignore` to exclude `.git`, `node_modules`, and `.env` files.',
        ],
      },
      {
        skill: 'Kubernetes',
        level: 'Required',
        suggestion: 'Include deployments, HPA autoscaling, ingress routing, and zero-downtime rollouts.',
        bulletExample: 'Orchestrated 12 microservices on Kubernetes with HPA autoscaling and readiness probes, maintaining 99.95% availability during 3x traffic spikes.',
        videoTitle: 'Kubernetes Tutorial for Beginners [Full Course]',
        channel: 'TechWorld with Nana',
        duration: '3h 36m',
        ytUrl: 'https://www.youtube.com/results?search_query=kubernetes+tutorial+for+beginners+techworld+with+nana',
        notes: [
          'Always configure `requests` and `limits` for CPU and memory on pods.',
          'Use `readinessProbe` to prevent traffic from hitting unready containers.',
        ],
      },
      {
        skill: 'Terraform',
        level: 'Required',
        suggestion: 'Detail reusable IaC modules, remote state locking, and drift detection.',
        bulletExample: 'Automated AWS VPC, EC2, and RDS provisioning with modular Terraform and S3 remote state, reducing environment spin-up time by 80%.',
        videoTitle: 'Terraform Complete Course — Zero to Production',
        channel: 'freeCodeCamp',
        duration: '2h 30m',
        ytUrl: 'https://www.youtube.com/results?search_query=terraform+full+course+freecodecamp',
        notes: [
          'Store Terraform state remotely (S3 + DynamoDB lock) for team safety.',
          'Separate dev, staging, and production workspaces cleanly.',
        ],
      },
      {
        skill: 'AWS',
        level: 'Required',
        suggestion: 'Quantify cloud cost savings, IAM least-privilege hardening, and automated backups.',
        bulletExample: 'Optimized AWS EC2 and S3 lifecycle policies with CloudWatch alerts, reducing monthly cloud infrastructure spend by 28%.',
        videoTitle: 'AWS Certified Cloud Practitioner Full Course',
        channel: 'freeCodeCamp',
        duration: '13h 52m',
        ytUrl: 'https://www.youtube.com/results?search_query=aws+cloud+practitioner+full+course+freecodecamp',
        notes: [
          'Apply least-privilege IAM roles instead of long-lived static access keys.',
          'Enable S3 lifecycle rules and budget alarms to catch unexpected spikes.',
        ],
      },
    ],
  },
};

const ACTION_VERB_KEY = [
  { group: 'Built / Created', verbs: ['Architected', 'Engineered', 'Developed', 'Implemented', 'Shipped'] },
  { group: 'Improved / Scaled', verbs: ['Optimized', 'Accelerated', 'Reduced', 'Scaled', 'Streamlined'] },
  { group: 'Automated / Led', verbs: ['Automated', 'Containerized', 'Orchestrated', 'Led', 'Mentored'] },
];

const SAMPLE_RESUME = `Aarav Sharma | Full-Stack Software Engineer
Email: aarav.sharma@email.com | github.com/aaravsharma | linkedin.com/in/aaravsharma

SUMMARY
Computer Science undergraduate building responsive React web applications and REST APIs.

TECHNICAL SKILLS
JavaScript, React, HTML5, CSS3, Git, REST APIs, Tailwind CSS, MySQL

EXPERIENCE
Software Developer Intern — TechNova (May 2025 – Aug 2025)
- Built modular React dashboard views and integrated backend REST APIs.
- Worked on fixing UI bugs and improving page loading speed by 28%.

PROJECTS
CareerOS AI Platform (React, Express, MongoDB)
- Created an interactive career assistant with resume upload and job search filters.`;

/* File Reading Helpers (PDF Base64 + Lightweight Text Extraction) */
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read text file.'));
    reader.readAsText(file);
  });
}

async function extractReadableTextFromPdf(file) {
  try {
    const buffer = await file.arrayBuffer();
    const raw = new TextDecoder('latin1').decode(new Uint8Array(buffer));
    // Extract literal strings inside PDF text objects (...)
    const matches = raw.match(/\(([^()\\]{3,120})\)/g) || [];
    const cleaned = matches
      .map((s) => s.slice(1, -1).replace(/[^\x20-\x7E]/g, ' ').trim())
      .filter((s) => /[a-zA-Z]{2,}/.test(s))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    return cleaned.slice(0, 6000);
  } catch {
    return '';
  }
}

function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/* Local Deterministic ATS + Format Analyzer */
function runLocalAnalysis(text, roleName, uploadedFile) {
  const cfg = ROLE_DATA[roleName] || ROLE_DATA['Full-Stack Software Engineer'];
  const combinedText = [text, uploadedFile?.extractedText, uploadedFile?.name]
    .filter(Boolean)
    .join('\n')
    .trim();
  const lower = combinedText.toLowerCase();

  const matchedSkills = cfg.requirements.filter((r) => lower.includes(r.skill.toLowerCase()));
  const missingSkills = cfg.requirements.filter((r) => !lower.includes(r.skill.toLowerCase()));

  const matchedKeywords = cfg.keywords.filter((kw) => lower.includes(kw.toLowerCase()));
  const missingKeywords = cfg.keywords.filter((kw) => !lower.includes(kw.toLowerCase()));

  const analysisText = (text || uploadedFile?.extractedText || '').trim();
  const words = analysisText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const lines = analysisText.split('\n').map((l) => l.trim()).filter(Boolean);
  const bulletLines = lines.filter((l) => /^[-•*]\s+/.test(l));
  const metricMatches =
    analysisText.match(
      /\d+%|\d+\+|\b\d+\s?(ms|s|sec|x|k|m|users?|req\/min|requests?|hrs?|hours?)\b/gi
    ) || [];

  const hasEmail = /[\w.+-]+@[\w-]+\.[\w.-]+/.test(analysisText);
  const hasLinks = /(github\.com|linkedin\.com|portfolio|leetcode\.com|http)/i.test(analysisText);
  const hasSections = /(experience|projects)/i.test(analysisText) && /(skills|education)/i.test(analysisText);
  const hasQuantMetrics = metricMatches.length >= 2;
  const hasGoodLength = wordCount >= 120 && wordCount <= 750;
  const hasBullets = bulletLines.length >= 2;

  const formatChecks = [
    {
      label: 'Single-Column ATS Sections (Skills, Experience, Projects)',
      ok: hasSections,
      tip: hasSections
        ? 'Standard recruiter headings detected.'
        : 'Use clear uppercase headings: TECHNICAL SKILLS, EXPERIENCE, PROJECTS, EDUCATION.',
    },
    {
      label: 'Quantified Impact Metrics (%, ms, users, scale)',
      ok: hasQuantMetrics,
      tip: hasQuantMetrics
        ? `${metricMatches.length} quantified metrics found.`
        : 'Add at least 3 measurable numbers (e.g., "cut latency by 38%", "served 10K+ requests").',
    },
    {
      label: 'Scannable Bullet Structure',
      ok: hasBullets,
      tip: hasBullets
        ? `${bulletLines.length} structured bullet points detected.`
        : 'Replace paragraphs with 2–4 concise bullet points starting with strong action verbs.',
    },
    {
      label: 'Clickable Contact & Developer Links (Email, GitHub, LinkedIn)',
      ok: hasEmail && hasLinks,
      tip:
        hasEmail && hasLinks
          ? 'Email and professional profile links are present.'
          : 'Include professional email, GitHub, and LinkedIn URLs at the top header.',
    },
    {
      label: '1-Page Word Density (Target: 250–650 words)',
      ok: hasGoodLength,
      tip:
        wordCount < 120
          ? uploadedFile && !text.trim()
            ? `PDF "${uploadedFile.name}" uploaded. Connect Gemini API in .env or paste text for full word-level scanning.`
            : `Only ${wordCount} words detected — add experience and project bullets for full ATS scoring.`
          : wordCount > 750
          ? `${wordCount} words may spill onto 2 pages — trim older or repetitive lines.`
          : `${wordCount} words fits comfortably on a crisp 1-page resume.`,
    },
  ];

  const skillScore = cfg.requirements.length
    ? Math.round((matchedSkills.length / cfg.requirements.length) * 100)
    : 0;
  const keywordScore = cfg.keywords.length
    ? Math.round((matchedKeywords.length / cfg.keywords.length) * 100)
    : 0;
  const formatScore = Math.round(
    (formatChecks.filter((c) => c.ok).length / formatChecks.length) * 100
  );
  const overallScore = Math.round(skillScore * 0.45 + keywordScore * 0.3 + formatScore * 0.25);

  const improvements = [];
  if (missingSkills.length > 0) {
    improvements.push({
      priority: 'High',
      title: `Close ${missingSkills.length} Core Skill Gaps for ${roleName}`,
      detail: `Missing key skills: ${missingSkills.map((s) => s.skill).join(', ')}. Add hands-on project proof or internships showcasing these technologies.`,
    });
  }
  if (!hasQuantMetrics) {
    improvements.push({
      priority: 'High',
      title: 'Quantify Engineering Outcomes with Google X-Y-Z Formula',
      detail: 'Recruiters look for measurable impact. Convert task descriptions into "Reduced p95 API latency by 42% using Redis caching".',
    });
  }
  if (missingKeywords.length > 4) {
    improvements.push({
      priority: 'Medium',
      title: 'Increase ATS Keyword Alignment',
      detail: `Weave missing keywords such as ${missingKeywords.slice(0, 5).join(', ')} naturally into your skills and project bullets.`,
    });
  }
  if (!hasLinks || !hasEmail) {
    improvements.push({
      priority: 'Medium',
      title: 'Complete Top Header with GitHub & LinkedIn Links',
      detail: 'Hiring managers verify live code quickly. Include clickable GitHub, LinkedIn, and live demo URLs at the top.',
    });
  }
  if (improvements.length === 0) {
    improvements.push({
      priority: 'Quick Win',
      title: 'Strong Match — Mirror Job Description Phrasing',
      detail: 'Your skills and structure look strong. Tailor your top 3 bullets to the exact wording of each job posting before exporting PDF.',
    });
  }

  const orderedSkills = [...missingSkills, ...matchedSkills];

  const bulletRewrites = orderedSkills.slice(0, 4).map((item) => ({
    skill: item.skill,
    weak: `Worked on ${item.skill} features and helped the team fix issues.`,
    strong: item.bulletExample,
  }));

  const videoSuggestions = orderedSkills.map((item) => ({
    ...item,
    isMatched: matchedSkills.some((m) => m.skill === item.skill),
  }));

  return {
    engine: uploadedFile ? `ATS Engine (${uploadedFile.name})` : 'Built-in ATS Engine',
    overallScore,
    skillScore,
    keywordScore,
    formatScore,
    wordCount,
    matchedSkills,
    missingSkills,
    matchedKeywords,
    missingKeywords,
    improvements,
    bulletRewrites,
    formatChecks,
    recommendedTemplate: cfg.recommendedTemplate,
    videoSuggestions,
  };
}

/* Live Gemini API Review — Reads Uploaded PDF Directly via inline_data OR Pasted Text */
async function enhanceWithGeminiAI({ resumeText, uploadedFile, roleName, localResult }) {
  const apiKey = GEMINI_API_KEY.trim();
  if (!apiKey) return null;

  const instruction = `You are a FAANG technical recruiter and ATS resume expert.
Analyze the provided resume (PDF document and/or pasted text) for the target role: "${roleName}".

Return ONLY valid JSON (no markdown fences) matching this exact schema:
{
  "overallScore": <number 0-100>,
  "matchedSkills": ["skill1", "skill2"],
  "missingSkills": ["skill3", "skill4"],
  "missingKeywords": ["keyword1", "keyword2", "... up to 10"],
  "improvements": [
    { "priority": "High" | "Medium" | "Quick Win", "title": "...", "detail": "..." }
  ],
  "bulletRewrites": [
    { "skill": "...", "weak": "weak bullet from resume or typical weak phrasing", "strong": "Google X-Y-Z metric-driven bullet" }
  ],
  "templateAdvice": "1-2 crisp sentences on the best ATS template & formatting fixes for this resume",
  "videoSuggestions": [
    { "skill": "...", "videoTitle": "...", "channel": "...", "reason": "1 sentence explaining how this improves the candidate's weak area" }
  ]
}`;

  const parts = [];

  // Send actual PDF natively to Gemini if uploaded
  if (uploadedFile?.base64 && uploadedFile.mimeType === 'application/pdf') {
    parts.push({
      inline_data: {
        mime_type: 'application/pdf',
        data: uploadedFile.base64,
      },
    });
  }

  const textPayload = resumeText.trim()
    ? `${instruction}\n\nPasted Resume Text:\n"""\n${resumeText.slice(0, 4500)}\n"""`
    : `${instruction}\n\nAnalyze the attached resume PDF file: ${uploadedFile?.name || 'resume.pdf'}`;

  parts.push({ text: textPayload });

  const models = ['gemini-helium', 'gemini-3.8-flash', 'gemini-2.5-flash'];

  for (const modelId of models) {
    try {
      const res = await fetch(`${GEMINI_API_BASE}/${modelId}:generateContent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts }],
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 1800,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403 || res.status === 429) return null;
        continue;
      }

      const data = await res.json();
      const rawText = (data.candidates?.[0]?.content?.parts || [])
        .map((p) => p.text || '')
        .join('')
        .trim()
        .replace(/^```json\s*/i, '')
        .replace(/```$/i, '')
        .trim();

      const parsed = JSON.parse(rawText);

      const mergedVideos =
        Array.isArray(parsed.videoSuggestions) && parsed.videoSuggestions.length > 0
          ? parsed.videoSuggestions.map((v) => {
              const localMatch = localResult.videoSuggestions.find(
                (lv) => lv.skill.toLowerCase() === String(v.skill || '').toLowerCase()
              );
              return {
                skill: v.skill || 'Core Skill',
                level: localMatch?.level || 'Required',
                isMatched: localMatch ? localMatch.isMatched : false,
                suggestion:
                  v.reason ||
                  localMatch?.suggestion ||
                  'Build a hands-on project to strengthen this skill.',
                videoTitle: v.videoTitle || `${v.skill} Complete Course`,
                channel: v.channel || 'Recommended Creator',
                duration: localMatch?.duration || 'Full Tutorial',
                ytUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(
                  `${v.videoTitle || v.skill} ${v.channel || ''}`
                )}`,
                notes: localMatch?.notes || [
                  `Build one deployed project feature using ${v.skill} and link it on your resume.`,
                  `Write a Google X-Y-Z bullet highlighting measurable results from ${v.skill}.`,
                ],
              };
            })
          : localResult.videoSuggestions;

      const aiMatched = Array.isArray(parsed.matchedSkills)
        ? parsed.matchedSkills.map((s) => ({ skill: String(s), level: 'Matched' }))
        : localResult.matchedSkills;

      const aiMissing = Array.isArray(parsed.missingSkills)
        ? parsed.missingSkills.map((s) => ({ skill: String(s), level: 'Required' }))
        : localResult.missingSkills;

      return {
        ...localResult,
        engine: `Gemini AI (${modelId})`,
        overallScore:
          typeof parsed.overallScore === 'number'
            ? Math.min(100, Math.max(0, Math.round(parsed.overallScore)))
            : localResult.overallScore,
        matchedSkills: aiMatched.length > 0 ? aiMatched : localResult.matchedSkills,
        missingSkills: aiMissing.length > 0 ? aiMissing : localResult.missingSkills,
        missingKeywords:
          Array.isArray(parsed.missingKeywords) && parsed.missingKeywords.length > 0
            ? [...new Set([...parsed.missingKeywords, ...localResult.missingKeywords])].slice(0, 14)
            : localResult.missingKeywords,
        improvements:
          Array.isArray(parsed.improvements) && parsed.improvements.length > 0
            ? parsed.improvements.slice(0, 5)
            : localResult.improvements,
        bulletRewrites:
          Array.isArray(parsed.bulletRewrites) && parsed.bulletRewrites.length > 0
            ? parsed.bulletRewrites.slice(0, 4)
            : localResult.bulletRewrites,
        recommendedTemplate: {
          ...localResult.recommendedTemplate,
          why: parsed.templateAdvice || localResult.recommendedTemplate.why,
        },
        videoSuggestions: mergedVideos,
      };
    } catch {
      continue;
    }
  }

  return null;
}

export default function ResumeReview({
  initialResume = '',
  initialRole = 'Full-Stack Software Engineer',
  onSyncResume,
  onAddTodo,
  onNavigate,
}) {
  const roles = useMemo(() => Object.keys(ROLE_DATA), []);
  const [role, setRole] = useState(ROLE_DATA[initialRole] ? initialRole : roles[0]);

  // Starts empty so Review button is DISABLED until user uploads a PDF OR enters text
  // (Auto-fills only if a full multi-line draft was sent from ResumeBuilder)
  const isBuilderDraft = Boolean(initialResume && initialResume.includes('\n') && initialResume.length > 80);
  const [resumeContent, setResumeContent] = useState(isBuilderDraft ? initialResume : '');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const [report, setReport] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [isReviewing, setIsReviewing] = useState(false);
  const [needsReReview, setNeedsReReview] = useState(false);
  const [lastReviewed, setLastReviewed] = useState('');
  const [openNotes, setOpenNotes] = useState({});
  const [copiedId, setCopiedId] = useState('');
  const [uploadError, setUploadError] = useState('');

  const fileInputRef = useRef(null);

  useEffect(() => {
    if (initialRole && ROLE_DATA[initialRole]) {
      setRole(initialRole);
    }
  }, [initialRole]);

  useEffect(() => {
    if (initialResume && initialResume.includes('\n') && initialResume.length > 80) {
      setResumeContent(initialResume);
      setNeedsReReview(true);
    }
  }, [initialResume]);

  // Core requirement: Review button enables ONLY when PDF/file OR text is uploaded/entered
  const hasPdfUpload = Boolean(uploadedFile);
  const hasTextUpload = resumeContent.trim().length > 0;
  const canReview = hasPdfUpload || hasTextUpload;

  const processSelectedFile = async (file) => {
    if (!file) return;
    setUploadError('');

    if (file.size > 8 * 1024 * 1024) {
      setUploadError('File is larger than 8 MB. Please upload a smaller PDF or text file.');
      return;
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    try {
      if (ext === 'pdf' || file.type === 'application/pdf') {
        const [base64, extractedText] = await Promise.all([
          readFileAsBase64(file),
          extractReadableTextFromPdf(file),
        ]);
        setUploadedFile({
          name: file.name,
          size: file.size,
          mimeType: 'application/pdf',
          base64,
          extractedText,
        });
        setNeedsReReview(true);
      } else if (ext === 'txt' || ext === 'md' || file.type.startsWith('text/')) {
        const text = (await readFileAsText(file)).trim().slice(0, 8000);
        setUploadedFile({
          name: file.name,
          size: file.size,
          mimeType: 'text/plain',
          base64: '',
          extractedText: text,
        });
        setResumeContent(text);
        if (typeof onSyncResume === 'function') onSyncResume(text);
        setNeedsReReview(true);
      } else {
        const base64 = await readFileAsBase64(file);
        setUploadedFile({
          name: file.name,
          size: file.size,
          mimeType: file.type || 'application/octet-stream',
          base64,
          extractedText: '',
        });
        setNeedsReReview(true);
      }
    } catch {
      setUploadError('Unable to read the selected file. Please try again.');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    processSelectedFile(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) processSelectedFile(file);
  };

  const handleRemoveFile = (e) => {
    e.stopPropagation();
    setUploadedFile(null);
    setUploadError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (!resumeContent.trim()) {
      setReport(null);
      setNeedsReReview(false);
    } else {
      setNeedsReReview(true);
    }
  };

  const handleTextChange = (val) => {
    setResumeContent(val);
    if (typeof onSyncResume === 'function') onSyncResume(val);
    if (report) setNeedsReReview(true);
    if (!val.trim() && !uploadedFile) {
      setReport(null);
      setNeedsReReview(false);
    }
  };

  const handleRunReview = async () => {
    if (!canReview || isReviewing) return;
    setIsReviewing(true);
    setUploadError('');

    if (resumeContent.trim() && typeof onSyncResume === 'function') {
      onSyncResume(resumeContent);
    }

    const localResult = runLocalAnalysis(resumeContent, role, uploadedFile);

    try {
      const aiEnhanced = await enhanceWithGeminiAI({
        resumeText: resumeContent,
        uploadedFile,
        roleName: role,
        localResult,
      });

      if (aiEnhanced) {
        setReport(aiEnhanced);
      } else {
        await new Promise((r) => setTimeout(r, 350));
        setReport(localResult);
      }

      setLastReviewed(
        `Reviewed at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
      );
      setNeedsReReview(false);
    } finally {
      setIsReviewing(false);
    }
  };

  const handleCopy = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 1800);
  };

  const toggleNote = (skill) => setOpenNotes((s) => ({ ...s, [skill]: !s[skill] }));

  const addTask = (title, tag = 'Resume AI') => {
    if (typeof onAddTodo === 'function') {
      onAddTodo(title, 'High', tag);
    }
  };

  const scoreTone = report
    ? report.overallScore >= 80
      ? 'good'
      : report.overallScore >= 55
      ? 'mid'
      : 'low'
    : '';

  return (
    <div className="svc-page container rr-page">
      {/* Header */}
      <div className="svc-head rr-head">
        <div>
          <span className="badge-blue">AI RESUME &amp; ROLE REVIEW</span>
          <h1>Upload PDF or Text Resume for AI Review</h1>
          <p>
            Upload a <strong>PDF resume</strong> or paste your <strong>resume text</strong>—once
            either is provided, the <strong>Review Resume</strong> button unlocks with full AI
            suggestions, missing keywords, bullet keys, template tips, and skill videos.
          </p>
        </div>

        <div className="rr-head-actions">
          <button
            type="button"
            className="btn-outline"
            onClick={() => onNavigate && onNavigate('resume-builder')}
          >
            Open ATS Builder →
          </button>
          <button
            type="button"
            className="btn-blue rr-top-review-btn"
            onClick={handleRunReview}
            disabled={!canReview || isReviewing}
            title={!canReview ? 'Upload a PDF or enter resume text first' : 'Run AI Resume Review'}
          >
            {isReviewing ? 'Reviewing…' : '✦ Review Resume'}
          </button>
        </div>
      </div>

      <div className="rr-grid">
        {/* LEFT PANEL: PDF Upload OR Text Upload + Gated Review Button */}
        <section className="rr-panel">
          <div className="rr-field">
            <label htmlFor="rr-role-select">1. Select Target Job Role</label>
            <select
              id="rr-role-select"
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                if (report) setNeedsReReview(true);
              }}
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Option A: PDF / File Upload */}
          <div className="rr-field">
            <label>2A. Upload Resume PDF (or .txt / .docx)</label>
            <div
              className={`rr-upload-drop ${isDragging ? 'dragging' : ''} ${
                uploadedFile ? 'has-file' : ''
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md,.doc,.docx,application/pdf"
                onChange={handleFileChange}
              />

              {uploadedFile ? (
                <div className="rr-file-pill">
                  <div className="rr-file-meta">
                    <strong>✓ {uploadedFile.name}</strong>
                    <span>
                      {formatFileSize(uploadedFile.size)} · Ready for AI Review
                    </span>
                  </div>
                  <button
                    type="button"
                    className="rr-file-remove"
                    onClick={handleRemoveFile}
                    aria-label="Remove uploaded file"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <>
                  <strong>Click or Drag &amp; Drop PDF Resume Here</strong>
                  <span>Supports .pdf, .txt, .md, .docx (max 8 MB)</span>
                </>
              )}
            </div>
            {uploadError && <p className="rr-err-msg">{uploadError}</p>}
          </div>

          <div className="rr-or-divider">
            <span>OR</span>
          </div>

          {/* Option B: Paste / Type Resume Text */}
          <div className="rr-field">
            <div className="rr-label-row">
              <label htmlFor="rr-resume-text">2B. Paste Resume Text</label>
              <div className="rr-text-tools">
                {resumeContent && (
                  <button
                    type="button"
                    className="rr-clear-btn"
                    onClick={() => handleTextChange('')}
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  className="rr-sample-btn"
                  onClick={() => handleTextChange(SAMPLE_RESUME)}
                >
                  Load Sample
                </button>
              </div>
            </div>
            <textarea
              id="rr-resume-text"
              rows="7"
              value={resumeContent}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="Paste your resume summary, skills, experience bullets, and projects here..."
            />
          </div>

          {/* Upload Readiness Indicator */}
          <div className={`rr-ready-bar ${canReview ? 'is-ready' : 'is-waiting'}`}>
            {canReview ? (
              <span>
                ✓ Ready to review via{' '}
                <strong>
                  {hasPdfUpload && hasTextUpload
                    ? 'PDF + Text'
                    : hasPdfUpload
                    ? `PDF (${uploadedFile.name})`
                    : 'Pasted Text'}
                </strong>
              </span>
            ) : (
              <span>Upload a PDF file or enter resume text above to enable Review.</span>
            )}
          </div>

          {/* Primary Gated Review Button */}
          <button
            type="button"
            className={`rr-review-btn ${canReview && (!report || needsReReview) ? 'ready' : ''}`}
            onClick={handleRunReview}
            disabled={!canReview || isReviewing}
          >
            {isReviewing
              ? 'Analyzing Resume with AI…'
              : !canReview
              ? 'Upload PDF or Text to Review'
              : needsReReview
              ? '✦ Re-Run AI Review'
              : '✦ Review Resume Now'}
          </button>

          {/* Live Score Card (Shown after Review) */}
          {report && (
            <div className="rr-score-card">
              <div>
                <span className="rr-status">
                  {report.engine} · {lastReviewed}
                </span>
                <h3>ATS Readiness: {report.overallScore}%</h3>
                <p>
                  Skills {report.skillScore}% · Keywords {report.keywordScore}% · Format{' '}
                  {report.formatScore}%
                </p>
              </div>
              <div className={`rr-ring tone-${scoreTone}`}>{report.overallScore}%</div>
            </div>
          )}
        </section>

        {/* RIGHT PANEL: Empty Prompt Before Review OR Full 5-Section AI Report */}
        <section className="rr-results">
          {!report ? (
            <div className="rr-placeholder">
              <div className="rr-placeholder-icon">✦</div>
              <h2>
                {isReviewing
                  ? 'AI is auditing your resume…'
                  : canReview
                  ? 'Resume Loaded — Click "Review Resume Now"'
                  : 'Waiting for Your PDF or Text Resume'}
              </h2>
              <p>
                {canReview
                  ? `Your ${hasPdfUpload ? 'PDF file' : 'resume text'} is ready for ${role}. Click the Review button to generate your full ATS report.`
                  : 'Upload a PDF file or paste your resume text on the left to unlock the Review button and get:'}
              </p>

              <div className="rr-preview-features">
                <div>
                  <strong>1. AI Improvements</strong>
                  <span>Prioritized High / Medium / Quick Win fixes</span>
                </div>
                <div>
                  <strong>2. Skills &amp; Missing Keywords</strong>
                  <span>Exact ATS keywords missing for {role}</span>
                </div>
                <div>
                  <strong>3. Google X-Y-Z Bullet Key</strong>
                  <span>Action verbs + copyable metric-driven rewrites</span>
                </div>
                <div>
                  <strong>4. Template &amp; Format Check</strong>
                  <span>Ideal layout, section order &amp; ATS audit</span>
                </div>
                <div>
                  <strong>5. AI Skill Video Coach</strong>
                  <span>Targeted YouTube tutorials + study notes</span>
                </div>
              </div>

              {canReview && (
                <button
                  type="button"
                  className="btn-blue"
                  onClick={handleRunReview}
                  disabled={isReviewing}
                >
                  {isReviewing ? 'Analyzing…' : '✦ Review Resume Now'}
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Quick KPI Strip */}
              <div className="rr-kpi-strip">
                <div className="rr-kpi">
                  <strong>
                    {report.matchedSkills.length}/
                    {report.matchedSkills.length + report.missingSkills.length}
                  </strong>
                  <span>Core Skills Matched</span>
                </div>
                <div className="rr-kpi warn">
                  <strong>{report.missingKeywords.length}</strong>
                  <span>Missing ATS Keywords</span>
                </div>
                <div className="rr-kpi">
                  <strong>{report.formatScore}%</strong>
                  <span>Format &amp; Structure</span>
                </div>
                <div className="rr-kpi">
                  <strong>{report.videoSuggestions.length}</strong>
                  <span>Skill Videos Ready</span>
                </div>
              </div>

              {/* Section Filter Tabs */}
              <div className="rr-tabs" role="tablist" aria-label="Review report sections">
                {[
                  { id: 'all', label: 'Full Report' },
                  { id: 'improvements', label: `Improvements (${report.improvements.length})` },
                  { id: 'keywords', label: `Skills & Keywords (${report.missingKeywords.length})` },
                  { id: 'bullets', label: 'Bullet Key' },
                  { id: 'format', label: 'Template Format' },
                  { id: 'videos', label: `Skill Videos (${report.videoSuggestions.length})` },
                ].map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    className={`rr-tab ${activeTab === t.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* 1. AI IMPROVEMENT SUGGESTIONS */}
              {(activeTab === 'all' || activeTab === 'improvements') && (
                <div className="rr-block">
                  <div className="rr-block-head">
                    <h2>1. AI Improvement Suggestions</h2>
                    <span>Prioritized fixes for {role}</span>
                  </div>

                  <div className="rr-improve-list">
                    {report.improvements.map((imp, idx) => (
                      <article key={`${imp.title}-${idx}`} className="rr-improve-card">
                        <span
                          className={`rr-prio prio-${String(imp.priority || 'Medium')
                            .toLowerCase()
                            .replace(/\s+/g, '-')}`}
                        >
                          {imp.priority}
                        </span>
                        <div>
                          <h4>{imp.title}</h4>
                          <p>{imp.detail}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. SKILLS REQUIRED & MISSING KEYWORDS */}
              {(activeTab === 'all' || activeTab === 'keywords') && (
                <div className="rr-block">
                  <div className="rr-block-head">
                    <h2>2. Required Skills &amp; Missing ATS Keywords</h2>
                    {report.missingKeywords.length > 0 && (
                      <button
                        type="button"
                        className="rr-mini-action"
                        onClick={() => handleCopy('missing-kw', report.missingKeywords.join(', '))}
                      >
                        {copiedId === 'missing-kw' ? '✓ Copied Keywords' : 'Copy Missing Keywords'}
                      </button>
                    )}
                  </div>

                  <div className="rr-two-col">
                    <div className="rr-subbox">
                      <h4>Skills Required for {role}</h4>
                      <div className="rr-skill-status-list">
                        {report.missingSkills.map((s) => (
                          <div key={s.skill} className="rr-skill-row is-missing">
                            <span>✕ {s.skill}</span>
                            <small>{s.level}</small>
                          </div>
                        ))}
                        {report.matchedSkills.map((s) => (
                          <div key={s.skill} className="rr-skill-row is-matched">
                            <span>✓ {s.skill}</span>
                            <small>Detected</small>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rr-subbox">
                      <h4>Missing ATS Keywords ({report.missingKeywords.length})</h4>
                      {report.missingKeywords.length === 0 ? (
                        <p className="rr-ok-note">
                          All tracked role keywords are present in your resume.
                        </p>
                      ) : (
                        <div className="rr-kw-chips">
                          {report.missingKeywords.map((kw) => (
                            <span key={kw} className="rr-kw missing">
                              + {kw}
                            </span>
                          ))}
                        </div>
                      )}

                      {report.matchedKeywords.length > 0 && (
                        <>
                          <h4 className="rr-subh4">
                            Matched Keywords ({report.matchedKeywords.length})
                          </h4>
                          <div className="rr-kw-chips">
                            {report.matchedKeywords.map((kw) => (
                              <span key={kw} className="rr-kw matched">
                                ✓ {kw}
                              </span>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 3. BULLET KEY */}
              {(activeTab === 'all' || activeTab === 'bullets') && (
                <div className="rr-block">
                  <div className="rr-block-head">
                    <h2>3. Resume Bullet Key (Google X-Y-Z Upgrades)</h2>
                    <span>Accomplished [X] as measured by [Y], by doing [Z]</span>
                  </div>

                  <div className="rr-verb-strip">
                    {ACTION_VERB_KEY.map((g) => (
                      <div key={g.group} className="rr-verb-group">
                        <strong>{g.group}:</strong>
                        <span>{g.verbs.join(' · ')}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rr-bullet-list">
                    {report.bulletRewrites.map((b, idx) => {
                      const copyKey = `bullet-${idx}`;
                      return (
                        <article key={`${b.skill}-${idx}`} className="rr-bullet-card">
                          <div className="rr-bullet-top">
                            <span className="rr-pill gap">{b.skill} Bullet Upgrade</span>
                            <div className="rr-bullet-btns">
                              <button
                                type="button"
                                className="rr-mini-action"
                                onClick={() => handleCopy(copyKey, b.strong)}
                              >
                                {copiedId === copyKey ? '✓ Copied' : 'Copy Bullet'}
                              </button>
                              <button
                                type="button"
                                className="rr-mini-action"
                                onClick={() =>
                                  addTask(`Add ${b.skill} X-Y-Z bullet to resume`, 'Resume')
                                }
                              >
                                + Add Task
                              </button>
                            </div>
                          </div>
                          <p className="rr-weak-line">
                            <strong>Avoid:</strong> {b.weak}
                          </p>
                          <p className="rr-strong-line">
                            <strong>Use Instead:</strong> {b.strong}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. TEMPLATE & FORMAT SUGGESTIONS */}
              {(activeTab === 'all' || activeTab === 'format') && (
                <div className="rr-block">
                  <div className="rr-block-head">
                    <h2>4. Template &amp; ATS Format Suggestions</h2>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => onNavigate && onNavigate('resume-builder')}
                    >
                      Apply in Resume Builder →
                    </button>
                  </div>

                  <div className="rr-template-banner">
                    <div>
                      <span className="rr-status">
                        RECOMMENDED TEMPLATE FOR {role.toUpperCase()}
                      </span>
                      <h4>{report.recommendedTemplate.name}</h4>
                      <p>{report.recommendedTemplate.why}</p>
                    </div>
                    <div className="rr-sec-order">
                      <strong>Ideal Section Order:</strong>
                      <ol>
                        {report.recommendedTemplate.sections.map((sec) => (
                          <li key={sec}>{sec}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="rr-format-list">
                    {report.formatChecks.map((chk) => (
                      <div key={chk.label} className={`rr-format-row ${chk.ok ? 'ok' : 'warn'}`}>
                        <span className="rr-fmt-icon">{chk.ok ? '✓' : '!'}</span>
                        <div>
                          <strong>{chk.label}</strong>
                          <p>{chk.tip}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. AI VIDEO SUGGESTIONS */}
              {(activeTab === 'all' || activeTab === 'videos') && (
                <div className="rr-block">
                  <div className="rr-block-head">
                    <h2>5. AI Video Suggestions &amp; Study Notes</h2>
                    <button
                      type="button"
                      className="rr-mini-action"
                      onClick={() => onNavigate && onNavigate('youtube-hub')}
                    >
                      Open Full YouTube Hub →
                    </button>
                  </div>

                  <div className="rr-list">
                    {report.videoSuggestions.map((item) => {
                      const hasSkill = Boolean(item.isMatched);
                      return (
                        <article
                          key={`${item.skill}-${item.videoTitle}`}
                          className={`rr-card ${hasSkill ? 'is-ok' : 'is-gap'}`}
                        >
                          <div className="rr-card-top">
                            <div>
                              <span className={`rr-pill ${hasSkill ? 'ok' : 'gap'}`}>
                                {hasSkill ? 'Level Up Skill' : `Priority Gap · ${item.level}`}
                              </span>
                              <h4>{item.skill}</h4>
                            </div>
                            <button
                              type="button"
                              className="btn-outline"
                              onClick={() =>
                                addTask(`Watch ${item.skill}: ${item.videoTitle}`, 'YouTube')
                              }
                            >
                              + Add to Timetable
                            </button>
                          </div>

                          <p className="rr-ai-tip">
                            <strong>AI Coaching Tip:</strong> {item.suggestion}
                          </p>

                          <div className="rr-yt-row">
                            <div>
                              <strong>Recommended Video:</strong> {item.videoTitle}{' '}
                              <span className="rr-ch">
                                ({item.channel} · {item.duration})
                              </span>
                            </div>
                            <div className="rr-yt-actions">
                              <a
                                href={item.ytUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-blue"
                              >
                                Watch on YouTube ↗
                              </a>
                              <button
                                type="button"
                                className="btn-outline"
                                onClick={() => toggleNote(item.skill)}
                              >
                                {openNotes[item.skill] ? 'Hide Notes' : 'Read Study Notes'}
                              </button>
                            </div>
                          </div>

                          {(openNotes[item.skill] || !hasSkill) && item.notes?.length > 0 && (
                            <div className="rr-notes">
                              <strong>Key Study Notes ({item.skill}):</strong>
                              <ul>
                                {item.notes.map((n) => (
                                  <li key={n}>{n}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
