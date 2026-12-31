import React, { useState, useEffect, useMemo } from 'react';
import './LearningRoadmap.css';

const STORAGE_KEY = 'careeros_roadmap_progress_v2';

const ROADMAPS = {
  /* ==================== SOFTWARE ENGINEERING ==================== */
  'Full-Stack Software Engineer': {
    domain: 'Engineering',
    duration: '5–6 Months',
    tagline: 'End-to-end web engineering from UI architecture to cloud deployment.',
    phases: [
      {
        phase: 'Phase 1 · Web & JS Foundations',
        items: [
          'Semantic HTML5, Modern CSS Grid/Flexbox & Responsive Design',
          'JavaScript ES2024, Closures, Event Loop & Async/Await',
          'Git Branching, Pull Requests & Linux CLI Fluency',
        ],
      },
      {
        phase: 'Phase 2 · Frontend Architecture',
        items: [
          'React Hooks, State Architecture & Render Optimization',
          'TypeScript Strict Types, Generics & Discriminated Unions',
          'Unit/Integration Testing (Vitest) & Accessibility (WCAG)',
        ],
      },
      {
        phase: 'Phase 3 · Backend & Databases',
        items: [
          'Node.js / Express REST & GraphQL API Design',
          'PostgreSQL Indexing, ACID Transactions & Redis Caching',
          'JWT Auth, OAuth 2.0, RBAC & OWASP API Security',
        ],
      },
      {
        phase: 'Phase 4 · Cloud & System Design',
        items: [
          'Docker Containers, Multi-Stage Builds & GitHub Actions CI/CD',
          'AWS (EC2, S3, RDS) Deployment & Structured Observability',
          'Load Balancing, Rate Limiting, Queues & Microservices',
        ],
      },
    ],
  },

  'Frontend Developer': {
    domain: 'Engineering',
    duration: '4–5 Months',
    tagline: 'High-performance, accessible interfaces and scalable design systems.',
    phases: [
      {
        phase: 'Phase 1 · Core Web Platform',
        items: [
          'HTML Semantics, Forms, ARIA & Browser Rendering Pipeline',
          'CSS Layout Mastery (Grid, Subgrid, Flexbox, Container Queries)',
          'Modern JavaScript DOM APIs, Fetch & Browser Storage',
        ],
      },
      {
        phase: 'Phase 2 · Frameworks & Type Safety',
        items: [
          'React / Next.js Server Components, Routing & Suspense',
          'TypeScript Patterns for Component Props & API Contracts',
          'State Management (Zustand, Redux Toolkit, TanStack Query)',
        ],
      },
      {
        phase: 'Phase 3 · Performance & Tooling',
        items: [
          'Core Web Vitals (LCP, INP, CLS), Code Splitting & Lazy Loading',
          'Vite / Webpack Bundling, Tree-Shaking & Design Tokens',
          'Animations, Canvas / SVG Graphics & Responsive Media',
        ],
      },
      {
        phase: 'Phase 4 · Testing & Production',
        items: [
          'Playwright E2E & React Testing Library Workflows',
          'Frontend Security (XSS, CSRF, CSP Headers)',
          'Micro-Frontends, Storybook & Edge CDN Deployment',
        ],
      },
    ],
  },

  'Backend Engineer': {
    domain: 'Engineering',
    duration: '5–6 Months',
    tagline: 'High-throughput APIs, distributed data layers, and fault-tolerant services.',
    phases: [
      {
        phase: 'Phase 1 · Language & OS Basics',
        items: [
          'Deep Mastery in Node.js, Java, Go, or Python Concurrency',
          'HTTP/2, HTTP/3, TCP/IP, DNS & TLS Handshakes',
          'Linux Process Management, File Descriptors & Profiling',
        ],
      },
      {
        phase: 'Phase 2 · API & Data Engineering',
        items: [
          'REST, gRPC, WebSockets & Idempotent API Design',
          'PostgreSQL / MySQL Query Plans, B-Tree Indexes & Isolation Levels',
          'NoSQL Modeling (MongoDB) & Redis Caching / Pub-Sub',
        ],
      },
      {
        phase: 'Phase 3 · Distributed Systems',
        items: [
          'Message Brokers (Kafka / RabbitMQ) & Event-Driven Patterns',
          'Database Sharding, Read Replicas & Consistent Hashing',
          'Circuit Breakers, Retries, Backpressure & Rate Limiters',
        ],
      },
      {
        phase: 'Phase 4 · Security & Production Ops',
        items: [
          'OAuth 2.0, OIDC, Mutual TLS & Secrets Management',
          'Docker, Kubernetes & Zero-Downtime Blue-Green Rollouts',
          'Distributed Tracing (OpenTelemetry), Metrics & Alerting',
        ],
      },
    ],
  },

  'DSA & FAANG Interview Prep': {
    domain: 'Engineering',
    duration: '3–4 Months',
    tagline: 'Structured problem-solving, core CS, and system design for top SWE roles.',
    phases: [
      {
        phase: 'Phase 1 · Linear Structures & Patterns',
        items: [
          'Time/Space Complexity, Arrays, Hashing & Prefix Sums',
          'Two Pointers, Sliding Window & Binary Search on Answer',
          'Linked Lists, Stacks, Monotonic Stacks & Queues',
        ],
      },
      {
        phase: 'Phase 2 · Trees, Heaps & Graphs',
        items: [
          'Binary Trees, BSTs, Tries & Segment Trees',
          'Heaps / Priority Queues & Greedy Scheduling Patterns',
          'Graph BFS/DFS, Topological Sort, Dijkstra & Union-Find',
        ],
      },
      {
        phase: 'Phase 3 · Recursion & Dynamic Programming',
        items: [
          'Backtracking, Subsets, Permutations & Pruning',
          '1D/2D DP, Knapsack, LCS & State-Compression Patterns',
          'Bit Manipulation & Math / Number Theory Essentials',
        ],
      },
      {
        phase: 'Phase 4 · CS Core & System Design',
        items: [
          'OS (Threads, Deadlocks, Virtual Memory) & DBMS / Networking',
          'Low-Level Design (SOLID, Design Patterns, Concurrency)',
          'High-Level System Design (Caching, Queues, Scaling to 10M Users)',
        ],
      },
    ],
  },

  'Software Architect': {
    domain: 'Engineering',
    duration: '6+ Months',
    tagline: 'Enterprise architecture, technical trade-offs, and cross-team scalability.',
    phases: [
      {
        phase: 'Phase 1 · Architecture Foundations',
        items: [
          'Domain-Driven Design (DDD), Bounded Contexts & Clean Architecture',
          'Monolith vs Modular Monolith vs Microservices Trade-Offs',
          'Architecture Decision Records (ADRs) & C4 Diagramming',
        ],
      },
      {
        phase: 'Phase 2 · Distributed Patterns',
        items: [
          'CQRS, Event Sourcing, Saga & Outbox Patterns',
          'API Gateways, Service Meshes & Multi-Region Failover',
          'CAP Theorem, Consensus (Raft) & Eventual Consistency',
        ],
      },
      {
        phase: 'Phase 3 · Quality Attributes',
        items: [
          'High Availability, Disaster Recovery (RPO/RTO) & Capacity Planning',
          'Zero-Trust Security, Compliance & Data Privacy Architecture',
          'FinOps, Cloud Cost Governance & Performance Benchmarking',
        ],
      },
    ],
  },

  /* ==================== AI, ML & DATA ==================== */
  'AI / ML Engineer': {
    domain: 'AI & Data',
    duration: '5–6 Months',
    tagline: 'Build deep learning models, RAG pipelines, and production AI agents.',
    phases: [
      {
        phase: 'Phase 1 · Math & Python Core',
        items: [
          'Linear Algebra, Calculus Gradients & Probability Distributions',
          'NumPy, Pandas, Scikit-Learn & Classical ML Algorithms',
          'Clean Python Packaging, Asyncio & FastAPI Services',
        ],
      },
      {
        phase: 'Phase 2 · Deep Learning & PyTorch',
        items: [
          'PyTorch Tensors, Autograd, CNNs & Training Loops',
          'Transformers, Self-Attention, Tokenization & Embeddings',
          'Parameter-Efficient Fine-Tuning (LoRA, QLoRA, DPO)',
        ],
      },
      {
        phase: 'Phase 3 · Applied LLM & Agent Systems',
        items: [
          'RAG Pipelines, Hybrid Search & Vector Databases (pgvector/Qdrant)',
          'Tool Calling, Multi-Step Agents & Structured JSON Outputs',
          'Automated Evals, Hallucination Benchmarks & Safety Guardrails',
        ],
      },
      {
        phase: 'Phase 4 · Production Inference & MLOps',
        items: [
          'Model Quantization & GPU Serving (vLLM, TensorRT-LLM)',
          'Latency, Token Throughput & Cost Optimization',
          'Prompt/Model Versioning, Tracing & CI/CD Pipelines',
        ],
      },
    ],
  },

  'Data Scientist': {
    domain: 'AI & Data',
    duration: '5–6 Months',
    tagline: 'Statistical modeling, experimentation, and predictive business insights.',
    phases: [
      {
        phase: 'Phase 1 · Statistics & SQL',
        items: [
          'Hypothesis Testing, Confidence Intervals & Bayesian Thinking',
          'Advanced SQL Window Functions, CTEs & Analytical Queries',
          'Python Data Wrangling with Pandas, Polars & Exploratory Analysis',
        ],
      },
      {
        phase: 'Phase 2 · Predictive Modeling',
        items: [
          'Regression, Classification, XGBoost / LightGBM & Feature Engineering',
          'Clustering, Dimensionality Reduction (PCA/UMAP) & Time Series',
          'Cross-Validation, Drift Detection & Explainability (SHAP)',
        ],
      },
      {
        phase: 'Phase 3 · Experimentation & Causality',
        items: [
          'A/B Testing Design, Power Analysis & Sequential Testing',
          'Causal Inference (DiD, Propensity Scores, Uplift Modeling)',
          'Executive Storytelling & Metric Tree Design',
        ],
      },
      {
        phase: 'Phase 4 · Productionizing Models',
        items: [
          'Batch & Real-Time Scoring APIs with FastAPI / Docker',
          'Experiment Tracking (MLflow / Weights & Biases)',
          'Monitoring Model Decay & Business KPI Impact',
        ],
      },
    ],
  },

  'Data Engineer': {
    domain: 'AI & Data',
    duration: '5–6 Months',
    tagline: 'Scalable ETL/ELT pipelines, lakehouses, and real-time data streaming.',
    phases: [
      {
        phase: 'Phase 1 · SQL, Python & Storage',
        items: [
          'SQL Performance Tuning, Partitioning & Dimensional Modeling',
          'Python Engineering, Bash & Parquet / Avro Columnar Formats',
          'Relational vs OLAP Warehouses (BigQuery, Snowflake, Redshift)',
        ],
      },
      {
        phase: 'Phase 2 · Batch Pipelines & Orchestration',
        items: [
          'Apache Spark / PySpark Distributed Data Processing',
          'dbt Transformations, Testing & Data Lineage',
          'Workflow Orchestration with Apache Airflow / Dagster',
        ],
      },
      {
        phase: 'Phase 3 · Streaming & Lakehouse',
        items: [
          'Apache Kafka / Redpanda Event Ingestion & Schema Registry',
          'Stream Processing with Apache Flink or Spark Structured Streaming',
          'Open Table Formats (Apache Iceberg / Delta Lake)',
        ],
      },
      {
        phase: 'Phase 4 · Governance & Cloud Ops',
        items: [
          'Data Quality Checks (Great Expectations) & Observability',
          'Cloud Data Infra with Terraform & Docker',
          'PII Masking, RBAC & Warehouse Cost Optimization',
        ],
      },
    ],
  },

  'Data Analyst & BI': {
    domain: 'AI & Data',
    duration: '3–4 Months',
    tagline: 'Transform raw business data into executive dashboards and decisions.',
    phases: [
      {
        phase: 'Phase 1 · Spreadsheets & SQL',
        items: [
          'Excel / Google Sheets Power Query, Pivot Tables & XLOOKUP',
          'SQL Joins, Aggregations, CTEs & Window Functions',
          'Data Cleaning, Deduplication & Metric Definitions',
        ],
      },
      {
        phase: 'Phase 2 · BI Dashboards & Visualization',
        items: [
          'Power BI (DAX, Star Schema) or Tableau Interactive Dashboards',
          'Visual Design Principles, Funnel & Cohort Charts',
          'Automated Data Refreshes & Row-Level Security',
        ],
      },
      {
        phase: 'Phase 3 · Python Analytics & Storytelling',
        items: [
          'Python Pandas, Matplotlib / Seaborn & Jupyter Notebooks',
          'Descriptive Statistics, Forecasting & KPI Root-Cause Analysis',
          'Stakeholder Presentations & Business Case Decks',
        ],
      },
    ],
  },

  'MLOps Engineer': {
    domain: 'AI & Data',
    duration: '4–5 Months',
    tagline: 'Automate model training, registries, GPU clusters, and live monitoring.',
    phases: [
      {
        phase: 'Phase 1 · ML & DevOps Bridge',
        items: [
          'Python Packaging, Docker GPU Containers & Linux CUDA Basics',
          'Data & Model Versioning (DVC, MLflow Registry, Hugging Face)',
          'Reproducible Training Pipelines & Artifact Storage',
        ],
      },
      {
        phase: 'Phase 2 · Orchestration & Feature Stores',
        items: [
          'Kubeflow / Flyte / Airflow ML Pipelines',
          'Feature Stores (Feast) & Online/Offline Parity',
          'Distributed Multi-GPU Training with Ray / PyTorch DDP',
        ],
      },
      {
        phase: 'Phase 3 · Serving & Governance',
        items: [
          'High-Throughput Serving (Triton, vLLM, KServe, BentoML)',
          'Data Drift, Latency, Hallucination & Cost Telemetry',
          'Automated Retraining Triggers, Shadow Deployments & Rollbacks',
        ],
      },
    ],
  },

  /* ==================== CLOUD & INFRASTRUCTURE ==================== */
  'Cloud & DevOps Engineer': {
    domain: 'Cloud & Ops',
    duration: '5–6 Months',
    tagline: 'Automate cloud infrastructure, CI/CD pipelines, and resilient deployments.',
    phases: [
      {
        phase: 'Phase 1 · Linux & Networking',
        items: [
          'Linux Systemd, Permissions, Networking & Shell/Python Scripting',
          'DNS, HTTP/TLS, VPC Subnets, NAT & Reverse Proxies (Nginx)',
          'Git Workflows, Artifact Registries & Secrets Hygiene',
        ],
      },
      {
        phase: 'Phase 2 · Containers & IaC',
        items: [
          'Multi-Stage Dockerfiles, Compose & Image Vulnerability Scanning',
          'Terraform / OpenTofu Modules, Remote State & Policy-as-Code',
          'Kubernetes Pods, Deployments, Services, Ingress & Helm',
        ],
      },
      {
        phase: 'Phase 3 · Cloud & CI/CD Automation',
        items: [
          'AWS / GCP / Azure Core Services (IAM, Compute, Storage, Serverless)',
          'GitHub Actions / GitLab CI Blue-Green & Canary Pipelines',
          'GitOps Continuous Delivery with ArgoCD / Flux',
        ],
      },
      {
        phase: 'Phase 4 · Observability & Reliability',
        items: [
          'Prometheus, Grafana, Loki & OpenTelemetry Dashboards',
          'Auto-Scaling, Load Testing & Cloud Cost FinOps',
          'Incident Runbooks, Disaster Recovery & Chaos Testing',
        ],
      },
    ],
  },

  'Site Reliability Engineer (SRE)': {
    domain: 'Cloud & Ops',
    duration: '5–6 Months',
    tagline: 'Keep mission-critical systems fast, observable, and always online.',
    phases: [
      {
        phase: 'Phase 1 · Systems & Coding',
        items: [
          'Go / Python Systems Automation & API Tooling',
          'Linux Kernel Internals, eBPF, Memory & Disk I/O Tuning',
          'TCP/IP Diagnostics (tcpdump, strace, ss, mtr)',
        ],
      },
      {
        phase: 'Phase 2 · Reliability Engineering',
        items: [
          'SLIs, SLOs, SLAs & Error Budget Governance',
          'Capacity Planning, Load Shedding & Graceful Degradation',
          'Eliminating Toil with Self-Healing Infrastructure',
        ],
      },
      {
        phase: 'Phase 3 · Incident Response & Chaos',
        items: [
          'Full-Stack Observability (Traces, Metrics, Structured Logs)',
          'On-Call Management, Alert Tuning & Blameless Postmortems',
          'Chaos Engineering, GameDays & Multi-Region Failover Drills',
        ],
      },
    ],
  },

  'Kubernetes & Platform Engineer': {
    domain: 'Cloud & Ops',
    duration: '4–5 Months',
    tagline: 'Build Internal Developer Platforms (IDPs) and self-service cloud tooling.',
    phases: [
      {
        phase: 'Phase 1 · Kubernetes Internals',
        items: [
          'Control Plane (etcd, API Server, Scheduler, Kubelet)',
          'RBAC, NetworkPolicies, CNI Plugins & CSI Storage',
          'Custom Resource Definitions (CRDs) & Operators in Go',
        ],
      },
      {
        phase: 'Phase 2 · Platform Golden Paths',
        items: [
          'Backstage Developer Portals & Service Catalog Templates',
          'Crossplane / Terraform Self-Service Infrastructure',
          'Service Mesh (Istio / Cilium) & Zero-Trust mTLS',
        ],
      },
      {
        phase: 'Phase 3 · Scale & Security',
        items: [
          'Cluster Autoscaler / Karpenter & Multi-Tenant Isolation',
          'Supply Chain Security (SBOM, Cosign, Kyverno / OPA)',
          'Cluster Upgrades, Etcd Backups & Fleet Management',
        ],
      },
    ],
  },

  /* ==================== MOBILE & GAME DEV ==================== */
  'Android Developer': {
    domain: 'Mobile & Games',
    duration: '4–5 Months',
    tagline: 'Native Kotlin & Jetpack Compose apps built for smooth 60fps mobile UX.',
    phases: [
      {
        phase: 'Phase 1 · Kotlin & Android Core',
        items: [
          'Kotlin Syntax, Coroutines, Flow & Null Safety',
          'Android Lifecycle, Intents, Permissions & Gradle Builds',
          'Jetpack Compose Declarative UI, Layouts & Material 3',
        ],
      },
      {
        phase: 'Phase 2 · Architecture & Data',
        items: [
          'MVVM / MVI Architecture, ViewModel & StateFlow',
          'Room Local Database, DataStore & Offline-First Sync',
          'Networking with Retrofit / Ktor & Dependency Injection (Hilt)',
        ],
      },
      {
        phase: 'Phase 3 · Quality & Play Store',
        items: [
          'WorkManager Background Tasks, Push Notifications & Deep Links',
          'Memory/Battery Profiling, JUnit & Compose UI Testing',
          'ProGuard/R8, App Signing & Google Play Release Pipelines',
        ],
      },
    ],
  },

  'iOS Developer': {
    domain: 'Mobile & Games',
    duration: '4–5 Months',
    tagline: 'Native Swift & SwiftUI apps across iPhone, iPad, and Apple ecosystem.',
    phases: [
      {
        phase: 'Phase 1 · Swift & SwiftUI Basics',
        items: [
          'Swift Optionals, Protocols, Generics & Value Types',
          'SwiftUI Views, NavigationStack & Declarative State',
          'Xcode Tooling, Previews & Human Interface Guidelines',
        ],
      },
      {
        phase: 'Phase 2 · Concurrency & Persistence',
        items: [
          'Swift Structured Concurrency (async/await, Actors)',
          'URLSession Networking, Codable JSON & Keychain Security',
          'SwiftData / Core Data Offline Persistence & Caching',
        ],
      },
      {
        phase: 'Phase 3 · Polish & App Store',
        items: [
          'UIKit Interop, Core Animation & Widgets / Live Activities',
          'Instruments Profiling, XCTest & Snapshot Testing',
          'TestFlight, StoreKit Subscriptions & App Store Review',
        ],
      },
    ],
  },

  'Cross-Platform Mobile (React Native / Flutter)': {
    domain: 'Mobile & Games',
    duration: '4–5 Months',
    tagline: 'Ship iOS and Android apps from one shared codebase with native speed.',
    phases: [
      {
        phase: 'Phase 1 · Core Framework',
        items: [
          'React Native (Expo + TypeScript) OR Flutter (Dart Widgets)',
          'Adaptive Layouts, Navigation Stacks & Gesture Handling',
          'State Management (Zustand/Redux OR Riverpod/BLoC)',
        ],
      },
      {
        phase: 'Phase 2 · Native Capabilities & Data',
        items: [
          'REST/GraphQL APIs, Offline Storage (MMKV/SQLite) & Auth',
          'Camera, Biometrics, Maps, Push Notifications & Deep Linking',
          'Bridging Native Swift/Kotlin Modules & Animations (Reanimated)',
        ],
      },
      {
        phase: 'Phase 3 · Optimization & Release',
        items: [
          'Frame-Rate Profiling, FlatList/ListView Memory Tuning',
          'Detox / Maestro E2E Testing & Crashlytics Monitoring',
          'EAS / Fastlane CI/CD & OTA Updates to App Store & Play Store',
        ],
      },
    ],
  },

  'Game Developer': {
    domain: 'Mobile & Games',
    duration: '5–6 Months',
    tagline: 'Interactive 2D/3D worlds, physics, shaders, and multiplayer gameplay.',
    phases: [
      {
        phase: 'Phase 1 · Math & Engine Core',
        items: [
          '3D Vectors, Matrices, Quaternions & Game Loop Physics',
          'C# with Unity OR C++ with Unreal Engine 5 / Godot',
          'Scene Hierarchy, Prefabs, Input Systems & Collision Detection',
        ],
      },
      {
        phase: 'Phase 2 · Gameplay & Graphics',
        items: [
          'State Machines, AI Pathfinding (NavMesh / A*) & Animation Trees',
          'Lighting, Materials, Shaders (HLSL/Shader Graph) & Audio',
          'UI/HUD Systems, Save Files & Procedural Level Generation',
        ],
      },
      {
        phase: 'Phase 3 · Multiplayer & Shipping',
        items: [
          'Netcode, Client Prediction, Interpolation & Lobbies',
          'Draw Call Batching, Frame Profiling & Memory Budgeting',
          'Steam / Mobile / WebGL Builds, Playtesting & Telemetry',
        ],
      },
    ],
  },

  /* ==================== SECURITY & QUALITY ==================== */
  'Cybersecurity Engineer': {
    domain: 'Security & QA',
    duration: '5–6 Months',
    tagline: 'Defend cloud networks, hunt vulnerabilities, and secure applications.',
    phases: [
      {
        phase: 'Phase 1 · Networking & OS Internals',
        items: [
          'TCP/IP, OSI Layers, Firewalls, VPNs & Packet Analysis (Wireshark)',
          'Linux & Windows Active Directory Administration',
          'Python / Bash Scripting for Security Automation',
        ],
      },
      {
        phase: 'Phase 2 · Offensive & AppSec',
        items: [
          'OWASP Top 10 (SQLi, XSS, SSRF, IDOR, Auth Bypass)',
          'Burp Suite, Nmap, Metasploit & Ethical Pen-Testing Labs',
          'Secure Code Review, SAST/DAST & Threat Modeling',
        ],
      },
      {
        phase: 'Phase 3 · Defensive SecOps & Cloud',
        items: [
          'SIEM Log Analysis, Detection Engineering & MITRE ATT&CK',
          'Cloud Security (AWS IAM Hardening, Container Security)',
          'Incident Response, Forensics & Zero-Trust Architecture',
        ],
      },
    ],
  },

  'QA & Automation Engineer': {
    domain: 'Security & QA',
    duration: '3–4 Months',
    tagline: 'Guarantee software reliability with E2E automation, API & load tests.',
    phases: [
      {
        phase: 'Phase 1 · QA Fundamentals',
        items: [
          'Test Strategy, Boundary Analysis, Risk-Based Testing & Bug Reports',
          'JavaScript/TypeScript or Python Coding Essentials',
          'Git, Jira/Linear & Agile SDLC Collaboration',
        ],
      },
      {
        phase: 'Phase 2 · UI & API Test Automation',
        items: [
          'Playwright / Cypress Cross-Browser E2E & Page Object Model',
          'API Contract & Regression Testing (Postman, Supertest, RestAssured)',
          'Database Validation with SQL & Mock Servers',
        ],
      },
      {
        phase: 'Phase 3 · Performance & CI/CD',
        items: [
          'Load & Stress Testing with k6 / JMeter',
          'Visual Regression & Accessibility Automated Audits',
          'Parallel Sharded Test Suites in GitHub Actions / Jenkins',
        ],
      },
    ],
  },

  /* ==================== PRODUCT, DESIGN & EMERGING ==================== */
  'UI / UX & Product Designer': {
    domain: 'Product & Design',
    duration: '4–5 Months',
    tagline: 'Human-centered research, high-craft Figma systems, and prototyping.',
    phases: [
      {
        phase: 'Phase 1 · Visual & UX Foundations',
        items: [
          'Typography Hierarchy, Spacing Grids, Color Theory & Contrast',
          'User Research, Interviews, Personas & Journey Mapping',
          'Information Architecture, User Flows & Low-Fi Wireframes',
        ],
      },
      {
        phase: 'Phase 2 · Figma & Design Systems',
        items: [
          'Figma Auto Layout, Components, Variants & Variables',
          'Interactive Prototyping, Micro-Interactions & Motion Design',
          'WCAG Accessibility Standards & Responsive Breakpoints',
        ],
      },
      {
        phase: 'Phase 3 · Validation & Handoff',
        items: [
          'Usability Testing, Heatmaps & Iterative Critique',
          'HTML/CSS Fundamentals & Developer Spec Handoff',
          'Case Study Storytelling & Product Portfolio Craft',
        ],
      },
    ],
  },

  'Technical Product Manager': {
    domain: 'Product & Design',
    duration: '4–5 Months',
    tagline: 'Bridge engineering, users, and strategy to ship high-impact products.',
    phases: [
      {
        phase: 'Phase 1 · Discovery & Strategy',
        items: [
          'Customer Discovery, Jobs-to-be-Done & Market Sizing',
          'Writing Crisp PRDs, User Stories & Acceptance Criteria',
          'Prioritization Frameworks (RICE, MoSCoW, Opportunity Trees)',
        ],
      },
      {
        phase: 'Phase 2 · Technical & Data Fluency',
        items: [
          'API/System Architecture Trade-Offs & AI Product Scoping',
          'SQL Analytics, Funnel Metrics, North Star & Retention Cohorts',
          'A/B Experimentation & Pricing / Monetization Models',
        ],
      },
      {
        phase: 'Phase 3 · Execution & Launch',
        items: [
          'Roadmap Planning, Cross-Functional Alignment & Stakeholder Comms',
          'Go-to-Market (GTM) Launch Checklists & Beta Rollouts',
          'Post-Launch Iteration & Product Sense Case Interviews',
        ],
      },
    ],
  },

  'Blockchain & Web3 Developer': {
    domain: 'Emerging Tech',
    duration: '4–5 Months',
    tagline: 'Smart contracts, decentralized protocols, and audited on-chain apps.',
    phases: [
      {
        phase: 'Phase 1 · Cryptography & Chain Basics',
        items: [
          'Hashing, Merkle Trees, Public-Key Signatures & Consensus',
          'EVM Architecture, Gas Mechanics, Wallets & RPC Nodes',
          'Solidity (or Rust for Solana) Core Language Patterns',
        ],
      },
      {
        phase: 'Phase 2 · Smart Contracts & Testing',
        items: [
          'Foundry / Hardhat Tooling, Fuzzing & Unit Testing',
          'ERC-20, ERC-721, Account Abstraction & Upgradeable Proxies',
          'Oracles (Chainlink), Layer-2 Rollups & Indexing (The Graph)',
        ],
      },
      {
        phase: 'Phase 3 · Security & Full-Stack dApps',
        items: [
          'Smart Contract Auditing (Reentrancy, Front-Running, Flash Loans)',
          'Frontend Integration with wagmi, viem & WalletConnect',
          'Mainnet Deployment, Gas Optimization & Monitoring',
        ],
      },
    ],
  },

  'Embedded Systems & IoT Engineer': {
    domain: 'Emerging Tech',
    duration: '5–6 Months',
    tagline: 'Firmware, microcontrollers, real-time OS, and connected hardware.',
    phases: [
      {
        phase: 'Phase 1 · C/C++ & Hardware Basics',
        items: [
          'Modern C / Embedded C++, Pointers, Bitwise Ops & Memory Maps',
          'Digital Electronics, GPIO, ADC/DAC, PWM & Schematics',
          'Microcontrollers (ARM Cortex-M, ESP32, STM32)',
        ],
      },
      {
        phase: 'Phase 2 · Protocols & RTOS',
        items: [
          'UART, SPI, I2C, CAN Bus & Interrupt Service Routines (ISRs)',
          'FreeRTOS / Zephyr Tasks, Mutexes, Queues & Power Management',
          'Debugging with JTAG/SWD, Logic Analyzers & Oscilloscopes',
        ],
      },
      {
        phase: 'Phase 3 · IoT & Edge Deployment',
        items: [
          'MQTT, BLE, Wi-Fi, LoRaWAN & Cloud IoT Telemetry',
          'OTA Firmware Updates, Secure Boot & Encrypted Flash',
          'Embedded Linux (Yocto / Buildroot) & Edge AI (TinyML)',
        ],
      },
    ],
  },

  'AR / VR & Spatial Computing': {
    domain: 'Emerging Tech',
    duration: '4–5 Months',
    tagline: 'Immersive spatial apps, WebXR, and real-time 3D experiences.',
    phases: [
      {
        phase: 'Phase 1 · 3D & Spatial Fundamentals',
        items: [
          '3D Coordinate Systems, Transforms, Raycasting & Spatial Audio',
          'Unity XR Interaction Toolkit / Unreal VR / Three.js + WebXR',
          'Comfort Guidelines, Ergonomics & Motion-Sickness Prevention',
        ],
      },
      {
        phase: 'Phase 2 · Interaction & Tracking',
        items: [
          'Hand Tracking, Gaze/Pinch Gestures & Haptic Feedback',
          'ARCore / ARKit Plane Detection, Anchors & Passthrough MR',
          'Spatial UI Design & 3D Asset Optimization (glTF / LODs)',
        ],
      },
      {
        phase: 'Phase 3 · Performance & Distribution',
        items: [
          '90fps Stereoscopic Frame Budgeting & GPU Instancing',
          'Multi-User Spatial Networking & Shared Anchors',
          'Shipping to Meta Quest, Apple VisionOS & Mobile AR',
        ],
      },
    ],
  },
};

const DOMAINS = [
  'All',
  'Engineering',
  'AI & Data',
  'Cloud & Ops',
  'Mobile & Games',
  'Security & QA',
  'Product & Design',
  'Emerging Tech',
];

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore storage errors */
  }
  return {
    'Full-Stack Software Engineer::Semantic HTML5, Modern CSS Grid/Flexbox & Responsive Design': true,
  };
}

export default function LearningRoadmap({ targetRole, onNavigate }) {
  const allRoleNames = useMemo(() => Object.keys(ROADMAPS), []);
  const [selectedRole, setSelectedRole] = useState(
    ROADMAPS[targetRole] ? targetRole : allRoleNames[0]
  );
  const [domainFilter, setDomainFilter] = useState('All');
  const [roleSearch, setRoleSearch] = useState('');
  const [viewMode, setViewMode] = useState('map'); // 'map' | 'grid'
  const [doneMap, setDoneMap] = useState(loadProgress);

  // Sync if parent passes a new targetRole
  useEffect(() => {
    if (targetRole && ROADMAPS[targetRole]) {
      setSelectedRole(targetRole);
      setDomainFilter('All');
    }
  }, [targetRole]);

  // Persist checklist progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(doneMap));
    } catch {
      /* ignore quota errors */
    }
  }, [doneMap]);

  const topicKey = (role, topic) => `${role}::${topic}`;

  const getRoleProgress = (roleName) => {
    const topics = ROADMAPS[roleName].phases.flatMap((p) => p.items);
    const completed = topics.filter((t) => doneMap[topicKey(roleName, t)]).length;
    return {
      completed,
      total: topics.length,
      pct: topics.length ? Math.round((completed / topics.length) * 100) : 0,
    };
  };

  // Filter roles by domain + search query (matches role title, domain, or any skill inside)
  const visibleRoles = useMemo(() => {
    const q = roleSearch.trim().toLowerCase();
    return allRoleNames.filter((name) => {
      const rm = ROADMAPS[name];
      const matchDomain = domainFilter === 'All' || rm.domain === domainFilter;
      if (!matchDomain) return false;
      if (!q) return true;
      return (
        name.toLowerCase().includes(q) ||
        rm.domain.toLowerCase().includes(q) ||
        rm.tagline.toLowerCase().includes(q) ||
        rm.phases.some(
          (p) =>
            p.phase.toLowerCase().includes(q) ||
            p.items.some((item) => item.toLowerCase().includes(q))
        )
      );
    });
  }, [allRoleNames, domainFilter, roleSearch]);

  const currentRoadmap = ROADMAPS[selectedRole] || ROADMAPS[allRoleNames[0]];
  const stats = getRoleProgress(selectedRole);

  const toggleTopic = (topic) => {
    const key = topicKey(selectedRole, topic);
    setDoneMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const togglePhase = (phaseItems) => {
    const allDone = phaseItems.every((item) => doneMap[topicKey(selectedRole, item)]);
    setDoneMap((prev) => {
      const next = { ...prev };
      phaseItems.forEach((item) => {
        next[topicKey(selectedRole, item)] = !allDone;
      });
      return next;
    });
  };

  const resetCurrentRole = () => {
    setDoneMap((prev) => {
      const next = { ...prev };
      currentRoadmap.phases.forEach((p) => {
        p.items.forEach((item) => {
          delete next[topicKey(selectedRole, item)];
        });
      });
      return next;
    });
  };

  const openYoutubeHub = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof onNavigate === 'function') {
      onNavigate('youtube-hub');
    }
  };

  return (
    <div className="svc-page container rm-page">
      {/* Page Header & Overall Progress */}
      <div className="svc-head rm-head">
        <div>
          <span className="badge-blue">
            ALL TECH WORLD ROADMAPS · {allRoleNames.length} ROLES
          </span>
          <h1>Role-Based Tech Career Roadmaps</h1>
          <p>
            Explore step-by-step skill maps for every major tech role. Track milestones, switch
            between visual flow &amp; checklist views, and jump straight into YouTube courses.
          </p>
        </div>

        <div className="rm-progress-box">
          <div className="rm-progress-top">
            <strong>{stats.pct}% Complete</strong>
            <span>
              {stats.completed}/{stats.total} milestones
            </span>
          </div>
          <div className="rm-bar">
            <span style={{ width: `${stats.pct}%` }} />
          </div>
          <div className="rm-progress-meta">
            <small>{currentRoadmap.duration}</small>
            {stats.completed > 0 && (
              <button type="button" className="rm-reset-link" onClick={resetCurrentRole}>
                Reset role
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Role Search + Domain Filter + View Switcher */}
      <div className="rm-controls">
        <div className="rm-search-wrap">
          <input
            type="text"
            className="rm-search-input"
            placeholder="Search any tech role or skill (e.g. Kubernetes, Cyber, Android, PyTorch, Figma)..."
            value={roleSearch}
            onChange={(e) => setRoleSearch(e.target.value)}
          />
          {roleSearch && (
            <button
              type="button"
              className="rm-clear-search"
              onClick={() => setRoleSearch('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="rm-view-switch" role="group" aria-label="Roadmap layout view">
          <button
            type="button"
            className={viewMode === 'map' ? 'active' : ''}
            onClick={() => setViewMode('map')}
          >
            Visual Map
          </button>
          <button
            type="button"
            className={viewMode === 'grid' ? 'active' : ''}
            onClick={() => setViewMode('grid')}
          >
            Checklist Grid
          </button>
        </div>
      </div>

      {/* Domain Filter Pills */}
      <div className="rm-domains" role="tablist" aria-label="Tech domains">
        {DOMAINS.map((d) => {
          const count =
            d === 'All'
              ? allRoleNames.length
              : allRoleNames.filter((r) => ROADMAPS[r].domain === d).length;
          return (
            <button
              type="button"
              key={d}
              className={`rm-domain-pill ${domainFilter === d ? 'active' : ''}`}
              onClick={() => setDomainFilter(d)}
            >
              {d} <span>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Selectable Role Directory Grid */}
      {visibleRoles.length === 0 ? (
        <div className="rm-empty-roles">
          <p>No tech roadmap matched "{roleSearch}".</p>
          <button
            type="button"
            className="rm-tab active"
            onClick={() => {
              setRoleSearch('');
              setDomainFilter('All');
            }}
          >
            Show All {allRoleNames.length} Roles
          </button>
        </div>
      ) : (
        <div className="rm-tabs" role="listbox" aria-label="Select a tech role">
          {visibleRoles.map((roleName) => {
            const p = getRoleProgress(roleName);
            const isSelected = selectedRole === roleName;
            return (
              <button
                type="button"
                key={roleName}
                className={`rm-tab ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedRole(roleName)}
              >
                <span className="rm-tab-title">{roleName}</span>
                <span className="rm-tab-sub">
                  <span>{ROADMAPS[roleName].domain}</span>
                  {p.pct > 0 && <strong className="rm-tab-pct">{p.pct}%</strong>}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Role Banner */}
      <div className="rm-active-banner">
        <div>
          <span className="rm-active-domain">{currentRoadmap.domain}</span>
          <h2>{selectedRole} Roadmap</h2>
          <p>{currentRoadmap.tagline}</p>
        </div>
        <div className="rm-active-meta">
          <span className="rm-meta-pill">⏱ {currentRoadmap.duration}</span>
          <span className="rm-meta-pill">{currentRoadmap.phases.length} Phases</span>
          <span className="rm-meta-pill">{stats.total} Milestones</span>
        </div>
      </div>

      {/* Roadmap Timeline — Visual Flow Map OR Card Grid */}
      <div className={`rm-timeline ${viewMode === 'map' ? 'rm-mode-map' : 'rm-mode-grid'}`}>
        {currentRoadmap.phases.map((phase, idx) => {
          const phaseDoneCount = phase.items.filter((item) =>
            doneMap[topicKey(selectedRole, item)]
          ).length;
          const phaseComplete = phaseDoneCount === phase.items.length;

          return (
            <section
              key={phase.phase}
              className={`rm-phase ${phaseComplete ? 'phase-done' : ''}`}
            >
              {/* Visual Map Spine Connector */}
              {viewMode === 'map' && (
                <div className="rm-spine" aria-hidden="true">
                  <span className="rm-node-dot">{phaseComplete ? '✓' : `0${idx + 1}`}</span>
                  {idx < currentRoadmap.phases.length - 1 && <span className="rm-spine-line" />}
                </div>
              )}

              <div className="rm-phase-box">
                <div className="rm-phase-head">
                  <div className="rm-phase-title-wrap">
                    {viewMode === 'grid' && (
                      <span className="rm-step-num">
                        {phaseComplete ? '✓' : `0${idx + 1}`}
                      </span>
                    )}
                    <div>
                      <h3>{phase.phase}</h3>
                      <small className="rm-phase-count">
                        {phaseDoneCount} of {phase.items.length} completed
                      </small>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="rm-phase-toggle-btn"
                    onClick={() => togglePhase(phase.items)}
                  >
                    {phaseComplete ? 'Uncheck Phase' : 'Mark Phase Done'}
                  </button>
                </div>

                <div className="rm-cards">
                  {phase.items.map((item) => {
                    const isChecked = !!doneMap[topicKey(selectedRole, item)];
                    const ytDirectUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
                      `${selectedRole} ${item} tutorial`
                    )}`;

                    return (
                      <label
                        key={item}
                        className={`rm-topic ${isChecked ? 'checked' : ''}`}
                      >
                        <div className="rm-topic-top">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleTopic(item)}
                          />
                          <span>{item}</span>
                        </div>

                        <div className="rm-topic-actions">
                          <button
                            type="button"
                            className="rm-yt-btn"
                            onClick={openYoutubeHub}
                          >
                            Watch YT →
                          </button>
                          <a
                            className="rm-yt-direct"
                            href={ytDirectUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={`Search "${item}" on YouTube`}
                          >
                            Search Topic ↗
                          </a>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
